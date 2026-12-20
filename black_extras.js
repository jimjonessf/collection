/* Black version extras (from black_extras.js, added by build_black.py): the black theme, the filter column on the left of the
   home page, Filters / CLEAR ALL / SHOW FILTERS, EXPAND / CONTRACT per section, Shelf View, and the wheel and scroll handling. */
(async () => {
  const css = __BLACK_CSS__;   // filled in from black.css by build_black.py
  const R = await new Promise(res => { const t = () => window.__COLLECTION_ROOT ? res(window.__COLLECTION_ROOT) : setTimeout(t, 10); t(); });
  const st = document.createElement('style'); st.id = 'b2-theme'; st.textContent = css; R.appendChild(st);
  // the black reaches every edge of the embed, whatever colour the page around it is (the Squarespace page is white)
  R.host.style.background = '#0a0a0b'; R.host.style.color = '#f3f0ea';
  let shelfOn = false;
  let filtersOpen = false;   // phones and tablets: the filter list folds away under the Filters bar until SHOW is tapped
  const expanded = new Set();
  const openRows = new Set();
  const reopened = {};

  const dress = () => {
    const wrap = R.querySelector('.wrap'); if (!wrap) return;
    wrap.classList.toggle('b2-shelf-on', shelfOn);
    const filters = R.querySelector('.wrap.home .filters'); if (!filters) return;
    // open every row ("expand") once, so all the buttons show
    // (every time the site closes a row, open it again, so the buttons never reshuffle; at most a few times a second)
    filters.querySelectorAll('.row-more[aria-expanded="false"]').forEach(b => {
      const k = b.dataset.k || '', now = Date.now();
      if (!expanded.has(k) || now - (reopened[k] || 0) > 400) { expanded.add(k); reopened[k] = now; b.click(); }
    });
    // names under the icon buttons (genre, album cover)
    filters.querySelectorAll('.chips[data-kind="genre"] .rest > .chip.mini, .chips[data-kind="cover"] .rest > .chip.mini').forEach(b => {
      const nx = b.nextElementSibling;
      if (nx && nx.classList.contains('b2lab')) return;
      const name = (b.getAttribute('title') || b.getAttribute('aria-label') || '').split(/ · |:/)[0];
      const lab = document.createElement('div'); lab.className = 'b2lab'; lab.textContent = name; b.after(lab);
    });
    // genre/cover grids: a name follows each button, so put button + name in one cell
    filters.querySelectorAll('.chips[data-kind="genre"] .rest, .chips[data-kind="cover"] .rest').forEach(rest => {
      [...rest.children].forEach(el => { if (el.classList.contains('chip') && el.classList.contains('mini')) {
        const cell = document.createElement('div'); cell.className = 'b2cell'; cell.style.cssText = 'display:flex;flex-direction:column;gap:4px;min-width:0';
        const lab = el.nextElementSibling; el.before(cell); cell.append(el); if (lab && lab.classList.contains('b2lab')) cell.append(lab);
      }});
    });
    // each section shows 4 rows; a neon EXPAND / CONTRACT sign by its name opens or closes the rest (no scrolling inside a section)
    filters.querySelectorAll('.filter-row').forEach(row => {
      const chips = row.querySelector('.chips'), rest = row.querySelector('.chips .rest'); if (!chips || !rest) return;
      const kind = chips.dataset.kind || '';
      const label = row.querySelector(':scope > .label');
      let head = row.querySelector(':scope > .b2head');
      if (!head && label) { head = document.createElement('div'); head.className = 'b2head'; label.before(head); head.append(label); }
      if (!head) return;
      const open = openRows.has(kind);
      row.classList.toggle('b2-open', open);
      let btn = head.querySelector('.b2exp');
      // measure the rows: a closed section shows exactly its first 4
      const top0 = rest.getBoundingClientRect().top;
      const tops = [...new Set([...rest.children].filter(el => el.offsetParent).map(el => Math.round(el.getBoundingClientRect().top - top0 + rest.scrollTop)))].sort((x, y) => x - y);
      const cut = tops.length > 4 ? tops[4] - 3 : 0;
      rest.style.maxHeight = (!open && cut) ? cut + 'px' : '';
      const needs = tops.length > 4;
      if (!needs) { if (btn) btn.remove(); return; }
      if (!btn) {
        btn = document.createElement('button'); btn.type = 'button'; btn.className = 'b2btn blu b2exp';
        btn.addEventListener('click', () => { openRows.has(kind) ? openRows.delete(kind) : openRows.add(kind); dress(); });
        head.append(btn);
      }
      const word = open ? 'CONTRACT' : 'EXPAND';
      if (btn.textContent !== word) btn.textContent = word;
      if (btn.getAttribute('aria-expanded') !== String(open)) btn.setAttribute('aria-expanded', String(open));
      // an open section also gets a CONTRACT sign at its bottom; it closes the section and brings its name back into view
      let low = row.querySelector(':scope > .b2low');
      if (open && !low) {
        low = document.createElement('button'); low.type = 'button'; low.className = 'b2btn blu b2exp b2low'; low.textContent = 'CONTRACT'; low.setAttribute('aria-expanded', 'true');
        low.addEventListener('click', () => {
          openRows.delete(kind); dress();
          const r = head.getBoundingClientRect(), fr = filters.getBoundingClientRect();
          if (r.top < fr.top) filters.scrollTop += r.top - fr.top - 12;
        });
        row.append(low);
      } else if (!open && low) low.remove();
    });
    // top bar: "Filters" + Clear all
    if (!filters.querySelector('.b2bar')) {
      const bar = document.createElement('div'); bar.className = 'b2bar';
      bar.innerHTML = '<span class="ttl">Filters</span><span class="b2bb"><button class="b2btn blu b2ftog" type="button" id="b2ftog" aria-expanded="false">SHOW</button><button class="b2btn org" type="button" id="b2clear">CLEAR ALL</button></span>';
      bar.querySelector('#b2ftog').addEventListener('click', () => { filtersOpen = !filtersOpen; dress(); });
      filters.prepend(bar);
      // CLEAR ALL: a person (from an album page's personnel list), a style, search words, then every row back to ALL
      bar.querySelector('#b2clear').addEventListener('click', () => {
        const step = () => {
          const q = R.querySelector('#q');
          const next = R.querySelector('#clearPerson') || R.querySelector('#clearStyle')
            || (q && q.value.trim() ? R.querySelector('#qX') : null)
            || R.querySelector('.wrap.home .chips > .chip[data-v=""][aria-pressed="false"]');
          if (next) { next.click(); if (next.id === 'qX' && q) q.blur(); setTimeout(step, 30); }
        };
        step();
      });
    }
    const qIn = R.querySelector('#q');
    const anyOn = R.querySelectorAll('.wrap.home .chips > .chip[data-v=""][aria-pressed="false"], #clearPerson, #clearStyle').length || (qIn && qIn.value.trim());
    const cb = filters.querySelector('#b2clear'); if (cb) cb.disabled = !anyOn;
    // Shelf View, under Media
    if (!filters.querySelector('.b2shelf')) {
      const sh = document.createElement('div'); sh.className = 'b2shelf';
      sh.innerHTML = '<button class="b2btn blu" type="button" id="b2shelfBtn" aria-pressed="false">SHELF VIEW</button><small>Shows the matching albums on the shelf above the covers</small>';
      filters.append(sh);
      sh.querySelector('#b2shelfBtn').addEventListener('click', e => {
        shelfOn = !shelfOn; e.currentTarget.setAttribute('aria-pressed', String(shelfOn));
        R.querySelector('.wrap').classList.toggle('b2-shelf-on', shelfOn);
        if (shelfOn) window.__COLLECTION_SHELF_SHOW && window.__COLLECTION_SHELF_SHOW(); else window.__COLLECTION_SHELF_HIDE && window.__COLLECTION_SHELF_HIDE();   // the shelf is built only while it shows
        window.dispatchEvent(new Event('resize'));
      });
    }
    const ft = filters.querySelector('#b2ftog'); if (ft) { const w = filtersOpen ? 'HIDE' : 'SHOW'; if (ft.textContent !== w) ft.textContent = w; ft.setAttribute('aria-expanded', String(filtersOpen)); }
    wrap.classList.toggle('b2-fopen', filtersOpen);
    const sb = filters.querySelector('#b2shelfBtn'); if (sb) sb.setAttribute('aria-pressed', String(shelfOn));
  };
  // keep the filter column where it was when a selection redraws the page (the site rebuilds the column, which would start at the top)
  let colTop = 0;
  R.addEventListener('scroll', e => { const f = e.target; if (f.classList && f.classList.contains('filters') && f.dataset.b2keep) colTop = f.scrollTop; }, true);
  const keepCol = () => {
    const f = R.querySelector('.wrap.home .filters'); if (!f) return;
    if (!f.dataset.b2keep) { f.dataset.b2keep = '1'; f.scrollTop = colTop; }
  };
  // changes inside the album grid (cards being drawn in batches, covers) don't touch the filter column: skip them
  const inGrid = n => n && n.nodeType === 1 && (n.id === 'grid' || (n.closest && n.closest('#grid')));
  new MutationObserver(recs => { if (recs.every(r => inGrid(r.target))) return;
    keepCol(); clearTimeout(dress.t); dress.t = setTimeout(() => { dress(); keepCol(); }, 30); }).observe(R, { childList: true, subtree: true });
  dress();

  // the mouse wheel to the LEFT of the filter column (the page margin) scrolls the filter column too
  // While the column hasn't reached the top of the window yet (the big photo still shows), the wheel first moves the
  // page, so the whole column comes into view; scrolling back up past the column's top brings the photo back.
  window.addEventListener('wheel', e => {
    const f = R.querySelector('.wrap.home .filters'); if (!f) return;
    const r = f.getBoundingClientRect();
    const over = e.composedPath().includes(f);
    const left = !over && e.clientX < r.left && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!over && !left) return;
    const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    // page steps are instant: Squarespace turns on smooth scrolling for the whole page, which turned every small
    // trackpad / wheel step into its own little animation, each cut short by the next (about half of a swipe was lost)
    const pageBy = d => window.scrollTo({ top: window.scrollY + d, behavior: 'instant' });
    if (dy > 0 && r.top > 1) {            // column not at the top yet: move the page, then hand the rest to the column
      const toPage = Math.min(dy, r.top); pageBy(toPage); if (dy > toPage) f.scrollTop += dy - toPage;
      e.preventDefault(); return;
    }
    if (dy < 0 && f.scrollTop + dy < 0) { // column reaching its top: finish it, then the rest moves the page back up
      const rest = dy + f.scrollTop; f.scrollTop = 0; pageBy(rest); e.preventDefault(); return;
    }
    if (left) { f.scrollTop += dy; e.preventDefault(); }
  }, { passive: false });

})();
