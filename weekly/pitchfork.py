"""Pitchfork reviews for the albums in The Collection.

Runs on GitHub every Sunday (see .github/workflows/pitchfork.yml); "Run workflow" on the Actions tab runs it right away.
For every album it finds Pitchfork's review (any version of the album: the original review, a reissue review or a
Sunday Review; any review Pitchfork wrote of the album is kept and shown with that album), with its score and the year it was published, and saves them to weekly/pitchfork.json. The album
page shows an orange PITCHFORK button that links to the review.

Where it looks (Dec 2, 2026: the artist pages first):
  0. the artist's Pitchfork page, which lists every review Pitchfork has of the artist (older and reissue reviews too), then
  1. the album's Wikipedia article (its ratings box usually cites Pitchfork's review), then
  2. Pitchfork's usual review address (pitchfork.com/reviews/albums/artist-title/), checked against the page.
The score and date are read from the review page itself; if Pitchfork can't be reached, Wikipedia's score is used.
Albums without a review are checked again after RETRY_DAYS days; found reviews are kept.
"""
import datetime as dt, json, os, re, sys, time, unicodedata, urllib.error, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "weekly", "pitchfork.json")
UA = "TheCollection/1.0 (personal record collection site; https://mrjonessf.com/music)"
RETRY_DAYS = 30
OLD_RETRY_DAYS = 180       # Discography albums older than 12 years without a review: checked again only twice a year
MAX_MINUTES = 50          # stop in time to save; the next run carries on
TODAY = dt.date.today()
START = time.time()
PF_URL = re.compile(r"https?://(?:www\.)?pitchfork(?:media)?\.com/reviews/albums/[A-Za-z0-9_\-/]+", re.I)


def get(url, tries=3):
    for n in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en"})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.status, r.read().decode("utf-8", "replace"), r.geturl()
        except urllib.error.HTTPError as e:
            if e.code in (404, 410):
                return e.code, "", url
            if e.code == 429 or e.code >= 500:
                time.sleep(10 * (n + 1)); continue
            return e.code, "", url
        except Exception:
            time.sleep(5)
    return 0, "", url


def slug(s):
    s = unicodedata.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"&", " and ", s)
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def words(s):
    s = unicodedata.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode().lower()
    return [w for w in re.findall(r"[a-z0-9]+", re.sub(r"\(.*?\)|\[.*?\]", " ", s)) if w not in ("the", "a", "an", "and")]


def clean_url(u):
    u = u.split("?")[0].replace("pitchforkmedia.com", "pitchfork.com").replace("http://", "https://")
    u = re.sub(r"https://pitchfork", "https://pitchfork", u)
    return u.rstrip("/") + "/"


# ------------------------------------------------------------------ Wikipedia
def wiki_title(url):
    m = re.search(r"/wiki/(.+)$", url or "")
    return urllib.parse.unquote(m.group(1)).replace("_", " ") if m else ""


def wiki_candidates(artist, title):
    """Wikipedia articles that look like this album (for albums with no Wikipedia link of their own)."""
    st, body, _ = get("https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode(
        {"action": "query", "list": "search", "srsearch": f'"{title}" {artist} album', "srlimit": 6, "format": "json"}))
    if st != 200:
        return []
    try:
        hits = json.loads(body)["query"]["search"]
    except Exception:
        return []
    want = words(title)
    return ["https://en.wikipedia.org/wiki/" + urllib.parse.quote(h["title"].replace(" ", "_"))
            for h in hits if words(re.sub(r"\s*\(.*?\)$", "", h["title"])) == want][:2]


def from_wikipedia(wiki, artist=None):
    """(review url, score from Wikipedia, year from the citation) or None."""
    t = wiki_title(wiki)
    if not t:
        return None
    st, body, _ = get("https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode(
        {"action": "parse", "page": t, "prop": "wikitext", "format": "json", "redirects": 1, "formatversion": 2}))
    if st != 200:
        return None
    try:
        text = json.loads(body)["parse"]["wikitext"]
    except Exception:
        return None
    if artist:   # found by searching: make sure it's this artist's album (the infobox names the artist)
        box = re.search(r"\|\s*artist\s*=\s*([^\n]*)", text, re.I)
        named_artist = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", box.group(1) if box else text[:1500])   # [[Link|Name]] -> Name
        want, have = set(words(artist)), set(words(named_artist))
        if not want or not want <= have:
            return None
    named = {m.group(1).strip().strip('"'): m.group(2) for m in re.finditer(r'<ref\s+name\s*=\s*"?([^">/]+)"?\s*>(.*?)</ref>', text, re.S | re.I)}
    score, url, year = None, None, None
    # the ratings box: "| rev4 = [[Pitchfork (website)|Pitchfork]]" then "| rev4score = {{Rating|8.7|10}}<ref ...>"
    for m in re.finditer(r"\|\s*rev(\d+)\s*=\s*([^\n]*)", text, re.I):
        if "pitchfork" not in re.split(r"\|\s*rev\d", m.group(2))[0].lower():
            continue
        sm = re.search(r"\|\s*rev" + m.group(1) + r"\s*score\s*=\s*(.*)", text, re.I)
        if sm:
            line = sm.group(1)
            r = re.search(r"\{\{\s*rating\s*\|\s*([\d.]+)\s*\|\s*10\s*\}\}", line, re.I) or re.search(r"([\d.]+)\s*/\s*10\b", line)
            if r:
                try:
                    score = float(r.group(1))
                except ValueError:
                    pass
            ref = re.search(r"<ref[^>/]*>(.*?)</ref>", line, re.S | re.I)
            refname = re.search(r'<ref\s+name\s*=\s*"?([^">/]+)"?\s*/>', line, re.I)
            cite = ref.group(1) if ref else named.get(refname.group(1).strip(), "") if refname else ""
            u = PF_URL.search(cite)
            if u:
                url = u.group(0)
                d = re.search(r"\|\s*date\s*=\s*[^|}]*?(\d{4})", cite)
                year = int(d.group(1)) if d else None
        break
    if not url:   # no ratings box: any Pitchfork album review cited in the article
        u = PF_URL.search(text)
        if u:
            url = u.group(0)
    return (clean_url(url), score, year) if url else None


# ------------------------------------------------------------------ Pitchfork
def real_score(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return False
    return 0 <= f <= 10 and abs(f * 10 - round(f * 10)) < 1e-6 and re.fullmatch(r"\d{1,2}(\.\d0*)?", str(v).strip()) is not None


def read_review(url):
    """(score, year, page title) from the review page, or None if it can't be read."""
    st, body, final = get(url)
    if st != 200 or not body:
        return None
    score = year = None
    strong = False   # True when the page states it as the review's rating (most trusted)
    # Pitchfork scores are 0-10 with one decimal (8.7, 10.0); other numbers on the page (like "score":0.0677) are something else
    for pat in (r'"ratingValue"\s*:\s*"?([\d.]+)', r'"rating"\s*:\s*"?([\d.]+)', r'"score"\s*:\s*"?([\d.]+)', r'class="[^"]*Rating[^"]*"[^>]*>\s*([\d.]+)\s*<'):
        for m in re.finditer(pat, body):
            if real_score(m.group(1)):
                score = float(m.group(1)); strong = pat.startswith('"ratingValue'); break
        if score is not None:
            break
    m = re.search(r'"datePublished"\s*:\s*"(\d{4})', body) or re.search(r'"pubDate"\s*:\s*"(\d{4})', body) or re.search(r'<time[^>]*datetime="(\d{4})', body)
    if m:
        year = int(m.group(1))
    t = re.search(r"<title>(.*?)</title>", body, re.S)
    return score, year, (t.group(1) if t else ""), clean_url(final), strong


def review_fits(r, url, artist, title):
    """Is this review about this artist's album? (Wikipedia articles also cite reviews of covers and box sets.)
    Returns (fits, several): several = the review covers more than one album, so its first score may belong to another."""
    page = (r[2] if r else "") or urllib.parse.unquote(url.rstrip("/").rsplit("/", 1)[-1]).replace("-", " ")
    page = re.sub(r"\s*(album review|\| pitchfork).*$", "", page, flags=re.I)
    pw = set(words(page))
    aw, tw = [w for w in words(artist) if len(w) > 1][:2], set(words(re.sub(r"\s*[\(\[].*?[\)\]]", "", title)))
    fits = bool(tw) and tw <= pw and (not aw or set(aw) <= pw or not r)   # the album's name, and the artist when the page title is known
    several = page.count("/") >= 1 or len(re.findall(r"edition|reissue|box", page, re.I)) > 1
    return fits, several


def pick_score(fits, several, r, wscore):
    """The review's own rating; Wikipedia's score when the review covers several albums (its first score may be another album's)."""
    if not fits:
        return None
    if r and r[4] and not several:
        return r[0]
    if wscore is not None:
        return wscore
    return r[0] if r and not several else None


REISSUE_SLUGS = ["deluxe-edition", "reissue", "remastered", "expanded-edition", "anniversary-edition"]


def guess(artist, title, reissues=False):
    """Pitchfork's usual review address for an album, if the page there is that album.
    reissues=True also tries the usual addresses of a reissue review (artist-title-deluxe-edition/ and so on):
    any Pitchfork review of the album counts, of the original release or of a reissue."""
    plain = re.sub(r"\s*[\(\[].*?[\)\]]", "", title)
    tries = list(dict.fromkeys([title, plain]))
    if reissues:
        tries += [f"{plain} {s.replace('-', ' ')}" for s in REISSUE_SLUGS]
    for n, t in enumerate(tries):
        url = f"https://pitchfork.com/reviews/albums/{slug(artist)}-{slug(t)}/"
        if n:
            time.sleep(0.5)
        r = read_review(url)
        if r and r[0] is not None:
            page = set(words(r[2]))
            if set(words(plain)) <= page and set(words(artist)[:2]) <= page:
                return r[3], r
    return None


def key(s):   # the same as the site's titleKey()
    s = unicodedata.normalize("NFD", str(s or "").lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "", re.sub(r"^the\s+", "", s))


CONCERT = re.compile(r"^\d{4}[-\u2010\u2011]\d{2}[-\u2010\u2011]\d{2}|\b\d{1,2}[-\u2010./]\d{1,2}[-\u2010./]\d{2,4}\b|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? \d{1,2},? \d{4}|radio (session|concert)|on the air|\bvol\.? ?\d", re.I)


YEAR = {}   # New Releases album -> its release year


def nr_targets(albums):
    """(artist, title, key) of the albums not in the collection that the site lists: New Releases and every Discography row.
    Order: the last 12 years first (newest first), then 1995-2014, then older albums (Nov 30, 2026: Discography rows of every
    year, not just the last 12, so older albums get their Pitchfork reviews too, such as Sunday Reviews and reissue reviews)."""
    artists = json.load(open(os.path.join(ROOT, "data", "artists.json")))
    try:
        newrel = json.load(open(os.path.join(ROOT, "weekly", "new_releases.json")))
    except Exception:
        newrel = {}
    name = lambda k: (artists.get(k) or {}).get("name") or k
    owned = {(key(a.get("artist")), key(a["title"])) for a in albums} | {(key(name(a.get("artistKey", ""))), key(a["title"])) for a in albums}
    first = TODAY.year - 11
    rows = []
    for k, art in artists.items():
        for s in art.get("studio_albums") or []:
            if int(s.get("year") or 0) and s.get("type") not in ("EP", "Compilation", "Remixes"):
                rows.append((int(s["year"]), name(k), s["title"]))
    for k, lst in (newrel.get("albums") or {}).items():
        for r in lst:
            if int(r.get("year") or 0) >= first and not r.get("archival") and (not r.get("live") or (r.get("vinyl") and not CONCERT.search(r["title"]))):
                rows.append((int(r["year"]), name(k), r["title"]))
    out, seen = [], set()
    era = lambda y: 0 if y >= first else (1 if y >= 1995 else 2)
    for y, artist, title in sorted(rows, key=lambda r: (era(r[0]), -r[0], r[1], r[2])):
        k = key(artist) + "|" + key(title)
        if k not in seen and (key(artist), key(title)) not in owned and "various" not in artist.lower():
            seen.add(k); out.append((artist, title, k)); YEAR[k] = y
    return out


EDITION_SQ = re.compile(r"\d+(st|nd|rd|th)(?!e)|\d+|the|super|deluxe|expanded|edition|anniversary|remaster(ed)?|reissue|boxset|box|set")


def review_names(k, url):
    """Does this review's address name the album k (artist|title, as key())? Some earlier reissue matches were other albums."""
    if re.search(r"best-of|greatest-hits", url):
        return False
    artist, title = k.split("|", 1)
    rest = key(urllib.parse.unquote(url.rstrip("/").rsplit("/", 1)[-1]).replace("-", " ")).replace(artist, "", 1)
    if title != artist:
        return title in rest
    return EDITION_SQ.sub("", rest) == ""   # a self-titled album: nothing but edition words left


# ------------------------------------------------------------------ Pitchfork artist pages (Dec 2, 2026)
# Every review Pitchfork has of an artist is listed on its artist page (pitchfork.com/artists/3512-radiohead/?page=2 ...).
# Reading those lists finds reviews that Wikipedia and the usual address miss: older reviews (pitchfork.com/reviews/albums/
# 6656-kid-a/), Wikipedia articles that cite Pitchfork's old pitchforkmedia.com address, and reissue reviews
# ("Kid A: Special Collectors Edition" goes with Kid A). Artist pages and reviews already read are remembered.
ART_MINUTES = 38          # time for the artist pages each run; the rest of the hour goes to the album-by-album lookups below
ART_RECHECK_DAYS = 28     # an artist's review list is read again after this many days (new reviews)
ART_MISSING_DAYS = 120    # an artist Pitchfork has no page for is looked for again after this many days
EDITION_WORDS = {"special", "collector", "collectors", "collector's", "edition", "deluxe", "expanded", "remaster", "remastered",
                 "anniversary", "reissue", "super", "box", "set", "boxset", "legacy", "cd", "disc", "lp", "vinyl", "version",
                 "bonus", "tracks", "year", "years", "the", "and", "&", "of", "re-issue", "mono", "stereo", "mix", "remix",
                 "remixed", "white", "album", "collector’s"}


TAIL_WORDS = {"special", "collector", "collectors", "collector's", "collector’s", "edition", "deluxe", "expanded", "remaster",
              "remastered", "reissue", "anniversary", "legacy", "super"}


def unjs(s):
    """A JSON string from the page's data (with its escapes) as plain text."""
    try:
        s = json.loads('"' + s + '"')
    except Exception:
        pass
    return html_unescape(s).replace("*", "").strip()


def html_unescape(s):
    import html
    return html.unescape(s)


def edition_only(s):
    w = re.findall(r"[a-z0-9'&]+", s.lower())
    return bool(w) and all(x in EDITION_WORDS or re.fullmatch(r"\d+(st|nd|rd|th)?", x) for x in w)


def base_title(t):
    """The title without a bracketed edition note ("Rumours (Super Deluxe Edition)" -> "Rumours"); other brackets stay
    ("Dance Fever (Live At Madison Square Garden)" is a different album from Dance Fever)."""
    m = re.match(r"^(.*?)\s*[\(\[]([^\)\]]*)[\)\]]\s*$", t or "")
    return m.group(1) if m and edition_only(m.group(2)) else (t or "")


def hed_names(hed):
    """The album names a review is about, from its headline: [(name key, exact)]. "Kid A: Special Collectors Edition"
    -> kida (not exact), "In Rainbows [CD 2]" -> inrainbows (not exact); "Hail to the Thief (Live Recordings 2003-2009)" stays
    a different album. A headline with " / " reviews several albums."""
    out = []
    for part in [p.strip() for p in hed.split(" / ") if p.strip()]:
        out.append((key(part), True))
        base = part
        for _ in range(3):
            m = re.match(r"^(.*?)\s*[\(\[]([^\)\]]*)[\)\]]\s*$", base) or re.match(r"^(.*?)\s*:\s*(.+)$", base)
            if not m or not edition_only(m.group(2)):
                break
            base = m.group(1)
        w = base.split()
        while len(w) > 1 and w[-1].lower().strip("()[]") in TAIL_WORDS:   # "Kid A Special Collectors Edition"
            w.pop()
        base = " ".join(w)
        if key(base) != key(part):
            out.append((key(base), False))
    return out


def pf_artist_page(artist):
    """(Pitchfork's page for this artist, like /artists/3512-radiohead/, or '';
        the artist's reviews found in Pitchfork's search results [(url, headline, artist named)]), or None if Pitchfork didn't answer.
    Dec 2: names are compared without punctuation (R.E.M. -> /artists/3556-rem/, AC/DC -> /artists/22438-acdc/); for an artist
    with no Pitchfork page in the search results (Amyl and the Sniffers, SAULT, Dire Straits) the reviews listed in the search
    results are used; names with + or / are also searched with them as words (Florence + the Machine)."""
    queries = list(dict.fromkeys([artist, re.sub(r"\s+", " ", re.sub(r"[^\w']+", " ", artist.replace("+", " and ").replace("&", " and "))).strip()]))
    wkey = lambda x: "".join(words(x))   # without punctuation, "the" or "and": Florence + the Machine = florence-and-the-machine
    want = {wkey(artist)}
    page, found, answered = "", [], False
    for q in queries:
        st, body, _ = get("https://pitchfork.com/search/?" + urllib.parse.urlencode({"query": q}))
        if st != 200:
            continue
        answered = True
        body = body.replace("\\u002F", "/")
        for m in re.finditer(r"/artists/(\d+)-([a-z0-9\-]+)/", body):
            if wkey(m.group(2).replace("-", " ")) in want:
                page = f"/artists/{m.group(1)}-{m.group(2)}/"; break
        if page:
            break
        for m in LIST_ITEM.finditer(body):
            if wkey(unjs(m.group(2))) in want:
                u = "https://pitchfork.com/" + m.group(3).rstrip("/") + "/"
                if u not in [f[0] for f in found]:
                    found.append([u, unjs(m.group(1)), unjs(m.group(2))])
        time.sleep(0.4)
    return (page, found) if answered else None


LIST_ITEM = re.compile(r'"source":\{"hed":"((?:[^"\\]|\\.)*)"[\s\S]{0,700}?"subHed":\{"name":"((?:[^"\\]|\\.)*)","url":"/?(reviews/albums/[^"]+)"')


def pf_artist_reviews(page):
    """[(review url, headline, artist named)] from every page of the artist's Pitchfork list, or None if it can't be read."""
    out, seen = [], set()
    for n in range(1, 40):
        st, body, _ = get("https://pitchfork.com" + page + (f"?page={n}" if n > 1 else ""))
        if st != 200:
            return out if n > 1 else None
        body = body.replace("\\u002F", "/")
        new = 0
        for m in LIST_ITEM.finditer(body):
            u = "https://pitchfork.com/" + m.group(3).rstrip("/") + "/"
            if u not in seen:
                seen.add(u); new += 1
                out.append([u, unjs(m.group(1)), unjs(m.group(2))])
        if not new:
            break
        time.sleep(0.4)
    return out


def pf_review_scores(url):
    """{"a": [[album headline, score], ...], "y": year published} from a review page, or None."""
    st, body, _ = get(url)
    if st != 200 or not body:
        return None
    body = body.replace("\\u002F", "/")
    albums = []
    for chunk in body.split('"albumId":')[1:]:   # one chunk per album the review covers; its score is in its own chunk
        h = re.match(r'"[^"]*","dangerousHed":"((?:[^"\\]|\\.)*)"', chunk)
        sc = re.search(r'"musicRating":\{[^}]*?"score":([\d.]+)', chunk[:3000])
        if h and sc and real_score(sc.group(1)):
            a = [unjs(h.group(1)), float(sc.group(1))]
            if a not in albums:
                albums.append(a)
    if not albums:   # an older page layout: the review's one rating
        r = read_review(url)
        if not r or r[0] is None:
            return None
        hed = re.sub(r"\s*(album review|\| pitchfork).*$", "", r[2] or "", flags=re.I)
        hed = hed.split(":", 1)[1] if ":" in hed else hed
        albums = [[html_unescape(hed).strip(), float(r[0])]]
        year = r[1]
    else:
        m = re.search(r'"datePublished":"(\d{4})', body) or re.search(r'"pubDate":"(\d{4})', body)
        year = int(m.group(1)) if m else None
    return {"a": albums, "y": year}


def artist_index(data, albums, targets):
    """Find reviews on the artists' Pitchfork pages for the albums in the collection (found) and the Discography and New
    Releases albums (nr) that don't have one yet."""
    t0 = time.time()
    found, nr = data["found"], data["nr"]
    pfa, pfr = data.setdefault("pfa", {}), data.setdefault("pfr", {})
    if data.get("pfa_v") == 2:   # Dec 3: a live or other bracketed album ("Dance Fever (Live At Madison Square Garden)") had been given
        bt = {a["id"]: a.get("title", "") for a in albums}   # the studio album's review: take those back (looked up again below)
        for i in [i for i, v in found.items() if i in bt and v.get("u") in pfr]:
            names = {nk for h, _ in pfr[found[i]["u"]]["a"] for nk, _ in hed_names(h)}
            if not names & {key(bt[i]), key(base_title(bt[i]))}:
                del found[i]
        data["pfa_v"] = 3
    if data.get("pfa_v") not in (2, 3):   # Dec 2: artists whose page wasn't found the first time are looked for again (better name matching)
        for k in [k for k, v in pfa.items() if not v.get("p")]:
            del pfa[k]
        data["pfa_v"] = 3
    # what each artist needs: album name key -> where a review goes
    want = {}
    for a in albums:
        if "various" in (a.get("artist") or "").lower():
            continue
        ak = key(a.get("artist"))
        t = base_title(a.get("title", ""))
        want.setdefault(ak, {"name": a.get("artist"), "n": 0, "t": {}})
        want[ak]["n"] += 1
        if a["id"] not in found:
            want[ak]["t"].setdefault(key(t), []).append(("found", a["id"]))
            want[ak]["t"].setdefault(key(a.get("title", "")), []).append(("found", a["id"]))
    for artist, title, k in targets:
        if k in nr:
            continue
        ak = key(artist)
        want.setdefault(ak, {"name": artist, "n": 0, "t": {}})
        want[ak]["t"].setdefault(key(base_title(title)), []).append(("nr", k))
    todo = [ak for ak in sorted(want, key=lambda k: -want[k]["n"]) if want[ak]["t"]]
    recheck = (TODAY - dt.timedelta(days=ART_RECHECK_DAYS)).isoformat()
    remiss = (TODAY - dt.timedelta(days=ART_MISSING_DAYS)).isoformat()
    n_art = n_rev = n_hit = 0
    for ak in todo:
        if time.time() - t0 > ART_MINUTES * 60 or time.time() - START > MAX_MINUTES * 60:
            print("Artist pages: out of time for this run; the next run carries on."); break
        info = pfa.get(ak) or {}
        fresh = info.get("d", "") > (recheck if info.get("p") else remiss)
        if not fresh:
            if info.get("p"):
                page, from_search = info["p"], []
            else:
                got = pf_artist_page(want[ak]["name"])
                time.sleep(0.4)
                if got is None:
                    continue   # Pitchfork didn't answer: try next run
                page, from_search = got
            rv = pf_artist_reviews(page) if page else from_search
            if rv is None:
                continue
            info = {"p": page, "d": TODAY.isoformat(), "rv": rv}
            pfa[ak] = info; n_art += 1
        for u, hed, who in info.get("rv") or []:
            names = hed_names(hed)
            if not any(nk in want[ak]["t"] for nk, _ in names):
                continue
            if u not in pfr:
                got = pf_review_scores(u)
                time.sleep(0.4)
                if not got:
                    continue
                pfr[u] = got; n_rev += 1
            rev = pfr[u]
            for album_hed, score in rev["a"]:
                for nk, exact in hed_names(album_hed):
                    for where, ident in want[ak]["t"].get(nk, []):
                        box = found if where == "found" else nr
                        old = box.get(ident)
                        # an exact review of the album beats an edition's; among equals the original (earliest) review
                        better = old is None or (old.get("_x") is False and exact) or (old.get("_x") == exact and old.get("_ai") and (rev.get("y") or 9999) < (old.get("y") or 9999))
                        if better:
                            box[ident] = {"u": u, "s": score, "y": rev.get("y"), "_x": exact, "_ai": 1}
                            if old is None:
                                n_hit += 1
    for box in (found, nr):   # keep only what the site uses
        for v in box.values():
            v.pop("_x", None); v.pop("_ai", None)
    print(f"Artist pages: {n_art} read, {n_rev} reviews read, {n_hit} reviews added to albums.")


def main():
    albums = json.load(open(os.path.join(ROOT, "data", "albums.json")))
    try:
        data = json.load(open(OUT))
    except Exception:
        data = {}
    found, tried = data.setdefault("found", {}), data.setdefault("tried", {})
    if data.get("check") != 2:   # Nov 20: reviews of covers / box sets were being matched; check every found review again
        for k in list(found): tried.pop(k, None)
        found.clear()
        for k in list(data.get("nr") or {}): (data.get("nr_tried") or {}).pop(k, None)
        (data.get("nr") or {}).clear()
        data["check"] = 2
    for k in [k for k, v in found.items() if not real_score(v.get("s"))]:   # a wrong number was read as the score (first run): look again
        del found[k]; tried.pop(k, None)
    data.setdefault("nr", {})
    artist_index(data, albums, nr_targets(albums))   # Pitchfork's artist pages first: they find most reviews in the fewest requests
    old = (TODAY - dt.timedelta(days=RETRY_DAYS)).isoformat()
    rv_tried = data.setdefault("rv_tried", {})   # albums already checked at the usual reissue-review addresses
    todo = [a for a in albums if a["id"] not in found and tried.get(a["id"], "") <= old]
    print(f"{len(albums)} albums, {len(found)} reviews already found, {len(todo)} to look up.")
    n_new = 0
    for i, a in enumerate(todo, 1):
        if time.time() - START > MAX_MINUTES * 60:
            print("Out of time for this run; the next run carries on."); break
        artist, title = a.get("artist", ""), a.get("title", "")
        hit = None
        w = from_wikipedia(a.get("wiki")) if a.get("wiki") else None
        time.sleep(0.5)
        if w:
            url, wscore, wyear = w
            r = read_review(url)
            time.sleep(1)
            fits, several = review_fits(r, url, artist, title)
            # the page's own rating first (unless the review covers several albums), then Wikipedia's score
            score = pick_score(fits, several, r, wscore)
            year = (r[1] if r and r[1] else None) or wyear
            if fits and real_score(score):
                hit = {"u": r[3] if r else url, "s": float(score), "y": year}
        if not hit and "various" not in artist.lower():
            g = guess(artist, title, reissues=a["id"] not in rv_tried)   # reissue-review addresses: the first time only
            rv_tried[a["id"]] = 1
            time.sleep(1)
            if g:
                hit = {"u": g[0], "s": g[1][0], "y": g[1][1]}
        if hit:
            found[a["id"]] = hit; n_new += 1
            print(f"  [{i}/{len(todo)}] {artist} - {title}: {hit['s']} ({hit['y']})")
        tried[a["id"]] = TODAY.isoformat()
    # New Releases (the site's last 12 years) by artists in the collection, owned or not: Pitchfork's usual review address
    nr, nr_tried = data.setdefault("nr", {}), data.setdefault("nr_tried", {})
    for k in [k for k, v in nr.items() if not real_score(v.get("s"))]:
        del nr[k]; nr_tried.pop(k, None)
    if data.get("nr_method") != "wikipedia":   # Wikipedia was added for these (Nov 17): look again at the ones not found yet
        nr_tried.clear(); data["nr_method"] = "wikipedia"
    targets = nr_targets(albums)
    # a review from years before the album came out is of a different (older) album: drop it
    early = lambda k, h: h.get("y") and YEAR.get(k) and int(h["y"]) < YEAR[k] - 1
    for k in [k for k, v in nr.items() if early(k, v)]:
        del nr[k]
    # albums from the last 12 years are looked at again after RETRY_DAYS; older ones (rarely newly reviewed) after OLD_RETRY_DAYS
    old_long = (TODAY - dt.timedelta(days=OLD_RETRY_DAYS)).isoformat()
    recent = TODAY.year - 11
    todo_nr = [t for t in targets if t[2] not in nr and nr_tried.get(t[2], "") <= (old if YEAR.get(t[2], 0) >= recent else old_long)]
    print(f"New Releases and Discography: {len(nr)} reviews already found, {len(todo_nr)} to look up.")
    n_nr = 0
    for i, (artist, title, k) in enumerate(todo_nr, 1):
        hit = None
        if time.time() - START > MAX_MINUTES * 60:
            print("Out of time for this run; the next run carries on."); break
        hit = None
        for w in wiki_candidates(artist, title):   # Wikipedia first (it also knows Pitchfork's older review addresses)
            time.sleep(0.5)
            got = from_wikipedia(w, artist)
            if got:
                url, wscore, wyear = got
                r = read_review(url)
                time.sleep(1)
                fits, several = review_fits(r, url, artist, title)
                score = pick_score(fits, several, r, wscore)
                if fits and real_score(score):
                    hit = {"u": r[3] if r else url, "s": float(score), "y": (r[1] if r and r[1] else None) or wyear}
                break
        if not hit:
            g = guess(artist, title, reissues=k not in rv_tried)
            rv_tried[k] = 1
            time.sleep(1)
            if g and real_score(g[1][0]):
                hit = {"u": g[0], "s": g[1][0], "y": g[1][1]}
        if hit and early(k, hit):
            hit = None
        if hit:
            nr[k] = hit; n_nr += 1
            print(f"  NR [{i}/{len(todo_nr)}] {artist} - {title}: {hit['s']} ({hit['y']})")
        nr_tried[k] = TODAY.isoformat()
    print(f"New Releases: found {n_nr} new reviews; {len(nr)} in all.")
    # Nov 28, 2026: the Reissues lists are gone, but their reviews are kept: any Pitchfork review of an album (original
    # release or reissue) goes with that album wherever the site shows it (album page, Discography row, New Releases)
    for k, v in (data.pop("ri", None) or {}).items():
        if "|" in k and real_score(v.get("s")) and review_names(k, v.get("u", "")):
            nr.setdefault(k, v)
    data.pop("ri_tried", None)
    by_name = {}
    for a in albums:
        for t in dict.fromkeys([a.get("title", ""), base_title(a.get("title", ""))]):
            by_name.setdefault(key(a.get("artist")) + "|" + key(t), a["id"])
    n_att = 0
    for k, v in nr.items():   # a review found for the album under its name (New Releases, Discography, a reissue) also goes on your copy's page
        aid = by_name.get(k)
        if aid and aid not in found and real_score(v.get("s")):
            found[aid] = v; n_att += 1
    if n_att:
        print(f"Added {n_att} reviews to albums you own from the reviews found by name.")
    data["updated"] = TODAY.isoformat()
    with open(OUT + ".tmp", "w") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
    os.replace(OUT + ".tmp", OUT)
    print(f"Found {n_new} new reviews; {len(found)} albums have a Pitchfork review.")


if __name__ == "__main__":
    main()
