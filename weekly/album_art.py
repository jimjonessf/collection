"""For every album in The Collection, finds which MusicBrainz edition's pictures to show behind the ALBUM ART button,
and saves the answers in album_art_editions.json (in the site's top folder), so the site can go straight to the
Cover Art Archive without searching MusicBrainz in the visitor's browser (MusicBrainz often turns websites away as "busy").

It picks the same way the site does: the edition of the album in the same format as this copy (vinyl or CD) with the
most pictures (a back cover counts extra), nearest in year to this copy.

Only albums it hasn't done yet are looked up (and albums it found nothing for are tried again after 30 days), so after
the first run each run takes a minute or two. It stops itself after MAX_MINUTES and carries on next time.
Run by .github/workflows/album-art.yml; "Run workflow" on the Actions tab runs it right away.
"""
import json, os, re, sys, time, random, datetime, urllib.parse, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
ALBUMS = os.path.join(ROOT, "data", "albums.json")
OUT = os.path.join(ROOT, "album_art_editions.json")
UA = "TheCollection/1.0 ( https://jimjonessf.github.io/collection/ )"   # MusicBrainz asks every program to name itself
MAX_MINUTES = float(os.environ.get("MAX_MINUTES", "300"))
RETRY_MISSES_DAYS = 30

_last = [0.0]
def mb(path):
    """One MusicBrainz request, at most one a second, retrying while it's busy."""
    url = "https://musicbrainz.org/ws/2/" + path + ("&" if "?" in path else "?") + "fmt=json"
    for k in range(12):
        wait = _last[0] + 1.1 - time.time()
        if wait > 0: time.sleep(wait)
        _last[0] = time.time()
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"}), timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504):
                time.sleep(min(20, 2 + 2 * k) + random.random()); continue
            if e.code == 404: return {}
            raise
        except Exception:
            time.sleep(3 + 2 * k); continue
    raise RuntimeError("MusicBrainz kept saying it was busy")

def q(t):
    return re.sub(r"\s+", " ", re.sub(r'[\\"]', " ", str(t or ""))).strip()
def bare(t):
    return re.sub(r"\s*[\(\[][^\)\]]*(remaster|deluxe|edition|anniversary|expanded|mono|stereo|reissue|version|bonus)[^\)\]]*[\)\]]", "", q(t), flags=re.I).strip()

def group(title, artist):
    tries = [t for t in dict.fromkeys([q(title), bare(title)]) if t]
    for t in tries:
        g = mb("release-group?limit=5&query=" + urllib.parse.quote(f'releasegroup:"{t}" AND artist:"{q(artist)}"'))
        for x in g.get("release-groups", []):
            if int(x.get("score", 0)) >= 90: return x["id"]
    r = mb("release?limit=5&query=" + urllib.parse.quote(f'release:"{tries[0] if tries else q(title)}" AND artist:"{q(artist)}"'))
    for x in r.get("releases", []):
        if int(x.get("score", 0)) >= 90 and x.get("release-group"): return x["release-group"]["id"]
    return ""

PLACE = {"GB": "UK", "XE": "European", "XW": "worldwide", "US": "US", "DE": "German", "JP": "Japanese", "FR": "French", "CA": "Canadian",
         "NL": "Dutch", "IT": "Italian", "AU": "Australian", "ES": "Spanish", "SE": "Swedish", "BR": "Brazilian"}
def edition(r, vinyl):
    fm = next((m.get("format") for m in (r.get("media") or []) if m.get("format")), None) or ("vinyl" if vinyl else "CD")
    kind = "vinyl" if re.search("vinyl", fm, re.I) else "CD" if "CD" in fm else fm.lower()
    li = next((x for x in (r.get("label-info") or []) if x.get("label")), {})
    lab = " ".join(x for x in [(li.get("label") or {}).get("name"), li.get("catalog-number")] if x and not re.match(r"^\[none\]$", x, re.I))
    head = " ".join(x for x in [(r.get("date") or "")[:4], PLACE.get(r.get("country") or "", r.get("country") or ""), kind, "edition"] if x)
    return head + (f" ({lab})" if lab else "")

def pick(rg, vinyl, year):
    b = mb(f"release?release-group={rg}&inc=media+labels&limit=100")
    def want(x): return any(("vinyl" in (m.get("format") or "").lower()) if vinyl else ("CD" in (m.get("format") or "")) for m in (x.get("media") or []))
    def rank(x):
        c = x.get("cover-art-archive") or {}
        try: y = int((x.get("date") or "")[:4])
        except ValueError: y = 0
        return (1 if want(x) else 0, c.get("count") or 0, 1 if c.get("back") else 0, -(abs(year - y) if year and y else 50))
    withart = [x for x in b.get("releases", []) if (x.get("cover-art-archive") or {}).get("count", 0) > 0]
    return max(withart, key=rank) if withart else None

def is_vinyl(a):          # the same test as the site: anything not marked CD counts as vinyl
    m = str(a.get("medium") or "").upper()
    cd = bool(re.search(r"\bCD\b", m)); vinyl = (not m.strip()) or bool(re.search("VINYL|LP|RECORD", m))
    return vinyl or not cd

def main():
    albums = json.load(open(ALBUMS, encoding="utf-8"))
    try: done = json.load(open(OUT, encoding="utf-8"))
    except Exception: done = {}
    today = datetime.date.today()
    start = time.time(); changed = 0; looked = 0
    def save():
        tmp = OUT + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f: json.dump(dict(sorted(done.items())), f, ensure_ascii=False, separators=(",", ":"))
        os.replace(tmp, OUT)
    ids = {a["id"] for a in albums}
    for k in [k for k in done if k not in ids]: del done[k]; changed += 1    # albums no longer in the collection
    todo = []
    for a in albums:
        vinyl = is_vinyl(a); sig = f"{a.get('artist')}|{a.get('title')}|{'v' if vinyl else 'c'}"
        e = done.get(a["id"])
        if e and e.get("s") == sig:
            if e.get("r"): continue
            try:
                if (today - datetime.date.fromisoformat(e.get("at", "2000-01-01"))).days < RETRY_MISSES_DAYS: continue
            except ValueError: pass
        todo.append((a, vinyl, sig))
    print(f"{len(albums)} albums, {len(todo)} to look up", flush=True)
    for a, vinyl, sig in todo:
        if time.time() - start > MAX_MINUTES * 60:
            print("Out of time for this run; the rest next time", flush=True); break
        try:
            year = 0
            for v in (a.get("reissue"), a.get("year")):
                try: year = int(str(v)[:4]); break
                except (TypeError, ValueError): pass
            rg = group(a.get("title"), a.get("artist"))
            r = pick(rg, vinyl, year) if rg else None
        except Exception as ex:
            print(f"  skipped {a['id']} ({ex})", flush=True); continue
        e = {"s": sig, "at": today.isoformat()}
        if r:
            e.update(r=r["id"], ed=edition(r, vinyl), n=(r.get("cover-art-archive") or {}).get("count", 0))
        elif rg:
            e["g"] = rg            # found the album, but no edition has pictures yet
        done[a["id"]] = e; changed += 1; looked += 1
        if looked % 25 == 0:
            save(); print(f"  {looked} done ({a['artist']} – {a['title']})", flush=True)
    save()
    have = sum(1 for e in done.values() if e.get("r"))
    print(f"Looked up {looked}; {have} of {len(albums)} albums have pictures to show", flush=True)

if __name__ == "__main__":
    main()
