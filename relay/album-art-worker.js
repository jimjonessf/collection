// The Collection · Album Art relay (a Cloudflare Worker, free plan)
//
// The album pages ask:   GET https://<this worker>/release/<discogs release number>
// and get back:          { "id": 29561266, "images": [ { "type", "uri", "uri150", "width", "height" }, ... ] }
//
// It holds the Discogs token (the secret DISCOGS_TOKEN, set in Cloudflare, never in this file or the web page),
// asks Discogs for that one release, and passes on only the picture links. Nothing is stored except a short
// in-memory copy (up to an hour) so the same album isn't asked for twice in a row; Discogs asks that what's
// shown be no more than six hours old.
//
// Only pages on these sites may use it (the album pages on mrjonessf.com and the GitHub test pages).
const ALLOWED = ['https://www.mrjonessf.com', 'https://mrjonessf.com', 'https://jimjonessf.github.io'];
const allowed = o => ALLOWED.includes(o) || /^https:\/\/[a-z0-9-]+\.squarespace\.com$/.test(o);   // Squarespace's editor preview too

const HOUR = 3600 * 1000;
const memo = new Map();   // release number -> { at, body }

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': allowed(origin) ? origin : ALLOWED[0], 'Vary': 'Origin' };
    const reply = (status, obj, extra = {}) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json', ...extra } });

    if (request.method === 'OPTIONS') return new Response(null, { headers: { ...cors, 'Access-Control-Allow-Methods': 'GET' } });
    const m = new URL(request.url).pathname.match(/^\/release\/(\d{1,10})$/);
    if (request.method !== 'GET' || !m) return reply(404, { error: 'not found' });
    if (!allowed(origin)) return reply(403, { error: 'this relay only answers The Collection' });
    if (!env.DISCOGS_TOKEN) return reply(500, { error: 'DISCOGS_TOKEN is not set' });

    const id = m[1], hit = memo.get(id);
    if (hit && Date.now() - hit.at < HOUR) return new Response(hit.body, { headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'max-age=3600' } });

    const d = await fetch('https://api.discogs.com/releases/' + id, {
      headers: { 'Authorization': 'Discogs token=' + env.DISCOGS_TOKEN, 'User-Agent': 'TheCollection/1.0 +https://www.mrjonessf.com/music' },
    });
    if (d.status === 404) return reply(404, { error: 'no such release on Discogs' });
    if (!d.ok) {   // say exactly what came back, so a block can be told apart from Discogs' own per-minute limit
      const why = { error: d.status === 429 ? 'Discogs is busy; try again in a minute' : 'Discogs answered ' + d.status,
        status: d.status, server: d.headers.get('server') || '', cfRay: d.headers.get('cf-ray') || '',
        limit: d.headers.get('x-discogs-ratelimit') || '', remaining: d.headers.get('x-discogs-ratelimit-remaining') || '',
        said: (await d.text()).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 240) };
      return reply(d.status === 429 ? 503 : 502, why, d.status === 429 ? { 'Retry-After': '60' } : {});
    }

    const j = await d.json();
    const body = JSON.stringify({ id: +id, images: (j.images || []).map(x => ({ type: x.type, uri: x.uri, uri150: x.uri150, width: x.width, height: x.height })) });
    memo.set(id, { at: Date.now(), body });
    if (memo.size > 500) memo.delete(memo.keys().next().value);
    return new Response(body, { headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'max-age=3600' } });
  },
};
