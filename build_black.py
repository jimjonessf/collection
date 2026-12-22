"""Builds collection.js (the BLACK version, live on mrjonessf.com/music) from classic.js (the original white version).

Both versions read the same data files (albums, ratings, song ratings, concerts...), so collection updates show on both.
Code changes: edit classic.js (shared site code), black.css (black look) or black_extras.js (black home-page extras),
then run:   python3 build_black.py
Test pages: index.html = black (live) version, classic.html = white version.
To switch the live site back to white: change the Squarespace code block's script from collection.js to classic.js.
"""
import os, json
root = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(root, 'classic.js'), encoding='utf-8').read()
i = s.find('.chip.nchip{')
j = i
while True:
    j = s.rfind('"', 0, j)
    if s[j-1] != '\\': break
k = i
while True:
    k = s.find('"', k+1)
    if s[k-1] != '\\': break
seg = s[j:k]
seg = seg.replace('[aria-pressed=\\"false\\"]', '[data-b2-never]')          # no white "unlit" buttons: every button stays lit
seg = seg.replace('.chip:not(.nchip)[aria-pressed=\\"true\\"]', '.chip:not(.nchip)[aria-pressed]')
seg = seg.replace('.live-sort button[aria-pressed=true]', '.live-sort button[aria-pressed]')   # sort buttons on LIVE / TOP SONGS stay lit
seg = seg.replace('.btn.btn:not(:hover)', '.btn.btn[data-b2-never]')   # Spotify / YouTube buttons stay lit
out = s[:j] + seg + s[k:]
out = out.replace('/* The Collection - embed', '/* BLACK VERSION (the live site). Generated from classic.js by build_black.py: make code changes in classic.js, black.css or black_extras.js, then run python3 build_black.py. The Collection - embed', 1)
assert out.startswith('/* BLACK VERSION')
out = out.replace('const WALL_MIN = 70;', 'const WALL_MIN = 1;   /* B2: Shelf View shows the shelf for any number of albums */')
assert 'WALL_MIN = 1' in out

# B2: genre signs stay as their small neon pictures (no switch to word signs); the chosen one is lit, the rest dim
a = 'return ch   // once a sign is chosen'
i = out.find(a); assert i > 0
j = out.find(': `<button class="chip nchip blue mini ${cls}"', i); assert j > 0
k = out.find('`; };', j)
mini = out[j+2:k+1]
mini = mini.replace('aria-pressed="${!ch}"', 'aria-pressed="${!ch || g === ch}"').replace("${n ? '' : ' disabled'}", "${n || g === ch ? '' : ' disabled'}")
out = out[:i] + 'return ' + mini + out[k+1:]
# B2: no "Naked" album-cover button
b = "COVER_ART.filter(c => c[0] !== 'naked' || isOpen('cover') || state.cover.includes('naked'))"
assert b in out; out = out.replace(b, "COVER_ART.filter(c => c[0] !== 'naked')")
# B2: New Releases newest year first
c = "state.newyr.includes(String(y))).map(y=>{ const n=ALBUMS.filter(a=>+a.year===y)"
assert c in out; out = out.replace(c, "state.newyr.includes(String(y))).reverse().map(y=>{ const n=ALBUMS.filter(a=>+a.year===y)")

# B2: no Vinyl / CD label under the album covers
d = "${a.edition==='Reissue'&&a.reissue?` · ${a.reissue} Reissue`:''} · ${mediaLabel(a)}</span>"
assert out.count(d) == 1; out = out.replace(d, "</span>")   # B2: original release year only (no reissue year)

# B2: genres that have a neon picture are not repeated in the word list below the pictures
e = "const list = genreList(genres).filter(([g]) => g !== signChosen());"
assert out.count(e) == 1; out = out.replace(e, "const list = genreList(genres).filter(([g]) => !GENRE_SIGNS.some(x => x[0] === g));")

# B2: no "Every album I've rated 5 stars" line on the Top 100 page
f = '''<div class="label">Every album I've rated 5 stars · ${num(list.length)} albums</div>'''
assert out.count(f) == 1; out = out.replace(f, '')


# B2: album page facts: a "Pressing" line under Released (Original / 2016 Reissue) instead of the grey "This copy" note
g = "${a.edition==='Reissue'&&a.reissue?`<span style=\"display:block;color:var(--muted)\">This copy: ${a.reissue} Reissue</span>`:''}</dd>`:''}"
assert out.count(g) == 1
out = out.replace(g, "</dd>`:''}\n          ${a.edition==='Reissue'?`<dt>Pressing</dt><dd>${a.reissue?esc(a.reissue)+' ':''}Reissue</dd>`:a.edition==='Original'?`<dt>Pressing</dt><dd>Original</dd>`:''}")
h = "${copies.some(c => /Reissue/.test(c))?`<span style=\"display:block;color:var(--muted)\">These copies: ${esc(copies.join(' & '))}</span>`:''}</dd>`:''}"
assert out.count(h) == 1
out = out.replace(h, "</dd>`:''}\n    ${copies.length?`<dt>Pressing</dt><dd>${esc(copies.map(c => c.replace('Original pressing','Original')).join(' & '))}</dd>`:''}")


# B2: a filter click never rebuilds the filter column (no blink): every row's buttons relight in place, then only the album grid redraws
i1 = "if (k === 'cover' || k === 'genre' || (!isOpen(k) && k !== 'format')) return renderShelf();"
assert out.count(i1) == 1
out = out.replace(i1, "if (!isOpen(k) && k !== 'format') return renderShelf();   /* B2: Genre and Album Cover relight in place too */")
i2 = "group.classList.toggle('picked', state[k].length > 0);   // the row's other boxes become signs that are off\n    group.querySelectorAll('.chip[data-v]').forEach(c => c.setAttribute('aria-pressed', c.dataset.v ? state[k].includes(c.dataset.v) : !state[k].length));"
assert out.count(i2) == 1, out.count(i2)
out = out.replace(i2, """if (k !== 'genre' && k !== 'cover') group.classList.toggle('picked', state[k].length > 0);
    const ch = signChosen();
    group.querySelectorAll('.chip[data-v]').forEach(c => { const cv = c.dataset.v; let on = cv ? state[k].includes(cv) : !state[k].length;
      if (cv && k === 'genre' && c.classList.contains('mini')) { const n = +((c.title.match(/· (\\d+) albums/) || [])[1] || 0); on = !ch || cv === ch; c.disabled = !n && cv !== ch; }
      if (cv && k === 'cover') on = state.cover.includes(cv) || !state.cover.length;
      c.setAttribute('aria-pressed', on); });""")

# the black theme and the home-page extras, appended to the same file so the Squarespace code block needs nothing else
css = open(os.path.join(root, 'black.css'), encoding='utf-8').read()
extras = open(os.path.join(root, 'black_extras.js'), encoding='utf-8').read()
assert '__BLACK_CSS__' in extras
out = out.rstrip() + '\n\n' + extras.replace('__BLACK_CSS__', json.dumps(css).replace('</', '<\\/'))
# the shelf on the home page starts hidden in this version (SHELF VIEW shows it), so it isn't built until then
out = out.replace('\n(function ()', '\nwindow.__COLLECTION_SHELF = false;\nwindow.__COLLECTION_DARK = true;\n(function ()', 1)
assert 'window.__COLLECTION_SHELF = false;' in out
open(os.path.join(root, 'collection.js'), 'w', encoding='utf-8').write(out)
print('collection.js (black) built from classic.js:', len(out), 'bytes')
