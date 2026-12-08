"""Weekly check for new albums by the artists in The Collection.

Runs on GitHub (see .github/workflows/new-releases.yml), once a week. For every artist in data/artists.json it asks
MusicBrainz (a free, open music database) for studio and live albums released in the last 12 years, and saves them to
weekly/new_releases.json. The site reads that file and adds any album it doesn't already list to the artist's
Discography and to the New Releases lists.

(Reissues were dropped on Nov 28, 2026: the site no longer lists them and this no longer looks them up, on MusicBrainz or
Discogs. A live album still counts only once it's out on vinyl, so artists with a new live album get one quick vinyl check.)

Optional: if the repository has SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET secrets, new albums also get a Spotify
link (so they get a play button). Without them everything else still works.
"""
import difflib, base64, datetime as dt, json, os, re, sys, time, unicodedata, urllib.parse, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "weekly", "new_releases.json")
UA = "TheCollection/1.0 ( https://jimjonessf.github.io/collection/ )"   # MusicBrainz asks every program to name itself
TODAY = dt.date.today()
FIRST_YEAR = TODAY.year - 11          # New Releases shows the last 12 years, this year included
RECHECK_MISSING_DAYS = 30            # artists MusicBrainz couldn't match are tried again after a month
# names MusicBrainz knows an artist by today (the band renamed itself)
SEARCH_AS = {"Dixie Chicks": "The Chicks", "Yaz": "Yazoo", "John Cougar": "John Mellencamp",
             "Jello Biafra": "Jello Biafra and the Guantanamo School of Medicine"}
# names with several artists in them ("Freddie Gibbs & Madlib", "Lee Perry And His Upsetters"), split into the artists
SPLIT = re.compile(r"\s*(?:,|&|\+|/|\band\b|\bwith\b|\bfeaturing\b|\bfeat\.|\bmeets\b)\s*", re.I)
# words a backing group adds to its leader's name ("Isao Suzuki Trio", "Dick Bright Orchestra")
LEADER = re.compile(r"\s+(?:trio|quartet|quintet|sextett?e?|orchestra|band|all[- ]?stars)$", re.I)
MATCH_VERSION = 2   # Dec 8, 2026: better artist matching (more candidates, "The", aliases, artists credited together)
# archival releases (old recordings put out now) and classical works are left out of New Releases and Reissues
ARCHIVAL = re.compile(r"\b(unreleased|outtakes?|rarities|from the vaults?|the vaults?|archives?|archival|broadcasts?|bbc sessions|radio sessions|"
                      r"bootleg series|demos?|lost (?:\w+ )?(?:tapes|recordings|sessions|album|reels|concerts?|broadcasts?)|previously unissued)\b|\bcomplete\b.*\bsessions?\b", re.I)
LIVEISH = re.compile(r"\b(live|sessions?|concerts?|recordings?|tour|at the|in concert)\b", re.I)
# classical works by their titles (composer names alone don't count: "Black Mozart" by Jon Batiste isn't classical)
CLASSICAL_WORK = re.compile(r"\b(symphon(y|ies)|concertos?|sonatas?|op\.\s?\d|opus \d|bwv|requiem|cantatas?|string quartets?|oratorio)\b", re.I)
CLASSICAL = re.compile(r"\b(symphon(y|ies|ic)|concertos?|sonatas?|op\.\s?\d|opus \d|bwv|requiem|cantatas?|string quartets?|oratorio|beethoven|mozart|bach|"
                       r"chopin|brahms|vivaldi|tchaikovsky|dvo[rř][aá]k|debussy|handel|schubert|mahler|haydn|rachmaninoff|stravinsky)\b", re.I)


# anniversary / deluxe / remastered editions are reissues, not new albums
EDITION = re.compile(r"anniversary|deluxe|remaster|expanded|\bedition\b|restored|\bremix(es|ed)?\b|reissue", re.I)
# one-off concert recordings (dated shows, radio sessions): there are thousands, mostly digital-only
CONCERT = re.compile(r"^\d{4}[-‐‑]\d{2}[-‐‑]\d{2}|\b\d{1,2}[-‐./]\d{1,2}[-‐./]\d{2,4}\b|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? \d{1,2},? \d{4}|radio (session|concert)|on the air|\bvol\.? ?\d", re.I)


def archival_title(title, year):
    if ARCHIVAL.search(title) or EDITION.search(title):
        return True
    old = [int(y) for y in re.findall(r"\b(19\d\d|20\d\d)\b", title)]
    return any(y <= year - 10 for y in old) and bool(LIVEISH.search(title))   # "Live in Paris (1971)" released in 2022


SKIP = re.compile(r"various|original (broadway|london|motion|cast|soundtrack)|soundtrack|cast recording", re.I)


def fold(s):
    s = unicodedata.normalize("NFKD", str(s)).encode("ascii", "ignore").decode().lower()
    s = s.replace("&", " and ").replace("+", " and ")
    s = re.sub(r"^the\s+", "", s)
    return re.sub(r"[^a-z0-9]", "", s)


_last = [0.0]
def mb(path, params):
    """One MusicBrainz request, at most one per 1.1 seconds (their rule), with a few retries."""
    url = "https://musicbrainz.org/ws/2/" + path + "?" + urllib.parse.urlencode({**params, "fmt": "json"})
    for attempt in range(5):
        wait = 1.1 - (time.time() - _last[0])
        if wait > 0:
            time.sleep(wait)
        _last[0] = time.time()
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (503, 429, 502, 500):
                time.sleep(5 * (attempt + 1)); continue
            if e.code == 404:
                return None
            raise
        except (urllib.error.URLError, TimeoutError):
            time.sleep(5 * (attempt + 1))
    return None


def bare(s):
    return fold(re.sub(r"\s*[\(\[].*?[\)\]]", "", str(s)))


def end_year(a):
    e = ((a or {}).get("life-span") or {}).get("end") or ""
    return int(e[:4]) if e[:4].isdigit() else 0


def search_artists(name):
    """MusicBrainz artists called this (by name or alias, with or without "The"). None when MusicBrainz didn't answer."""
    base = re.sub(r"\s*\([^)]*\)\s*$", "", str(name)).strip()       # "The Cult (Las Vegas)" -> "The Cult"
    want, out, seen, answered = fold(base), [], set(), False
    for v in dict.fromkeys([base, re.sub(r"^the\s+", "", base, flags=re.I)]):
        q = v.replace("\\", " ").replace('"', " ")
        d = mb("artist/", {"query": f'artist:"{q}" OR alias:"{q}"', "limit": 25})
        if d is None:
            continue
        answered = True
        for a in d.get("artists", []):
            if a["id"] in seen:
                continue
            seen.add(a["id"])
            names = [a.get("name", ""), a.get("sort-name", "")] + [x.get("name", "") for x in a.get("aliases", []) or []]
            if any(fold(n) == want for n in names):
                out.append(a)
    return out if answered else None


def groups_of(mbid, pages=3):
    """Up to 300 of an artist's release groups (their own and ones made with others), with who is credited. None if no answer."""
    out, offset = [], 0
    for _ in range(pages):
        d = mb("release-group", {"artist": mbid, "inc": "artist-credits", "limit": 100, "offset": offset})
        if d is None:
            return out or None
        g = d.get("release-groups", [])
        out += g
        offset += len(g)
        if not g or offset >= d.get("release-group-count", 0):
            break
    return out


def credited(g):
    return [c["artist"]["id"] for c in g.get("artist-credit", []) or [] if isinstance(c, dict) and c.get("artist")]


def find_artist(name, known, taken=()):
    """The MusicBrainz artist with this name who also made at least one album we know of (so a namesake isn't picked).
    Returns (info, answered): info is {"mbid", "end"}; for artists credited together ("Freddie Gibbs & Madlib") it is the first
    artist plus "with": the others, so only albums they made together count; {"same": True} when that is just an artist already
    checked under another name. answered is False when MusicBrainz didn't answer (try again next week)."""
    name = SEARCH_AS.get(name, name)
    cands = search_artists(name)
    if cands is None:
        return None, False
    for a in cands[:8]:
        g = groups_of(a["id"])
        if g is None:
            return None, False
        if any({fold(x.get("title", "")), bare(x.get("title", ""))} & known for x in g):
            return ({"same": True} if a["id"] in taken else {"mbid": a["id"], "end": end_year(a)}), True
    # several artists in one name: find the first one, then see who they made our albums with
    plain = re.sub(r"\s*\([^)]*\)\s*$", "", str(name))
    parts = [p.strip() for p in SPLIT.split(plain) if p and p.strip()]
    lead = LEADER.sub("", parts[0]) if parts else ""
    if not lead or (len(parts) < 2 and lead == parts[0]):
        return None, True
    cands = search_artists(lead)
    if cands is None:
        return None, False
    for a in cands[:8]:
        g = groups_of(a["id"])
        if g is None:
            return None, False
        hits = [x for x in g if {fold(x.get("title", "")), bare(x.get("title", ""))} & known]
        if not hits:
            continue
        # the album they made together: the others credited on it must be the other names in ours
        rest = {fold(re.sub(r"^(?:his|her|their)\s+", "", LEADER.sub("", p), flags=re.I)) for p in parts[1:]}
        def partners(x):
            return {c["artist"]["id"] for c in x.get("artist-credit", []) or [] if isinstance(c, dict) and c.get("artist")
                    and c["artist"]["id"] != a["id"] and (fold(c["artist"].get("name", "")) in rest or fold(c.get("name", "")) in rest)}
        others = next((sorted(partners(x)) for x in hits if partners(x)), [])
        if others:
            return {"mbid": a["id"], "with": others, "end": end_year(a)}, True
        return ({"same": True} if a["id"] in taken else {"mbid": a["id"], "end": end_year(a)}), True
    return None, True


def kind_ok(g):
    """Studio albums and live albums; no compilations, soundtracks, remixes, demos, DJ mixes or interviews."""
    sec = g.get("secondary-types") or []
    return g.get("primary-type") == "Album" and set(sec) <= {"Live"}


def albums_of(mbid, together=None):
    """New studio and live albums (first released from FIRST_YEAR on). together: other artists who must be credited too."""
    out, offset = [], 0
    while True:
        q = {"artist": mbid, "type": "album", "limit": 100, "offset": offset}
        if together:
            q["inc"] = "artist-credits"
        d = mb("release-group", q)
        if not d:
            return None if offset == 0 else out
        groups = d.get("release-groups", [])
        for g in groups:
            date = g.get("first-release-date") or ""
            if not kind_ok(g) or not date[:4].isdigit():
                continue
            if together and not set(together) <= set(credited(g)):
                continue          # an album by just one of them
            if int(date[:4]) < FIRST_YEAR or date > TODAY.isoformat():
                continue          # too old to matter here, or not out yet
            a = {"title": g["title"], "date": date, "year": int(date[:4]), "mb": g["id"]}
            if "Live" in (g.get("secondary-types") or []):
                a["live"] = True
            out.append(a)
        offset += len(groups)
        if not groups or offset >= d.get("release-group-count", 0):
            return out


def on_vinyl(rg):
    """Has this album (a MusicBrainz release group) come out on vinyl? One small look-up per album (Nov 30, 2026: the old way read
    every release by the artist, which took so long for big catalogs that a run only got through 30 artists). None if no answer."""
    d = mb("release", {"release-group": rg, "status": "official", "inc": "media", "limit": 100})
    if not d:
        return None
    return any("vinyl" in (m.get("format") or "").lower() for r in d.get("releases") or [] for m in r.get("media") or [])


VINYL_RECHECK_DAYS = 60     # a live album found not on vinyl is looked up again after this many days
JOB_START = time.time()     # GitHub stops the whole job at 2 hours: everything below keeps well inside that


def sp_base(s):
    s = re.sub(r"\s*[\(\[].*?[\)\]]", "", str(s or ""))
    return fold(re.split(r"\s+-\s+", s)[0])


class Spotify:
    def __init__(self):
        self.id, self.secret = os.environ.get("SPOTIFY_CLIENT_ID", ""), os.environ.get("SPOTIFY_CLIENT_SECRET", "")
        self.token, self.off = None, not (self.id and self.secret)

    def find(self, artist, title):
        if self.off:
            return None
        try:
            if not self.token:
                req = urllib.request.Request("https://accounts.spotify.com/api/token", data=b"grant_type=client_credentials",
                      headers={"Authorization": "Basic " + base64.b64encode(f"{self.id}:{self.secret}".encode()).decode(),
                               "Content-Type": "application/x-www-form-urlencoded"})
                self.token = json.load(urllib.request.urlopen(req, timeout=30))["access_token"]
            q = urllib.parse.urlencode({"q": f'album:"{title}" artist:"{artist}"', "type": "album", "limit": 10})
            req = urllib.request.Request("https://api.spotify.com/v1/search?" + q, headers={"Authorization": "Bearer " + self.token})
            items = json.load(urllib.request.urlopen(req, timeout=30)).get("albums", {}).get("items", [])
            time.sleep(0.5)
            # titles match without "(Deluxe Edition)", "- Remastered" etc.; an exact title wins over a close one
            want, who, best = sp_base(title), fold(artist), None
            for it in items:
                if not any(fold(a["name"]) == who or (len(fold(a["name"])) > 3 and (fold(a["name"]) in who or who in fold(a["name"])))
                           for a in it["artists"]):
                    continue
                got = sp_base(it["name"])
                sim = 1.0 if got == want else difflib.SequenceMatcher(None, got, want).ratio()
                if sim >= 0.85 and (not best or sim > best[0]):
                    best = (sim, it["id"])
            return best[1] if best else ""
        except urllib.error.HTTPError as e:
            if e.code == 429 and int(e.headers.get("Retry-After") or 0) <= 60 and not getattr(self, "waited", False):
                self.waited = True        # a short "slow down": wait once and carry on
                time.sleep(int(e.headers.get("Retry-After") or 30) + 1)
                return self.find(artist, title)
            if e.code == 429:
                print("Spotify is limiting requests; Spotify links will be tried again next week.")
            self.off = True
            return None
        except Exception:
            return None


def main():
    artists = json.load(open(os.path.join(ROOT, "data", "artists.json")))
    known = {}
    for a in json.load(open(os.path.join(ROOT, "data", "albums.json"))):
        known.setdefault(a.get("artistKey") or a.get("artist"), set()).update({fold(a["title"]), bare(a["title"])})
    # artists whose albums in the collection are mostly classical (composers, orchestras, Yo-Yo Ma ...)
    cl, tot = {}, {}
    for a in json.load(open(os.path.join(ROOT, "data", "albums.json"))):
        k = a.get("artistKey") or a.get("artist")
        tot[k] = tot.get(k, 0) + 1
        cl[k] = cl.get(k, 0) + ("Classical" in (a.get("genres") or []))
    classical = {k for k in tot if cl[k] * 2 >= tot[k] and cl[k]}
    for k, v in artists.items():
        for x in v.get("studio_albums") or []:
            known.setdefault(k, set()).update({fold(x["title"]), bare(x["title"])})
    had_state = os.path.exists(OUT)
    state = json.load(open(OUT)) if had_state else {}
    v2 = state.get("version", 1) >= 2           # live albums and reissues are tracked from version 2 on
    recent = (TODAY - dt.timedelta(days=90)).isoformat()   # the weekly email lists only albums out in the last 3 months
    report = {"new": [], "live": []}
    found_ids, albums = state.get("artists", {}), state.get("albums", {})
    if state.get("match_version", 1) < MATCH_VERSION:     # matching got better: look again for every artist not found before
        found_ids = {k: v for k, v in found_ids.items() if v.get("mbid")}
    started = time.time()
    sp = Spotify()
    # artists checked longest ago go first, so a run that runs out of time is finished by the next one
    names = sorted((k for k in artists if k and not SKIP.search(k)), key=lambda k: (found_ids.get(k, {}).get("chk") or found_ids.get(k, {}).get("ri", ""), k))
    print(f"Checking {len(names)} artists on MusicBrainz (albums from {FIRST_YEAR} on)...")
    new_count = 0
    for i, key in enumerate(names, 1):
        if time.time() - JOB_START > 100 * 60:
            print(f"  (stopping at {i - 1}/{len(names)} to finish inside GitHub's 2 hours; the rest keep last week's lists and go first next week)")
            break
        info = found_ids.get(key, {})
        tracked = bool(info.get("mbid"))   # an artist checked for the first time reports nothing (it's all old news)
        if info.get("same"):
            continue                      # the same artist as another name in the collection: checked there
        if not info.get("mbid"):
            tried = info.get("tried", "")
            if tried and (TODAY - dt.date.fromisoformat(tried)).days < RECHECK_MISSING_DAYS:
                continue
            taken = {v["mbid"] for k, v in found_ids.items() if k != key and v.get("mbid") and not v.get("with")}
            res, answered = find_artist(artists[key].get("name") or key, known.get(key, set()) - {""}, taken)
            if not answered:
                continue                  # MusicBrainz didn't answer: try again next week
            info = res or {"tried": TODAY.isoformat()}
            found_ids[key] = info
            if not info.get("mbid"):
                continue
        if "end" not in info:          # artists matched before this was tracked: look up once when they stopped
            info["end"] = end_year(mb("artist/" + info["mbid"], {}))
        if key in classical:
            albums.pop(key, None)
            continue                      # classical composers and orchestras: not part of New Releases
        got = albums_of(info["mbid"], info.get("with"))
        if got is None:
            continue                      # MusicBrainz didn't answer: keep last week's list
        old = {a["mb"]: a for a in albums.get(key, [])}
        new_live = []
        for a in got:
            # archival: put out after the artist died or broke up, or an old recording by its title ("Live in Paris (1971)", "The Lost Tapes")
            if (info.get("end") and a["year"] > info["end"]) or archival_title(a["title"], a["year"]) or CLASSICAL_WORK.search(a["title"]):
                a["archival"] = True
            prev = old.get(a["mb"])
            if prev is None:
                new_count += 1
                print(f"  new: {key} - {a['title']} ({a['date']})")
                if had_state and tracked and a["date"] >= recent and (v2 or not a.get("live")) and not a.get("archival"):
                    if a.get("live"):
                        new_live.append(a)            # listed once we know it's on vinyl (below)
                    else:
                        report["new"].append((key, a))
            if prev and prev.get("vinyl"):
                a["vinyl"] = True
            a["sp"] = (prev or {}).get("sp", "")
            if not a["sp"] and (not prev or prev.get("sp_tried", "") < (TODAY - dt.timedelta(days=7)).isoformat()):
                s = sp.find(artists[key].get("name") or key, a["title"])
                if s is not None:
                    a["sp"] = s or ""
                    if not s:
                        a["sp_tried"] = TODAY.isoformat()
            elif prev and prev.get("sp_tried"):
                a["sp_tried"] = prev["sp_tried"]
            if prev and prev.get("vchk"):
                a["vchk"] = prev["vchk"]   # when it was last found not on vinyl
        if got:
            albums[key] = sorted(got, key=lambda a: a["date"])
            for a in got:
                if a.get("live") and CONCERT.search(a["title"]):
                    a["archival"] = True
        else:
            albums.pop(key, None)
        # live albums count only once they're out on vinyl: each live album not known to be on vinyl is looked up on its own,
        # and one found not on vinyl is looked at again after VINYL_RECHECK_DAYS; concert recordings by their titles don't count
        for a in albums.get(key, []):
            if a.get("live") and CONCERT.search(a["title"]):
                a["archival"] = True
        again = (TODAY - dt.timedelta(days=VINYL_RECHECK_DAYS)).isoformat()
        for a in albums.get(key, []):
            if a.get("live") and not a.get("vinyl") and not a.get("archival") and a.get("vchk", "") <= again and time.time() - JOB_START < 95 * 60:
                v = on_vinyl(a["mb"])
                if v:
                    a["vinyl"] = True; a.pop("vchk", None)
                elif v is False:
                    a["vchk"] = TODAY.isoformat()
        info["chk"] = TODAY.isoformat()
        report["live"] += [(key, a) for a in new_live if a.get("vinyl") and not a.get("archival")]
        if i % 50 == 0:
            print(f"  {i}/{len(names)}")
    write_email(report, artists)
    out = {"version": 2, "match_version": MATCH_VERSION, "updated": TODAY.isoformat(), "first_year": FIRST_YEAR, "artists": found_ids, "albums": albums}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(out, open(OUT, "w"), indent=0, ensure_ascii=False, sort_keys=True)
    total = sum(len(v) for v in albums.values())
    print(f"Done: {total} albums from {FIRST_YEAR} on for {len(albums)} artists ({new_count} new since last week); "
          "(reissues are no longer checked).")


def write_email(report, artists):
    """weekly/this_week.md: this week's finds in two sections (New Releases, New Live Albums); GitHub posts it as an issue, which it emails to you."""
    path = os.path.join(ROOT, "weekly", "this_week.md")
    if os.path.exists(path):
        os.remove(path)
    if not any(report.values()):
        print("Nothing new for the weekly email.")
        return
    nice = lambda d: dt.date.fromisoformat(d).strftime("%b %-d, %Y") if len(d) == 10 else d
    def line(key, a, extra=""):
        name = artists.get(key, {}).get("name") or key
        links = [f"[MusicBrainz](https://musicbrainz.org/release-group/{a['mb']})"]
        if a.get("sp"):
            links.insert(0, f"[Spotify](https://open.spotify.com/album/{a['sp']})")
        return f"- **{name}** · {a['title']}{extra} · {nice(a['date'])} · " + " · ".join(links)
    out = [f"Albums by artists in The Collection found this week ({TODAY.strftime('%b %-d, %Y')}).", ""]
    sections = [("New Releases", "new", lambda a: " (on vinyl)" if a.get("vinyl") else ""),
                ("New Live Albums", "live", lambda a: " (on vinyl)" if a.get("vinyl") else "")]
    for title, k, extra in sections:
        best = {}   # one line per album, even when it's listed under several names ("Willie Nelson" / "Willie Nelson & Family")
        for key, a in report[k]:
            name = artists.get(key, {}).get("name") or key
            if a["mb"] not in best or len(name) < len(artists.get(best[a["mb"]][0], {}).get("name") or best[a["mb"]][0]):
                best[a["mb"]] = (key, a)
        items = sorted(best.values(), key=lambda x: (fold(artists.get(x[0], {}).get("name") or x[0]), x[1]["title"]))
        out += [f"## {title}", ""] + ([line(key, a, extra(a)) for key, a in items] or ["None this week."]) + [""]
    out += ["See every year's lists on [The Collection](https://mrjonessf.com/music) under New Releases.", "",
            # naming the owner makes GitHub send this as a "mention" email, which arrives even when emails for watched repositories are off
            "@" + (os.environ.get("GITHUB_REPOSITORY_OWNER") or "jimjonessf")]
    open(path, "w").write("\n".join(out) + "\n")
    print(f"Weekly email: {len(report['new'])} new, {len(report['live'])} live.")


if __name__ == "__main__":
    sys.exit(main())
