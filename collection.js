/* BLACK VERSION (the live site). Generated from classic.js by build_black.py: make code changes in classic.js, black.css or black_extras.js, then run python3 build_black.py. The Collection - embed for mrjonessf.com/music. Generated file: edit page_template.html and rebuild instead. */
window.__COLLECTION_SHELF = false;
window.__COLLECTION_DARK = true;
(function () {
  var script = document.currentScript;
  var BASE = new URL('.', script.src).href;
  var host = document.getElementById('the-collection');
  if (!host) { host = document.createElement('div'); host.id = 'the-collection'; script.parentNode.insertBefore(host, script); }
  if (host.shadowRoot) return;
  // keep the host page's styles (borders, outlines, shadows on code blocks or divs) from framing The Collection
  host.style.cssText += ';border:0 !important;outline:0 !important;box-shadow:none !important;background:transparent !important;padding:0 !important;';
  var p = host.parentElement;
  for (var i = 0; p && i < 3; i++, p = p.parentElement) { if (/sqs-block|code-block|sqs-html/.test(p.className || '')) p.style.cssText += ';border:0 !important;outline:0 !important;box-shadow:none !important;'; }
  if (!document.querySelector('link[data-collection-fonts]')) {
    var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = "https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700&family=Poppins:wght@300;400;500;600&family=Pinyon+Script&family=Shrikhand&display=swap"; f.setAttribute('data-collection-fonts', ''); document.head.appendChild(f);
  }
  var root = host.attachShadow({ mode: 'open' });
  root.innerHTML = '<style>' + "\n/* Layout: matches mrjonessf.com \u2014 Manrope headings, Poppins text, the site's five-step grey palette, square outlined buttons and underline fields.\n   Cover wall up front; each album opens to a \"back of the sleeve\" page. The logo's octopus orange is the only accent. */\n:host{\n  --paper:#ffffff; --panel:#f3f3f3; --line:#d4d4d4; --muted:#6e6e6e; --ink:#000000; --accent:#d96a34; --on-ink:#ffffff;\n  --sleeve-shadow:rgba(0,0,0,.22); --shadow-near:rgba(0,0,0,.32); --sleeve-light:rgba(255,255,255,.24); --sleeve-dark:rgba(0,0,0,.20); --vinyl:#151515; --vinyl-hi:#5a5a5a;\n  --f-head:\"Manrope\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;\n  --f-body:\"Poppins\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;\n}\n\n*{box-sizing:border-box}\n:host{display:block;background:var(--paper);color:var(--ink);font-family:var(--f-body);font-weight:400;font-size:16px;line-height:1.6;text-align:left}\n:host *{box-sizing:border-box}\n\na{color:inherit}\n:focus-visible{outline:2px solid var(--accent);outline-offset:3px}\n.wrap{max-width:1560px;margin:0 auto}\n.label{font:600 11px/1.4 var(--f-body);text-transform:uppercase;letter-spacing:.14em;color:var(--muted)}\n\n/* stand-in for the mrjonessf.com Squarespace header */\n.site{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 28px;padding-block:18px;border-bottom:1px solid var(--line)}\n.site img{height:58px;width:auto;display:block}\n.site nav{display:flex;flex-wrap:wrap;gap:6px 22px;font-size:14px}\n.site nav a{text-decoration:none;padding-bottom:2px}\n.site nav a[aria-current]{border-bottom:2px solid var(--accent)}\n\n/* page title */\n.mast{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 28px;padding-block:44px 22px}\n.mast{container-type:inline-size}\n.mast h1{font:400 clamp(52px,6vw,96px)/1 \"Pinyon Script\",var(--f-head),cursive;font-size:clamp(52px,calc((100cqi - 810px) / 5.2),96px);letter-spacing:0;margin:6px 0 calc(24px - .41em);padding:0}   /* the lowercase letters centered on the Shuffle button's height */\n/* the title shrinks to stay on one line with Shuffle and the counts, its lowercase letters centered on the Shuffle button's height;\n   on narrower screens it sits on its own line above them */\n@container (max-width:1090px){.mast h1{font-size:clamp(52px,8.5cqi,96px);margin-bottom:.06em}}   /* script title, in the spirit of the Marantz \"Stereophonic Receiver\" lettering */\n.mast h1 a{text-decoration:none}\n/* home page banner: the receiver photo (STEREO light and tuning dial), title and counts in white over its darker lower part */\n.wrap.photo .mast{color:#fff;aspect-ratio:8/3;align-content:flex-end;padding:0 40px 34px;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(0,0,0,.8)),var(--banner) center 4.6%/cover}   /* bottom quarter of the old 2:1 banner trimmed; same top edge */\n.wrap.photo .mast h1 a,.wrap.photo .mast .stats b,.wrap.photo .mast .stats .label{color:#fff}\n.wrap.photo .mast .shuffle{border-color:#fff;color:#fff}\n.wrap.photo .mast .shuffle .ic{background:#fff;color:#000}\n.wrap.photo .mast .shuffle:hover,.wrap.photo .mast .shuffle.on{border-color:var(--accent)}\n.wrap.photo .mast .shuffle:hover .ic,.wrap.photo .mast .shuffle.on .ic{background:var(--accent);color:#fff}\n/* album pages: no photo and no counters; a larger \"\u2190 The Collection\" link leads back home */\n.wrap.albumpg .mast{display:none}\n.back{font:600 20px/1.2 var(--f-head) !important;letter-spacing:-.01em;color:var(--ink) !important;padding-block:28px 22px !important}   /* the same \"\u2190 The Collection\" on every page */\n.wrap.albumpg .back:hover{color:var(--accent)}\n@media (max-width:620px){.wrap.photo .mast{aspect-ratio:auto;padding:200px 18px 20px;background:linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(0,0,0,.8)),var(--banner-sm) 72% 0%/cover}}\n.stats{display:flex;flex-wrap:wrap;gap:10px 28px}\n.stats span{display:flex;flex-direction:column;align-items:center;text-align:center}\n.stats .label{padding-left:.14em}\n.stats span:has(> .st-days){position:relative}\n.stats .st-days{display:block;position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:1px;font-size:10px;line-height:1.2;letter-spacing:.04em;opacity:.8;white-space:nowrap}   /* balances the letter-spacing after the last letter so the label sits truly centered */\n.stats b{padding-right:.02em}\n.stats b{font:600 28px/1.1 var(--f-head);letter-spacing:-.02em;font-variant-numeric:tabular-nums}\n/* Shuffle Play: plays every song on the albums the home page is showing right now, in random order */\n.shuffle{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;align-self:center;\n  border:1.5px solid var(--ink);padding:7px 14px 7px 10px;color:var(--ink);background:transparent}\n.shuffle .ic{width:30px;height:30px;flex:none;border-radius:50%;background:var(--ink);color:var(--on-ink);display:grid;place-items:center}\n.shuffle .ic svg{width:16px;height:16px}\n.stats .shuffle span.tx{display:flex;flex-direction:column;align-items:flex-start;text-align:left}\n.shuffle .tx b{font:600 15px/1.2 var(--f-head);letter-spacing:-.005em;padding:0}\n.shuffle .tx .label{padding-left:0;letter-spacing:.1em;white-space:nowrap}\n.shuffle:hover,.shuffle.on{border-color:var(--accent)}\n.shuffle:hover .ic,.shuffle.on .ic{background:var(--accent);color:#fff}\n.shuffle:focus-visible{outline:2px solid var(--accent);outline-offset:3px}\n.shuffle[disabled]{opacity:.4;cursor:default}\n@media (max-width:620px){.shuffle{flex:1 1 100%}}\n.player .resume{all:unset;cursor:pointer;flex:none;display:inline-flex;align-items:center;gap:8px;padding:9px 18px;background:var(--accent);color:#fff;font:600 14px/1 var(--f-head)}\n.player .resume svg{width:11px;height:12px}\n.player .resume:hover{background:var(--ink)}\n.player .resume[hidden]{display:none}\n.player .here{all:unset;cursor:pointer;flex:none;font:600 12px/1 var(--f-head);padding:8px 10px;border:1.5px solid var(--line);color:var(--muted);white-space:nowrap}\n.player .here:hover{border-color:var(--accent);color:var(--accent)}\n.player .here[hidden]{display:none}\n/* ---- bigger player: the player grows into a panel over the page (same player, so the music keeps going) ---- */\n.player .lyr-col{display:flex;flex-direction:column;align-items:center;gap:8px;flex:none}\n/* LYRICS and EXPAND as small blue neon signs (SHUFFLE's look), stacked to the height of Spotify's 80 px player */\n.player .pnb.pnb{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:flex;align-items:center;justify-content:center;gap:4px;width:91px;height:36px;border-radius:5px;overflow:hidden;\n  background:radial-gradient(ellipse 88% 92% at 50% 50%,rgba(46,119,250,.72),rgba(46,119,250,0) 76%),linear-gradient(160deg,#0b2a6e,#03133d);box-shadow:0 2px 7px rgba(0,0,0,.2)}\n.player .pnb::before{content:\"\";position:absolute;inset:3px;border-radius:3.5px;border:1.2px solid #2e77fa;pointer-events:none;\n  box-shadow:0 0 1.5px rgba(46,119,250,1),0 0 4px rgba(46,119,250,.9),0 0 9px rgba(46,119,250,.6),inset 0 0 4px rgba(46,119,250,.7),inset 0 0 9px rgba(46,119,250,.45)}\n.player .pnb::after{content:\"\";position:absolute;inset:3.7px;border-radius:3px;border:.6px solid rgba(255,255,255,.75);pointer-events:none}\n.player .pnb .w{position:relative;font:800 12.6px/1 var(--f-head);letter-spacing:.1em;padding-left:.1em;color:transparent;-webkit-text-stroke:.65px #fff;\n  text-shadow:0 0 1.5px rgba(205,225,255,.95),0 0 4px rgba(205,225,255,.8),0 0 8px rgba(205,225,255,.55),0 0 13px rgba(205,225,255,.35)}\n.player .bigbtn.pnb .w{font-size:10.2px;letter-spacing:.06em;padding-left:.06em}\n.player .pnb .arw{position:relative;width:9.6px;height:8.4px;flex:none;overflow:visible;filter:drop-shadow(0 0 1px rgba(205,225,255,.95)) drop-shadow(0 0 3px rgba(205,225,255,.75)) drop-shadow(0 0 6px rgba(205,225,255,.45))}\n.player .pnb .arw path{fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.player .pnb:hover{filter:brightness(1.12);color:inherit;border:0}\n.player .pnb.flick .w,.player .pnb.flick .arw{animation:neonflick .52s steps(1,end)}\n.player .lyr-col:has(.pnb){gap:8px}\n.player .bigbtn{all:unset;cursor:pointer;color:var(--muted);display:grid;place-items:center;padding:3px}\n.player .bigbtn:hover{color:var(--accent)}\n.player .big-cover,.player .big-info,.player .big-x{display:none}\n.big-back{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147482999}\n.big-back[hidden]{display:none}\n.player.big{left:50%;right:auto;top:50%;bottom:auto;transform:translate(-50%,-50%);width:min(1100px,76vw);z-index:2147483000;\n  border:2px solid var(--ink);border-radius:12px;padding:32px;box-shadow:0 20px 60px rgba(0,0,0,.35)}\n.player.big .in{display:grid;grid-template-columns:auto 44px minmax(0,1fr) 44px;grid-template-rows:auto auto 1fr auto;column-gap:12px;row-gap:0;align-items:start;max-width:none}\n.player.big .pl-left,.player.big .pl-right,.player.big .pl-mid,.player.big .lyr-col{display:contents}\n.player.big .big-cover{display:block;grid-column:1;grid-row:1/5;width:min(500px,34vw,62vh);height:min(500px,34vw,62vh);object-fit:cover;border-radius:4px;box-shadow:0 10px 30px rgba(0,0,0,.25);margin-right:24px;background:var(--panel)}\n.player.big .big-info{display:block;grid-column:2/5;grid-row:1;padding-right:30px;margin-top:6px;min-width:0}\n.player.big .big-info .lab{font:700 12px/1 var(--f-head);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}\n.player.big .big-info h3{font:600 38px/1.15 var(--f-head);letter-spacing:-.01em;margin:8px 0 10px;text-wrap:wrap}\n.player.big .big-info h3 .lyr.pnb{vertical-align:middle;margin:-6px 0 0 14px;display:inline-flex;letter-spacing:0}\n.player.big .big-info .who{font-size:17px;line-height:1.5}.player.big .big-info .who b{font-weight:600}\n.player.big .big-info .who a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}\n.player.big .big-info .yr{color:var(--muted)}\n.player.big .meter{display:none}\n.player.big #bigRank{display:none!important}\n.big-dj{position:absolute;z-index:2;cursor:pointer;line-height:0;border-radius:6px;outline:none;transition:left .3s ease,top .3s ease,width .3s ease,height .3s ease}\n.player.big.dj-large .big-info{visibility:hidden}\n.big-dj[hidden]{display:none}\n.big-dj.clips video.cd,.player .meter.clips video.cd{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}\n.player .meter.dj.clips{position:relative;cursor:zoom-in}\n.player .meter.dj-out{visibility:hidden}\n.dj-stage{position:fixed;z-index:2147482998;cursor:zoom-out;border-radius:12px;overflow:hidden;line-height:0;background:var(--paper);border:1px solid var(--line);box-shadow:0 20px 60px rgba(0,0,0,.45);outline:none}\n.dj-stage[hidden]{display:none}\n.dj-stage video.cd{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}\n.dj-stage.pop{animation:zoomIn .3s cubic-bezier(.2,.7,.2,1) both}\n.dj-stage:focus-visible{box-shadow:0 0 0 2px var(--accent),0 20px 60px rgba(0,0,0,.45)}\ncanvas.djfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen;z-index:3}\n.big-dj.off canvas.djfx{opacity:0}\ncanvas.djfx.lt{mix-blend-mode:normal}\n.player .meter.clips .m-dj{display:none!important}\n.big-dj video{width:100%;height:100%;object-fit:contain;display:block;transition:opacity .25s}\n.big-dj.off video{opacity:0}\n.big-dj:focus-visible{box-shadow:0 0 0 2px var(--accent)}\n.player:not(.big) .big-dj{display:none}\n\n.player.big .bigbtn,.player.big .now,.player.big #closePlayer{display:none}\n.player.big #prevSong{grid-column:2;grid-row:4;align-self:end;margin-bottom:23px}\n.player.big #nextSong{grid-column:4;grid-row:4;align-self:end;margin-bottom:23px}\n.player.big #resumeBtn,.player.big #embedWrap,.player.big #playerMsg{grid-column:3;grid-row:4;align-self:end;margin-top:24px}   /* bottom of Spotify's player level with the bottom of the cover */\n.player.big .big-x{display:block;position:absolute;top:10px;right:14px;all:unset;cursor:pointer;font-size:26px;line-height:1;padding:4px 8px;color:var(--ink)}\n.player.big .big-x{position:absolute;top:10px;right:14px}\n@media (max-width:620px){.player .lyr-col{display:none}}\n\n.player a.here{text-decoration:none}\n@media (max-width:620px){.player .lyr{display:none}}\n@media (max-width:620px){.player .here{display:none}}\n.sp-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:30;background:var(--ink);color:var(--paper);padding:12px 18px;font-size:14px;max-width:min(560px,92vw);box-shadow:0 8px 24px rgba(0,0,0,.25)}\n.sp-toast a{color:var(--accent);font-weight:600}\n.sp-toast button{all:unset;cursor:pointer;margin-left:12px;opacity:.7}\n.player .skip{all:unset;cursor:pointer;flex:none;width:30px;height:30px;display:grid;place-items:center;border:1.5px solid var(--ink);color:var(--ink)}\n.player .skip svg{width:14px;height:14px}\n.player .skip:hover{background:var(--accent);border-color:var(--accent);color:#fff}\n.player .skip[hidden]{display:none}\n/* back / next: small orange neon signs (the chosen-filter orange), in the small and the big player */\n.player .skip.skip{position:relative;overflow:hidden;box-sizing:border-box;width:36px;height:36px;border:0;border-radius:5px;color:#fff;\n background:radial-gradient(ellipse 75% 95% at 50% 50%,#dc6831 0%,#c4561f 45%,#8e3812 85%,#6e2a0b 100%);box-shadow:0 2px 7px rgba(0,0,0,.2)}\n.player .skip.skip::before{content:\"\";position:absolute;inset:3px;border-radius:3.5px;border:1.2px solid #ff9a5e;pointer-events:none;\n box-shadow:0 0 1.5px rgba(220,104,49,1),0 0 4px rgba(220,104,49,.9),0 0 9px rgba(220,104,49,.6),inset 0 0 4px rgba(220,104,49,.7),inset 0 0 9px rgba(220,104,49,.45)}\n.player .skip.skip::after{content:\"\";position:absolute;inset:3.7px;border-radius:3px;border:.6px solid rgba(255,255,255,.75);pointer-events:none}\n.player .skip.skip svg{position:relative;width:13px;height:13px;filter:drop-shadow(0 0 1px rgba(255,226,205,.95)) drop-shadow(0 0 3px rgba(255,226,205,.75)) drop-shadow(0 0 6px rgba(255,226,205,.45))}\n.player .skip.skip:hover{background:radial-gradient(ellipse 75% 95% at 50% 50%,#dc6831 0%,#c4561f 45%,#8e3812 85%,#6e2a0b 100%);color:#fff;filter:brightness(1.12)}\n.player .skip.skip[hidden]{display:none}\n.player .skip.flick svg{animation:neonflick .52s steps(1,end)}\n.player .now .sub{display:block;font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.player .now .sub a{color:inherit;text-decoration:none;border-bottom:1px solid var(--line)}\n.player .now .sub a:hover,.player .now .sub a:focus-visible{color:var(--accent);border-color:var(--accent)}\n\n/* toolbar: underline fields like the site's forms */\n.tools{display:flex;flex-wrap:wrap;gap:14px 24px;align-items:flex-end;padding-block:8px 18px;border-top:1px solid var(--line)}\n.field{display:flex;flex-direction:column;gap:2px;min-width:0}\n.field.grow{flex:0 1 calc((100% - 269px) * .6);min-width:300px}   /* 20% wider than before (was half the space); Sort by stays at the right */\n.qrow{display:flex;align-items:flex-end;gap:8px}\n.qrow input{flex:1;min-width:0}\n.qbox{position:relative;flex:1;min-width:0;display:flex}\n.qbox input{flex:1;min-width:0;padding-right:46px}\n.qbox input::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none;display:none}   /* our own \u00d7 instead (phones' browsers often show none) */\n.qx.nx{position:absolute;right:2px;bottom:2px;display:none}\n.qbox.has .qx{display:grid}\n.qgo{all:unset;cursor:pointer;flex:none;width:30px;height:30px;display:grid;place-items:center;border:1.5px solid var(--muted);color:var(--muted);margin-bottom:3px}\n.qgo:hover,.qgo:focus-visible{border-color:var(--ink);color:var(--ink)}\n/* the search \u21b5 as a small orange neon sign, like the player's back / next */\n.qgo.qgo{position:relative;overflow:hidden;box-sizing:border-box;width:36px;height:36px;margin-bottom:4.5px;border:0;border-radius:5px;color:#fff;\n background:radial-gradient(ellipse 75% 95% at 50% 50%,#dc6831 0%,#c4561f 45%,#8e3812 85%,#6e2a0b 100%);box-shadow:0 2px 7px rgba(0,0,0,.2)}\n.qgo.qgo::before{content:\"\";position:absolute;inset:3px;border-radius:3.5px;border:1.2px solid #ff9a5e;pointer-events:none;\n box-shadow:0 0 1.5px rgba(220,104,49,1),0 0 4px rgba(220,104,49,.9),0 0 9px rgba(220,104,49,.6),inset 0 0 4px rgba(220,104,49,.7),inset 0 0 9px rgba(220,104,49,.45)}\n.qgo.qgo::after{content:\"\";position:absolute;inset:3.7px;border-radius:3px;border:.6px solid rgba(255,255,255,.75);pointer-events:none}\n.qgo.qgo svg{position:relative;width:15px;height:15px;filter:drop-shadow(0 0 1px rgba(255,226,205,.95)) drop-shadow(0 0 3px rgba(255,226,205,.75)) drop-shadow(0 0 6px rgba(255,226,205,.45))}\n.qgo.qgo svg path{stroke-linecap:round;stroke-linejoin:round}\n.qgo.qgo:hover,.qgo.qgo:focus-visible{color:#fff;filter:brightness(1.12)}\n.qgo.flick svg{animation:neonflick .52s steps(1,end)}\n.tools > .field:last-child{margin-left:auto}\n.tools > .live-f{margin-inline:auto}                    /* Live! sits halfway between Search and Sort by */\n.tools > .live-f + .field:last-child{margin-left:0}\n/* home page: LIVE and the Top Songs sign (three octopuses) side by side, the pair centred between Search and Sort by */\n.wrap.home .tools > .live-f{margin-left:auto;margin-right:22px}\n.wrap.home .tools > .songs-f{margin-right:auto}\n.tools > .songs-f + .field:last-child{margin-left:0}\n.neon.orange{background:radial-gradient(ellipse 70% 75% at 50% 50%,rgba(255,170,110,.35),rgba(255,170,110,0) 70%),linear-gradient(160deg,#c9581f,#8a3210);gap:.5em}\n.neon.orange::before{border-color:#ff8a3d;box-shadow:0 0 .2em rgba(255,130,50,1),0 0 .6em rgba(255,130,50,.9),0 0 1.4em rgba(255,130,50,.6),inset 0 0 .6em rgba(255,130,50,.7),inset 0 0 1.4em rgba(255,130,50,.35)}\n.neon.orange .ol{position:relative;display:flex;gap:.1em;align-items:center;margin-top:.15em}\n.neon.orange svg.oc{width:3.7em;height:2.75em;overflow:visible;fill:#fff;stroke:#fff;stroke-width:14px;stroke-linejoin:round;filter:drop-shadow(0 0 .06em #fff) drop-shadow(0 0 .25em rgba(255,214,170,.95)) drop-shadow(0 0 .6em rgba(255,150,70,.8))}\n.neon.flick .ol{animation:neonflick .52s steps(1,end)}\n/* home page: a small note under the photo banner, lined up with the left edge of SHUFFLE (placeSpNote sets the indent) */\n.sp-note{display:none}\n.wrap.home:not(.ratepg) .sp-note{display:block;margin:7px 0 0;font-size:11px;line-height:1.4;color:var(--muted);letter-spacing:.01em}\n@media (min-width:621px){\n  .wrap.home .tools > .live-f,.wrap.home .tools > .songs-f{position:relative;top:14px}   /* LIVE sits a little lower, clear of the note */\n  .wrap.home .tools{padding-bottom:30px}\n}\n\n@media (max-width:700px){.field.grow{flex:1 1 100%}.tools > .field:last-child{margin-left:0}}\n.field input,.field select{font:400 15px var(--f-body);color:var(--ink);background:transparent;border:0;border-bottom:1.5px solid var(--muted);border-radius:0;padding:8px 0;width:100%}\n.field select{padding-right:22px;cursor:pointer}\n.field input:focus,.field select:focus{outline:none;border-bottom-color:var(--ink)}\n.filters{display:flex;flex-direction:column;gap:12px;padding-bottom:32px}\n.filter-row{display:grid;grid-template-columns:5.5em minmax(0,1fr);gap:10px;align-items:start}\n.filter-row > .label{min-height:35px;display:flex;align-items:center}\n.chips{display:flex;flex-wrap:wrap;gap:8px}\n.filters{--cw:124px}   /* the standard filter box: 8 across (ALL, EXPAND and six more) on a laptop screen */\n@media (max-width:620px){.filters{--cw:143px}}\n.chips .chip-gap{width:var(--cw);height:34px;flex:none}\n.chips[data-kind]{flex-wrap:nowrap;align-items:flex-start}\n.chips[data-kind] > .nchip,.chips[data-kind] > .chip-gap{flex:none}\n.chips .rest{display:flex;flex-wrap:wrap;gap:8px;min-width:0;flex:0 1 auto;max-width:calc(var(--cw) * 6 + 40px)}\n.chips[data-kind=\"genre\"]:has(.row-more[aria-expanded=\"true\"]) .rest{max-width:calc(var(--cw) * 7 + 48px)}   /* six columns to the right of EXPAND, open or closed; Genre opens to seven */   /* the row's buttons wrap in the columns to the right of EXPAND, under the first one */\n@media (max-width:620px){.chips[data-kind]{flex-wrap:wrap}.chips .rest{display:contents}}   /* phones: two boxes a line, ALL and EXPAND first */   /* Media has no EXPAND: an empty box keeps its buttons in the same columns as the other rows */\n.chips[data-kind] .chip:not(.nchip){white-space:nowrap;overflow:hidden;box-sizing:border-box;height:34px;padding-left:8px;padding-right:8px}\n.chip:disabled{opacity:.35;cursor:default;background:transparent}\n@media (max-width:520px){.filter-row{grid-template-columns:minmax(0,1fr);gap:6px}.filter-row > .label{min-height:0}}\n.chip{text-align:center;font:500 13px/20px var(--f-body);border:1.5px solid var(--ink);background:transparent;color:var(--ink);padding:6px 14px;border-radius:0;cursor:pointer}\n.chip:hover{background:var(--panel)}\n.chip[aria-pressed=\"true\"]{background:var(--ink);color:var(--on-ink)}\n.chip small{margin-left:6px;opacity:.6;font-size:11px}\n.chip.measure{font:500 13px/20px var(--f-body)!important;letter-spacing:normal!important;text-transform:none!important;padding:6px 14px!important;border:1.5px solid!important;height:auto!important}\n.chip.measure small{font-size:11px!important;margin-left:6px!important}\n/* a chosen filter button: same words and colors on a plain background, its outline a glowing orange neon tube (the mrjonessf octopus orange) */\n.chip:not(.nchip)[aria-pressed]{position:relative;background:var(--paper);color:var(--ink);border:2.5px solid #e8743c;padding:5px 13px;\n  box-shadow:0 0 2px rgba(220,104,49,1),0 0 6px rgba(220,104,49,.9),0 0 13px rgba(220,104,49,.55),inset 0 0 4px rgba(220,104,49,.7),inset 0 0 9px rgba(220,104,49,.3)}\n.chip:not(.nchip)[aria-pressed]::after{content:\"\";position:absolute;inset:-1.6px;border:1px solid rgba(255,255,255,.9);pointer-events:none;filter:blur(.2px)}   /* the tube's white-hot core, like LIVE and SHUFFLE */\n.chip:not(.nchip)[aria-pressed]:hover{background:var(--paper);filter:brightness(1.12) saturate(1.15)}\n/* a chosen filter button as a full orange neon sign (SHUFFLE's look in the octopus orange): dark ember wall, orange tube, white neon letters */\n.chip:not(.nchip)[aria-pressed]{border:0;padding:0 10px;border-radius:6px;overflow:hidden;box-sizing:border-box;height:34px;\n  background:radial-gradient(ellipse 75% 95% at 50% 50%,#dc6831 0%,#c4561f 45%,#8e3812 85%,#6e2a0b 100%);\n  box-shadow:0 3px 9px rgba(0,0,0,.18);color:transparent;font:800 12.5px/34px var(--f-head);letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;\n  -webkit-text-stroke:.75px #fff;text-shadow:0 0 2px rgba(255,226,205,.95),0 0 5px rgba(255,226,205,.75),0 0 10px rgba(255,200,170,.45)}\n.chip:not(.nchip)[aria-pressed]::before{content:\"\";position:absolute;inset:3.5px;border-radius:4px;border:1.3px solid #ff9a5e;pointer-events:none;\n  box-shadow:0 0 1.5px rgba(220,104,49,1),0 0 4px rgba(220,104,49,.9),0 0 9px rgba(220,104,49,.55),inset 0 0 4px rgba(220,104,49,.6)}\n.chip:not(.nchip)[aria-pressed]::after{inset:4.2px;border:.7px solid rgba(255,255,255,.75);border-radius:3px;filter:none}\n.chip:not(.nchip)[aria-pressed] .ds{text-transform:none;font-size:.92em;-webkit-text-stroke:.65px #fff}   /* the lowercase s about as tall as the count's numbers */\n.chip:not(.nchip)[aria-pressed] small{opacity:1;font-size:.72em;margin-left:6px;-webkit-text-stroke:.55px #fff}\n.chip:not(.nchip)[aria-pressed]:hover{background:radial-gradient(ellipse 75% 95% at 50% 50%,#dc6831 0%,#c4561f 45%,#8e3812 85%,#6e2a0b 100%);filter:brightness(1.12)}\n/* flicker on click, like LIVE / SHUFFLE / PLAY: the orange tube (or the sign's letters and tube) blinks off twice */\n.chip:not(.nchip).flick{animation:neonflick .52s steps(1,end)}\n.chip:not(.nchip).flick::before,.chip:not(.nchip).flick::after{animation:coreflick .52s steps(1,end)}\n@keyframes chipflick{0%,24%,52%,100%{border-color:#e8743c;box-shadow:0 0 2px rgba(220,104,49,1),0 0 6px rgba(220,104,49,.9),0 0 13px rgba(220,104,49,.55),inset 0 0 4px rgba(220,104,49,.7),inset 0 0 9px rgba(220,104,49,.3)}\n  12%,36%{border-color:#f1c9b2;box-shadow:none}}\n@keyframes coreflick{0%,24%,52%,100%{opacity:1}12%,36%{opacity:0}}\n.chip.nchip.flick .w{animation:neonflick .52s steps(1,end)}\n.chip.nchip.flick::before,.chip.nchip.flick::after{animation:coreflick .52s steps(1,end)}\n/* neon ALL (blue) and EXPAND / CONTRACT (red) signs in the filter rows: lit when chosen, an unlit tube when not */\n.chip.nchip{position:relative;width:var(--cw,143px);min-width:var(--cw,143px);height:34px;padding:0;border:0;border-radius:6px;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;\n  --wall1:#0b2a6e;--wall2:#03133d;--tube:46,119,250;--lg:205,225,255;\n  background:radial-gradient(ellipse 70% 75% at 50% 50%,rgba(var(--tube),.5),rgba(var(--tube),0) 70%),linear-gradient(160deg,var(--wall1),var(--wall2));box-shadow:0 3px 9px rgba(0,0,0,.18)}\n.chip.nchip.red{--wall1:#d0464a;--wall2:#9c2a2f;--tube:248,74,78;--lg:255,235,235;width:var(--cw,143px);min-width:var(--cw,143px);\n  background:radial-gradient(ellipse 70% 75% at 50% 50%,rgba(255,225,225,.55),rgba(255,225,225,0) 70%),linear-gradient(160deg,var(--wall1),var(--wall2))}\n.chip.nchip::before{content:\"\";position:absolute;inset:3.5px;border-radius:4px;border:1.3px solid rgb(var(--tube));\n  box-shadow:0 0 1.5px rgba(var(--tube),1),0 0 4px rgba(var(--tube),.9),0 0 9px rgba(var(--tube),.55),inset 0 0 4px rgba(var(--tube),.6)}\n.chip.nchip.red::before{border-color:#ff5559}\n/* CONTRACT (the genre list is open) lights up like a chosen orange button */\n.chip.nchip.red[aria-expanded=\"true\"]{background:radial-gradient(ellipse 75% 95% at 50% 50%,#dc6831 0%,#c4561f 45%,#8e3812 85%,#6e2a0b 100%);--lg:255,226,205}\n.chip.nchip.red[aria-expanded=\"true\"]::before{border-color:#ff9a5e;box-shadow:0 0 1.5px rgba(220,104,49,1),0 0 4px rgba(220,104,49,.9),0 0 9px rgba(220,104,49,.55),inset 0 0 4px rgba(220,104,49,.6)}\n.chip.nchip::after{content:\"\";position:absolute;inset:4.2px;border-radius:3px;border:.7px solid rgba(255,255,255,.75)}\n.chip.nchip .w{position:relative;font:800 19px/1 var(--f-head);letter-spacing:.22em;padding-left:.22em;color:transparent;-webkit-text-stroke:1.1px #fff;transform:scaleX(1.35);\n  text-shadow:0 0 2px rgba(var(--lg),.95),0 0 5px rgba(var(--lg),.8),0 0 10px rgba(var(--lg),.5)}\n.chip.nchip .w.sm{font-size:12px;letter-spacing:.12em;padding-left:.12em;transform:none}\n/* EXPAND: arrows pointing out; CONTRACT: arrows pointing in (neon lines inside the tube) */\n.chip.nchip .arw{position:relative;width:13px;height:10px;flex:none;margin:0 4px;overflow:visible;filter:drop-shadow(0 0 1px rgba(var(--lg),.95)) drop-shadow(0 0 3px rgba(var(--lg),.7))}\n.chip.nchip .arw path{fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}\n.chip.nchip[aria-expanded=\"false\"] .arw{filter:none}\n.chip.nchip[aria-expanded=\"false\"] .arw path{stroke:#9c9c9c}\n.chip.nchip:hover{background-color:transparent;filter:brightness(1.12)}\n/* unlit: white background, the tubes milky glass with grey edges, no glow */\n.chip.nchip[data-b2-never],.chip.nchip[aria-expanded=\"false\"]{background:#fff;box-shadow:none}\n.chip.nchip[data-b2-never]::before,.chip.nchip[aria-expanded=\"false\"]::before{border:2.2px solid #efede8;box-shadow:0 0 0 .7px #a3a3a3,inset 0 0 0 .7px #a3a3a3}\n.chip.nchip[data-b2-never]::after,.chip.nchip[aria-expanded=\"false\"]::after{display:none}\n.chip.nchip[data-b2-never] .w,.chip.nchip[aria-expanded=\"false\"] .w{color:#f1efea;-webkit-text-stroke:.8px #9c9c9c;text-shadow:none}\n.chip.nchip[data-b2-never]:hover,.chip.nchip[aria-expanded=\"false\"]:hover{filter:none;background:#fafafa}\n\n/* Look Inside: the album's other artwork from Discogs, fetched only when asked */\n.li{margin-top:44px;padding-top:26px;border-top:1px solid var(--line)}\n.li[hidden]{display:none}\n.li-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 24px;margin-bottom:18px}\n.li-head h3{font:600 26px/1.2 var(--f-head);letter-spacing:-.01em;margin:4px 0 0}\n.li-tabs{display:flex;flex-wrap:wrap;gap:8px}\n.li-tab{all:unset;box-sizing:border-box;cursor:pointer;padding:7px 12px;border:1.5px solid var(--line);font:500 13px/1.25 var(--f-body);color:var(--muted)}\n.li-tab small{display:block;font-size:11px;opacity:.85}\n.li-tab[aria-pressed=\"true\"]{border-color:var(--accent);color:var(--ink)}\n.li-tab:hover{color:var(--ink)}\n.li-count{margin:0 0 14px;font-size:13px;color:var(--muted)}\n.li-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(225px,1fr));gap:22px 18px}\n.li-fig{margin:0;min-width:0}\n.li-fig figcaption{margin-top:8px;font:500 13px/1.35 var(--f-body);color:var(--ink);text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.li-tile{all:unset;box-sizing:border-box;cursor:zoom-in;position:relative;width:100%;aspect-ratio:1;background:var(--panel);display:grid;place-items:center;padding:8px;overflow:hidden}\n.li-tile img{position:absolute;inset:8px;width:calc(100% - 16px);height:calc(100% - 16px);object-fit:contain;display:block;filter:drop-shadow(0 2px 6px rgba(0,0,0,.35))}\n.li-tile:hover,.li-tile:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.li-tile.sk{cursor:default;animation:liPulse 1.1s ease-in-out infinite alternate}\n@keyframes liPulse{from{opacity:.45}to{opacity:.9}}\n.li-msg{margin:4px 0 16px;font-size:15px}\n.li-msg button{all:unset;cursor:pointer;margin-left:12px;padding:6px 12px;border:1.5px solid var(--accent);color:var(--accent);font:600 12px/1 var(--f-head);letter-spacing:.1em;text-transform:uppercase}\n.li-credit{margin:18px 0 0;font-size:12px;color:var(--muted)}\n.li-credit a{color:inherit}\n@media (max-width:620px){.li-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 10px}.li-head h3{font-size:22px}}\n.playalb-row:has(.art-f){gap:16px}\n@media (max-width:620px){.playalb-row:has(.art-f){gap:12px;width:100%;max-width:none}.neon.art{padding:0 1.2em}}\n.neon.art{padding:0 1.6em}\n.neon.art .w2{display:flex;flex-direction:column;align-items:center;gap:.25em}\n.neon.art .w{font-size:1.9em;letter-spacing:.12em;padding-left:.12em;text-shadow:0 0 .11em rgba(255,226,205,.95),0 0 .3em rgba(255,226,205,.8),0 0 .6em rgba(255,226,205,.55),0 0 1.04em rgba(255,226,205,.35)}\n.neon.art.flick .w2{animation:neonflick .52s steps(1,end)}\n.neon.art[aria-expanded=\"true\"]{filter:brightness(1.15)}\n\n/* cover wall */\n.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:22px 22px}   /* rows as close as the covers are side by side (was gap:34px 22px) */\n.rec{display:flex;flex-direction:column;gap:10px;min-width:0}\n@media (max-width:620px){.rec{content-visibility:auto;contain-intrinsic-size:auto 260px}}   /* phones: off-screen covers skip layout and painting, so typing and scrolling stay quick (not on laptops: it would clip the record sliding out on hover) */\n.rec a{text-decoration:none}\n.rec .cover{display:block}\n.rec .meta-row{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;min-width:0}\n.rec .meta-row .meta{flex:1}\n.mini-play{all:unset;box-sizing:border-box;flex:none;width:14px;height:14px;margin-top:2px;border:1px solid var(--ink);position:relative;color:var(--ink);display:grid;place-items:center;cursor:pointer}\n.mini-play svg{width:6px;height:6px;margin-left:1px}\n.mini-play::after{content:\"\";position:absolute;inset:-10px}\n.mini-play:hover{background:var(--accent);border-color:var(--accent);color:#fff}\n.mini-play:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.mini-play.on{background:var(--accent);border-color:var(--accent);color:#fff}\n.sleeve{position:relative;aspect-ratio:1;max-width:100%;background:var(--panel)}\n.sleeve img{width:100%;height:100%;object-fit:cover;display:block;position:relative;z-index:1;\n  box-shadow:0 2px 3px var(--shadow-near),0 6px 12px var(--sleeve-shadow),0 18px 34px var(--sleeve-shadow)}\n/* light falling from the top left across the sleeve, with a faint edge, so covers read as card stock */\n.sleeve:has(img)::after{content:\"\";position:absolute;inset:0;z-index:2;pointer-events:none;\n  background:linear-gradient(135deg,var(--sleeve-light) 0%,transparent 42%,transparent 55%,var(--sleeve-dark) 100%);\n  box-shadow:inset 1px 1px 0 var(--sleeve-light),inset -1px -1px 0 var(--sleeve-dark)}\n.disc{position:absolute;inset:3%;border-radius:50%;z-index:0;\n  background:#151515;transition:transform .35s ease}\n.rec:hover .disc,.rec:focus-within .disc{transform:translateX(16%)}\n.rec .meta{min-width:0;display:flex;flex-direction:column}\n.rec .t{font-weight:500;font-size:14px;line-height:1.3}\n.rec .a{font-size:13px;color:var(--muted);line-height:1.4}\n.rec .y{font-size:11px;color:var(--muted);letter-spacing:.04em;margin-top:2px}\n.rec .ty{font-size:11px;color:var(--muted);letter-spacing:.04em;line-height:1.4}\n.blank{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;gap:2px;background:var(--panel);border:1.5px solid var(--line)}\n.blank span{font:600 18px/1.15 var(--f-head);letter-spacing:-.01em}\n.blank em{font-style:normal;font-size:12px;color:var(--muted)}\n.empty{padding:40px 0;color:var(--muted)}\n\n/* album page */\n.back{display:inline-block;font-size:14px;text-decoration:none;color:var(--muted);padding-block:26px 18px}\n.back:hover{color:var(--ink)}\n.album{display:grid;grid-template-columns:minmax(0,440px) minmax(0,1fr);grid-template-rows:auto 1fr;grid-template-areas:\"cover side\" \"tracks side\";gap:40px 48px;align-items:start}\n.album .cover-col{grid-area:cover}\n.album .side-col{grid-area:side}\n\n/* Live! button on the home page, between Search and Sort by */\n.live-f{flex:none}\n.wrap.livepg .mast{display:none}\n.wrap.artistpg .mast{display:none}   /* artist pages: no script title or counts; SHUFFLE sits beside the artist's name */\n.artist-top{display:flex;align-items:flex-end;justify-content:flex-start;gap:20px 56px;flex-wrap:wrap}\n.artist-top .shuf-f{align-self:flex-end;margin-bottom:6px}\n.live-head{display:flex;align-items:center;gap:56px;flex-wrap:wrap}\n.live-head .shuffle{margin-top:22px}   /* centred on the word Live! (the small count label sits above it) */\n.live-head .shuffle .tx{display:flex;flex-direction:column;align-items:flex-start;text-align:left}\n/* neon LIVE sign (10px scale on every page); a click flickers the letters off and on */\n.neon{font-size:10px;position:relative;display:flex;align-items:center;justify-content:center;width:13.2em;height:5.8em;border-radius:.9em;\n  background:radial-gradient(ellipse 70% 75% at 50% 50%,rgba(255,225,225,.55),rgba(255,225,225,0) 70%),linear-gradient(160deg,#d0464a,#9c2a2f);\n  text-decoration:none;cursor:pointer;overflow:hidden;border:0;padding:0;box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 .6em 1.8em rgba(0,0,0,.18)}\n.neon::before{content:\"\";position:absolute;inset:.6em;border-radius:.6em;border:.2em solid #ff5559;\n  box-shadow:0 0 .2em rgba(248,74,78,1),0 0 .6em rgba(248,74,78,.9),0 0 1.4em rgba(248,74,78,.6),inset 0 0 .6em rgba(248,74,78,.7),inset 0 0 1.4em rgba(248,74,78,.35)}\n.neon::after{content:\"\";position:absolute;inset:.7em;border-radius:.5em;border:.1em solid rgba(255,255,255,.75);filter:blur(.3px)}\n.neon .w{position:relative;font:800 2.7em/1 var(--f-head);letter-spacing:.08em;padding-left:.08em;color:transparent;-webkit-text-stroke:.06em #fff;\n  text-shadow:0 0 .11em rgba(255,235,235,.95),0 0 .3em rgba(255,235,235,.8),0 0 .6em rgba(255,235,235,.55),0 0 1.04em rgba(255,235,235,.35)}\n.neon .w::after{content:attr(data-t);position:absolute;inset:0;padding-left:.08em;color:transparent;-webkit-text-stroke:.026em #fff;text-shadow:none}\n.neon:hover{filter:brightness(1.12)}\n.neon.flick .w{animation:neonflick .52s steps(1,end)}\n.neon.flick{animation:neondim .52s steps(1,end)}\n@keyframes neonflick{0%{opacity:1}12%{opacity:.06}24%{opacity:1}36%{opacity:.08}52%{opacity:1}100%{opacity:1}}\n@keyframes neondim{12%,36%{background-size:0 0,100% 100%}24%,52%{background-size:100% 100%,100% 100%}}\n/* blue neon SHUFFLE sign (the receiver's meter blues), the count under it */\n.neon.blue{width:auto;padding:0 2.3em;gap:1.2em;background:radial-gradient(ellipse 70% 75% at 50% 50%,rgba(46,119,250,.55),rgba(46,119,250,0) 70%),linear-gradient(160deg,#0b2a6e,#03133d)}\n.neon.blue::before{border-color:#2e77fa;box-shadow:0 0 .2em rgba(46,119,250,1),0 0 .6em rgba(46,119,250,.9),0 0 1.4em rgba(46,119,250,.6),inset 0 0 .6em rgba(46,119,250,.7),inset 0 0 1.4em rgba(46,119,250,.35)}\n.neon.blue .w{font-size:2.7em;letter-spacing:.08em;padding-left:.08em;text-shadow:0 0 .11em rgba(205,225,255,.95),0 0 .3em rgba(205,225,255,.8),0 0 .6em rgba(205,225,255,.55),0 0 1.04em rgba(205,225,255,.35)}\n.neon .lit{position:relative;display:flex;align-items:center;gap:1em}\n.neon.blue svg{width:3em;height:3em;overflow:visible;filter:drop-shadow(0 0 .12em rgba(205,225,255,.95)) drop-shadow(0 0 .35em rgba(205,225,255,.75)) drop-shadow(0 0 .8em rgba(205,225,255,.45))}\n.neon.blue svg path{fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}\n.neon.flick .lit{animation:neonflick .52s steps(1,end)}\n.neon[disabled]{opacity:.4;cursor:default}\n.shuf-f{display:flex;flex-direction:column;align-items:center;gap:6px;align-self:center}\n.stats{align-items:flex-end}\n/* album page: blue neon PLAY sign (same look and size as SHUFFLE), the song count under it */\n.play-f{display:flex;flex-direction:column;align-items:center;gap:8px}\n.neon.play{padding:0 3.2em}   /* the counts' bottoms line up with the bottom of the SHUFFLE sign */\n.stats .shuf-f{align-self:flex-end}\n.live-head .shuf-f .neon{font-size:10px}   /* the same size as on the home page */\n.stats .neon .lit{flex-direction:row;align-items:center}   /* the stats row stacks its spans; the sign's symbol and word stay side by side */\n.stats .neon .w{display:inline-block}\n.shuf-f .shuf-count{color:#4a4a4a;letter-spacing:.14em;white-space:nowrap}\n.wrap.photo .mast .shuf-f .shuf-count,.live-hero .shuf-f .shuf-count{color:#fff}\n.neon-cap{display:flex;justify-content:space-between;width:9.9em;margin:.6em auto 0;font-size:10px}\n.neon-cap span{font:600 11px/1.4 var(--f-body);text-transform:uppercase;color:var(--muted)}\n.live-f{align-items:center;margin-top:8px}\n.live-head .neon{font-size:10px}   /* the same size as on the home page */\n.live-title{display:flex;flex-direction:column;align-items:center}\n/* album page: concerts you've seen by this artist, under the Discogs link */\n.artist-disco{max-width:760px;margin:0 0 44px}\n.artist-disco.two{max-width:none;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px 56px;align-items:start}\n.artist-disco .disco h3{margin-top:0}\n.artist-disco .alb-live{margin-top:0}\n@media (max-width:760px){.artist-disco.two{grid-template-columns:minmax(0,1fr)}.artist-disco .alb-live{margin-top:20px}}\n/* \"THE COLLECTION\" in SHUFFLE's neon block letters, with a back arrow: the link back to the home page */\n.back.neonhome{--nh:10px;font-size:var(--nh)!important;letter-spacing:0;position:relative;display:inline-flex;align-items:center;justify-content:center;height:5.8em;padding:0 2.3em!important;margin:22px 0 26px;border-radius:.9em;overflow:hidden;text-decoration:none;\n  background:radial-gradient(ellipse 70% 75% at 50% 50%,rgba(46,119,250,.55),rgba(46,119,250,0) 70%),linear-gradient(160deg,#0b2a6e,#03133d);box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 .6em 1.8em rgba(0,0,0,.2)}\n.back.neonhome::before{content:\"\";position:absolute;inset:.6em;border-radius:.6em;border:.2em solid #2e77fa;\n  box-shadow:0 0 .2em rgba(46,119,250,1),0 0 .6em rgba(46,119,250,.9),0 0 1.4em rgba(46,119,250,.6),inset 0 0 .6em rgba(46,119,250,.7),inset 0 0 1.4em rgba(46,119,250,.35)}\n.back.neonhome::after{content:\"\";position:absolute;inset:.7em;border-radius:.5em;border:.1em solid rgba(255,255,255,.75);filter:blur(.3px)}\n.back.neonhome .lit{position:relative;display:flex;align-items:center;gap:1em}\n.back.neonhome svg{width:3em;height:3em;overflow:visible;filter:drop-shadow(0 0 .12em rgba(205,225,255,.95)) drop-shadow(0 0 .35em rgba(205,225,255,.75)) drop-shadow(0 0 .8em rgba(205,225,255,.45))}\n.back.neonhome svg path{fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}\n.back.neonhome .w{position:relative;font:800 2.7em/1 var(--f-head);letter-spacing:.08em;padding-left:.08em;color:transparent;-webkit-text-stroke:.06em #fff;\n  text-shadow:0 0 .11em rgba(205,225,255,.95),0 0 .3em rgba(205,225,255,.8),0 0 .6em rgba(205,225,255,.55),0 0 1.04em rgba(205,225,255,.35)}\n.back.neonhome .w::after{content:attr(data-t);position:absolute;inset:0;padding-left:.08em;color:transparent;-webkit-text-stroke:.026em #fff;text-shadow:none}\n.back.neonhome:hover{filter:brightness(1.12)}\n.back.neonhome.flick .lit{animation:neonflick .52s steps(1,end)}\n.alb-live{margin-top:56px;display:flex;flex-direction:column;align-items:center}\n.alb-shows{list-style:none;margin:18px 0 0;padding:0;width:100%;font-size:14px}\n.alb-shows li{display:grid;grid-template-columns:7.2em minmax(0,1fr);gap:14px;padding:7px 0;border-bottom:1px solid var(--line);align-items:baseline}\n.alb-shows li:first-child{border-top:1px solid var(--line)}\n.alb-shows .d{font-variant-numeric:tabular-nums;color:var(--muted)}\n.alb-shows .v small{display:block;font-size:12.5px;color:var(--muted);line-height:1.35}\n.alb-shows .v small.t{color:var(--ink);font-style:italic;margin-top:2px}\n.alb-shows .v small.o{font-size:12px}\n/* Live! page: your concert video loops behind the heading (16:9 with the bottom 10% trimmed), down to the line above Sort by */\n.live-hero{position:relative;aspect-ratio:1280/648;overflow:hidden;align-content:flex-end;padding:0 clamp(16px,3vw,36px) clamp(18px,3vw,34px);border-bottom:0;background:#000 center/cover}\n.live-hero .live-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;z-index:0}\n.live-hero::after{content:\"\";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,0) 45%,rgba(0,0,0,.7))}\n.live-hero > :not(video){position:relative;z-index:1}\n.live-hero > .back.neonhome{position:absolute;top:clamp(14px,2.4vw,26px);left:clamp(14px,2.4vw,28px);margin:0;z-index:2}   /* the way home sits in the video's top left */\n.wrap.livepg .live-hero{margin-top:22px}\n.live-hero .label{color:rgba(255,255,255,.85)}\n.live-hero .shuffle{border-color:#fff;color:#fff;background:rgba(0,0,0,.35)}\n.live-hero .shuffle .label{color:rgba(255,255,255,.75)}\n@media (prefers-reduced-motion:reduce){.live-hero .live-bg{display:none}}\n@media (min-width:701px){.live-hero > .shuf-f{position:absolute;left:50%;transform:translateX(-50%);bottom:clamp(12px,2.25vw,27px);z-index:1}}   /* Shuffle centred on the page, like the home page */\n@media (max-width:700px){.live-hero{aspect-ratio:auto;min-height:50.6vw;padding-top:22px}}   /* phone: tall enough for the sign and Shuffle; the video fills it */\n.live-title h2{margin:0}\n/* Live! page */\n.live-sort{display:flex;gap:0;margin:0 0 14px;align-items:center}\n.live-sort .label{margin-right:12px}\n.live-sort button{all:unset;cursor:pointer;font:600 13px/1 var(--f-head);padding:8px 14px;border:1.5px solid var(--line);margin-left:-1.5px;color:var(--muted)}\n.live-sort button[aria-pressed]{border-color:var(--ink);background:var(--ink);color:var(--paper);position:relative}\n.shows-wrap{display:grid;grid-template-columns:repeat(var(--cols,1),minmax(0,1fr));gap:0 44px;margin:0 0 56px;align-items:stretch}\n.shows{list-style:none;padding:0}\n.shows-wrap{margin:0 0 56px}\n.shows li.hd-row{border-top:2px solid var(--ink)}\n.shows li.empty{border-bottom:0}\n.shows li{display:grid;grid-template-columns:17em 6.6em minmax(0,1fr);gap:14px;padding:5.5px 0;border-bottom:1px solid var(--line);font-size:15px;align-items:baseline}\n.shows .ar .nm{font:600 16px/1.3 var(--f-head);color:var(--ink);text-decoration:none}      /* headliner */\n.shows li.op .ar .nm{font-weight:400;font-size:15px}                                        /* opening act */\n.shows .ar a.nm{border-bottom:1.5px solid var(--accent)}                                     /* in The Collection */\n.shows .dt{font-variant-numeric:tabular-nums;color:var(--muted);font-size:14px}\n.shows .vn small,.shows .ar small{display:block;color:var(--muted);font-size:12px}\n.shows .ar small{font-weight:400;margin-top:3px;line-height:1.35}   /* the tour name, under the artist */\n.shows .hd{font:600 11px/1 var(--f-head);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);padding:10px 0 8px}\n.live-sec{font:600 22px/1.2 var(--f-head);letter-spacing:-.015em;margin:8px 0 14px}\n.live-sec .label{margin-left:10px}\n.shows-wrap.shows.upcoming{margin:0 0 44px}\n.shows.upcoming li{grid-template-columns:17em 8.4em minmax(0,1fr)}\n.live-albums h3{font:600 22px/1.2 var(--f-head);letter-spacing:-.015em;margin:0 0 18px;padding-top:24px;border-top:2px solid var(--ink)}\n@media (max-width:640px){\n  .shows li,.shows.upcoming li{grid-template-columns:1fr auto;gap:2px 12px}\n  .shows .vn{grid-column:1 / -1}\n  .shows li.hd-row{display:none}\n}\n/* tracklist and personnel sit under the cover, in the left column */\n.side li .tt{min-width:0}\n.side li .tt .song{display:inline-flex}\n.track-col .tar{font-size:.82em;color:var(--muted,#777);margin-left:.15em}\n.track-col .tar a{color:inherit;text-decoration:underline;text-decoration-color:rgba(0,0,0,.25);text-underline-offset:2px}\n.track-col .tar a:hover{color:var(--ink,#111)}\n.track-col{grid-area:tracks;min-width:0}\n.track-col h3{font:600 22px/1.2 var(--f-head);letter-spacing:-.015em;margin:0 0 14px}\n.track-col .sides{grid-template-columns:minmax(0,1fr)}\n.track-col .pers{margin-top:34px}\n/* more albums by the artist: one row of covers across the page */\n.more-by{margin-top:56px;padding-top:24px;border-top:2px solid var(--ink)}\n.more-by h3{font:600 22px/1.2 var(--f-head);letter-spacing:-.015em;margin:0 0 18px}\n.more-by h3 a{text-decoration:none;border-bottom:2px solid var(--accent)}\n/* (was one sideways-scrolling row: .more-row) \u2014 now wraps into rows like every other album grid */\n.album .sleeve img{box-shadow:0 3px 5px var(--shadow-near),0 10px 20px var(--sleeve-shadow),0 32px 58px var(--sleeve-shadow)}\n.album .sleeve{width:85%}\n.cover-col{min-width:0}\n.playalb-row{width:85%;display:flex;justify-content:center;margin-top:27px}   /* 20% closer to the cover than the old 34px */\n.playalb-row .shuffle{align-self:auto;flex:none!important}\n.playalb-row .shuffle .tx{display:flex;flex-direction:column;align-items:flex-start;text-align:left}\n.album .disc{transform:translateX(17%);animation:slideOut 1.1s cubic-bezier(.2,.7,.2,1) .3s both}\n@keyframes slideOut{from{transform:translateX(0)}}\n.side-col{display:flex;flex-direction:column;gap:24px;min-width:0}\n.album h2{font:600 clamp(32px,4.6vw,50px)/1.05 var(--f-head);letter-spacing:-.025em;margin:8px 0 8px;text-wrap:balance}\n.album .by{font-size:18px;font-weight:400}\n.album .by a{text-decoration:none;border-bottom:2px solid var(--accent)}\n.pills{display:flex;flex-wrap:wrap;gap:6px}\n.pill{font:500 12px var(--f-body);padding:4px 10px;background:var(--panel)}\n.pill.ed{background:var(--ink);color:var(--on-ink)}\na.pill{text-decoration:none;color:inherit}\na.pill:hover,a.pill:focus-visible{background:var(--accent);color:#fff}\n.listen{display:flex;flex-wrap:wrap;gap:10px}\n.btn{display:inline-flex;align-items:center;gap:9px;font:500 14px var(--f-body);padding:11px 20px;text-decoration:none;border:2px solid var(--ink);background:transparent;color:var(--ink)}\n.btn:hover{background:var(--ink);color:var(--on-ink)}\n.btn svg{width:16px;height:16px;flex:none}\n/* Spotify / YouTube Music: an unlit neon sign (milky tube, grey edges) that lights up blue, like SHUFFLE, only while pointed at */\n.btn.btn{position:relative;overflow:hidden;box-sizing:border-box;border:0;border-radius:6px;height:42px;padding:0 20px;gap:10px;font:800 13px/1 var(--f-head);letter-spacing:.09em;text-transform:uppercase;color:#fff;\n background:radial-gradient(ellipse 88% 92% at 50% 50%,rgba(46,119,250,.72),rgba(46,119,250,0) 76%),linear-gradient(160deg,#0b2a6e,#03133d);box-shadow:0 2px 7px rgba(0,0,0,.2)}\n.btn.btn .t{position:relative;color:transparent;-webkit-text-stroke:.75px #fff;text-shadow:0 0 1.5px rgba(205,225,255,.95),0 0 4px rgba(205,225,255,.8),0 0 8px rgba(205,225,255,.55),0 0 13px rgba(205,225,255,.35)}\n.btn.btn::before{content:\"\";position:absolute;inset:3.5px;border-radius:4px;border:1.3px solid #2e77fa;pointer-events:none;\n box-shadow:0 0 1.5px rgba(46,119,250,1),0 0 4px rgba(46,119,250,.9),0 0 9px rgba(46,119,250,.6),inset 0 0 4px rgba(46,119,250,.7),inset 0 0 9px rgba(46,119,250,.45)}\n.btn.btn::after{content:\"\";position:absolute;inset:4.2px;border-radius:3px;border:.7px solid rgba(255,255,255,.75);pointer-events:none}\n.btn.btn svg{position:relative;width:17px;height:17px;color:#fff;filter:drop-shadow(0 0 1px rgba(205,225,255,.95)) drop-shadow(0 0 3px rgba(205,225,255,.75)) drop-shadow(0 0 6px rgba(205,225,255,.45))}\n.btn.btn:hover{color:#fff;filter:brightness(1.12)}\n.btn.btn[data-b2-never]{background:#fff;box-shadow:none}\n.btn.btn[data-b2-never]::before{border:2.2px solid #efede8;box-shadow:0 0 0 .7px #a3a3a3,inset 0 0 0 .7px #a3a3a3}\n.btn.btn[data-b2-never]::after{display:none}\n.btn.btn[data-b2-never] .t{color:#f1efea;-webkit-text-stroke:.8px #9c9c9c;text-shadow:none}\n.btn.btn[data-b2-never] svg{color:#9c9c9c;filter:none}\n/* mrjonessf ranking badge: an always-lit gold neon sign the size of the Spotify button, MRJONESSF over 5 stars (lit stars on the right), no link */\n.rankb{position:relative;box-sizing:border-box;display:inline-flex;flex:none;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:1px 12px 0;width:129px;height:42px;border-radius:6px;overflow:hidden;\n --tb:255,216,64;--lg:255,236,150;background:radial-gradient(ellipse 88% 92% at 50% 50%,rgba(var(--tb),.55),rgba(var(--tb),0) 76%),linear-gradient(160deg,#4d420a,#1f1a03);box-shadow:0 2px 7px rgba(0,0,0,.2)}\n.rankb::before{content:\"\";position:absolute;inset:3.5px;border-radius:4px;border:1.3px solid rgb(var(--tb));pointer-events:none;\n box-shadow:0 0 1.5px rgba(var(--tb),1),0 0 4px rgba(var(--tb),.9),0 0 9px rgba(var(--tb),.6),inset 0 0 4px rgba(var(--tb),.7),inset 0 0 9px rgba(var(--tb),.45)}\n.rankb::after{content:\"\";position:absolute;inset:4.2px;border-radius:3px;border:.7px solid rgba(255,255,255,.75);pointer-events:none}\n.rankb .rl{position:relative;font:800 10px/1 var(--f-head);letter-spacing:.16em;padding-left:.16em;color:transparent;-webkit-text-stroke:.55px #fff;white-space:nowrap;\n text-shadow:0 0 1.5px rgba(var(--lg),.95),0 0 4px rgba(var(--lg),.75),0 0 8px rgba(var(--lg),.45)}\n.rankb .rs{position:relative;display:flex;gap:5px;line-height:0}\n.rankb .rs i{display:block;width:11px;height:11px}\n.rankb .rs svg{display:block;width:11px;height:11px;overflow:visible;fill:none;stroke-width:1.15;stroke-linejoin:round}\n.rankb .rs .on svg{stroke:#fff;fill:rgba(var(--lg),.35);filter:drop-shadow(0 0 1px rgba(var(--lg),.95)) drop-shadow(0 0 3px rgba(var(--lg),.75))}\n.rankb .rs .off svg{stroke:rgba(var(--lg),.28)}\na.rankb{text-decoration:none;cursor:pointer;border:0}\na.rankb:hover,a.rankb:focus-visible{filter:brightness(1.18) saturate(1.1);border:0}\na.rankb:focus-visible{outline:2px solid rgb(var(--tb));outline-offset:2px}\n.rankb.flick .rl,.rankb.flick .rs{animation:neonflick .52s steps(1,end)}\n.rankb.flick::before,.rankb.flick::after{animation:coreflick .52s steps(1,end)}\n.player.big .rankb.bigrank{grid-column:3;grid-row:3;align-self:end;justify-self:center;margin-top:16px}\n.player:not(.big) .rankb.bigrank{display:none}\n/* \"Sort by\" buttons (LIVE and Top 100 pages) as neon: the chosen one is the lit orange sign, the others are signs that are off, like the home page filters */\n.live-sort{gap:8px}\n.live-sort .label{margin-right:6px}\n.live-sort button{position:relative;margin:0;border:0;padding:0 12px;border-radius:6px;box-sizing:border-box;height:34px;background:#fff;color:#f1efea;font:800 12.5px/34px var(--f-head);letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;-webkit-text-stroke:.8px #9c9c9c;box-shadow:0 0 0 .7px #a3a3a3}\n.live-sort button::before{content:\"\";position:absolute;inset:3.5px;border-radius:4px;border:2.2px solid #efede8;box-shadow:0 0 0 .7px #a3a3a3,inset 0 0 0 .7px #a3a3a3;pointer-events:none}\n.live-sort button:hover{background:#fafafa}\n.live-sort button[aria-pressed]{overflow:hidden;border:0;background:radial-gradient(ellipse 75% 95% at 50% 50%,#dc6831 0%,#c4561f 45%,#8e3812 85%,#6e2a0b 100%);box-shadow:0 3px 9px rgba(0,0,0,.18);color:transparent;-webkit-text-stroke:.75px #fff;text-shadow:0 0 2px rgba(255,226,205,.95),0 0 5px rgba(255,226,205,.75),0 0 10px rgba(255,200,170,.45)}\n.live-sort button[aria-pressed]::before{border:1.3px solid #ff9a5e;box-shadow:0 0 1.5px rgba(220,104,49,1),0 0 4px rgba(220,104,49,.9),0 0 9px rgba(220,104,49,.55),inset 0 0 4px rgba(220,104,49,.6)}\n.live-sort button[aria-pressed]::after{content:\"\";position:absolute;inset:4.2px;border:.7px solid rgba(255,255,255,.75);border-radius:3px;pointer-events:none}\n.live-sort button:focus-visible{outline:2px solid #dc6831;outline-offset:2px}\n/* ---- Shelves: white cube shelving lit by warm LED strips, records standing in each cubby ---- */\n.wall-head{display:flex;align-items:center;gap:18px;flex-wrap:wrap}\n.wall-title{font:800 clamp(28px,4vw,44px)/1 var(--f-head);letter-spacing:.02em;margin:0 0 6px}\n.wall-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 0 12px}\n.decwall{margin:4px 0 26px}\n.decwall{position:relative}\n.wall-signs{position:absolute;z-index:8;transform:translate(-50%,-50%) scale(1.7);display:flex;flex-wrap:wrap;justify-content:center;max-width:62vw;gap:10px 14px;align-items:center;pointer-events:none;filter:drop-shadow(0 8px 18px rgba(0,0,0,.55))}\n.wall-signs .chips{display:flex;margin:0;padding:0;flex-wrap:nowrap}\n.wall-signs .chip{pointer-events:none;margin:0}\n.wall-signs .chip.fav.top{width:auto!important;max-width:none!important;min-width:max-content;padding-inline:20px!important;overflow:visible}\n\n.wall-bar input[type=range]{width:min(320px,60vw);accent-color:#dc6831}\n.wall-scroll{overflow:auto;max-height:82vh;border-radius:6px;background:radial-gradient(ellipse 80% 70% at 50% 40%,#5d5a52,#2e2c28 75%,#1d1c1a);padding:0;-webkit-overflow-scrolling:touch}\n.wall-size{position:relative;margin:0 auto}\n.wall{position:absolute;left:0;top:0;transform-origin:0 0;display:grid;grid-auto-rows:540px;gap:26px;padding:28px;box-sizing:content-box;\n background:linear-gradient(180deg,#fbfaf7,#efede6);box-shadow:0 30px 60px rgba(0,0,0,.55),0 4px 14px rgba(0,0,0,.4),inset 0 0 0 1px rgba(255,255,255,.6)}\n.wall .cub{position:relative;background:linear-gradient(180deg,#d9d2bd 0%,#cfc6ad 55%,#b9ae92 100%);\n box-shadow:inset 0 10px 18px rgba(0,0,0,.22),inset 10px 0 16px -6px rgba(0,0,0,.25),inset -10px 0 16px -6px rgba(0,0,0,.25),inset 0 -6px 10px -4px rgba(0,0,0,.2)}\n.wall .cub::before{content:\"\";position:absolute;left:4px;right:4px;top:3px;height:6px;border-radius:3px;z-index:3;pointer-events:none;\n background:linear-gradient(180deg,#fff8e6,#ffe7b0);box-shadow:0 0 6px 2px rgba(255,226,160,.95),0 0 26px 8px rgba(255,214,140,.55)}\n.wall .cub::after{content:\"\";position:absolute;inset:0;z-index:2;pointer-events:none;\n background:radial-gradient(ellipse 95% 60% at 50% -6%,rgba(255,226,170,.55),rgba(255,210,140,.18) 45%,rgba(0,0,0,0) 70%),linear-gradient(180deg,rgba(0,0,0,0) 70%,rgba(0,0,0,.28));mix-blend-mode:normal}\n.wall .plate{position:absolute;left:50%;top:-22px;transform:translateX(-50%);z-index:4;font:800 15px/1 var(--f-head);letter-spacing:.14em;color:#4a463d;background:linear-gradient(180deg,#f7f5ef,#e3dfd4);\n padding:3px 12px 3px 14px;border-radius:2px;box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 1px 2px rgba(0,0,0,.25);white-space:nowrap}\n.wall .cub.cdc .plate.mid{left:8px;top:calc(50% - 10px);transform:none;font-size:12px;padding:2px 8px 2px 9px;z-index:6}\n.wall .rk{position:absolute;left:6px;right:6px;bottom:0;top:0;padding-top:22px;display:flex;align-items:flex-end;gap:0;overflow:hidden}\n.wall .sp{position:relative;flex:0 0 14px;width:14px;margin-right:.5px;transform:rotate(var(--lean,0deg));transform-origin:50% 100%;\n background-image:var(--sprite);background-repeat:no-repeat;\n box-shadow:inset 1px 0 0 rgba(255,255,255,.35),inset -1px 0 0 rgba(0,0,0,.45),1px 0 2px rgba(0,0,0,.35);text-decoration:none;border:0;cursor:pointer;transition:transform .12s,filter .12s}\n.wall .sp::after{content:\"\";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,.18),rgba(255,255,255,0) 35%,rgba(0,0,0,0) 70%,rgba(0,0,0,.25)),\n linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 18%)}\n.wall .sp i{position:absolute;inset:6px 0;writing-mode:vertical-rl;font:700 8.5px/14px var(--f-head);letter-spacing:.03em;color:#1c1b18;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-style:normal;\n text-shadow:0 0 2px rgba(255,255,255,.75)}\n.wall .sp.dk i{color:#f6f3ea;text-shadow:0 0 2px rgba(0,0,0,.85)}\n.wall .sp.up,.wall .sp:focus-visible{transform:translateY(-14px) rotate(0deg);filter:brightness(1.12);z-index:5;outline:none}\n.wall .rk.loose .sp:nth-last-child(-n+3){--lean:-4deg}\n.wall .cub.cdc .rk.top{top:0;bottom:50%;padding-top:22px}\n.wall .cub.cdc .rk.bot{top:50%;bottom:0;padding-top:14px}\n.wall .cub.cdc .midshelf{position:absolute;left:0;right:0;top:calc(50% - 7px);height:14px;z-index:3;background:linear-gradient(180deg,#fbfaf6,#e9e6dd 60%,#d6d1c4);\n box-shadow:0 3px 6px rgba(0,0,0,.28),0 -1px 0 rgba(255,255,255,.7) inset}\n.wall .cub.cdc .midshelf::after{content:\"\";position:absolute;left:4px;right:4px;top:100%;height:5px;border-radius:3px;background:linear-gradient(180deg,#fff8e6,#ffe7b0);box-shadow:0 0 6px 2px rgba(255,226,160,.9),0 0 22px 6px rgba(255,214,140,.45)}\n.wall .sp.cd i{inset:4px 0;font-size:7.5px}\n.wall .secsign{position:absolute;z-index:9;transform:translate(-50%,-50%) scale(3.2);pointer-events:none;filter:drop-shadow(0 6px 12px rgba(0,0,0,.5))}\n.wall .secsign.cd{transform:translate(-50%,-50%) scale(2.2)}\n.wall .secsign .chips{display:flex;margin:0;padding:0}\n.wall .secsign .chip{pointer-events:none;margin:0}\n.wall-pop{position:fixed;z-index:60;width:300px;pointer-events:none;background:#111;border-radius:4px;box-shadow:0 18px 40px rgba(0,0,0,.5);overflow:hidden}\n.wall-pop img{display:block;width:300px;height:300px;object-fit:cover}\n.wall-pop .t{padding:8px 10px 10px;color:#f1efea;display:flex;flex-direction:column;gap:2px}\n.wall-pop .t b{font:700 14px/1.25 var(--f-head)}.wall-pop .t span{font:500 12px/1.3 var(--f-body);color:#bdb8ad}\n@media (hover:none) and (pointer:coarse){.wall-pop{display:none}}\n.notes{border-left:2px solid var(--accent);padding:2px 0 2px 18px;max-width:60ch;font-weight:300;font-size:16px}\n.notes p{margin:0}\n.notes.placeholder{color:var(--muted);border-left-style:dashed;font-size:14px}\n.facts{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:8px 22px;margin:0;font-size:14px;padding-top:20px;border-top:1px solid var(--line)}\n.facts dt{color:var(--muted)}\n.facts dd{margin:0;min-width:0;font-variant-numeric:tabular-nums}\n.facts a{text-decoration:none;border-bottom:1px solid var(--accent)}\n\n/* back of the sleeve */\n.back-sleeve{margin-top:56px;display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:44px;background:var(--panel);padding:32px max(16px,3vw)}\n.back-sleeve h3{font:600 22px/1.2 var(--f-head);letter-spacing:-.015em;margin:0 0 14px}\n.sides{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px 32px}\n.boxalb{font:700 19px/1.25 var(--f-head);letter-spacing:-.01em;color:var(--accent,#f26b2a);margin:30px 0 -4px}\n.boxalb a{color:inherit;text-decoration:none;border-bottom:1.5px solid currentColor}\n.boxalb span{color:var(--muted);font-weight:500;font-size:15px}\n.sides > .boxalb:first-child{margin-top:4px}\n.side h4{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:0 0 4px;padding-bottom:6px;border-bottom:1.5px solid var(--ink)}\n.side h4 .label{color:var(--ink)}\n.side h4 span:last-child{font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}\n.side ol{list-style:none;margin:0;padding:0}\n.side li{display:grid;grid-template-columns:2.4em minmax(0,1fr) auto;gap:10px;padding:6px 0;border-bottom:1px solid var(--line);font-size:14px;line-height:1.4}\n.side li .p{font-size:12px;color:var(--muted);padding-top:1px}\n.side li .d{font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums;padding-top:1px}\n.credits{list-style:none;margin:0;padding:0;font-size:14px;display:flex;flex-direction:column;gap:8px;line-height:1.45}\n.credits .role{color:var(--muted)}\n.credits a.person{color:inherit;text-decoration:none;border-bottom:1px solid var(--line)}\n.credits a.person:hover,.credits a.person:focus-visible{color:var(--accent);border-color:var(--accent)}\n.album .cover-col .sleeve{cursor:zoom-in}\n/* the big cover: clicking the album cover shows it at about 3/4 of the screen; any click (or Esc) closes it */\n.zoom{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:rgba(10,10,10,.86);cursor:zoom-out;\n  animation:zoomBg .25s ease both;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}\n.zoom img{width:min(75vw,75vh);height:min(75vw,75vh);object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,.6);animation:zoomIn .3s cubic-bezier(.2,.7,.2,1) both}\n.zoom .cap{position:absolute;left:0;right:0;bottom:max(14px,3vh);text-align:center;color:#ddd;font-size:13px;letter-spacing:.04em}\n@keyframes zoomBg{from{opacity:0}}\n@keyframes zoomIn{from{transform:scale(.6);opacity:0}}\n.pager{display:flex;justify-content:space-between;gap:16px;margin-top:40px;padding-top:18px;border-top:1px solid var(--line);font-size:14px}\n.pager a{text-decoration:none;max-width:48%;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:4px}\n.pager a.pg-nx{text-align:right;align-items:flex-end}\n.pager .pg-cover{width:120px;aspect-ratio:1;object-fit:cover;margin-top:10px;box-shadow:0 2px 4px var(--shadow-near),0 8px 18px var(--sleeve-shadow);transition:transform .2s}\n.pager a:hover .pg-cover{transform:translateY(-3px)}\n@media (max-width:620px){.pager .pg-cover{width:96px}}\n.pager a:hover span{border-bottom:1px solid var(--accent)}\n\n/* playable songs + Spotify player bar */\n.side li .song{all:unset;cursor:pointer;display:flex;gap:8px;align-items:baseline;min-width:0}\n.side li .song:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.side li .song .ic{width:10px;flex:none;color:var(--muted);font-size:10px;transform:translateY(-1px)}\n.side li .song:hover,.side li.playing .song{color:var(--accent)}\n.side li .song:hover .ic,.side li.playing .ic{color:var(--accent)}\n.side li.playing{font-weight:500}\n.side li .d{display:flex;justify-content:flex-end;align-items:center;min-height:19px}\n/* spinning record: replaces the song length while that song is actually playing (1.8 s per turn = 33\u2153 rpm) */\n.rec-spin{display:none;width:16px;height:16px;border-radius:50%;flex:none;\n  background:\n    radial-gradient(circle, var(--paper) 0 7%, var(--accent) 8% 30%, transparent 31%),\n    repeating-radial-gradient(circle, transparent 0 1px, rgba(255,255,255,.07) 1px 1.6px),\n    conic-gradient(var(--vinyl) 0 8%, var(--vinyl-hi) 13%, var(--vinyl) 20% 58%, var(--vinyl-hi) 63%, var(--vinyl) 70%);\n  box-shadow:0 0 0 1px rgba(0,0,0,.15);animation:spin 1.8s linear infinite}\n.rec-spin.cd{background:radial-gradient(circle,var(--paper) 0 9%,rgba(255,255,255,.65) 10% 28%,transparent 30%),\n  conic-gradient(rgba(255,80,160,.35),rgba(255,210,60,.35),rgba(60,230,170,.35),rgba(60,140,255,.35),rgba(190,80,255,.35),rgba(255,80,160,.35)),\n  conic-gradient(#cfd2d6,#f4f5f7 25%,#b3b7bd 50%,#eceef1 75%,#cfd2d6);animation-duration:1s}\n.wrap.sp-live .side li.playing .len{display:none}\n.wrap.sp-live .side li.playing .rec-spin{display:block}\n.wrap.sp-paused .side li.playing .rec-spin{animation-play-state:paused}\n@keyframes spin{to{transform:rotate(360deg)}}\n.player{position:fixed;left:0;right:0;bottom:0;z-index:20;background:var(--paper);border-top:2px solid var(--ink);\n  padding:10px max(16px,env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px))}\n.player .in{max-width:1560px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,40%) minmax(0,1fr);gap:16px;align-items:center}\n.player .pl-left,.player .pl-right{display:flex;align-items:center;gap:14px;min-width:0}\n.player .pl-left{justify-content:space-between}\n.player .pl-right .x{margin-left:auto}\n.player .pl-mid{display:flex;align-items:center;justify-content:center;min-width:0}\n.player .pl-mid .embed{width:100%}\n.player .now{flex:1;min-width:0}\n@media (max-width:620px){.player .in{display:flex;gap:10px}.player .pl-left,.player .pl-right{display:contents}.player .pl-mid{flex:1}.player .pl-right .x{margin-left:0}}\n.player .now b{display:block;font:600 14px/1.3 var(--f-head);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.player .embed{flex:1;min-width:0;min-height:80px}   /* Spotify draws an 80 px player; a taller frame only left empty space below it */\n.player .embed iframe{display:block;border:0;width:100%}\n.player .msg{font-size:14px;color:var(--muted);flex:1}\n.player .msg a{color:var(--ink)}\n.player .x{all:unset;cursor:pointer;font-size:20px;line-height:1;padding:4px 8px;color:var(--muted)}\n.player .x:hover{color:var(--ink)}\n.wrap.has-player{padding-bottom:120px}\n/* signal-strength style meter beside the player: blue-lit face, needle swings while music plays */\n.player .pl-right{align-self:stretch}\n.player .meter{flex:none;width:180px;height:80px;align-self:flex-start;line-height:0;filter:drop-shadow(0 0 8px rgba(70,150,255,.4))}\n.player .meter svg{width:100%;height:100%;display:block}\n.player .meter.dj{filter:none}\n.player .meter.dj svg{display:none}\n.player .meter .m-dj{display:none}\n.player .meter.dj .m-dj{width:100%;height:80px;display:block;object-fit:contain}   /* same height as Spotify's dark player, tops lined up */\n@media (max-width:1100px){.player .meter{display:none}}\n\n/* quick-scroll bar on the right of album cover pages: shows while scrolling, drag it to move fast through long lists */\n.fastscroll{position:fixed;right:6px;top:14vh;bottom:var(--fs-bottom,24px);width:22px;z-index:19;opacity:0;pointer-events:none;transition:opacity .25s}\n.fastscroll.on{opacity:1;pointer-events:auto}\n.fastscroll::before{content:\"\";position:absolute;left:50%;top:0;bottom:0;width:2px;transform:translateX(-50%);background:rgba(0,0,0,.18)}\n.fastscroll .th{position:absolute;left:0;width:22px;height:54px;border-radius:11px;background:var(--ink);cursor:grab;touch-action:none;box-shadow:0 1px 4px rgba(0,0,0,.25)}\n.fastscroll .th:hover,.fastscroll.drag .th{background:var(--accent)}\n.fastscroll.drag .th{cursor:grabbing}\n.fastscroll .bub{position:absolute;right:32px;transform:translateY(-50%);background:var(--ink);color:#fff;font:600 13px/1.3 var(--f-head);padding:8px 12px;white-space:nowrap;max-width:60vw;overflow:hidden;text-overflow:ellipsis;display:none}\n.fastscroll .bub small{display:block;font-weight:400;opacity:.75;font-size:11px}\n.fastscroll.drag .bub,.fastscroll:hover .bub{display:block}\n@media (hover:none){.fastscroll{width:30px}.fastscroll .th{width:30px;height:60px;border-radius:15px}}\n\n@media (max-width:620px){.player .now{display:none}}\n/* facts + discography */\n.info{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;padding-top:20px;border-top:1px solid var(--line)}\n.info .facts{padding-top:0;border-top:0;align-content:start}\n.facts .cats a{text-decoration:none;border-bottom:1px solid var(--line)}\n.facts .cats a:hover,.facts .cats a:focus-visible{color:var(--accent);border-color:var(--accent)}\n.disco h3{font:600 22px/1.2 var(--f-head);margin:0 0 14px;letter-spacing:-.015em}   /* the same size as Tracklist and Personnel */\n.disco ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px;font-size:14px;line-height:1.35}\n.disco li{display:grid;grid-template-columns:3em minmax(0,1fr) auto 14px;gap:8px;align-items:start}\n.disco .mini-play{margin-top:2px}\n.disco .mini-play.mine{color:var(--accent);border-color:var(--accent)}      /* albums in the collection: orange triangle */\n.disco .mini-play.mine:hover,.disco .mini-play.mine.on{color:#fff}\n.disco .yr{color:var(--muted);font-variant-numeric:tabular-nums}\n.disco li.owned{font-weight:600}\n.disco li.owned a{text-decoration:none;border-bottom:1.5px solid color-mix(in srgb,var(--accent) 45%,transparent)}\n.disco li.owned a:hover,.disco li.owned a:focus-visible{border-bottom-color:var(--accent);color:var(--accent)}\n.disco li.current{font-weight:600;color:var(--accent)}\n.disco li.current .yr{color:var(--accent)}\n.disco .xt{font-weight:400;font-size:12px;color:var(--muted);white-space:nowrap}\n.disco .note{font-size:12px;color:var(--muted);margin:10px 0 0}\n/* award medals for best-of lists (original design: gold medal, orange ribbons) */\n/* the whole Best Of list under the albums when a Best Of button is on */\n.bestfull{margin-top:64px;padding-top:22px;border-top:2px solid var(--ink)}\n.bestfull+.bestfull{margin-top:48px}\n.bestfull h2{font:600 24px/1.2 var(--f-head);letter-spacing:-.01em;margin:0 0 4px}\n.bestfull .sub{color:var(--muted);font-size:14px;margin:0 0 18px}\n.bestfull .sub b{color:var(--accent);font-weight:600}\n.bestfull ol{list-style:none;margin:0;padding:0;columns:3 280px;column-gap:34px}\n.bestfull li{break-inside:avoid;display:grid;grid-template-columns:3.2em 1fr 14px;align-items:start;gap:8px;padding:5px 6px;font-size:14px;line-height:1.35;border-bottom:1px solid var(--panel);color:var(--muted)}\n.bestfull li .n{font-variant-numeric:tabular-nums;text-align:right;color:var(--muted)}\n.bestfull li .a{color:var(--ink)}\n.bestfull .mini-play{margin-top:2px}\n.bestfull .mini-play.mine{color:var(--accent);border-color:var(--accent)}\n.bestfull .mini-play.mine:hover,.bestfull .mini-play.mine.on{color:#fff}\n.bestfull li.own{background:color-mix(in srgb,var(--accent) 12%,transparent);color:var(--ink)}\n.bestfull li.own .n{color:var(--accent);font-weight:700}\n.bestfull li.own a{color:var(--ink);font-weight:600;text-decoration:none}\n.bestfull li.own a:hover{color:var(--accent);text-decoration:underline}\n.bestfull li.own a:not(.pfmini)::after{content:\" \u2192\";color:var(--accent)}\n.bestfull .xt{font-size:12px;font-weight:400;color:var(--muted);white-space:nowrap}\n.best-row{display:grid;grid-template-columns:max-content max-content 1fr;gap:8px 18px;align-items:start;font-size:14px;margin-top:18px;padding-top:16px;border-top:1px solid var(--line)}\n.best-lab{color:var(--muted);min-width:6.7em}\n.best-links a{text-decoration:none;border-bottom:1px solid var(--accent);line-height:1.9}\n.best-row .awards{margin-top:-2px}\n@media (max-width:620px){.best-row{grid-template-columns:max-content 1fr}.best-row .awards{grid-column:1/-1}}\n.awards{display:flex;flex-wrap:wrap;gap:8px 6px}\n/* Best Of awards: a small neon sign (two tube colours, a closed inner frame and an outer frame with gaps), list name above, ranking below */\n.award{width:90px;text-align:center;text-decoration:none;color:var(--ink);display:flex;flex-direction:column;align-items:center;gap:5px;border:0!important}\n.award .nm{font:600 10.5px/1.15 var(--f-head);min-height:2.3em;display:flex;align-items:flex-end;justify-content:center}\n.award .rk{font:700 13px/1 var(--f-head);letter-spacing:.02em}\n.award .sg{position:relative;width:84px;height:58px;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;\n background:radial-gradient(circle at 50% 45%,rgba(var(--t),.18),rgba(var(--t),0) 70%),linear-gradient(160deg,#1d2433,#0b0e16);box-shadow:0 2px 6px rgba(0,0,0,.25);transition:transform .15s}\n.award .sg::before{content:\"\";position:absolute;inset:4px;border-radius:6px;border:1.5px solid rgb(var(--t2));\n box-shadow:0 0 4px rgba(var(--t2),.9),0 0 9px rgba(var(--t2),.5),inset 0 0 4px rgba(var(--t2),.6);\n clip-path:polygon(0 0,62% 0,62% 8%,0 8%,0 0,0 0,0 100%,8% 100%,8% 0,38% 100%,100% 100%,100% 0,92% 0,92% 100%,38% 92%,38% 100%)}\n.award .sg::after{content:\"\";position:absolute;inset:10px 12px;border-radius:4px;border:1.5px solid rgb(var(--t));\n box-shadow:0 0 4px rgba(var(--t),.95),0 0 9px rgba(var(--t),.55),inset 0 0 4px rgba(var(--t),.6)}\n.award .sg i{font-style:normal;line-height:1;letter-spacing:.06em;font:800 10.5px/1 var(--f-head);position:relative;z-index:1}\n.award .sg .l1{color:transparent;-webkit-text-stroke:.7px #fff;text-shadow:0 0 3px rgba(var(--t),1),0 0 7px rgba(var(--t),.8),0 0 12px rgba(var(--t),.5)}\n.award .sg .l2{color:#fff;text-shadow:0 0 3px rgba(var(--t2),1),0 0 7px rgba(var(--t2),.8),0 0 12px rgba(var(--t2),.5)}\n.award.long .sg i{font-size:8px;letter-spacing:.04em}\n.award:hover .sg,.award:focus-visible .sg{transform:scale(1.06)}\n/* wikipedia columns */\n.wiki{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:44px;margin-top:28px;padding-top:24px;border-top:2px solid var(--ink)}\n.wiki h3{font:600 22px/1.2 var(--f-head);letter-spacing:-.015em;margin:4px 0 10px}\n.wiki p{margin:0 0 12px;max-width:62ch;font-size:15px}\n.wiki p.missing{color:var(--muted);font-size:14px}\n.wiki a.more{font-size:14px;text-decoration:none;border-bottom:1px solid var(--accent)}\n/* artist page */\n.artist-head{padding-block:4px 26px;margin-bottom:30px;border-bottom:1px solid var(--line)}\n.artist-head h2{font:600 clamp(36px,6vw,58px)/1.05 var(--f-head);letter-spacing:-.025em;margin:8px 0 0}\nfooter{margin-top:64px;padding-top:16px;border-top:1px solid var(--line);font-size:12px;color:var(--muted);display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:space-between}\n\n@media (max-width:760px){\n  .album,.back-sleeve,.wiki{grid-template-columns:minmax(0,1fr)}\n  /* phones: cover, title and buttons, then tracklist and personnel, then details, discography and Best Of */\n  .album{display:flex;flex-direction:column;gap:24px}\n  .album .side-col{display:contents}\n  .album .cover-col{order:1}.album .side-col > *{order:2}.album .track-col{order:3;margin-top:8px}.album .side-col > .info,.album .side-col > .best-row{order:4}\n  .wiki{gap:28px}\n  .album{gap:28px}\n  .album .sleeve{max-width:380px}\n  .playalb-row{max-width:380px}\n  .grid{grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px 14px}   /* was gap:26px 14px */\n  .site img{height:46px}\n}\n@media (max-width:1000px){.info{grid-template-columns:minmax(0,1fr)}}\n@media (prefers-reduced-motion:reduce){.disc{transition:none}.album .disc{animation:none}.rec-spin{animation:none}}\n/* ---- phones only (620 px wide and under): the desktop look is untouched ---- */\n@media (max-width:620px){\n  /* home: the records / CDs / artists / tracks / hours counts a third smaller */\n  .stats{gap:12px 0;justify-content:space-between}\n  .stats > .shuf-f{flex:1 1 100%}\n  .wrap.photo .mast > div:first-child{flex:1 1 100%}\n  .wrap.photo .mast h1{text-align:center}\n  .field input,.field select{font-size:16px}   /* iPhones zoom the whole page in on any box with smaller text when it's tapped, and stay zoomed */\n  #view.searching .live-f,#view.searching .tools .field:not(.grow),#view.searching .filters,#view.searching #bestFull{display:none}\n  .stats > span:not(.shuf-f){flex:0 0 auto}\n  .stats > span:not(.shuf-f) b{font-size:17px}\n  .stats > span:not(.shuf-f) .label{font-size:7px;letter-spacing:.12em}\n  .stats .st-days{font-size:7.5px;margin-top:0}\n  /* Live!: the way home above the video on white; LIVE and SHUFFLE side by side under it, with dark lettering above them */\n  .live-hero{display:grid;grid-template-columns:auto auto;justify-content:center;align-items:end;column-gap:22px;row-gap:16px;aspect-ratio:auto;min-height:0;padding:0;overflow:visible;background:none}\n  .wrap.livepg .live-hero{margin-top:6px}\n  .live-hero::after{display:none}\n  .live-hero > .back.neonhome{position:relative;top:auto;left:auto;grid-column:1/-1;grid-row:1;justify-self:start;--nh:6.4px}\n  .live-hero .live-bg{position:relative;inset:auto;grid-column:1/-1;grid-row:2;width:100%;height:auto;aspect-ratio:1280/648;display:block}\n  .live-hero .live-title,.live-hero .shuf-f{grid-row:3;align-items:center;align-self:stretch;display:flex;flex-direction:column;justify-content:flex-end;margin:0;padding:0}\n  .live-hero .live-title h2{line-height:0;margin:0}\n  .live-head .neon,.live-head .shuf-f .neon{font-size:8.4px}\n  .live-hero .label,.live-hero .shuf-f .shuf-count{color:var(--muted);font-size:9px;letter-spacing:.1em;text-align:center}\n  .live-hero .live-title .label{margin-bottom:6px}\n  .live-head .shuffle{margin-top:0}\n  .wrap.livepg .live-hero{padding-bottom:18px}\n}\n/* the close / clear \u00d7: a small white neon ring on dark grey (search box, the player bar, the big player) */\n.nx.nx.nx{all:unset;box-sizing:border-box;position:relative;width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;cursor:pointer;overflow:hidden;\n background:radial-gradient(circle at 50% 50%,rgba(225,225,225,.22),rgba(225,225,225,0) 72%),linear-gradient(160deg,#363636,#121212);box-shadow:0 2px 7px rgba(0,0,0,.25)}\n.nx.nx.nx::before{content:\"\";position:absolute;inset:3px;border-radius:50%;border:1.2px solid #eaeaea;pointer-events:none;\n box-shadow:0 0 1.5px rgba(225,225,225,1),0 0 4px rgba(225,225,225,.85),0 0 9px rgba(225,225,225,.5),inset 0 0 4px rgba(225,225,225,.6),inset 0 0 9px rgba(225,225,225,.35)}\n.nx.nx.nx::after{content:\"\";position:absolute;inset:3.7px;border-radius:50%;border:.6px solid rgba(255,255,255,.75);pointer-events:none}\n.nx svg{position:relative;width:12px;height:12px;overflow:visible;filter:drop-shadow(0 0 1px rgba(255,255,255,.95)) drop-shadow(0 0 3px rgba(255,255,255,.75)) drop-shadow(0 0 6px rgba(255,255,255,.45))}\n.nx svg path{fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round}\n.nx.nx.nx:hover,.nx.nx.nx:focus-visible{filter:brightness(1.18)}\n.nx.flick svg{animation:neonflick .52s steps(1,end)}\n.nx.flick::before,.nx.flick::after{animation:coreflick .52s steps(1,end)}   /* the ring blinks too */\n.qbox .qx.nx{position:absolute;right:2px;bottom:3.5px;display:grid}   /* always showing */\n.qbox.has .qx.nx{display:grid}\n/* the home page search: a box like the rating pages' search, with the grey neon \u00d7 inside it and the Return button beside it */\n.qrow{align-items:center}\n.field .qbox input{font:500 16px var(--f-body);padding:10px 48px 10px 13px;border:1.5px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink);min-height:46px;box-sizing:border-box}\n.field .qbox input:focus{border-color:var(--muted);outline:none}\n.field .qbox input::placeholder{font-size:14px;color:#9a958d}\n@media (max-width:620px){.field .qbox input::placeholder{font-size:13px}}\n.qbox .qx.nx{bottom:auto;top:50%;right:7px;transform:translateY(-50%)}\n.qgo.qgo{margin-bottom:0}\n.player:not(.big) .big-x.nx{display:none}\n.player.big .big-x.nx{display:grid;position:absolute;top:14px;right:16px}\n.player .x.nx[hidden]{display:none}\n\n/* phones: no shuffle and no on-page player; PLAY carries the Spotify logo and opens the Spotify app */\n.neon.play .spl,.play-f .ph-note{display:none}\n@media (max-width:620px){\n  .shuf-f .neon,#view .shuf-f:not(.home-count){display:none}\n  .stats > .shuf-f{text-align:center}\n  .stats > .shuf-f .shuf-count{margin:0}\n  .live-hero{grid-template-columns:auto;justify-content:center}\n  .neon.play .spl{display:block;width:2.6em;height:2.6em;flex:none;filter:drop-shadow(0 0 .1em rgba(205,225,255,.95)) drop-shadow(0 0 .35em rgba(205,225,255,.7))}\n  .neon.play .lit{gap:.9em}\n  .play-f .ph-note{display:block;margin-top:4px;font:600 10.5px/1.3 var(--f-head);letter-spacing:.14em;text-transform:uppercase;color:var(--muted);text-align:center}\n  .player{display:none!important}\n}\n\n/* Cover Art: half-width signs (two fill one standard column); the colours glow in their own colour, B&W like the \u00d7 buttons */\n.chip.nchip.mini{width:calc((var(--cw,124px) - 8px)/2);min-width:0;flex:none}\n.chip.nchip.mini svg.ic{position:relative;width:40px;height:24px;max-width:84%;overflow:visible;fill:none;stroke:#fff;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;\n filter:drop-shadow(0 0 1px rgba(var(--lg),.95)) drop-shadow(0 0 3px rgba(var(--lg),.75)) drop-shadow(0 0 6px rgba(var(--lg),.45))}\n.chip.nchip.mini .L{position:relative;font:800 19px/1 var(--f-head);color:transparent;-webkit-text-stroke:1.2px var(--lc,#fff);letter-spacing:.04em;\n text-shadow:0 0 2px rgba(var(--lg),.95),0 0 5px rgba(var(--lg),.85),0 0 10px rgba(var(--lg),.55)}\n.chip.nchip.mini .L.abc{font-size:15px;letter-spacing:-.05em;padding-right:.05em}\n.chip.nchip.mini .L.sm{font-size:14px;letter-spacing:.02em}\n.chip.nchip.mini.cr{--wall1:#5c0d12;--wall2:#260407;--tube:255,64,72;--lg:255,90,96;--lc:#ffd2d4}\n.chip.nchip.mini.co{--wall1:#5e2a08;--wall2:#281003;--tube:255,140,56;--lg:255,150,70;--lc:#ffe2c8}\n.chip.nchip.mini.cy{--wall1:#4d420a;--wall2:#1f1a03;--tube:255,216,64;--lg:255,222,90;--lc:#fff4c4}\n.chip.nchip.mini.cg{--wall1:#0c4a1d;--wall2:#03200a;--tube:64,224,110;--lg:90,232,130;--lc:#d2ffe0}\n.chip.nchip.mini.cb{--lc:#e2edff}\n.chip.nchip.mini.cp{--wall1:#3d1260;--wall2:#170527;--tube:186,92,255;--lg:200,130,255;--lc:#f0dcff}\n.chip.nchip.mini.cbw{--tube:234,234,234;--lg:255,255,255;--lc:#fff;background:radial-gradient(circle at 50% 50%,rgba(225,225,225,.22),rgba(225,225,225,0) 72%),linear-gradient(160deg,#363636,#121212)}\n.chip.nchip.mini.cbw::before{border-color:#eaeaea}\n.chip.nchip.mini.cbw[data-b2-never]{background:#fff}\n.chip.nchip.mini[data-b2-never] svg.ic{stroke:#9c9c9c;filter:none}\n.chip.nchip.mini[data-b2-never] .L{-webkit-text-stroke:1px #9c9c9c;text-shadow:none}\n\n/* SHUFFLE: the word alone in the tube, the sign the same size as before (it held the shuffle arrows) */\n#shuffle,#liveShuffle,#artistShuffle{width:22em;padding:0}\n#shuffle svg,#liveShuffle svg,#artistShuffle svg{display:none}\n\n/* small play buttons (album grids, discographies, Best Of / New Releases lists): neon signs, 22 px.\n   Albums in the collection: the standard orange. Albums not in the collection: the dark grey and white of the \u00d7 and B&W signs. */\n.mini-play.mini-play{all:unset;box-sizing:border-box;flex:none;position:relative;width:22px;height:22px;margin-top:1px;border-radius:4px;display:grid;place-items:center;cursor:pointer;color:#fff;\n --tc:#ff9a5e;--tg:220,104,49;--lg:255,226,205;\n background:radial-gradient(ellipse 75% 95% at 50% 50%,#dc6831 0%,#c4561f 45%,#8e3812 85%,#6e2a0b 100%);box-shadow:0 2px 6px rgba(0,0,0,.2)}\n.mini-play.mini-play::before{content:\"\";position:absolute;inset:2.5px;border-radius:2.5px;border:1px solid var(--tc);pointer-events:none;\n box-shadow:0 0 1px rgba(var(--tg),1),0 0 3px rgba(var(--tg),.9),0 0 7px rgba(var(--tg),.6),inset 0 0 3px rgba(var(--tg),.7),inset 0 0 7px rgba(var(--tg),.45)}\n.mini-play.mini-play::after{content:\"\";position:absolute;inset:3px;border-radius:2px;border:.5px solid rgba(255,255,255,.7);pointer-events:none}\n.mini-play.mini-play svg{position:relative;width:7.5px;height:8.8px;margin-left:1.3px;overflow:visible;\n filter:drop-shadow(0 0 .8px rgba(var(--lg),.95)) drop-shadow(0 0 2.5px rgba(var(--lg),.75)) drop-shadow(0 0 5px rgba(var(--lg),.45))}\n.mini-play.mini-play svg path{fill:none;stroke:#fff;stroke-width:1.4;stroke-linejoin:round}\n.disco .mini-play.mini-play:not(.mine),.bestfull .mini-play.mini-play:not(.mine){--tc:#eaeaea;--tg:225,225,225;--lg:255,255,255;\n background:radial-gradient(circle at 50% 50%,rgba(225,225,225,.22),rgba(225,225,225,0) 72%),linear-gradient(160deg,#363636,#121212)}\n.mini-play.mini-play:hover,.mini-play.mini-play.on{filter:brightness(1.18);color:#fff;background-color:transparent}\n.mini-play.mini-play:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.disco li{grid-template-columns:3em minmax(0,1fr) auto 22px;align-items:start}\n/* year and album title share the top line; the BEA number, Pitchfork score and play button are centered on that first line, even when the title wraps */\n.disco li>.yr,.disco li>span:nth-child(2){padding-top:3px}\n.disco li .beamini.top{margin-top:0}\n.disco li.owned a.pfmini,.disco li.owned a.pfmini:hover{border-bottom:0}\n.bestfull li{grid-template-columns:3.2em 1fr 22px;align-items:center}\n\n/* Genre signs: small pictures, each in its genre's colour; the chosen one becomes a full-size sign with its name */\n.chip.nchip.gk-red{--wall1:#5c0d12;--wall2:#260407;--tube:255,64,72;--lg:255,90,96}\n.chip.nchip.gk-org{--wall1:#5e2a08;--wall2:#281003;--tube:255,140,56;--lg:255,150,70}\n.chip.nchip.gk-amb{--wall1:#5a3c06;--wall2:#261802;--tube:255,184,40;--lg:255,196,80}\n.chip.nchip.gk-yel{--wall1:#4d420a;--wall2:#1f1a03;--tube:255,216,64;--lg:255,222,90}\n.chip.nchip.gk-grn{--wall1:#0c4a1d;--wall2:#03200a;--tube:64,224,110;--lg:90,232,130}\n.chip.nchip.gk-lim{--wall1:#344a08;--wall2:#141e02;--tube:170,240,40;--lg:190,245,90}\n.chip.nchip.gk-tea{--wall1:#0a4646;--wall2:#021d1e;--tube:40,224,204;--lg:110,240,224}\n.chip.nchip.gk-ice{--wall1:#0b4660;--wall2:#031d2a;--tube:70,200,255;--lg:150,225,255}\n.chip.nchip.gk-blu{}\n.chip.nchip.gk-pur{--wall1:#3d1260;--wall2:#170527;--tube:186,92,255;--lg:200,130,255}\n.chip.nchip.gk-pnk{--wall1:#5c0f3e;--wall2:#260418;--tube:255,70,180;--lg:255,120,200}\n.chip.nchip.gk-wht{--tube:234,234,234;--lg:255,255,255;background:radial-gradient(circle at 50% 50%,rgba(225,225,225,.22),rgba(225,225,225,0) 72%),linear-gradient(160deg,#363636,#121212)}\n.chip.nchip.gk-wht::before{border-color:#eaeaea}\n.chip.nchip.gk-wht[data-b2-never]{background:#fff}\n.chip.nchip.gbig{flex:none}\n.chip.nchip.gbig .w.sm{white-space:nowrap}\n.chip.nchip.mini .spk{position:relative;display:grid;place-items:center}\n.chip.nchip.mini .spk::before,.chip.nchip.mini .spk::after{content:\"\\2726\";position:absolute;font:9px/1 sans-serif;color:#fff;text-shadow:0 0 3px rgba(var(--lg),.9)}\n.chip.nchip.mini .spk::before{left:4px;top:3px}.chip.nchip.mini .spk::after{right:5px;bottom:2px;font-size:7px}\n.chip.nchip.mini .soul{position:relative;font:400 15.5px/1 Shrikhand,var(--f-head);letter-spacing:.01em;color:transparent;-webkit-text-stroke:.95px #fff;transform:rotate(-4deg) translateY(-1px);\n text-shadow:0 0 2px rgba(var(--lg),.95),0 0 5px rgba(var(--lg),.85),0 0 10px rgba(var(--lg),.55)}\n.chip.nchip.mini .soul::before,.chip.nchip.mini .soul::after{content:\"\\2726\";position:absolute;font:9px/1 sans-serif;-webkit-text-stroke:0;color:#fff;text-shadow:0 0 3px rgba(var(--lg),.9)}\n.chip.nchip.mini .soul::before{left:-6px;top:-4px}.chip.nchip.mini .soul::after{right:-7px;bottom:-3px;font-size:7px}\n.chip.nchip.mini[data-b2-never] .soul{-webkit-text-stroke:1px #9c9c9c;text-shadow:none}\n.chip.nchip.mini[data-b2-never] .spk::before,.chip.nchip.mini[data-b2-never] .spk::after,.chip.nchip.mini[data-b2-never] .soul::before,.chip.nchip.mini[data-b2-never] .soul::after{color:#b5b5b5;text-shadow:none}\n.chips .rest .gbreak{flex-basis:100%;height:0;margin-top:-8px}   /* the word buttons start on their own line under the signs */\n\n/* home page filter rows: every word box that isn't chosen is a neon sign that is off (the chosen one is the lit orange sign) */\n.chips[data-kind] .chip:not(.nchip):not(.row-more)[data-b2-never]{position:relative;border:0;padding:0 10px;border-radius:6px;box-sizing:border-box;height:34px;background:#fff;box-shadow:none;\n  color:#f1efea;font:800 12.5px/34px var(--f-head);letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;-webkit-text-stroke:.8px #9c9c9c;text-shadow:none;\n  box-shadow:0 0 0 .7px #a3a3a3}\n.chips[data-kind] .chip:not(.nchip):not(.row-more)[data-b2-never]::before{content:\"\";position:absolute;inset:3.5px;border-radius:4px;border:2.2px solid #efede8;box-shadow:0 0 0 .7px #a3a3a3,inset 0 0 0 .7px #a3a3a3;pointer-events:none}\n.chips[data-kind] .chip:not(.nchip):not(.row-more)[data-b2-never] small{opacity:1;font-size:.72em;margin-left:6px;-webkit-text-stroke:.6px #9c9c9c}\n.chips[data-kind] .chip:not(.nchip):not(.row-more)[data-b2-never] .ds{text-transform:none;font-size:.92em}\n.chips[data-kind] .chip:not(.nchip):not(.row-more)[data-b2-never]:hover{background:#fafafa}\n.chips[data-kind] .chip:not(.nchip):not(.row-more)[data-b2-never]:disabled{opacity:.45}\n\n/* Pitchfork review button: an always-lit neon sign in SHUFFLE's blue, the score in a double neon circle */\n.pfb{position:relative;display:inline-flex;align-items:center;gap:9px;height:42px;padding:0 16px 0 18px;border-radius:6px;box-sizing:border-box;text-decoration:none;color:#fff;\n --t:46,119,250;--g:205,225,255;font:800 13px/1 var(--f-head);letter-spacing:.09em;text-transform:uppercase;box-shadow:0 2px 7px rgba(0,0,0,.2);\n background:radial-gradient(ellipse 88% 92% at 50% 50%,rgba(46,119,250,.72),rgba(46,119,250,0) 76%),linear-gradient(160deg,#0b2a6e,#03133d);transition:filter .15s,transform .15s}\n.pfb::before{content:\"\";position:absolute;inset:3.5px;border-radius:4px;border:1.3px solid rgb(var(--t));pointer-events:none;\n box-shadow:0 0 1.5px rgba(var(--t),1),0 0 4px rgba(var(--t),.9),0 0 9px rgba(var(--t),.6),inset 0 0 4px rgba(var(--t),.7),inset 0 0 9px rgba(var(--t),.45)}\n.pfb::after{content:\"\";position:absolute;inset:4.2px;border-radius:3px;border:.7px solid rgba(255,255,255,.75);pointer-events:none}\n.pfb .t{position:relative;color:transparent;-webkit-text-stroke:.75px #fff;text-shadow:0 0 1.5px rgba(var(--g),.95),0 0 4px rgba(var(--g),.8),0 0 8px rgba(var(--g),.55)}\n.pfb .sc{position:relative;width:21px;height:21px;border-radius:50%;display:grid;place-items:center;flex:none;margin:0 6px;border:1.2px solid #fff;box-shadow:0 0 3px rgba(var(--g),.9),inset 0 0 3px rgba(var(--g),.7)}\n.pfb .sc::after{content:\"\";position:absolute;inset:-5.2px;border-radius:50%;border:1.2px solid #fff;box-shadow:0 0 3px rgba(var(--g),.9),0 0 7px rgba(var(--g),.5),inset 0 0 3px rgba(var(--g),.6)}\n.pfb .sc b{font:800 9.5px/1 var(--f-head);letter-spacing:0;color:#fff;text-shadow:0 0 2px rgba(var(--g),1),0 0 6px rgba(var(--g),.8)}\n.pfb .yr{position:relative;font:700 9.5px/1 var(--f-head);letter-spacing:.06em;color:#fff;opacity:.92;align-self:flex-end;margin-bottom:11px;text-shadow:0 0 2px rgba(var(--g),.9),0 0 5px rgba(var(--g),.6)}\n.pfb:hover,.pfb:focus-visible{filter:brightness(1.18)}\n.pfb:active,.pfmini:active{transform:scale(.97)}\n/* the small Pitchfork score button beside the play buttons in New Releases (same blue neon, always lit) */\n.bestfull.pfcol li{grid-template-columns:3.2em 1fr auto 22px}\n.pfmini{all:unset;box-sizing:border-box;position:relative;width:34px;height:22px;margin-top:1px;border-radius:4px;display:grid;place-items:center;cursor:pointer;--t:46,119,250;--g:205,225,255;\n background:radial-gradient(ellipse 88% 92% at 50% 50%,rgba(46,119,250,.72),rgba(46,119,250,0) 76%),linear-gradient(160deg,#0b2a6e,#03133d);box-shadow:0 1px 4px rgba(0,0,0,.2);transition:filter .15s,transform .15s}\n.bestfull li .pfmini::before,.disco li .pfmini::before{content:\"\";position:absolute;inset:2.5px;border-radius:2.5px;border:1px solid rgb(var(--t));box-shadow:0 0 3px rgba(var(--t),.9),inset 0 0 3px rgba(var(--t),.6);pointer-events:none}\n.bestfull li .pfmini::after,.disco li .pfmini::after{content:\"\";position:absolute;inset:3px;border-radius:2px;border:.5px solid rgba(255,255,255,.7);pointer-events:none}\n.pfmini b{position:relative;font:800 10px/1 var(--f-head);color:#fff;letter-spacing:0;text-shadow:0 0 2px rgba(var(--g),1),0 0 5px rgba(var(--g),.8)}\n.pfmini:hover,.pfmini:focus-visible{filter:brightness(1.25)}\n/* BestEverAlbums column in the Discography: the album's place among the artist's albums (1 = best), green neon number,\n   the top three circled; every number links to the artist's BestEverAlbums page. Key under the list. */\n.disco.hasbea li{grid-template-columns:3em minmax(0,1fr) 34px 34px 22px}\n/* my star rating, left of the BestEverAlbums rank: five small gold neon stars, lit from the right like the MRJONESSF sign (1 star = the far right one) */\n.disco.hasstars li{grid-template-columns:3em minmax(0,1fr) 50px 34px 22px}\n.disco.hasstars.hasbea li{grid-template-columns:3em minmax(0,1fr) 50px 34px 34px 22px}\n.dstars{display:flex;gap:2px;align-items:center;height:22px;margin-top:1px;line-height:0}\n.dstars i{display:block;width:8.5px;height:8.5px}\n.dstars svg{display:block;width:8.5px;height:8.5px;overflow:visible;stroke-width:1.3;stroke-linejoin:round}\n.dstars .on svg{fill:#ffd23f;stroke:#c98a00;filter:drop-shadow(0 0 1.2px rgba(255,196,40,.9)) drop-shadow(0 0 3px rgba(255,190,40,.5))}\n.dstars .off svg{fill:none;stroke:#d8d4cc}\n.srckey .dstars{width:50px;margin:0;flex:none}\n/* artist pages have room: bigger stars, the size of the MRJONESSF sign's */\n.artist-disco .disco.hasstars li{grid-template-columns:3em minmax(0,1fr) 72px 34px 22px}\n.artist-disco .disco.hasstars.hasbea li{grid-template-columns:3em minmax(0,1fr) 72px 34px 34px 22px}\n.artist-disco .dstars{gap:3px}\n.artist-disco .dstars i,.artist-disco .dstars svg{width:11.5px;height:11.5px}\n.artist-disco .srckey .dstars{width:72px}\n\n.beamini{all:unset;box-sizing:border-box;position:relative;width:34px;height:22px;margin-top:1px;display:grid;place-items:center;cursor:pointer;transition:filter .15s,transform .15s}\n.beamini b{position:relative;font:800 15px/1 var(--f-head);color:#0b7a2e;letter-spacing:0;text-shadow:0 0 1px rgba(11,122,46,.9),0 0 5px rgba(40,190,85,.6),0 0 10px rgba(40,190,85,.35)}\n.beamini.top b{box-sizing:border-box;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:13px;padding-top:1px;border:1.5px solid #0b7a2e;\n box-shadow:0 0 1px rgba(11,122,46,.9),0 0 5px rgba(40,190,85,.6),0 0 10px rgba(40,190,85,.35),inset 0 0 4px rgba(40,190,85,.45)}\n.beamini:hover,.beamini:focus-visible{filter:brightness(1.25)}\n.beamini:active{transform:scale(.97)}\n.disco li.owned a.beamini,.disco li.owned a.beamini:hover{border-bottom:0}\n.srckey{margin:18px 0 0;display:flex;flex-direction:column;gap:8px;font-size:13px;color:var(--muted)}\n.srckey>div{display:flex;align-items:center;gap:10px}\n.srckey .beamini,.srckey .pfmini{margin:0;flex:none}\n.srckey .beamini.top{height:24px}\n.srckey .pfmini{cursor:default}\n.srckey .pfmini::before{content:\"\";position:absolute;inset:2.5px;border-radius:2.5px;border:1px solid rgb(var(--t));box-shadow:0 0 3px rgba(var(--t),.9),inset 0 0 3px rgba(var(--t),.6);pointer-events:none}\n.srckey .pfmini::after{content:\"\";position:absolute;inset:3px;border-radius:2px;border:.5px solid rgba(255,255,255,.7);pointer-events:none}\n.srckey>div>span{line-height:24px;position:relative;top:-1px}\n\n\n/* the hidden rating page */\n#rate.buypg .buyl{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}\n#rate.buypg h3{flex-wrap:wrap;row-gap:4px}\n#rate.buypg .buyl li{display:grid;grid-template-columns:34px 26px minmax(0,1fr) auto;grid-template-areas:none;grid-template-rows:auto;gap:10px;align-items:center;padding:11px 2px;border-bottom:1px solid var(--line)}\n#rate.buypg .ck{position:relative;width:30px;height:30px;cursor:pointer}\n#rate.buypg .ck input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}\n#rate.buypg .ck .bx{position:absolute;inset:3px;border-radius:5px;border:2px solid #a3a3a3;background:var(--bg)}\n#rate.buypg .ck input:checked+.bx{border-color:#2e77fa;background:#2e77fa}\n#rate.buypg .ck input:checked+.bx::after{content:\"\";position:absolute;left:7px;top:2px;width:6px;height:12px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}\n#rate.buypg .ck input:focus-visible+.bx{outline:2px solid #2e77fa;outline-offset:2px}\n#rate.buypg .no{font:800 13px/1 var(--f-head);color:var(--muted);text-align:right;font-variant-numeric:tabular-nums}\n#rate.buypg .ti{grid-area:auto;display:flex;flex-direction:column;gap:2px;min-width:0}\n#rate.buypg .ti b{font:700 14.5px/1.2 var(--f-head)}\n#rate.buypg .ti .t{font:600 14.5px/1.25 var(--f-body)}\n#rate.buypg .ti .m{font:500 12px/1.35 var(--f-body);color:var(--muted)}\n#rate.buypg .ti .gd{font:700 11.5px var(--f-head);color:#2e77fa;letter-spacing:.04em}\n#rate.buypg .sc{display:flex;flex-direction:column;align-items:flex-end;gap:5px}\n#rate.buypg .sc .pfdot{display:inline-grid;place-items:center;min-width:34px;height:24px;padding:0 6px;border-radius:4px;background:#ff3530;color:#fff;font:800 12.5px var(--f-head);text-decoration:none;border:0}\n#rate.buypg .sc .bea{font:700 11px var(--f-head);color:#1e9b55;white-space:nowrap}\n#rate.buypg li.got .ti b,#rate.buypg li.got .ti .t{text-decoration:line-through;text-decoration-thickness:1.5px;color:var(--muted)}\n#rate.buypg li.got .sc{opacity:.45}\n#rate{max-width:1100px;margin:0 auto;padding:22px 0 60px}\n#rate h2{font:700 30px/1.15 var(--f-head);margin:0}\n#rate .sub{color:var(--muted);font-size:13px;margin:6px 0 16px;max-width:75ch}\n#rate .tally{display:flex;gap:8px 16px;flex-wrap:wrap;align-items:center;font:700 13px var(--f-head);color:var(--ink);margin:0 0 16px}\n#rate .tally .n{color:var(--accent)}\n#rate .tally .sm,#rate h3 .sm{color:#dc6831;letter-spacing:.05em}\n#rate .tally .bk{font:600 12px var(--f-body);color:var(--muted);margin-left:auto}\n#rate .tally .bk.due{color:#2e77fa}\n#rate .bar{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}\n#rate .bar input[type=search]{flex:1 1 260px;min-width:0;font:500 16px var(--f-body);padding:9px 12px;border:1.5px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}\n#rate .msg{min-height:1.2em;margin:8px 0 6px;font:600 12.5px var(--f-body);color:#2e77fa}\n#rate .sbtn{all:unset;box-sizing:border-box;position:relative;height:32px;padding:0 14px;border-radius:5px;display:inline-grid;place-items:center;cursor:pointer;color:#fff;font:800 11px/1 var(--f-head);letter-spacing:.1em;text-transform:uppercase;\n --t:46,119,250;background:radial-gradient(ellipse 88% 92% at 50% 50%,rgba(46,119,250,.72),rgba(46,119,250,0) 76%),linear-gradient(160deg,#0b2a6e,#03133d);box-shadow:0 1px 4px rgba(0,0,0,.2);transition:filter .15s,transform .15s}\n#rate .sbtn::before{content:\"\";position:absolute;inset:3px;border-radius:3px;border:1px solid rgb(var(--t));box-shadow:0 0 3px rgba(var(--t),.9),inset 0 0 3px rgba(var(--t),.6);pointer-events:none}\n#rate .sbtn span{position:relative;text-shadow:0 0 3px rgba(150,190,255,.9)}\n#rate .sbtn:not(.off):hover{filter:brightness(1.2)}\n#rate .sbtn:not(.off):active{transform:scale(.97)}\n#rate .sbtn.off{background:#fff;color:#f1efea;-webkit-text-stroke:.7px #9c9c9c;box-shadow:0 0 0 .7px #a3a3a3}\n#rate .sbtn.off::before{border:2px solid #efede8;box-shadow:0 0 0 .7px #a3a3a3,inset 0 0 0 .7px #a3a3a3}\n#rate .sbtn.off span{text-shadow:none}\n#rate h3{font:800 13px/1 var(--f-head);letter-spacing:.12em;text-transform:uppercase;margin:26px 0 8px;display:flex;align-items:center;gap:8px;color:var(--ink)}\n#rate h3 small{font:600 12px var(--f-body);letter-spacing:0;text-transform:none;color:var(--muted)}\n#rate ol{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}\n#rate li{display:grid;grid-template-columns:52px minmax(0,1fr) 64px auto 64px;gap:14px;align-items:center;padding:8px 6px;border-bottom:1px solid var(--line)}\n#rate li.pend{background:rgba(46,119,250,.07)}\n#rate .cv{display:block;width:52px;height:52px}\n#rate .cv img{width:52px;height:52px;object-fit:cover;border-radius:2px;box-shadow:0 1px 3px rgba(0,0,0,.2);display:block}\n#rate .cv > *{max-width:52px;max-height:52px}\n#rate .ti{min-width:0;color:var(--ink);text-decoration:none;border:0}\n#rate .ti b{font:700 15px/1.25 var(--f-head)}\n#rate .ti .t{font:500 15px/1.25 var(--f-head)}\n#rate .ti .m{display:block;font-size:12px;color:var(--muted);margin-top:2px}\n#rate .act{display:flex;align-items:center;gap:14px}\n#rate .pl{display:flex;align-items:center;justify-content:flex-end;gap:8px}\n/* the Pitchfork score: just the double neon circle, in the Pitchfork button's blue */\n.pfdot{position:relative;width:28px;height:28px;border-radius:50%;flex:none;display:grid;place-items:center;text-decoration:none;border:0;\n background:radial-gradient(circle at 50% 50%,rgba(46,119,250,.75),rgba(46,119,250,.15) 75%),linear-gradient(160deg,#0b2a6e,#03133d);box-shadow:0 1px 4px rgba(0,0,0,.25);transition:filter .15s,transform .15s}\n.pfdot::before{content:\"\";position:absolute;inset:2px;border-radius:50%;border:1px solid rgb(46,119,250);box-shadow:0 0 3px rgba(46,119,250,.95),inset 0 0 3px rgba(46,119,250,.6)}\n.pfdot::after{content:\"\";position:absolute;inset:5px;border-radius:50%;border:1px solid #fff;box-shadow:0 0 2px rgba(205,225,255,.9),inset 0 0 2px rgba(205,225,255,.6)}\n.pfdot b{position:relative;font:800 8.5px/1 var(--f-head);color:#fff;letter-spacing:-.02em;text-shadow:0 0 2px rgba(205,225,255,1),0 0 5px rgba(205,225,255,.8)}\n.pfdot:hover{filter:brightness(1.2)}\n.pfdot:active{transform:scale(.95)}\n#rate .pg{font:700 12px var(--f-head);color:var(--accent);text-decoration:none;white-space:nowrap;border:0}\n#rate .stars{display:flex;gap:3px}\n#rate .st{all:unset;cursor:pointer;width:22px;height:22px;display:grid;place-items:center}\n#rate .st svg{width:22px;height:22px;overflow:visible}\n#rate .st path{fill:none;stroke:#b9b5ae;stroke-width:1.4;stroke-linejoin:round}\n#rate .st:hover path{stroke:#dc6831}\n#rate .st.on path{fill:#ff9a5e;stroke:#fff;stroke-width:1.1;filter:drop-shadow(0 0 1.5px rgba(220,104,49,1)) drop-shadow(0 0 4px rgba(220,104,49,.75))}\n#rate li.pend .st.on path{fill:#7fb0ff;filter:drop-shadow(0 0 1.5px rgba(46,119,250,1)) drop-shadow(0 0 4px rgba(46,119,250,.75))}\n#rate .st:focus-visible,#rate .sbtn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n#rate .ent{height:26px;padding:0;width:64px;font-size:10px}\n#rate .ent.off{opacity:.55;cursor:default}\n#rate .hint{grid-column:2/-1;font:600 11.5px var(--f-body);color:#2e77fa;margin-top:-4px}\n#rate .none{color:var(--muted);margin:24px 0}\n@media (max-width:620px){\n #rate h2{font-size:24px}\n #rate .tally .bk{margin-left:0;flex-basis:100%}\n #rate li{grid-template-columns:44px minmax(0,1fr) 64px;grid-template-areas:\"c t p\" \"c s e\" \"h h h\";row-gap:8px;column-gap:12px}\n #rate .cv,#rate .cv img{width:44px;height:44px}\n #rate .cv{grid-area:c;align-self:start}\n #rate .ti{grid-area:t}\n #rate .pl{grid-area:p}\n #rate .pg{display:none}\n #rate .act{grid-area:s}\n #rate .ent{grid-area:e}\n #rate .hint{grid-area:h;grid-column:2/-1;margin:0}\n}\n\n/* Rate the Songs (private page #songs-...): each album with its own (fixed) album rating, its songs below with play buttons and stars */\n#rate.songpg .alb{border-top:1px solid var(--line);padding:14px 0 6px}\n#rate.songpg .ah{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:14px;align-items:center;padding:0 6px 6px}\n#rate.songpg .ah .ast{display:flex;gap:2px;align-items:center}\n#rate.songpg .ah .ti .beamini{display:inline-grid;vertical-align:middle;width:auto;min-width:24px;height:24px;margin:-3px 0 0 6px;cursor:default}\n#rate.songpg .ah .ti .beamini b{font-size:14px}\n#rate.songpg .ah .ti .beamini.top b{font-size:12.5px}\n#rate.songpg .ah .ast svg{width:16px;height:16px;overflow:visible}\n#rate.songpg .ah .ast path{fill:none;stroke:#c9c5be;stroke-width:1.3;stroke-linejoin:round}\n#rate.songpg .ah .ast .on path{fill:#ff9a5e;stroke:#fff;stroke-width:1.1;filter:drop-shadow(0 0 1.5px rgba(220,104,49,1)) drop-shadow(0 0 3px rgba(220,104,49,.7))}\n#rate.songpg .ah .ast small{font:600 11px var(--f-body);color:var(--muted);margin-left:6px;white-space:nowrap}\n#rate.songpg ol.sg{border-top:0;margin:0 0 0 72px}\n#rate.songpg ol.sg li{grid-template-columns:30px minmax(0,1fr) 46px auto;gap:10px;padding:4px 6px;border-bottom:1px dashed var(--line)}\n#rate.songpg ol.sg li:last-child{border-bottom:0}\n#rate.songpg ol.sg li.done .nm{color:var(--ink)}\n#rate.songpg .ps{font:600 11.5px var(--f-body);color:var(--muted);font-variant-numeric:tabular-nums}\n#rate.songpg .nm{min-width:0;font:500 14px/1.3 var(--f-body);color:#6f6a63}\n#rate.songpg .nm .song{all:unset;cursor:pointer;display:inline-flex;gap:8px;align-items:baseline;color:inherit}\n#rate.songpg .nm .song .ic{font-size:10px;color:var(--accent)}\n#rate.songpg .nm .song:hover span:last-child{text-decoration:underline;text-underline-offset:2px}\n#rate.songpg .nm .from{display:block;font-size:12px;color:var(--muted)}\n#rate.songpg .dur{font:500 12px var(--f-body);color:var(--muted);text-align:right;font-variant-numeric:tabular-nums}\n#rate.songpg .st,#rate.songpg .st svg{width:19px;height:19px}\n#rate.songpg .starbtns{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}\n#rate.songpg .starbtns .sbtn{min-width:78px;height:34px;font-size:14px;letter-spacing:.08em}\n#rate.songpg .starbtns .sbtn small{font:800 11px var(--f-head);margin-left:4px}\n#rate.songpg .ah .ast .lb{font:800 9.5px var(--f-head);letter-spacing:.12em;color:var(--muted);margin-right:6px}\n#rate.songpg .picked{margin:6px 0 10px}\n#rate.songpg .picked ol.sg{margin-left:0;border-top:1px solid var(--line)}\n#rate.songpg .more{display:block;margin:18px auto;color:var(--muted);font:600 13px var(--f-body);text-align:center}\n@media (max-width:620px){\n #rate.songpg ol.sg{margin-left:0}\n #rate.songpg ol.sg li{grid-template-columns:24px minmax(0,1fr) auto;grid-template-areas:\"p n n\" \"p d s\";row-gap:4px;column-gap:8px}\n #rate.songpg ol.sg .ps{grid-area:p}#rate.songpg ol.sg .nm{grid-area:n}#rate.songpg ol.sg .dur{grid-area:d;text-align:left}#rate.songpg ol.sg .octr{grid-area:s}\n #rate.songpg .ah{grid-template-columns:44px minmax(0,1fr)}#rate.songpg .ah .ast{grid-column:2}\n}\n\n/* song rankings: 1-3 octopuses (Jim's octopus logo, glowing orange when lit, pale grey when not); 3 links to the Top Songs page */\n.octr{display:inline-flex;gap:.5px;align-items:center;line-height:0;flex:none}\n.octr svg.oc{width:27px;height:20px;overflow:visible;display:block}\nsvg.oc.on{fill:#f26b2a;filter:drop-shadow(0 0 1px rgba(242,107,42,.9)) drop-shadow(0 0 3px rgba(242,107,42,.5))}\nsvg.oc.off{fill:#d4d0c9}\na.octr{text-decoration:none;border:0;cursor:pointer;border-radius:4px}\na.octr:hover svg.oc.on,a.octr:focus-visible svg.oc.on{filter:brightness(1.15) drop-shadow(0 0 1.5px rgba(242,107,42,1)) drop-shadow(0 0 5px rgba(242,107,42,.75))}\na.octr:focus-visible{outline:2px solid #f26b2a;outline-offset:2px}\n.octr.flick svg.oc.on{animation:neonflick .52s steps(1,end)}\n.octr.mini{gap:1px;vertical-align:-2px}.octr.mini svg.oc{width:17px;height:13px}\n#rate.songpg .octr.pick svg.oc{width:31px;height:23px}\n#rate.songpg .starbtns .sbtn .octr{display:none}\n.octr.none{width:82px}\n.sides.ranked .side li{grid-template-columns:2.4em minmax(0,1fr) auto auto;align-items:center}\n/* song length and \u25b6 on the right: both play the song, like the title */\n.side li .d{gap:9px}\n.side li .d .song.tm,.side li .d .song.pb{all:unset;cursor:pointer;display:inline-flex;align-items:center;color:var(--muted)}\n.side li .d .song.pb,.side li .d .pb.none{width:12px;justify-content:center;font-size:10px;flex:none}\n.side li .d .song:hover,.side li .d .song:focus-visible,.side li.playing .d .song{color:var(--accent)}\n.side li .d .song:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.octr.pick .ob{all:unset;cursor:pointer;line-height:0;border-radius:3px}\n.octr.pick .ob:focus-visible{outline:2px solid #f26b2a;outline-offset:1px}\n.octr.pick:hover .ob svg.oc{fill:#d4d0c9;filter:none}\n.octr.pick .ob:hover svg.oc,.octr.pick .ob:hover ~ .ob svg.oc{fill:#f6a27a;filter:drop-shadow(0 0 2px rgba(242,107,42,.5))}\n/* the Top Songs page (#top-songs): every song ranked 3 octopuses */\n.top-hero.songs{background:radial-gradient(ellipse 60% 70% at 50% 40%,rgba(242,107,42,.18),rgba(242,107,42,0) 70%),linear-gradient(160deg,#1d2433,#0b0e16)}\n.top-hero.songs .award.mj.big .sg{width:380px}.top-hero.songs .award.mj.big .sg::after{inset:32px 34px}\n@media (max-width:620px){.top-hero.songs .award.mj.big .sg{width:290px}.top-hero.songs .award.mj.big .sg::after{inset:26px 24px}.top-hero.songs .award.mj.big .sg .l2{font-size:26px}}\n.top-octo{display:flex;gap:5px}\n.top-octo svg.oc{width:73px;height:54px;overflow:visible}\n.top-octo svg.oc.on{fill:#ffb48c;filter:drop-shadow(0 0 1.5px rgba(242,107,42,1)) drop-shadow(0 0 5px rgba(242,107,42,.9)) drop-shadow(0 0 12px rgba(242,107,42,.5))}\n#songShuffle{width:22em;padding:0}#songShuffle svg{display:none}\nol.topsongs{list-style:none;margin:26px 0 40px;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:28px;border-top:1.5px solid var(--ink)}\nol.topsongs li{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:12px;align-items:center;padding:9px 2px;border-bottom:1px solid var(--line);min-width:0}\nol.topsongs .cv{display:block;width:48px;height:48px}\nol.topsongs .cv > *{max-width:48px;max-height:48px}\nol.topsongs .cv img{width:48px;height:48px;object-fit:cover;border-radius:2px;display:block}\nol.topsongs .tt{min-width:0;display:flex;flex-direction:column;gap:2px}\nol.topsongs .song{all:unset;cursor:pointer;font:500 14.5px/1.3 var(--f-body);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\nol.topsongs .song:hover{color:var(--accent)}\nol.topsongs .from{font-size:12px;color:var(--muted);text-decoration:none;border:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\nol.topsongs .from:hover{color:var(--accent)}\nol.topsongs .d{display:flex;align-items:center;gap:9px;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}\nol.topsongs .d .song{font:inherit;color:inherit;display:inline-flex;align-items:center}\nol.topsongs .d .pb{width:12px;justify-content:center;font-size:10px}\nol.topsongs .d .song:hover{color:var(--accent)}\n@media (max-width:980px){ol.topsongs{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media (max-width:620px){#songShuffle{width:16em}.top-octo svg.oc{width:55px;height:41px}ol.topsongs{grid-template-columns:minmax(0,1fr)}}\n\n/* artist names in the small and big players link to the artist's page */\n.player a.art{color:inherit;text-decoration:none;border:0}\n.player a.art:hover,.player a.art:focus-visible{text-decoration:underline;text-underline-offset:2px}\n/* Favorites row: my star ratings as yellow neon signs; TOP 100 (double width) sits over Vinyl */\n.chip.nchip.fav{gap:6px}\n.chip.nchip.fav .stars{position:relative;display:inline-flex;gap:5px;align-items:center}\n.chip.nchip.fav .w.fw{font-size:14px;letter-spacing:.14em;padding-left:.14em;transform:none;color:transparent;-webkit-text-stroke:.9px #fff6cf;\n text-shadow:0 0 2px rgba(var(--lg),.95),0 0 5px rgba(var(--lg),.8),0 0 10px rgba(var(--lg),.5)}\n.chip.nchip.fav svg.st{position:relative;width:13px;height:13px;flex:none;overflow:visible;fill:none;stroke:#fff6cf;stroke-width:1.15;stroke-linejoin:round;\n filter:drop-shadow(0 0 1px rgba(var(--lg),.95)) drop-shadow(0 0 2.5px rgba(var(--lg),.75))}\n.chip.nchip.fav[data-b2-never] .w.fw{color:#f1efea;-webkit-text-stroke:.8px #9c9c9c;text-shadow:none}\n.chip.nchip.fav[data-b2-never] svg.st{stroke:#a8a8a8;filter:none}\n/* TOP 100 at rest: white like the other unlit buttons, words and stars unlit; only the outer frame is a lit, glowing gold tube */\n.chip.nchip.fav.top[data-b2-never]{background:#fff;overflow:visible;box-shadow:0 0 0 1.6px rgb(255,206,50),0 0 3px 1px rgba(255,206,50,.95),0 0 9px 2px rgba(255,190,40,.6),0 0 18px 4px rgba(255,170,30,.3)}\n.chip.nchip.fav.top[data-b2-never]::before{border:2.2px solid #efede8;box-shadow:0 0 0 .7px #a3a3a3,inset 0 0 0 .7px #a3a3a3}\n.chip.nchip.fav.top[data-b2-never]:hover{background:#fffdf5;filter:none}\n/* MRJONESSF TOP 100 in Best Of, when not picked: the same faint gold glow around the button as TOP 100 in Favorites */\n.chips[data-kind=\"best\"] .chip:not(.nchip):not(.row-more)[data-v=\"mrjonessf\"][data-b2-never]{box-shadow:0 0 0 1.6px rgb(255,206,50),0 0 3px 1px rgba(255,206,50,.95),0 0 9px 2px rgba(255,190,40,.6),0 0 18px 4px rgba(255,170,30,.3)}\n@media (max-width:620px){.chips .favgap{display:none}}\n.chip.nchip.fav.top{width:calc(var(--cw) * 2 + 8px);min-width:calc(var(--cw) * 2 + 8px);gap:14px}\n@media (max-width:620px){.chip.nchip.fav.top{width:100%;min-width:0;flex:0 0 100%}}\n\n/* the mrjonessf Top 100 sign on album pages: no name above (space kept so it lines up), stars underneath */\n.award.mj .nm{visibility:hidden}\n/* \"TOP\" in the mrjonessf sign is the hollow double-line neon (like TOP on the Rolling Stone sign), glowing gold; \"100\" stays solid orange */\n.award .sg .l2 .tp{font:inherit;letter-spacing:inherit;color:transparent;-webkit-text-stroke:.7px #fff;text-shadow:0 0 3px rgba(var(--t),1),0 0 7px rgba(var(--t),.8),0 0 12px rgba(var(--t),.5)}\n.award.mj.big .sg .l2 .tp{-webkit-text-stroke:1.6px #fff}\n.award.mj .sg .l1{font-size:7.6px;letter-spacing:.03em}\n.award.mj .rk{font-size:11px;letter-spacing:.08em;color:#b8860b}\n/* the mrjonessf Top 100 page */\n.top-hero{position:relative;margin-top:22px;padding:70px 20px 34px;border-radius:14px;border-bottom:0;display:flex;flex-direction:column;align-items:center;gap:18px;\n background:radial-gradient(ellipse 60% 70% at 50% 40%,rgba(255,170,40,.16),rgba(255,170,40,0) 70%),linear-gradient(160deg,#1d2433,#0b0e16)}\n.top-hero > .back.neonhome{position:absolute;top:18px;left:18px;margin:0}\n.top-title{display:flex;flex-direction:column;align-items:center;gap:10px}\n.top-title .label{color:rgba(255,255,255,.85)}\n.top-stars{color:#ffd23f;font-size:22px;letter-spacing:.25em;text-shadow:0 0 4px rgba(255,200,60,.9),0 0 12px rgba(255,150,40,.6)}\n.award.mj.big{width:auto}\n.award.mj.big .sg{width:300px;height:190px;border-radius:18px;gap:12px}\n.award.mj.big .sg::before{inset:12px;border-radius:14px;border-width:3px}\n.award.mj.big .sg::after{inset:32px 40px;border-radius:10px;border-width:3px}\n.award.mj.big .sg .l1{font-size:23px;letter-spacing:.05em;-webkit-text-stroke:1.4px #fff}\n.award.mj.big .sg .l2{font-size:36px;letter-spacing:.04em}\n.top-hero .shuf-f .shuf-count{color:#fff}\n#topShuffle{width:22em;padding:0}#topShuffle svg{display:none}\n@media (max-width:620px){.top-hero{padding-top:64px}.award.mj.big .sg{width:240px;height:152px}.award.mj.big .sg::after{inset:26px 30px}.award.mj.big .sg .l1{font-size:18px}.award.mj.big .sg .l2{font-size:29px}#topShuffle{width:16em}}\n" + '</style>' + "<div class=\"wrap\">\n  <div class=\"mast\">\n    <div><h1><a href=\"#shelf\">The Collection</a></h1></div>\n    <div class=\"stats\" id=\"stats\"></div>\n  </div>\n  <p class=\"sp-note\" id=\"spNote\">Hearing 30-second clips? Sign in at open.spotify.com in this browser, or try Chrome.</p>\n  <main id=\"view\"></main>\n  <div class=\"big-back\" id=\"bigBack\" hidden></div>\n  <div class=\"player\" id=\"player\" hidden>\n    <div class=\"in\">\n      <!-- left: what's playing, Lyrics (with the bigger-player button under it) and Previous; middle: Spotify's player, centered on the page; right: Next, meter, close.\n           The bigger player is this same player rearranged (so the music never restarts), plus the cover and details below -->\n      <img class=\"big-cover\" id=\"bigCover\" alt=\"\">\n      <span class=\"rankb bigrank\" id=\"bigRank\" hidden></span><div class=\"big-info\"><div class=\"lab\" id=\"bigLabel\"></div><h3><span id=\"bigTitle\"></span></h3><div class=\"who\"><b id=\"bigArtist\"></b><br><span id=\"bigAlbum\"></span> <span class=\"yr\" id=\"bigYear\"></span></div></div>\n      <button class=\"big-x nx\" id=\"bigClose\" type=\"button\" aria-label=\"Back to the small player\" title=\"Back to the small player\"><svg viewBox=\"0 0 12 12\" aria-hidden=\"true\"><path d=\"M2.5 2.5l7 7M9.5 2.5l-7 7\"/></svg></button>\n      <div class=\"pl-left\">\n        <div class=\"now\"><div class=\"label\" id=\"nowLabel\">Now playing</div><b id=\"nowTitle\"></b><span class=\"sub\" id=\"nowSub\"></span></div>\n        <div class=\"lyr-col\">\n          <a class=\"here lyr pnb\" id=\"lyricsBtn\" href=\"https://genius.com/\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"Open the lyrics for this song on Genius in a new tab (the music keeps playing)\"><span class=\"w\">LYRICS</span></a>\n          <button class=\"bigbtn pnb\" id=\"bigBtn\" type=\"button\" aria-label=\"Bigger player\" title=\"Bigger player\"><svg class=\"arw\" viewBox=\"0 0 16 12\" aria-hidden=\"true\"><path d=\"M15 6H2M6 2 2 6l4 4\"/></svg><span class=\"w\">EXPAND</span><svg class=\"arw\" viewBox=\"0 0 16 12\" aria-hidden=\"true\"><path d=\"M1 6h13M10 2l4 4-4 4\"/></svg></button>\n        </div>\n        <button class=\"skip\" id=\"prevSong\" type=\"button\" aria-label=\"Previous song\" title=\"Previous song\" hidden><svg viewBox=\"0 0 14 14\" aria-hidden=\"true\"><path d=\"M2 1h2v12H2zM13 1v12L5 7z\" fill=\"currentColor\"/></svg></button>\n      </div>\n      <div class=\"pl-mid\">\n        <button class=\"resume\" id=\"resumeBtn\" type=\"button\" hidden><svg viewBox=\"0 0 10 12\" aria-hidden=\"true\"><path d=\"M0 0v12l10-6z\" fill=\"currentColor\"/></svg>Continue</button>\n        <div class=\"embed\" id=\"embedWrap\"><div id=\"embed\"></div></div>\n        <div class=\"msg\" id=\"playerMsg\" hidden></div>\n      </div>\n      <div class=\"pl-right\">\n        <button class=\"skip\" id=\"nextSong\" type=\"button\" aria-label=\"Next song\" title=\"Next song\" hidden><svg viewBox=\"0 0 14 14\" aria-hidden=\"true\"><path d=\"M10 1h2v12h-2zM1 1v12l8-6z\" fill=\"currentColor\"/></svg></button>\n        <div class=\"meter\" aria-hidden=\"true\"><svg viewBox=\"0 0 200 89\">\n          <defs>\n            <radialGradient id=\"mGlow\" cx=\"55%\" cy=\"47%\" r=\"62%\">\n              <stop offset=\"0\" stop-color=\"#e6ffff\"/><stop offset=\".14\" stop-color=\"#c6f8fb\"/><stop offset=\".32\" stop-color=\"#7fdcf4\"/>\n              <stop offset=\".5\" stop-color=\"#4fa4ef\"/><stop offset=\".7\" stop-color=\"#3b7ae7\"/><stop offset=\".88\" stop-color=\"#3262de\"/><stop offset=\"1\" stop-color=\"#2d56cb\"/></radialGradient>\n            <linearGradient id=\"mShade\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\".6\" stop-color=\"#14245c\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#14245c\" stop-opacity=\".35\"/></linearGradient>\n            <clipPath id=\"mFace\"><rect x=\"5\" y=\"5\" width=\"190\" height=\"79\" rx=\"3\"/></clipPath>\n          </defs>\n          <rect x=\"1\" y=\"1\" width=\"198\" height=\"87\" rx=\"5\" fill=\"#1b2640\"/>\n          <g clip-path=\"url(#mFace)\">\n            <rect x=\"5\" y=\"5\" width=\"190\" height=\"79\" fill=\"url(#mGlow)\"/>\n            <rect x=\"5\" y=\"5\" width=\"190\" height=\"79\" fill=\"url(#mShade)\"/>\n            <path d=\"M79.84 30.48C80.97 30.48 81.62 29.88 81.62 29.03C81.62 28.16 80.96 27.85 79.97 27.63C79.22 27.45 78.87 27.32 78.87 26.93C78.87 26.6 79.19 26.31 79.67 26.31C80.13 26.31 80.61 26.51 81.03 26.87L81.49 26.23C81.02 25.83 80.45 25.57 79.7 25.57C78.7 25.57 78 26.18 78 27.01C78 27.9 78.68 28.18 79.66 28.41C80.42 28.59 80.76 28.72 80.76 29.11C80.76 29.45 80.45 29.74 79.87 29.74C79.24 29.74 78.74 29.49 78.31 29.1L77.81 29.71C78.33 30.2 79.02 30.48 79.84 30.48ZM86.19 30.4H87.06V25.66H86.19ZM94.01 28.5H95.2V29.35C94.9 29.57 94.51 29.7 94.15 29.7C93.27 29.7 92.52 28.94 92.52 28.03C92.52 27.12 93.27 26.36 94.15 26.36C94.61 26.36 95.12 26.57 95.43 26.92L96.04 26.34C95.58 25.87 94.84 25.58 94.15 25.58C92.79 25.58 91.64 26.69 91.64 28.03C91.64 29.36 92.79 30.48 94.15 30.48C94.84 30.48 95.58 30.19 96.04 29.71V27.79H94.01ZM100.69 30.4H101.55V27.07L104.05 30.4H104.91V25.66H104.05V28.99L101.55 25.66H100.69ZM113.4 30.4H114.36L112.37 25.66H111.42L109.43 30.4H110.39L110.76 29.5H113.03ZM111.06 28.8 111.9 26.8 112.73 28.8ZM119.74 29.61V25.66H118.88V30.4H122.18V29.61Z\" fill=\"#0e1d48\"/>\n            <path d=\"M70.18 39.68C71.31 39.68 71.96 39.08 71.96 38.23C71.96 37.36 71.3 37.05 70.31 36.83C69.56 36.65 69.21 36.52 69.21 36.13C69.21 35.8 69.53 35.51 70.01 35.51C70.47 35.51 70.95 35.71 71.36 36.07L71.83 35.43C71.36 35.03 70.79 34.77 70.04 34.77C69.04 34.77 68.34 35.38 68.34 36.21C68.34 37.1 69.02 37.38 70 37.61C70.76 37.79 71.1 37.92 71.1 38.31C71.1 38.65 70.79 38.94 70.21 38.94C69.58 38.94 69.08 38.69 68.65 38.3L68.15 38.91C68.67 39.4 69.36 39.68 70.18 39.68ZM77.8 39.6H78.67V35.65H80.18V34.86H76.28V35.65H77.8ZM88.57 36.43C88.57 35.51 87.81 34.86 86.8 34.86H84.74V39.6H85.6V38.01H86.36L87.48 39.6H88.46L87.3 37.95C88.06 37.78 88.57 37.2 88.57 36.43ZM85.6 35.65H86.7C87.29 35.65 87.7 35.95 87.7 36.43C87.7 36.92 87.29 37.21 86.7 37.21H85.6ZM96.76 35.65V34.86H93.2V39.6H96.76V38.81H94.06V37.58H96.51V36.79H94.06V35.65ZM101.44 39.6H102.3V36.27L104.8 39.6H105.66V34.86H104.8V38.19L102.3 34.86H101.44ZM112.61 37.7H113.8V38.55C113.5 38.77 113.11 38.9 112.75 38.9C111.87 38.9 111.12 38.14 111.12 37.23C111.12 36.32 111.87 35.56 112.75 35.56C113.21 35.56 113.72 35.77 114.03 36.12L114.64 35.54C114.18 35.07 113.44 34.78 112.75 34.78C111.39 34.78 110.25 35.89 110.25 37.23C110.25 38.56 111.39 39.68 112.75 39.68C113.44 39.68 114.18 39.39 114.64 38.91V36.99H112.61ZM120.56 39.6H121.42V35.65H122.94V34.86H119.04V35.65H120.56ZM130.73 34.86V36.79H128.36V34.86H127.5V39.6H128.36V37.58H130.73V39.6H131.58V34.86Z\" fill=\"#0e1d48\"/>\n            <!-- the scale: a thick dark bar curving down in the middle, a light line along it in 5 segments (strengths 1-5) -->\n            <path d=\"M44 45 A131.69 131.69 0 0 0 156 45\" fill=\"none\" stroke=\"#0e1d48\" stroke-width=\"8.5\" stroke-linecap=\"round\"/>\n            <path d=\"M46.2 45.6 A131.69 131.69 0 0 0 153.8 45.6\" fill=\"none\" stroke=\"#cfe7f7\" stroke-width=\"1.3\" stroke-dasharray=\"182.5 22\" pathLength=\"1000\"/>\n            <path d=\"M66.51 72H67.33V68.97L68.82 71.74L70.32 68.97V72H71.14V67.47H70.32L68.82 70.23L67.33 67.47H66.51ZM77.65 72.08C78.82 72.08 79.65 71.25 79.65 70.07V67.47H78.83V70.04C78.83 70.79 78.33 71.33 77.65 71.33C76.96 71.33 76.46 70.79 76.46 70.04V67.47H75.65V70.07C75.65 71.25 76.47 72.08 77.65 72.08ZM84.98 71.25V67.47H84.15V72H87.31V71.25ZM92.88 72H93.7V68.22H95.15V67.47H91.43V68.22H92.88ZM99.51 72H100.34V67.47H99.51ZM104.93 72H105.76V70.48H106.9C107.87 70.48 108.6 69.86 108.6 68.97C108.6 68.09 107.87 67.47 106.9 67.47H104.93ZM105.76 69.72V68.22H106.8C107.37 68.22 107.76 68.51 107.76 68.97C107.76 69.43 107.37 69.72 106.8 69.72ZM116.49 72H117.41L115.51 67.47H114.6L112.7 72H113.62L113.97 71.14H116.14ZM114.26 70.47 115.05 68.55 115.85 70.47ZM122.95 72H123.77V68.22H125.22V67.47H121.5V68.22H122.95ZM132.67 67.47V69.31H130.41V67.47H129.58V72H130.41V70.07H132.67V72H133.49V67.47Z\" fill=\"#0e1d48\"/>\n            <!-- thin needle hanging from a pivot above the face -->\n            <line class=\"m-needle\" x1=\"100\" y1=\"-40\" x2=\"100\" y2=\"50\" stroke=\"#0e1d48\" stroke-width=\".8\" stroke-linecap=\"round\"/>\n          </g>\n        </svg></div>\n        <button class=\"x nx\" id=\"closePlayer\" type=\"button\" aria-label=\"Close player\" title=\"Close player\"><svg viewBox=\"0 0 12 12\" aria-hidden=\"true\"><path d=\"M2.5 2.5l7 7M9.5 2.5l-7 7\"/></svg></button>\n      </div>\n    </div>\n  </div>\n</div>\n\n";
  var get = function (name) { return fetch(BASE + 'data/' + name + '.json?v=20261210121011').then(function (r) { return r.json(); }); };
  // the weekly new-release file changes on its own every Monday, so it's fetched fresh once a day; the site still loads without it
  var weekly = Promise.race([
    fetch(BASE + 'weekly/new_releases.json?d=' + new Date().toISOString().slice(0, 10)).then(function (r) { return r.ok ? r.json() : {}; }),
    new Promise(function (ok) { setTimeout(function () { ok({}); }, 3000); })
  ]).catch(function () { return {}; });
  // Spotify links for albums not in the collection, filled in every night on GitHub (spotify_links.py)
  var links = Promise.race([
    fetch(BASE + 'weekly/spotify_links.json?d=' + new Date().toISOString().slice(0, 10)).then(function (r) { return r.ok ? r.json() : {}; }),
    new Promise(function (ok) { setTimeout(function () { ok({}); }, 3000); })
  ]).catch(function () { return {}; });
  // Pitchfork reviews for the albums, looked up every Sunday on GitHub (pitchfork.py)
  var pitchfork = Promise.race([
    fetch(BASE + 'weekly/pitchfork.json?d=' + new Date().toISOString().slice(0, 10)).then(function (r) { return r.ok ? r.json() : {}; }),
    new Promise(function (ok) { setTimeout(function () { ok({}); }, 3000); })
  ]).catch(function () { return {}; });
  // my star ratings (data/ratings.json, written by publish_site.py from the rating page's backup file); the site still loads without it
  var ratings = fetch(BASE + 'data/ratings.json?d=' + Date.now()).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
  // my song rankings, 1-3 octopuses (data/song_ratings.json, written by publish_site.py from the Rate the Songs backup file)
  var songratings = fetch(BASE + 'data/song_ratings.json?d=' + Date.now()).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
  Promise.all([get('albums'), get('artists'), get('bestof'), weekly, links, pitchfork, ratings, songratings]).then(function (d) {
    window.__COLLECTION_ROOT = root; window.__COLLECTION_BASE = BASE;
    window.__COLLECTION_DATA = { data: d[0], artists: d[1], bestof: d[2], newrel: d[3] || {}, splinks: d[4] || {}, pitchfork: d[5] || {}, ratings: d[6] || {}, songratings: d[7] || {} };
    (function () {

// Works two ways: as this stand-alone page (data in the script tags below), or embedded on Squarespace by collection.js,
// which renders into a shadow root and passes the data, the root and the GitHub address in through window.__COLLECTION_*
const ROOT = window.__COLLECTION_ROOT || document;
const BASE = window.__COLLECTION_BASE || '';
const CV = c => /^https?:/.test(c || '') ? c : BASE + c;   // a cover file on the site, or a full web address
const readJSON = id => window.__COLLECTION_DATA ? window.__COLLECTION_DATA[id] : JSON.parse(document.getElementById(id).textContent);
// My star ratings, published from the rating page's backup file by publish_site.py (data/ratings.json: { albumId: 1-5 }).
// 5 stars = the mrjonessf Top 100 (however many albums that is).
const RATED = (() => { try { const r = readJSON('ratings'); return (r && r.ratings) || r || {}; } catch (e) { return {}; } })();
const starsOf = a => +(RATED[a.id] || (a.alsoIds || []).map(i => RATED[i]).find(Boolean) || 0);
const rankBadge = (n, cls = '') => !n ? '' : n === 5   // 5 stars: a link to the Top 100 page; 1-4 stars: just a sign
  ? `<a class="rankb tlink${cls ? ' ' + cls : ''}" href="#top100" aria-label="mrjonessf ranking: 5 of 5 stars. See the mrjonessf Top 100" title="mrjonessf Top 100 →"><span class="rl">MRJONESSF</span><span class="rs">${[1,2,3,4,5].map(i => `<i class="${i > 5 - n ? 'on' : 'off'}"><svg viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg></i>`).join('')}</span></a>`
  : `<span class="rankb${cls ? ' ' + cls : ''}" role="img" aria-label="mrjonessf ranking: ${n} of 5 stars" title="mrjonessf ranking: ${n} of 5 stars"><span class="rl">MRJONESSF</span><span class="rs">${[1,2,3,4,5].map(i => `<i class="${i > 5 - n ? 'on' : 'off'}"><svg viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg></i>`).join('')}</span></span>`;   // lit stars on the right
// Song rankings: 1-3 octopuses, given on the private Rate the Songs page and published by publish_site.py
// (data/song_ratings.json: { "albumId|place": 1-3 }). In my own browser, rankings not yet published show too.
const SONG_PUB = (() => { try { const r = readJSON('songratings'); return (r && r.ratings) || {}; } catch (e) { return {}; } })();
const OCTO = '<symbol id="octo" viewBox="-30 -30 860 636"><path d="M208.0 573.4C201.0 569.5 197.6 565.5 193.7 557.2C186.0 540.9 185.5 532.0 191.0 515.2C194.4 504.6 195.8 501.7 201.0 494.0C206.3 486.3 227.5 460.6 234.1 454.0C243.7 444.4 267.6 405.3 274.1 388.4C284.2 362.5 285.9 337.5 278.9 317.3C277.8 314.1 276.5 308.0 275.9 303.7C275.0 296.3 268.6 280.3 260.5 265.0C257.4 259.0 256.3 253.5 258.3 252.7C259.0 252.4 260.1 252.5 260.7 252.8C262.3 253.9 267.5 262.1 270.9 268.8C272.6 272.3 274.8 276.0 275.8 277.0C279.6 281.2 288.6 302.0 289.5 308.8C289.9 311.4 290.6 315.1 291.0 317.0C292.5 322.9 293.2 358.8 292.0 367.0C289.3 386.1 285.8 395.6 273.7 417.0C261.7 438.2 251.2 453.8 243.7 461.4C240.4 464.8 234.9 470.9 231.5 475.0C209.4 501.9 206.5 506.4 202.5 519.5C200.1 527.6 199.9 529.4 200.5 538.0C201.2 548.1 201.9 552.4 202.8 551.6C203.0 551.3 204.6 553.0 206.2 555.5C209.0 559.7 212.7 563.5 220.0 569.3C223.1 571.8 223.2 572.1 221.0 571.5C217.8 570.6 210.7 563.9 206.4 557.5C204.5 554.8 203.0 552.9 203.0 553.3C203.0 556.7 215.5 570.3 220.5 572.4C225.7 574.6 224.8 576.0 218.2 576.0C213.9 576.0 211.4 575.3 208.0 573.4ZM71.0 509.2C60.9 506.5 52.7 501.6 46.7 494.6C40.0 487.0 39.5 486.0 38.1 477.9C36.8 470.0 36.7 464.3 37.9 460.4C38.4 458.8 39.6 454.1 40.5 450.0C41.4 445.9 42.7 441.1 43.5 439.5C44.2 437.9 45.4 435.0 46.1 433.2C47.8 428.5 56.1 420.0 58.9 420.0C60.1 420.0 63.0 418.7 65.3 417.0C67.6 415.4 73.1 413.1 77.5 411.9C92.5 407.8 99.3 409.8 124.9 425.8C139.7 435.1 142.5 435.6 154.5 431.1C157.2 430.0 163.6 428.2 168.5 427.0C173.4 425.8 178.4 424.0 179.5 422.9C181.3 421.3 191.8 417.1 194.3 417.0C194.7 417.0 194.6 417.9 194.1 418.9C192.9 421.1 174.7 437.0 173.3 437.0C172.8 437.0 170.0 438.6 167.0 440.7C158.4 446.4 152.6 448.3 143.5 448.4C135.6 448.5 135.4 448.4 122.0 441.8C98.5 430.2 96.9 429.7 87.0 430.4C71.1 431.6 70.6 431.8 63.7 437.5C56.7 443.3 55.0 446.3 52.6 458.1C50.3 469.5 53.0 479.5 60.7 488.1C65.2 493.0 68.1 494.6 77.6 497.1C85.4 499.1 88.8 498.9 93.0 496.0C94.4 495.0 97.3 493.4 99.5 492.3C108.2 487.9 115.0 483.8 115.8 482.4C116.7 480.8 132.3 468.0 132.8 468.5C133.4 469.1 130.9 476.0 127.7 483.0C123.7 491.6 111.3 504.0 103.2 507.7C95.7 511.2 80.8 511.9 71.0 509.2ZM560.9 425.0C551.9 421.4 546.1 417.0 540.6 409.7C532.1 398.5 526.9 394.1 516.1 389.2C510.8 386.8 504.9 384.7 503.0 384.4C501.1 384.2 498.4 383.6 497.0 383.1C491.6 381.1 481.1 380.9 470.8 382.7C457.9 384.9 430.2 385.1 418.0 383.1C408.5 381.5 391.6 376.0 385.5 372.5C375.9 366.9 369.0 359.4 353.1 336.7C344.8 324.8 340.6 316.5 337.4 305.5C336.5 302.2 334.0 295.2 331.9 290.0C325.3 273.6 320.9 254.3 320.6 241.6C320.5 235.7 322.0 233.1 323.5 236.7C325.8 242.5 327.6 251.0 326.6 251.4C325.9 251.7 325.9 251.9 326.7 251.9C327.4 252.0 327.7 252.6 327.4 253.3C327.1 254.1 327.5 256.0 328.1 257.6C328.8 259.2 329.3 260.8 329.2 261.2C329.1 261.7 329.4 262.0 329.9 262.0C330.4 262.0 331.1 263.6 331.4 265.5C331.8 267.5 336.4 278.2 341.6 289.3C346.9 300.4 352.1 311.5 353.2 314.0C359.7 328.5 385.1 357.0 396.5 362.5C407.9 368.1 432.7 370.3 451.0 367.5C456.5 366.6 467.7 366.0 477.6 366.0C497.3 366.0 509.0 368.2 520.3 374.2C528.0 378.3 546.1 395.6 552.6 405.1C556.9 411.3 557.8 412.1 564.6 414.9C571.4 417.8 572.4 417.9 576.4 416.9C581.8 415.6 582.6 414.7 587.9 404.5C593.4 394.1 595.5 391.9 594.6 397.5C592.6 409.2 590.7 413.4 585.1 418.8C582.1 421.6 578.7 424.0 577.5 424.0C576.4 424.1 574.4 424.7 573.0 425.5C569.7 427.4 566.4 427.3 560.9 425.0ZM147.5 403.9C145.3 403.6 139.4 401.6 134.5 399.6C129.6 397.5 122.7 394.7 119.2 393.3C110.7 389.8 93.1 378.0 88.5 372.8C74.0 356.0 66.1 316.4 70.9 285.0C72.3 275.9 72.5 273.7 74.1 258.9C75.1 248.8 75.0 246.3 73.6 239.9C70.3 225.0 59.3 214.8 43.7 211.9C36.5 210.6 35.2 211.0 26.3 217.6C16.9 224.5 13.9 230.1 13.2 241.3C12.5 253.1 15.6 262.3 23.2 271.0C32.7 281.9 35.9 284.4 43.0 286.5C48.8 288.2 47.9 294.0 41.9 294.0C38.1 294.0 27.9 289.3 21.4 284.7C17.2 281.7 8.3 271.3 4.6 265.3C3.6 263.6 0.8 248.7 0.3 242.2C-0.8 229.7 10.1 207.0 19.5 202.3C21.1 201.5 23.2 199.9 24.0 198.9C24.9 197.8 26.9 196.7 28.5 196.5C30.2 196.2 33.9 195.5 36.9 194.8C41.0 193.9 44.1 193.9 50.4 194.8C54.9 195.5 60.1 196.0 61.8 196.0C66.2 196.0 73.9 201.3 80.2 208.7C86.4 215.9 87.2 217.6 90.0 227.5C91.2 231.9 92.5 235.7 92.9 236.0C94.2 237.1 95.2 257.6 94.0 260.0C93.6 260.8 93.0 263.8 92.7 266.7C92.4 269.6 91.8 272.5 91.4 273.2C91.0 273.9 90.7 275.8 90.8 277.5C90.9 279.2 90.3 282.6 89.5 285.1C83.8 300.9 82.3 318.8 85.8 327.5C90.4 338.8 95.4 348.0 101.8 356.8C108.3 365.9 108.8 366.3 121.9 374.2C129.2 378.6 137.7 383.3 140.6 384.7C151.1 389.5 177.0 389.9 188.0 385.5C194.7 382.8 210.3 371.8 213.6 367.5C214.9 365.7 217.9 359.8 220.2 354.4C224.5 344.5 224.5 344.5 224.4 332.5C224.4 320.4 222.8 311.2 219.0 300.5C215.2 289.9 214.0 288.1 166.1 224.1C154.3 208.4 143.3 193.0 141.8 189.9C138.0 182.4 126.5 149.9 125.2 143.0C121.0 121.4 124.2 98.1 134.8 74.9C143.8 55.1 161.5 34.9 184.8 17.8C198.5 7.8 204.2 5.2 220.0 2.0C236.5 -1.4 261.9 0.4 280.0 6.2C286.3 8.3 307.2 19.3 315.7 25.2C326.1 32.3 346.1 53.9 348.6 60.8C349.6 63.4 351.7 67.6 353.3 70.2C357.5 76.8 363.8 96.5 365.6 108.5C366.0 111.2 366.2 127.0 365.9 143.5C364.8 222.0 365.1 224.8 376.8 242.4C387.0 257.8 406.3 275.0 413.4 275.0C414.3 275.0 415.0 275.4 415.0 275.9C415.0 279.5 445.2 280.0 452.5 276.6C454.7 275.5 457.9 274.1 459.7 273.5C461.4 272.8 464.7 270.8 466.9 269.1C469.2 267.3 474.3 263.7 478.2 261.1C485.8 256.1 496.8 246.6 493.8 247.6C491.4 248.4 491.5 247.3 494.3 243.6C500.4 235.6 501.3 230.6 499.9 213.9C499.1 204.9 495.4 197.5 483.2 180.4C465.0 154.9 462.5 148.2 462.5 126.0C462.5 96.6 467.9 83.9 485.7 71.7C495.7 64.8 503.0 62.1 511.4 62.0C526.3 62.0 536.5 67.3 551.6 83.1C560.4 92.4 564.8 100.9 567.5 113.9C569.0 120.7 569.1 136.2 567.8 135.4C566.8 134.8 566.9 135.8 567.9 138.5C569.4 142.3 560.5 172.0 557.9 172.0C556.8 172.0 557.7 154.5 559.1 148.3C560.3 142.6 559.1 124.0 557.5 122.3C556.8 121.6 555.4 118.7 554.4 115.8C549.1 99.3 526.6 80.0 512.9 80.0C499.5 80.0 484.7 92.4 481.6 106.1C475.8 132.1 479.3 144.6 500.4 172.8C515.5 192.9 518.2 200.0 517.9 219.0C517.6 243.8 509.0 258.6 484.8 275.6C462.3 291.6 453.7 295.2 438.5 295.4C427.9 295.5 427.1 295.3 418.0 291.6C384.5 277.9 370.2 266.6 357.8 244.0C352.9 235.1 352.0 231.8 349.5 214.5C347.5 201.3 347.3 196.4 347.6 174.0C348.4 120.1 348.4 114.4 347.2 107.0C345.0 94.4 343.8 89.7 341.4 84.8C340.1 82.2 339.0 79.2 339.0 78.1C339.0 77.1 337.5 74.0 335.7 71.4C333.8 68.7 331.5 64.9 330.5 63.0C326.3 54.8 305.7 38.2 293.0 32.7C281.9 27.9 277.2 26.1 274.5 25.5C272.9 25.1 269.6 24.1 267.3 23.3C264.2 22.2 258.4 21.8 244.3 21.7C226.4 21.6 225.2 21.7 218.5 24.1C201.6 30.4 198.2 31.8 194.1 34.8C191.7 36.6 189.2 38.0 188.5 38.0C183.0 38.0 158.1 69.4 147.7 89.5C143.7 97.2 139.0 122.1 141.1 124.6C141.6 125.2 142.0 127.7 142.0 130.1C141.9 132.5 142.2 136.2 142.6 138.4C143.0 140.8 142.9 142.0 142.3 141.7C141.7 141.3 142.3 144.8 143.5 149.3C145.8 158.0 157.1 182.4 159.4 183.7C160.2 184.1 161.0 185.6 161.2 186.9C161.3 188.2 162.2 189.6 163.0 190.0C167.7 192.2 168.5 192.9 168.5 195.2C168.6 198.1 176.3 209.3 183.7 217.1C186.6 220.2 189.0 223.3 189.0 224.1C189.0 224.9 191.9 229.1 195.5 233.4C203.9 243.4 205.8 246.2 205.3 247.6C205.1 248.1 208.2 252.0 212.2 256.1C216.7 260.6 220.5 265.7 222.1 269.0C223.5 272.0 226.0 277.4 227.5 280.8C229.1 284.3 231.2 287.6 232.2 288.1C233.2 288.6 234.0 289.5 234.0 290.1C234.0 290.7 233.6 290.8 233.0 290.5C231.7 289.7 231.7 289.8 234.0 296.6C235.1 299.8 237.1 303.6 238.4 305.0C248.6 315.7 240.3 358.3 223.8 380.5C219.3 386.5 203.9 398.7 202.2 397.6C201.7 397.3 198.0 398.0 193.9 399.0C170.4 405.1 160.5 406.2 147.5 403.9ZM790.7 350.2C790.5 349.8 790.7 346.1 791.1 342.0C792.4 331.2 791.5 319.5 789.1 312.9C786.6 306.4 779.2 298.6 771.9 295.0C769.5 293.8 766.7 291.9 765.8 290.9C763.6 288.7 759.5 287.5 746.2 285.3C736.1 283.7 735.8 283.7 728.7 285.8C724.8 287.0 717.9 288.4 713.5 289.0C702.4 290.6 700.8 290.9 701.4 291.8C701.7 292.3 700.3 293.2 698.4 293.9C696.4 294.6 695.1 295.4 695.3 295.7C695.6 295.9 696.7 295.7 697.7 295.2C698.7 294.7 701.5 294.0 704.0 293.6C708.5 293.0 708.5 293.0 705.5 294.4C702.8 295.7 688.4 300.0 686.7 300.0C686.4 300.0 686.3 299.3 686.6 298.5C687.4 296.6 686.9 296.6 683.4 298.5L680.5 300.0L683.0 300.1C685.4 300.2 685.4 300.2 682.5 301.5C680.9 302.3 678.7 302.7 677.8 302.4C676.9 302.1 674.2 302.9 671.8 304.1C669.4 305.4 663.4 307.8 658.3 309.6C653.3 311.4 647.2 314.0 644.8 315.3C636.4 320.2 601.0 331.1 584.0 334.0C580.4 334.6 573.9 335.7 569.5 336.6C565.1 337.4 557.4 338.5 552.5 339.0C547.5 339.5 541.9 340.2 540.0 340.4C500.2 346.0 446.5 339.7 416.0 325.8C402.0 319.5 396.2 316.0 391.0 311.0C387.8 308.0 382.9 303.6 380.1 301.2C376.0 297.7 370.8 291.0 372.3 291.0C372.5 291.0 374.8 293.0 377.4 295.4C385.9 303.4 401.0 311.8 400.3 308.3C400.0 306.9 400.2 307.0 410.2 311.9C414.3 313.9 421.2 316.0 428.2 317.4C434.5 318.6 440.2 320.0 440.8 320.4C442.9 321.7 441.0 323.0 437.7 322.4C435.3 322.1 435.0 322.2 436.5 322.8C445.5 326.9 486.2 328.2 521.0 325.5C525.1 325.2 533.2 324.8 539.0 324.6C544.8 324.4 549.5 324.1 549.5 324.0C549.5 323.8 555.1 323.1 562.0 322.5C568.9 321.8 576.5 320.7 579.0 320.1C581.5 319.5 585.2 318.8 587.2 318.5C589.5 318.1 591.0 317.4 591.0 316.5C591.0 315.7 592.6 314.9 595.2 314.5C597.6 314.1 600.9 313.5 602.5 313.0C604.1 312.5 608.2 311.6 611.5 311.0C617.5 309.9 623.9 307.9 629.5 305.4C631.2 304.7 635.9 303.0 640.0 301.7C644.1 300.3 651.1 297.8 655.5 296.0C662.4 293.3 683.2 286.3 689.5 284.7C690.6 284.4 699.4 281.4 709.0 278.1L726.5 272.0L738.5 272.0C751.8 272.0 757.5 273.3 769.2 279.0C778.1 283.2 798.8 303.7 799.0 308.4C799.0 308.9 798.2 308.6 797.3 307.9C795.8 306.6 795.7 306.7 796.5 309.0C798.2 314.4 798.2 334.7 796.5 341.7C794.5 349.8 792.3 353.0 790.7 350.2ZM237.4 222.6C235.7 221.9 232.9 219.4 231.2 217.2C226.3 211.1 227.0 205.5 233.4 198.2C237.4 193.7 246.9 196.1 251.9 203.1C255.6 208.1 255.7 210.5 252.9 216.5C251.0 220.5 250.2 221.2 245.7 222.5C242.9 223.3 240.6 224.0 240.6 224.0C240.5 223.9 239.1 223.3 237.4 222.6ZM316.3 199.5C310.4 197.0 306.8 188.2 309.0 181.6C313.4 168.2 331.7 171.6 331.4 185.8C331.2 196.0 323.8 202.8 316.3 199.5Z"/></symbol>';
const ensureOcto = () => { const R = (typeof ROOT !== 'undefined' && ROOT) || document; if (R.getElementById && R.getElementById('octo')) return;
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', '0'); s.setAttribute('height', '0'); s.setAttribute('aria-hidden', 'true'); s.style.position = 'absolute'; s.innerHTML = OCTO;
  (R === document ? document.body : R).appendChild(s); };
const octoSvg = on => `<svg class="oc ${on ? 'on' : 'off'}" aria-hidden="true"><use href="#octo"/></svg>`;
// a song's ranking on an album page: lit octopuses on the right, like the star badge; 3 links to the Top Songs page
const octoRank = n => { ensureOcto(); const icons = [0, 1, 2].map(i => octoSvg(i >= 3 - n)).join('');
  return n === 3 ? `<a class="octr top3" href="#top-songs" aria-label="3 octopuses. See all the 3-octopus songs" title="3 octopuses · all the 3-octopus songs →">${icons}</a>`
    : `<span class="octr" role="img" aria-label="${n ? n + ' octopus' + (n > 1 ? 'es' : '') : 'not ranked yet'}" title="${n ? n + ' octopus' + (n > 1 ? 'es' : '') : 'not ranked yet'}">${icons}</span>`; };
const ALBUMS = readJSON('data');
const ARTISTS = readJSON('artists');
// Willie Nelson's discography takes in the duet / band-credit lists (they hold his albums with Ray Price, Waylon Jennings, the Family)
(() => {
  const merge = { 'Willie Nelson':['Willie Nelson & Family', 'Willie Nelson & Ray Price'] },
        add = { 'Willie Nelson':[{ year:1980, title:'Honeysuckle Rose', type:'Soundtrack' }] },
        k = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, '');
  Object.entries(merge).forEach(([to, from]) => { const T = ARTISTS[to]; if (!T) return;
    const L = [...(T.studio_albums || [])], seen = new Set(L.map(x => k(x.title)));
    [...from.flatMap(f => (ARTISTS[f] && ARTISTS[f].studio_albums) || []), ...(add[to] || [])].forEach(x => { if (!seen.has(k(x.title))){ seen.add(k(x.title)); L.push(x); } });
    T.studio_albums = L.sort((x, y) => (x.year || 0) - (y.year || 0)); });
})();
// ---- weekly new-release check (weekly/new_releases.json, kept up to date by GitHub every Monday) ----
// albums an artist released recently that their Discography doesn't list yet are added to it
// words in brackets are dropped when matching titles ("The Beatles (White Album)" ~ "The Beatles"),
// except "(Taylor's Version)": a re-recording is its own album, not the original
const PAREN = /\s*[\(\[](?![^\)\]]*taylor)[^\)\]]*[\)\]]/gi;
// new releases Jim asked to keep off a Discography (artist -> titles)
const NEWREL_SKIP = { 'U2': ['Denver 117'] };   // Nov 21
const NEWREL = (() => { try { return (window.__COLLECTION_DATA && window.__COLLECTION_DATA.newrel) || {}; } catch (e) { return {}; } })();
// artists shown on one combined page (the same list as postfix.py's KEY): their new releases go to that page too
const ARTIST_ALIAS = { 'The Ahmad Jamal Trio':'Ahmad Jamal', 'Ahmad Jamal Trio':'Ahmad Jamal', 'The Ahmad Jamal Quintet':'Ahmad Jamal', 'Haute and Freddy':'Haute & Freddy', 'Bruce Springsteen & The E Street Band':'Bruce Springsteen', 'Bruce Springsteen And The E Street Band':'Bruce Springsteen', 'Bruce Springsteen and the E Street Band':'Bruce Springsteen' };
{
  const L = NEWREL.albums || {};
  for (const [from, to] of Object.entries(ARTIST_ALIAS)) if (L[from]) { L[to] = [...(L[to] || []), ...L[from].filter(n => !(L[to] || []).some(m => m.title === n.title))]; delete L[from]; }
}
(() => {
  const k = t => String(t).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&|\+/g, ' and ').replace(/[^a-z0-9]/g, '');
  const b = t => k(String(t).replace(PAREN, ''));
  Object.entries(NEWREL.albums || {}).forEach(([key, list]) => {
    const art = ARTISTS[key]; if (!art || !art.studio_albums || !art.studio_albums.length) return;   // no Discography yet: leave it empty rather than show only the newest albums
    list.forEach(n => {
      if (n.live || n.archival) return;   // Discographies list studio albums (live albums you own are added there already)
      if ((NEWREL_SKIP[key] || []).some(t => k(t) === k(n.title))) return;   // releases Jim asked to leave out
      const hit = art.studio_albums.find(s => k(s.title) === k(n.title) || b(s.title) === b(n.title));
      if (hit){ if (!hit.sp && n.sp) hit.sp = n.sp; return; }
      art.studio_albums.push({ year:n.year, title:n.title, sp:n.sp || '', date:n.date, isNew:true });
    });
    art.studio_albums.sort((x, y) => (+x.year || 0) - (+y.year || 0));
  });
})();
const $ = s => ROOT.querySelector(s);
const STAGE = () => $('.wrap');
const toTop = () => { if (ROOT === document) return window.scrollTo(0, 0);
  const y = ROOT.host.getBoundingClientRect().top + window.scrollY - 90; if (window.scrollY > y) window.scrollTo(0, y); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/^the\s+/,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || (String(s).trim() === '!!!' ? 'chk-chk-chk' : [...String(s).trim()].map(c => c.codePointAt(0).toString(16)).join('-'));   // a name with no letters (!!!) still gets an artist page
const sortName = s => String(s).replace(/^the\s+/i,'').toLowerCase();
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHS_FULL = ['January','February','March','April','May','June','July','August','September','October','November','December'];
// "1984-02-13" -> "February 13, 1984"; "1974-04" -> "April 1974"; "1974" -> "1974"
const fmtRelease = iso => { if(!iso) return ''; const [y,m,d] = iso.split('-').map(Number);
  return d ? `${MONTHS_FULL[m-1]} ${d}, ${y}` : m ? `${MONTHS_FULL[m-1]} ${y}` : `${y}`; };
// search ignores accents and case: "beyonce" finds Beyoncé
const fold = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// search boxes: accents, commas and apostrophes don't matter (10000 finds 10,000 Maniacs; dont finds Don't)
const sfold = s => fold(s).replace(/[,'\u2018\u2019\u02bc`\u00b4]/g, '');
// search words can come in any order and from different fields ("willie nelson story" finds The Story Of Willie Nelson)
function qHas(hay, q){ return String(q).split(/\s+/).filter(Boolean).every(w => hay.includes(w)); }
const titleKey = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^the\s+/,'').replace(/[^a-z0-9]+/g,'');
// Spotify albums for albums not in the collection (New Releases, Best Of): "artist|title" -> album id, from spotify_other_lookup.py
const SPL = (() => { try { return ((window.__COLLECTION_DATA && window.__COLLECTION_DATA.splinks) || {}).sp || {}; } catch (e) { return {}; } })();   // nightly links from GitHub
// Pitchfork review button (orange neon, always lit): PITCHFORK, the score in a double circle, the year of the review
const PFNR = (() => { try { return ((window.__COLLECTION_DATA && window.__COLLECTION_DATA.pitchfork) || {}).nr || {}; } catch (e) { return {}; } })();   // New Releases you don't own
const pfReal = x => x && x.u && x.s != null && Math.abs(x.s * 10 - Math.round(x.s * 10)) < 1e-6;
const pfScore = s => Number(s) >= 10 ? '10' : Number(s).toFixed(1);
const pfMini = r => { const kk = titleKey(r.artist) + '|' + titleKey(r.title); const x = r.own ? [r.own.id, ...(r.own.alsoIds || []), r.own.cdId].map(i => i && PF[i]).find(pfReal) : PFNR[kk];
  return pfReal(x) ? `<a class="pfmini" href="${esc(x.u)}" target="_blank" rel="noopener" title="Pitchfork review: ${pfScore(x.s)}${x.y ? ' (' + x.y + ')' : ''}" aria-label="Pitchfork review, ${pfScore(x.s)}"><b>${pfScore(x.s)}</b></a>` : '<span></span>'; };
const PF = (() => { try { return ((window.__COLLECTION_DATA && window.__COLLECTION_DATA.pitchfork) || {}).found || {}; } catch (e) { return {}; } })();
const pfButton = a => { const r = [a.id, ...(a.alsoIds || []), a.cdId].map(i => i && PF[i]).find(x => x && x.u && x.s != null && Math.abs(x.s * 10 - Math.round(x.s * 10)) < 1e-6); if (!r) return '';
  const s = Number(r.s), score = s >= 10 ? '10' : s.toFixed(1);
  return `<a class="pfb" href="${esc(r.u)}" target="_blank" rel="noopener" title="Read Pitchfork's review (${score}${r.y ? ', ' + r.y : ''})"><span class="t">Pitchfork</span><span class="sc"><b>${score}</b></span>${r.y ? `<span class="yr">${esc(r.y)}</span>` : ''}</a>`; };
const spOther = (artist, title) => { try { const k = titleKey(artist) + '|' + titleKey(title); return ((readJSON('bestof') || {})._sp || {})[k] || SPL[k] || ''; } catch (e) { return ''; } };
const fmtDate = iso => { if(!iso) return ''; const [y,m,d] = iso.split('-').map(Number); return `${MONTHS[m-1]} ${d}, ${y}`; };
const secs = d => { const m = /^(\d+):(\d\d)$/.exec(d||''); return m ? (+m[1])*60 + (+m[2]) : null; };
const mmss = n => `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;
// Decade always comes from the ORIGINAL release year, never the reissue year.
const DECADES = ['50s','60s','70s','80s','90s','2000s','2010s','2020s'];
function decadeOf(y){
  y = +y; if (!y) return '';
  if (y < 1960) return '50s';   // everything before 1960 is from the 50s
  if (y < 2000) return `${String(Math.floor(y/10)*10).slice(2)}s`;
  return `${Math.floor(y/10)*10}s`;
}
// words a search for the decade should match, e.g. "70s", "1970s", "'70s"
const decadeWords = a => { const d = a.decade; if (!d) return ''; if (d==='50s') return "50s '50s 1950s fifties old";
  const full = d.length===3 ? `19${d}` : d; return `${d} '${d} ${full}`; };

// group artists case-insensitively (e.g. "Death Cab For Cutie" / "Death Cab for Cutie")
// Format: every album is vinyl unless its data says "CD" (set when CDs are loaded separately)
// Media: each album shows once. "medium" is Vinyl (the default), CD, or both; when both are owned,
// the album keeps its vinyl details (pressing, reissue year, catalog #, color).
const mediaOf = a => { const m = String(a.medium || '').toUpperCase();
  const cd = /\bCD\b/.test(m), vinyl = !m.trim() || /VINYL|LP|RECORD/.test(m);
  return { vinyl: vinyl || !cd, cd }; };
const hasVinyl = a => mediaOf(a).vinyl;
// the Media line on an album page: "33⅓ rpm Vinyl", "45 rpm Vinyl & CD", "33⅓ & 45 rpm Vinyl" (speed from Discogs, when known)
const RPM = { '16':'16⅔', '33':'33⅓', '45':'45', '78':'78' };
const mediaFull = a => { const m = mediaOf(a), v = a.rpm ? `${String(a.rpm).split(' & ').map(x => RPM[x] || x).join(' & ')} rpm Vinyl` : 'Vinyl'; return m.vinyl && m.cd ? `${v} & CD` : m.cd ? 'CD' : v; };
const isCD = a => mediaOf(a).cd;   // owned on CD (alone or alongside vinyl)
const mediaLabel = a => { const m = mediaOf(a); return m.vinyl && m.cd ? 'Vinyl & CD' : m.cd ? 'CD' : 'Vinyl'; };
// Colored vinyl: any vinyl pressing Discogs lists with a color (clear, splatter and picture discs included)
const isColored = a => hasVinyl(a) && !!String(a.vinylColor || '').trim();
// record speed (a.rpm: "33", "45" or "33 & 45"; a box with records at both speeds counts for each)
const RPM_V = { '33': '33⅓ rpm', '45': '45 rpm' };
const rpmIs = v => a => hasVinyl(a) && String(a.rpm || '').split(/\s*&\s*/).includes(v);
// a combined album page counts every record copy it holds (two copies of 1989 = 2 records)
const recCopies = a => hasVinyl(a) ? Math.max(1, (a.versions || []).length) : 0;
const colCopies = a => !hasVinyl(a) ? 0 : a.versions ? Math.max(isColored(a) ? 1 : 0, a.versions.filter(v => String(v.color || '').trim()).length) : (isColored(a) ? 1 : 0);
const sumBy = (list, f) => list.reduce((n, a) => n + f(a), 0);
// Standard wording for album types, whatever the label says
const normType = s => String(s || '').replace(/\bDebut Studio Album\b/i, 'Debut Album').replace(/\bCompilation Album\b/i, 'Compilation');
// Extra genre labels, added on top of Discogs genres (an album can have several).
// Yacht Rock = (1) any album named on a published yacht rock album list: BBC Music Magazine (15 and 21 greatest),
// Rolling Stone album guide, Louder, Far Out, Kevin Brockmeier, Top40weekly (25 best), Grunge, SMU Daily Campus,
// Union Street Journal, WUSC and Chuck Eddy; or (2) any album containing a song from the
// Williamson Source "Top 100 Songs of Yacht Rock" (Steve Ludwig, 2015), all 125 entries.
const YACHT_ROCK = [
  ['Ambrosia','One Eighty'],['Airplay','Airplay'],['Jackson Browne','Running on Empty'],['Jackson Browne','Late for the Sky'],
  ['Al Jarreau',"Breakin' Away"],['Player','Player'],['Byrne & Barnes','An Eye for an Eye'],['Pages','Pages'],
  ['Steely Dan','Gaucho'],['Steely Dan','Aja'],['Donald Fagen','The Nightfly'],['Boz Scaggs','Down Two Then Left'],['Boz Scaggs','Silk Degrees'],
  ['Kenny Loggins','High Adventure'],['Kenny Loggins','Keep the Fire'],['Loggins & Messina','Full Sail'],
  ['Toto','Toto'],['Toto','IV'],['Toto','Toto IV'],['Toto','Hydra'],['Toto','Turn Back'],
  ['Doobie Brothers',"Livin' on the Fault Line"],['Doobie Brothers','Minute by Minute'],
  ['Bobby Caldwell','Bobby Caldwell'],['Bill LaBounty','Bill LaBounty'],['Christopher Cross','Christopher Cross'],
  ['Michael McDonald',"If That's What It Takes"],['Michael McDonald','Sweet Freedom'],['Rupert Holmes','Partners in Crime'],
  ['Dr. Hook','Sometimes You Win'],['Carly Simon','Boys in the Trees'],['John Mayer','Sob Rock'],['Isley Brothers','3+3'],
  ['Crosby, Stills & Nash','Daylight Again'],['George Harrison','George Harrison'],['Wings','London Town'],['Beach Boys',"Surf's Up"],
  ['Paul Davis','Cool Night'],['DeBarge','Rhythm of the Night'],['DeBarge','In a Special Way'],['Randy Vanwarmer','Warmer'],
  ['Little River Band','Sleeper Catcher'],['Michael Sembello','Bossa Nova Hotel'],['Dan Hill','Dan Hill'],['Weezer','Weezer (White Album)'],
  ['Seals & Crofts','Get Closer'],['Glenn Frey','No Fun Aloud'],['Hall & Oates','Voices'],['Hall & Oates','Along the Red Ledge'],
  ['Hall & Oates','Private Eyes'],['Hall & Oates','H2O'],['Pages','Future Street'],['Dan Fogelberg','Nether Lands'],
  ['Robbie Dupree','Robbie Dupree'],['George Benson',"Breezin'"],['Linda Ronstadt','Living in the U.S.A.'],['Kenny Loggins','Back to Avalon'],
  ['Grover Washington Jr.','Inside Moves'],['Marc Jordan','Blue Desert'],['America','Hearts'],['America','Harbor'],
  ['America','Homecoming'],['America','Holiday'],['Nicolette Larson','All Dressed Up and No Place to Go'],['Leo Sayer','Endless Flight'],
  ['George Duke','Thief in the Night'],['Steely Dan','The Royal Scam'],['Gerry Rafferty','City to City'],['John Stewart','Bombs Away Dream Babies'],
];
const YACHT_SONGS = [
  ['Steely Dan','Hey Nineteen'],['Herb Alpert','Route 101'],['Robbie Dupree','Steal Away'],['Jan Hammer Group',"Don't You Know"],
  ['Blues Image','Ride Captain Ride'],['Toto/Cheryl Lynn','Georgy Porgy'],['Gerry Rafferty','Right Down The Line'],['Paul Young','Every Time You Go Away'],
  ['Boz Scaggs','Jojo'],['Johnny Nash','I Can See Clearly Now'],['Daryl Hall/John Oates','Sara Smile'],['Orleans','Dance With Me'],
  ['Olivia Newton John','Magic'],['Seals & Crofts','Summer Breeze'],['Lionel Richie','All Night Long'],['Fleetwood Mac','You Make Loving Fun'],
  ['Steely Dan','Deacon Blues'],['Christopher Cross','Ride Like The Wind'],['Little River Band','Cool Change'],['Jackson Browne',"Somebody's Baby"],
  ['10cc','Dreadlock Holiday'],['Dr. Hook',"When You're In Love With A Beautiful Woman"],['Boz Scaggs','Lowdown'],['Player',"This Time I'm In It For Love"],
  ['Fleetwood Mac','Everywhere'],['Steely Dan','Peg'],['Todd Rundgren','I Saw The Light'],['Gerry Rafferty','Baker Street'],
  ['Eagles','One Of These Nights'],['James Ingram','Yah-Mo Be There'],['10cc',"I'm Not In Love"],['Ambrosia','Biggest Part Of Me'],
  ['Terri Gibbs',"Somebody's Knockin'"],['Atlanta Rhythm Section','So In To You'],['Boz Scaggs','Lido Shuffle'],['Steve Miller Band','Wild Mountain Honey'],
  ['Michael McDonald','I Gotta Try'],['Matthew Wilder','Break My Stride'],['England Dan & John Ford Coley',"I'd Really Love To See You Tonight"],['Player','Baby Come Back'],
  ['Kenny Loggins','This Is It'],['Michael McDonald',"I Keep Forgettin' (Every Time You're Near)"],['Toto','Rosanna'],['Daryl Hall/John Oates','Kiss On My List'],
  ['Doobie Brothers','What A Fool Believes'],['Christopher Cross','Sailing'],['Loggins & Messina','Watching The River Run'],['Eagles','The Long Run'],
  ['Looking Glass',"Brandy (You're A Fine Girl)"],['Bread','Everything I Own'],['Steely Dan',"Reelin' in the Years"],['Joe Jackson',"Steppin' Out"],
  ['Jackson Browne','Doctor My Eyes'],['Sanford & Townsend','Smoke from a Distant Fire'],['Bobby Caldwell',"What You Won't Do For Love"],['Fleetwood Mac','Rhiannon'],
  ['Ace','How Long'],['Daryl Hall/John Oates','Rich Girl'],['Toto','Africa'],['Steely Dan','Do It Again'],
  ['Bertie Higgins','Key Largo'],['Rupert Holmes','Escape (The Pina Colada Song)'],['Little River Band','Reminiscing'],['Jimmy Buffett','Margaritaville'],
  ['Fleetwood Mac','Dreams'],['Firefall','Just Remember I Love You'],['Eagles',"I Can't Tell You Why"],['Eagles','The Best Of My Love'],
  ['Eagles','Take It To The Limit'],['Eagles','Tequila Sunrise'],['Chicago','Saturday In The Park'],['Bob Welch','Sentimental Lady'],
  ['America','Sister Golden Hair'],['America','A Horse With No Name'],['Ambrosia','How Much I Feel'],['Alan Parsons','Eye In The Sky'],
  ['Air Supply','Lost In Love'],['Steely Dan','Dirty Work'],['Steely Dan','Only A Fool Would Say That'],['Orleans','Still The One'],
  ['Stephen Bishop','Sinking In An Ocean Of Tears'],['10cc','The Things We Do For Love'],['America','Ventura Highway'],['Al Stewart','Year Of The Cat'],
  ['Bread',"Baby I'm A Want You"],['Firefall','You Are The Woman'],['George Benson','Gimme The Night'],['Barbra Streisand/Barry Gibb','Guilty'],
  ['Christopher Cross',"Arthur's Theme"],['Marty Balin','Hearts'],['Poco','Barbados'],['Daryl Hall/John Oates',"I Can't Go For That (No Can Do)"],
  ['Al Stewart','Time Passages'],['Jay Ferguson','Thunder Island'],['Dr. Hook','Sexy Eyes'],['Donald Fagen','I.G.Y.'],
  ['Michael McDonald','Gotta Try'],['Bread','Make It With You'],['Pablo Cruise','Whatcha Gonna Do'],['Doobie Brothers',"Dependin' On You"],
  ['Ozark Mountain Daredevils','Jackie Blue'],['Pablo Cruise','Love Will Find A Way'],['Starbuck','Moonlight Feels Right'],['Billy Ocean','Caribbean Queen'],
  ['Linda Ronstadt','Ooh Baby Baby'],['Hues Corporation','Rock The Boat'],['Loggins & Messina',"Danny's Song"],['Rupert Holmes','Answering Machine'],
  ['Stephen Bishop','On And On'],['Bread','The Guitar Man'],['Seals & Crofts','Diamond Girl'],['Air Supply','Even The Nights Are Better'],
  ['Ambrosia',"You're The Only Woman"],['George Benson',"Breezin'"],['Daryl Hall/John Oates',"She's Gone"],['Dave Loggins','Please Come To Boston'],
  ['Rickie Lee Jones',"Chuck E.'s In Love"],['Captain/Tennille','Love Will Keep Us Together'],['Dr. Hook','Better Love Next Time'],['Chilliwack','I Believe'],
  ['Crosby, Stills & Nash','Southern Cross'],['Climax Blues Band',"Couldn't Get It Right"],["Gilbert O'Sullivan",'Alone Again (Naturally)'],['America','Daisy Jane'],
  ['Beach Boys','Sail On, Sailor'],
];
// Song matches need the same song title AND a matching artist (so Van Halen's "Dreams" isn't Fleetwood Mac's)
const songKeys = s => { const k = titleKey(s), k2 = titleKey(String(s).replace(/\s*[\(\[].*?[\)\]]/g, '')); return k2 && k2 !== k ? [k, k2] : [k]; };
const artistParts = s => String(s).split(/\s*(?:\/|&|,| and )\s*/i).map(titleKey).filter(k => k.length >= 3);
const sameArtist = (listArtist, ourArtist) => { const ours = titleKey(ourArtist);
  return artistParts(listArtist).some(p => ours.includes(p) || p.includes(ours)); };
const YACHT_SONG_INDEX = new Map();
YACHT_SONGS.forEach(([ar, so]) => songKeys(so).forEach(k => { if (!YACHT_SONG_INDEX.has(k)) YACHT_SONG_INDEX.set(k, []); YACHT_SONG_INDEX.get(k).push(ar); }));
const hasYachtSong = a => a.tracks.some(tr => songKeys(tr.t).some(k => (YACHT_SONG_INDEX.get(k) || []).some(ar => sameArtist(ar, a.artist))));
const YACHT_ALBUMS = new Set(YACHT_ROCK.map(([ar, ti]) => titleKey(ar) + '|' + titleKey(ti)));
const isYacht = a => YACHT_ALBUMS.has(titleKey(a.artist) + '|' + titleKey(a.title)) || hasYachtSong(a);
// Genre buttons: Discogs genres, tidied. "Folk, World, & Country" shows as Country; Hip Hop shows as Rap; Latin and Children's become styles;
// Punk, Rap and Disco are added from Discogs styles (Discogs files punk under Rock and rap under Hip Hop).
const PUNK_STYLES = /^(punk|hardcore|pop punk|skate punk|oi|crust|garage punk|street punk|anarcho-punk|horror punk|ska punk|emo|melodic hardcore|riot grrrl|psychobilly)$/i;
const RAP_STYLES = /(rap|hip hop|hip-hop|trap|boom bap|gangsta|horrorcore|crunk|grime|drill)/i;
const ALWAYS_GENRES = ['Punk', 'Rap', 'Disco'];
const DISCO_STYLES = /^(disco|nu-disco|italo-disco|euro-disco|hi nrg|disco polo|space disco|cosmic disco)$/i;
const STYLE_ONLY = ['Latin', "Children's"];
const tagLabel = g => esc(g.replace(/ \/ /g, '/'));   // Funk/Soul: no spaces, so it fits a standard box
const MAX_TAGS = 10;   // most genre + style boxes shown on an album page (all still count for search)
// Tags you've asked to hide on particular albums (artist | title -> genres/styles to drop)
const HIDE_TAGS = { 'sault|7': ['Disco'] };
function normGenres(a){
  const hide = HIDE_TAGS[titleKey(a.artist) + '|' + titleKey(a.title)] || [];
  a.genres = a.genres.filter(x => !hide.includes(x)); a.styles = a.styles.filter(x => !hide.includes(x));
  const g = [];
  const add = x => { if (!g.includes(x)) g.push(x); };
  a.genres.forEach(x => {
    if (x === 'Folk, World, & Country') add('Country');
    else if (x === 'Hip Hop') add('Rap');
    else if (STYLE_ONLY.includes(x)) { if (!a.styles.includes(x)) a.styles.unshift(x); }   // shown on the album, not as a home button
    else add(x);
  });
  if (a.styles.some(s => PUNK_STYLES.test(s))) add('Punk');
  if (a.styles.some(s => RAP_STYLES.test(s))) add('Rap');
  if (a.styles.some(s => DISCO_STYLES.test(s))) add('Disco');
  if (isYacht(a)) add('Yacht Rock');
  a.genres = g.filter(x => !hide.includes(x));
}
// Never show the same release twice: entries with the same artist, media and catalog number are one album.
// (No catalog number: the Discogs release, then the title, decides.) The earliest acquired copy is kept,
// and anything it's missing, such as a cover or Spotify link, is filled from the duplicate.
(() => {
  const normCat = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const keep = new Map();
  [...ALBUMS].sort((x,y) => (x.acquired||'9').localeCompare(y.acquired||'9') || x.id.localeCompare(y.id)).forEach(a => {
    const dg = /\/(?:release|master)\/(\d+)/.exec(a.discogs || '');   // a Discogs search link has no release number: go by the title (Dec 27: Post and Homogenic were merged)
    const cat = /^(NONE|NA|UNKNOWN)$/.test(normCat(a.catno)) ? '' : normCat(a.catno);   // "none" is not a catalog number (it hid Bukue One and two KFOG CDs)
    const id = cat || (dg ? 'D' + dg[1] : 'T' + titleKey(a.title));
    const key = `${mediaLabel(a)}|${titleKey(a.artist)}|${id}` + (/^various/i.test(a.artist) ? '|' + titleKey(a.title) : '');   // compilations in a series can share a catalog number
    const first = keep.get(key);
    if (!first) return keep.set(key, a);
    ['cover','spAlbum','discogs','released','wiki','about','label','vinylColor'].forEach(f => { if (!first[f] && a[f]) first[f] = a[f]; });
    if (!first.tracks.length) first.tracks = a.tracks;
  });
  // the same album on vinyl and on CD: one card, labelled "Vinyl & CD", keeping the vinyl details
  const vinylByTitle = new Map();
  keep.forEach(a => { if (hasVinyl(a)) vinylByTitle.set(titleKey(a.artist) + '|' + titleKey(a.title), a); });
  keep.forEach((a, k) => {
    if (hasVinyl(a)) return;
    const v = vinylByTitle.get(titleKey(a.artist) + '|' + titleKey(a.title));
    if (!v) return;
    v.medium = 'Vinyl & CD'; v.cdId = a.id; if (a.acquired) { v.cdAcquired = a.acquired; v.cdAcqLabel = a.acqLabel; }   // keep when the CD was acquired too
    ['cover','spAlbum','released','wiki','about'].forEach(f => { if (!v[f] && a[f]) v[f] = a[f]; });
    keep.delete(k);
  });
  const kept = new Set(keep.values());
  for (let i = ALBUMS.length - 1; i >= 0; i--) if (!kept.has(ALBUMS[i])) ALBUMS.splice(i, 1);
})();
// one artist page and one discography for an artist's duets / band credits ("Willie Nelson & Ray Price" -> Willie Nelson)
const ARTIST_GROUP = { 'Willie Nelson & Ray Price':'Willie Nelson', 'Waylon Jennings & Willie Nelson':'Willie Nelson', 'Willie Nelson & Family':'Willie Nelson',
  'The Ahmad Jamal Trio':'Ahmad Jamal', 'Ahmad Jamal Trio':'Ahmad Jamal', 'The Ahmad Jamal Quintet':'Ahmad Jamal',
  'Haute and Freddy':'Haute & Freddy', 'Prince & The New Power Generation':'Prince', 'Bruce Springsteen & The E Street Band':'Bruce Springsteen', 'Bruce Springsteen And The E Street Band':'Bruce Springsteen', 'Bruce Springsteen and the E Street Band':'Bruce Springsteen', 'Bruce Springsteen & the E Street Band':'Bruce Springsteen', 'Prince And The Revolution':'Prince', 'Prince & The Revolution':'Prince', 'Prince and The Revolution':'Prince' };   // Dec 27
const GROUP_LC = Object.fromEntries(Object.entries(ARTIST_GROUP).map(([k, v]) => [k.toLowerCase(), v]));   // "and"/"&" and capital letters vary
const groupKey = n => ARTIST_GROUP[n] || GROUP_LC[String(n || '').toLowerCase()] || n;
ALBUMS.forEach(a => { a.aslug = slug(groupKey(a.artist)); a.decade = decadeOf(a.year); a.type = normType(a.type); normGenres(a); });
// Each album shows only its own genres and styles (from its own Discogs release); nothing is shared across an artist's albums.
const num = n => Math.round(n).toLocaleString('en-US');   // whole numbers with commas: 1,234
const artistName = {}; ALBUMS.forEach(a => artistName[a.aslug] ??= groupKey(a.artist));
// "Best of" lists: an album is on a list when the artist and the title match (ignoring "The", punctuation and bracketed extras)
// link to the list's own page about the album
const ordinal = n => n + (['th','st','nd','rd'][(n % 100 - 20) % 10] || ['th','st','nd','rd'][n % 100] || 'th');
const bestUrl = b => b.list === 'mrjonessf' ? '#top100' : b.list === 'rs' ? `https://www.rollingstone.com/music/music-lists/best-albums-of-all-time-1062063/${b.slug}/`
  : b.list === 'apple' ? `https://100best.music.apple.com/us/album/${b.rank}`
  : b.list === 'acclaimed' ? `https://www.acclaimedmusic.net/album/A${b.slug}.htm`
  : b.list === 'grammy' ? `https://en.wikipedia.org/wiki/${ordinal(b.rank - 1958)}_Annual_Grammy_Awards`
  : b.list === 'punk' ? 'https://www.rollingstone.com/music/music-lists/best-punk-albums-1235538842/'
  : b.list === 'p70s' ? 'https://pitchfork.com/features/lists-and-guides/5932-top-100-albums-of-the-1970s/'
  : b.list === 'p80s' ? 'https://pitchfork.com/features/lists-and-guides/the-200-best-albums-of-the-1980s/'
  : b.list === 'p90s' ? 'https://pitchfork.com/features/lists-and-guides/the-best-albums-of-the-1990s/'
  : `https://pitchfork.com/reviews/albums/${b.slug}/`;
// what each list shows: the line in the Best of links, and the big/small text on the medal
// award signs: the two neon tube colours of each list (top line and inner frame, bottom line and outer frame)
const AWARD_TUBES = { mrjonessf:['255,216,64','255,140,56'], rs:['255,64,72','70,200,255'], apple:['255,70,180','70,200,255'], pitchfork:['40,224,204','255,70,180'],
  acclaimed:['255,184,40','255,70,180'], grammy:['255,216,64','255,70,180'], punk:['240,240,240','255,64,72'],
  p70s:['255,140,56','70,200,255'], p80s:['186,92,255','40,224,204'], p90s:['70,200,255','255,70,180'] };
// the two words on the sign: TOP / 200, PUNK / 100, 70s / 100, ALBUM / OF YEAR
const awardWords = (list, top) => list === 'mrjonessf' ? ['MRJONESSF', 'TOP 100'] : list === 'grammy' ? ['ALBUM', 'OF YEAR']
  : (m => m ? [m[1].toUpperCase().replace(/(\d0)S$/, '$1s'), m[2]] : ['TOP', ''])(String(top).match(/^(?:Best\s+)?(\S+)\s+(\d+)$/i));
const bestText = b => { const L = BEST_LISTS.find(x => x.key === b.list);
  if (b.list === 'mrjonessf') return { line:'mrjonessf Top 100', name:'', top:'Top 100', val:'★★★★★' };
  if (b.list === 'grammy') return { line:`Grammy Album of the Year · ${b.rank}`, name:'Grammy', top:'Album of the Year', val:String(b.rank) };
  if (b.list === 'p70s') return { line:`Pitchfork Best 70s 100 · #${b.rank}`, name:'Pitchfork', top:'Best 70s 100', val:'#' + b.rank };
  if (b.list === 'p90s') return { line:`Pitchfork Best 90s 150 · #${b.rank}`, name:'Pitchfork', top:'Best 90s 150', val:'#' + b.rank };
  if (b.list === 'p80s') return { line:`Pitchfork Best 80s 200 · #${b.rank}`, name:'Pitchfork', top:'Best 80s 200', val:'#' + b.rank };
  if (b.list === 'punk') return { line:`Rolling Stone Best Punk 100 · #${b.rank}`, name:'Rolling Stone', top:'Best Punk 100', val:'#' + b.rank };
  const val = b.list === 'pitchfork' ? Number(b.score).toFixed(1) : '#' + b.rank;
  return { line:`${L.short} · ${val}`, name:L.name.replace(/ Top \d+$/, ''), top:L.name.replace(/^.*?(Top \d+)$/, '$1'), val }; };
const BEST_LISTS = [
  { key:'mrjonessf', name:'MRJONESSF Top 100', short:'mrjonessf Top 100' },   // my 5-star albums (RATED); shows only when Best Of is expanded
  { key:'rs', name:'Rolling Stone Top 200', short:'Rolling Stone 200' },
  { key:'apple', name:'Apple Music Top 100', short:'Apple Music 100' },
  { key:'pitchfork', name:'Pitchfork Top 200', short:'Pitchfork 200' },
  { key:'acclaimed', name:'Acclaimed Music Top 200', short:'Acclaimed Music 200' },
  { key:'grammy', name:'Grammy Album of the Year', short:'Grammy Album of the Year' },
  { key:'punk', name:'Rolling Stone Best Punk 100', short:'Rolling Stone Punk 100' },
  { key:'p70s', name:'Pitchfork Best 70s 100', short:'Pitchfork Best 70s 100' },
  { key:'p80s', name:'Pitchfork Best 80s 200', short:'Pitchfork Best 80s 200' },
  { key:'p90s', name:'Pitchfork Best 90s 150', short:'Pitchfork Best 90s 150' }];
const BEST_FULL = {};   // every entry of each list, with the album it matches in the collection (if any)
(() => {
  const data = readJSON('bestof');
  const BEST_SP = data._sp || {};   // "artist|title" -> Spotify album id, for albums not in the collection
  const artistK = s => titleKey(String(s).replace(/\s+(&|and)\s+/gi, ' '));
  const bare = s => titleKey(String(s).replace(/\s*[\(\[].*?[\)\]]/g, ''));
  // the same album under another name: list title -> the title on this site
  const ALIAS = { 'radiohead|kida':'kidamnesia', 'frankocean|blond':'blonde', 'radiohead|okcomputeroknotok19972017':'okcomputer',
    'otisredding|otisblue':'otisblueotisreddingsingssoul', 'johnlennon|plasticonoband':'johnlennonplasticonoband',
    'velvetunderground|velvetundergroundandnico':'velvetundergroundnico', 'rollingstones|exileonmainstreet':'exileonmainst',
    'gratefuldead|americanbeautytheangelsshare':'americanbeauty', 'milesdavis|completebirthofthecool':'birthofthecool',
    'johncoltrane|alovesupremethecompletemasters':'alovesupreme', 'vanmorrison|astralweekshisbandandthestreetchoir':'astralweeks',
    'publicenemy|ittakesanationofmillionstoholdusbackfearofablackplanet':'ittakesanationofmillionstoholdusback',
    'johnnycash|johnnycashatfolsomprison':'atfolsomprison', 'beyonce|cowboycarter':'actiicowboycarter', 'deadkennedys|freshfruitforrottingvegetables':'freshfruitforrottingvegetables2022mix' };
  // "Prince" on a list matches "Prince And The Revolution" here (and the other way round)
  // each album's keys are worked out once here (not once per list entry: that made phones freeze for seconds on load)
  const AK = new Map(ALBUMS.map(a => [a, { ours:[artistK(a.artist), artistK(a.artistKey || '')], t:titleKey(a.title), b:bare(a.title) }]));
  const BY_L = new Map();
  const sameArtK = (a, L) => { const ours = AK.get(a).ours;
    return ours.includes(L) || ours.some(o => o.length >= 5 && L.length >= 5 && (o.startsWith(L) || L.startsWith(o))); };
  const ART_BY_K = {}; Object.entries(ARTISTS).forEach(([k, v]) => { ART_BY_K[artistK(k)] = v; });
  ALBUMS.forEach(a => { a.best = []; });
  BEST_LISTS.forEach(L => (BEST_FULL[L.key] = (data[L.key] || []).map(([artist, title, rank, x, y]) => {
    const score = L.key === 'pitchfork' ? x : null, slug = L.key === 'pitchfork' ? y : x;
    const owned = [];
    const L0 = artistK(artist), want = ALIAS[titleKey(artist) + '|' + titleKey(title)] || titleKey(title), bt = bare(title);
    if (!BY_L.has(L0)) BY_L.set(L0, ALBUMS.filter(a => sameArtK(a, L0)));   // the same artist turns up on many lists: match them once
    BY_L.get(L0).forEach(a => {
      const k = AK.get(a);
      if (k.t !== want && k.b !== bt) return;
      owned.push(a);
      if (!a.best.some(b => b.list === L.key)) a.best.push({ list:L.key, rank, score, slug });
    });
    // a Spotify album to play: from the Best Of lookup, or from the artist's Discography lookup
    let sp = BEST_SP[titleKey(artist) + '|' + titleKey(title)] || SPL[titleKey(artist) + '|' + titleKey(title)] || '';
    if (!sp) { const art = ART_BY_K[artistK(artist)];
      const hit = art && (art.studio_albums || []).find(e => e.sp && (titleKey(e.title) === titleKey(title) || bare(e.title) === bare(title)));
      if (hit) sp = hit.sp; }
    return { artist, title, rank, score, own: owned[0] || null, sp };
  })));
})();
ALBUMS.forEach(a => { if (starsOf(a) === 5) a.best.unshift({ list:'mrjonessf', rank:5 }); });   // the mrjonessf Top 100 comes first on album pages

// format / genre / decade / best hold the selected buttons of each row (empty = All); several can be on at once, and albums must match all of them
// ---- Personnel: each credit is "Name – role"; a credit can name two people ("Benny Andersson & Björn Ulvaeus – producer") ----
const pkey = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// other names for the same person: a band named after its leader, a first-name-only credit
const PERSON_ALIAS = { 'santana':'carlos santana', 'sinead':'sinead o connor',
  'omd':'orchestral manoeuvres in the dark', 'o m d':'orchestral manoeuvres in the dark', 'orchestral manoeuvres':'orchestral manoeuvres in the dark' };
// other names an artist goes by, so a search for them finds the albums
const ARTIST_AKA = { 'Orchestral Manoeuvres In The Dark':'OMD O.M.D.', '!!!':'Chk Chk Chk Chk-Chk-Chk ChkChkChk' };
const pkeyA = n => { const k = pkey(n); return PERSON_ALIAS[k] || k; };
const creditNames = p => p.split(' – ')[0].split(/\s+&\s+|,\s+/).map(n => n.trim()).filter(n => n && n.length < 60);
const PEOPLE = {};   // person key -> {name, ids:Set}
ALBUMS.forEach(a => (a.personnel || []).forEach(p => creditNames(p).forEach(n => { const k = pkeyA(n); if (!k) return; (PEOPLE[k] = PEOPLE[k] || { name:n, ids:new Set() }).ids.add(a.id); })));
// a person's own albums count too: clicking "Sinéad O'Connor" in a credit also shows the albums released under her name
// compilations: each song's own artists count as credits too, so their names link to every album with them
ALBUMS.forEach(a => (a.tracks || []).forEach(t => (t.ar || []).forEach(n => { const k = pkeyA(n); if (!k) return; (PEOPLE[k] = PEOPLE[k] || { name:n, ids:new Set() }).ids.add(a.id); })));
ALBUMS.forEach(a => [a.artist, a.artistKey].forEach(n => { const k = n && pkeyA(n); if (k && PEOPLE[k]) PEOPLE[k].ids.add(a.id); }));
const personOf = k => PEOPLE[k] || { name:k, ids:new Set() };
// the artist shown for a song: its own artists on a compilation (up to 3), otherwise the album's artist
const songArtist = (a, t) => t && t.ar && t.ar.length ? t.ar.slice(0, 3).join(', ') : a.artist;
// "/ Artist 1, Artist 2, Artist 3" after a compilation song; each name links to the albums with that artist, when there's more than this one
const songArtists = (a, t) => !(t.ar && t.ar.length) ? '' : `<span class="tar"> / ${t.ar.slice(0, 3).map(n => { const k = pkeyA(n), ids = personOf(k).ids;
  return [...ids].some(i => i !== a.id) ? `<a class="person" href="#person=${encodeURIComponent(k)}" title="${ids.size} albums in the collection">${esc(n)}</a>` : esc(n); }).join(', ')}</span>`;
const state = { q:'', format:[], fav:[], genre:[], decade:[], style:'', person:'', best:[], newyr:[], cover:[], sort:'acquired', expanded:false, exp:{ decade:false, best:false, newyr:false, cover:false } };
const GENRES_SHOWN = 6;   // genre buttons shown before EXPAND (one per column)
try { const s = JSON.parse(localStorage.getItem('shelf-prefs')||'{}'); if (s.sort) state.sort = s.sort === 'year' ? 'yearAsc' : s.sort; } catch(e) {}
const savePrefs = () => { try { localStorage.setItem('shelf-prefs', JSON.stringify({sort:state.sort})); } catch(e) {} };

// the hours, as days of nonstop listening (rounded to the day), in small type under HOURS
const daysTxt = s => { const d = Math.round(s / 86400); return d + (d === 1 ? ' day' : ' days'); };
$('#stats').innerHTML = `
  <span class="shuf-f"><span class="label shuf-count" id="shuffleCount"></span><button class="neon blue" id="shuffle" type="button" aria-label="Shuffle play these albums"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg><span class="w" data-t="SHUFFLE">SHUFFLE</span></span></button></span>
  <span class="st-rec"><b id="stRec">${num(sumBy(ALBUMS, recCopies))}</b><span class="label">Records</span></span>
  <span><b id="stCD">${num(ALBUMS.filter(isCD).length)}</b><span class="label" style="text-transform:none">CDs</span></span>
  <span><b id="stArt">${num(Object.keys(artistName).length)}</b><span class="label">Artists</span></span>
  <span><b id="stTrk">${num(ALBUMS.reduce((n,a)=>n+a.tracks.length,0))}</b><span class="label">Tracks</span></span>
  <span title="Total of all known song lengths"><b id="stHrs">${num(ALBUMS.reduce((n,a)=>n+a.tracks.reduce((m,t)=>m+(secs(t.d)||0),0),0)/3600)}</b><span class="label">Hours</span><span class="st-days" id="stDays">${daysTxt(ALBUMS.reduce((n,a)=>n+a.tracks.reduce((m,t)=>m+(secs(t.d)||0),0),0))}</span></span>`;
// phones: the five counts follow the filters and search (desktop always shows the whole collection)
function setStats(list){ requestAnimationFrame(placeSpNote);
  const set = (id, v) => { const e = $('#' + id); if (e) e.textContent = num(v); };
  set('stRec', sumBy(list, recCopies)); set('stCD', list.filter(isCD).length);
  set('stArt', new Set(list.map(a => a.aslug || a.artist)).size);
  set('stTrk', list.reduce((n,a)=>n+a.tracks.length,0));
  set('stHrs', list.reduce((n,a)=>n+a.tracks.reduce((m,t)=>m+(secs(t.d)||0),0),0)/3600);
  { const e = $('#stDays'); if (e) e.textContent = daysTxt(list.reduce((n,a)=>n+a.tracks.reduce((m,t)=>m+(secs(t.d)||0),0),0)); }
}

// ---- Vinyl color: draw the disc in the pressing's color from Discogs ("Red", "Translucent Blue", "Clear", "Gold Marbled"...) ----
const VINYL_HUES = [
  ['sea ?glass','#9fd6c6'],['coke bottle( green| clear)?','#7fb8a4'],['bone|cream|custard|milky|beige','#efe6cf'],['white','#f4f2ec'],
  ['silver|grey|gray|smoke|smokey|smog|haze','#a9adb3'],['gold|amber|copper|bronze','#c99a2e'],['yellow','#f0c933'],
  ['orange|peach|coral','#ec7a2c'],['hot pink|magenta','#e0408f'],['pink|rose','#f08cb6'],
  ['red|ruby|crimson','#c3262e'],['burgundy|maroon|oxblood','#6e1426'],['purple|violet|orchid|lila|lilac|lavender|indigo|plum','#7b4fb5'],
  ['dark blue|midnight blue|deep blue','#172a63'],['navy','#1f2f6b'],['sky blue|baby blue|light blue|powder blue|pale blue','#6c9acb'],['blue|cyan','#2c63d6'],['teal|turquoise|aqua','#1d9e9e'],['mint','#9fe0c0'],
  ['green|emerald|jade|olive','#2f8f4e'],['brown|tan','#7a4a26'],['black','#151515'],
];
function vinylLook(text){
  const s = String(text || '').toLowerCase(); if (!s) return null;
  if (/picture/.test(s)) return { picture:true };
  const hits = []; let rest = s;
  for (const [re, hex] of VINYL_HUES){ const m = rest.match(new RegExp(`\\b(${re})\\b`)); if (m){ hits.push([m.index, hex]); rest = rest.replace(m[0], ' '.repeat(m[0].length)); } }
  hits.sort((x,y) => x[0]-y[0]);
  const clear = /\b(clear|transparent|translucent|glass|ice|coke bottle)\b/.test(s);
  if (!hits.length && clear) hits.push([0,'#d9dde0']);
  if (!hits.length) return /\b(colou?red|multi)/.test(s) ? { colors:['#c3262e','#2c63d6'], style:'marble' } : null;
  const colors = hits.map(h => h[1]);
  const style = /splatter/.test(s) ? 'splatter' : /marble|swirl|galaxy|haze/.test(s) ? 'marble' : /half|split/.test(s) ? 'split' : colors.length > 1 ? 'marble' : 'solid';
  return { colors, style, clear };
}
const alpha = (hex, a) => { const n = parseInt(hex.slice(1),16); return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`; };
// Every disc gets grooves, plus smooth gaps between songs placed by Side A's song lengths (first song at the outer edge)
function sideABands(a){
  const side = a.tracks.filter(t => /^(A|1-)/i.test(t.p)); const list = side.length ? side : a.tracks;
  if (list.length < 2) return [];
  const lens = list.map(t => secs(t.d)), ok = lens.every(x => x);
  const w = ok ? lens : list.map(() => 1), total = w.reduce((x,y) => x+y, 0);
  // ray % (radial gradients measure to the corner, so the disc edge is ~70.7%): music runs from 68% in to 23%
  const outer = 68, inner = 23; let acc = 0; const out = [];
  for (let i = 0; i < list.length - 1; i++){ acc += w[i]; out.push(outer - (outer - inner) * acc / total); }
  return out;
}
// CD-only albums: a silver compact disc with a clear hub and a rainbow sheen instead of a black LP
const CD_STYLE = 'background:' + [
  'radial-gradient(circle,var(--paper) 0 5.5%,rgba(255,255,255,.65) 5.5% 6.5%,rgba(228,232,238,.45) 6.5% 15.5%,rgba(140,146,154,.55) 15.5% 16.2%,rgba(255,255,255,.5) 16.2% 21%,rgba(140,145,150,.4) 21% 21.6%,transparent 22%)',
  'conic-gradient(from 15deg,transparent 0 4%,rgba(255,80,160,.24) 8%,rgba(255,210,60,.24) 12%,rgba(60,230,170,.24) 16%,rgba(60,140,255,.24) 20%,rgba(190,80,255,.22) 24%,transparent 28% 54%,rgba(255,80,160,.2) 58%,rgba(255,210,60,.2) 62%,rgba(60,230,170,.2) 66%,rgba(60,140,255,.2) 70%,rgba(190,80,255,.18) 74%,transparent 78%)',
  'radial-gradient(circle,transparent 0 69.4%,rgba(110,116,122,.65) 69.6% 70.7%,transparent 70.8%)',
  'repeating-radial-gradient(circle,transparent 0 2px,rgba(255,255,255,.09) 2px 3px)',
  'conic-gradient(#cfd2d6,#f4f5f7 12%,#b3b7bd 25%,#eceef1 38%,#c0c4c9 50%,#f7f7f9 62%,#b2b6bb 75%,#e6e8eb 88%,#cfd2d6)'].join(',');
// Splatter: ~40 fixed dots spread over the playing surface (including the right edge that shows beside the sleeve)
const SPLAT_DOTS = (() => { let k = 7; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647, out = [];
  while (out.length < 42){ const ang = rnd() * Math.PI * 2, rad = 17 + rnd() * 29, r = 0.8 + rnd() * rnd() * 3.2;
    out.push([+(50 + Math.cos(ang) * rad).toFixed(1), +(50 + Math.sin(ang) * rad).toFixed(1), +r.toFixed(1)]); }
  return out; })();
function discStyle(a){
  if (!hasVinyl(a)) return CD_STYLE;
  const look = vinylLook(a.vinylColor);
  const light = !look || look.picture ? false : look.colors.every(c => parseInt(c.slice(1,3),16) + parseInt(c.slice(3,5),16) + parseInt(c.slice(5,7),16) > 420);
  const ridge = look && !look.picture ? 'rgba(0,0,0,.10)' : 'rgba(255,255,255,.055)';
  const smooth = look && !look.picture ? (light ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.12)') : 'rgba(255,255,255,.08)';
  const label = 'radial-gradient(circle,var(--paper) 0 1.4%,var(--accent) 1.6% 15%,rgba(0,0,0,.35) 15.5% 16.5%,transparent 17%)';
  const runout = `radial-gradient(circle,transparent 0 17%,${smooth} 17% 22.5%,transparent 22.5% 68.5%,${smooth} 68.5% 70.7%,transparent 70.7%)`;
  const gaps = sideABands(a).map(r => `radial-gradient(circle,transparent 0 ${(r-.45).toFixed(2)}%,${smooth} ${(r-.45).toFixed(2)}% ${(r+.45).toFixed(2)}%,transparent ${(r+.45).toFixed(2)}%)`);
  const grooves = `repeating-radial-gradient(circle,transparent 0 1px,${ridge} 1px 1.7px)`;
  const sheen = 'conic-gradient(from 30deg,rgba(255,255,255,0) 0 10%,rgba(255,255,255,.2) 14%,rgba(255,255,255,0) 20% 60%,rgba(255,255,255,.14) 64%,rgba(255,255,255,0) 70%)';
  const layers = base => `background:${[label, sheen, runout, ...gaps, grooves, base].join(',')}`;
  if (!look) return layers('#151515');
  if (look.picture) return a.cover ? `background:${label},${sheen},url('${CV(a.cover)}') center/cover` : layers('#151515');
  const op = look.clear ? .62 : 1, [c1, c2 = (look.style === 'marble' ? alpha('#f4f2ec', op) : c1)] = look.colors.map(c => alpha(c, op));  // one-color marble swirls with white
  const base = look.style === 'split' ? `linear-gradient(90deg,${c1} 50%,${c2} 50%)`
    : look.style === 'marble' ? `conic-gradient(from 20deg,${c1},${c2} 18%,${c1} 31%,${c2} 47%,${c1} 63%,${c2} 80%,${c1})`
    : look.style === 'splatter' ? (() => { const sp = look.colors.slice(1).length ? look.colors.slice(1) : ['#151515'];
        return SPLAT_DOTS.map(([x,y,r],i) => `radial-gradient(circle at ${x}% ${y}%,${alpha(sp[i % sp.length],1)} 0 ${r}%,transparent ${r+1}%)`).join(',') + `,${c1}`; })()
    : c1;
  return layers(base);
}
const sleeve = a => `<div class="sleeve"><div class="disc" style="${discStyle(a)}"></div>${a.cover
  ? `<img src="${esc(CV(a.cover))}" alt="Cover of ${esc(a.title)} by ${esc(a.artist)}" loading="lazy">`
  : `<div class="blank"><span>${esc(a.title)}</span><em>${esc(a.artist)} · no cover yet</em></div>`}</div>`;
// Cover card: cover and text link to the album; the small square button plays it in the Spotify player
const playUri = a => a.spAlbum ? `spotify:album:${a.spAlbum}` : (a.tracks.find(t => t.sp) ? `spotify:track:${a.tracks.find(t => t.sp).sp}` : '');
const card = a => { const uri = playUri(a); return `<div class="rec"><a class="cover" href="#${a.id}" tabindex="-1" aria-hidden="true">${sleeve(a)}</a><div class="meta-row"><a class="meta" href="#${a.id}"><span class="t">${esc(a.title)}</span><span class="a">${esc(a.artist)}</span><span class="y">${a.year?esc(a.year):''}</span>${a.type?`<span class="ty">${esc(String(a.type).replace(/;\s*/g,' · '))}</span>`:''}</a>${uri?`<button class="mini-play" type="button" data-album="${a.id}" data-uri="${esc(uri)}" data-label="${esc(a.title)}" aria-label="Play ${esc(a.title)} by ${esc(a.artist)}" title="Play"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M1.4 1.2v9.6l7.6-4.8z"/></svg></button>`:''}</div></div>`; };

// original release date (falls back to the year) so albums from the same year stay in release order; undated albums go last
const relKey = a => (a.released && String(a.released).startsWith(String(a.year)) ? String(a.released) : String(a.year||'')).padEnd(10,'-');
// "Recently acquired": with only CD chosen, an album you have on vinyl and CD sorts by when you got the CD
const acqOf = a => (state.format.includes('CD') && !state.format.some(f => f !== 'CD') && a.cdAcquired) ? a.cdAcquired : (a.acquired || '');
function sorted(list){
  const by = {
    acquired:(x,y)=> acqOf(y).localeCompare(acqOf(x)) || x.id.localeCompare(y.id),
    artist:(x,y)=> sortName(x.artist).localeCompare(sortName(y.artist)) || (x.year||0)-(y.year||0),
    yearAsc:(x,y)=> (x.year?0:1)-(y.year?0:1) || relKey(x).localeCompare(relKey(y)) || sortName(x.artist).localeCompare(sortName(y.artist)),
    yearDesc:(x,y)=> (x.year?0:1)-(y.year?0:1) || relKey(y).localeCompare(relKey(x)) || sortName(x.artist).localeCompare(sortName(y.artist)),
    title:(x,y)=> sortName(x.title).localeCompare(sortName(y.title)),
  }[state.sort] || ((x,y)=> acqOf(y).localeCompare(acqOf(x)));
  return [...list].sort(by);
}

// Genre buttons: the top 12 genres by album count; ...EXPAND... adds every genre and style in the collection, still ranked by count
function genreList(genres){
  const base = Object.entries({...Object.fromEntries(ALWAYS_GENRES.map(g=>[g,0])), ...genres}).sort((a,b)=>b[1]-a[1]);
  if (false){
    // Rap, Punk and Disco always appear; the other spots go to the biggest genres, then all are ranked by count
    const top = base.slice(0, GENRES_SHOWN);
    state.genre.forEach(sel => { if (!top.some(([g]) => g === sel)) top.push(base.find(([g]) => g === sel) || [sel, ALBUMS.filter(a => a.styles.includes(sel)).length]); });
    return top;
  }
  const all = {...Object.fromEntries(base)};
  ALBUMS.forEach(a => a.styles.forEach(s => { if (!a.genres.includes(s) && !(s in genres)) all[s] = (all[s] || 0) + 1; }));
  return Object.entries(all).sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0]));
}
// phones: while there's text in the search box, everything between it and the albums steps aside and the filters are off (from the next search run);
// emptying the box (or its ×) brings them back as they were
const PHONE = () => matchMedia('(max-width:620px)').matches;
const FILTER_KEYS = ['format','genre','decade','best','newyr','cover','style','person'];
let SEARCH_STASH = null;
function phoneSearchStart(){
  if (SEARCH_STASH || !PHONE()) return;
  SEARCH_STASH = {}; FILTER_KEYS.forEach(k => { SEARCH_STASH[k] = state[k]; state[k] = Array.isArray(state[k]) ? [] : ''; });
  $('#view').classList.add('searching');   // the albums change only when the search is run (Return or the ↵ box)
}
function phoneSearchEnd(){
  if (!SEARCH_STASH) return false;
  const typing = ROOT.activeElement && ROOT.activeElement.id === 'q';
  Object.assign(state, SEARCH_STASH); SEARCH_STASH = null; state.q = '';
  renderShelf(); if (typing) $('#q').focus({ preventScroll:true });
  return true;
}
// the first box of each filter row: EXPAND (shows the rest of the row) / CONTRACT (back to the first six)
const isOpen = k => k === 'genre' ? state.expanded : state.exp[k];
const moreBtn = k => isOpen(k)
  ? `<button class="chip more row-more nchip red" type="button" data-k="${k}" aria-expanded="true"><svg class="arw" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M10 2l4 4-4 4"/></svg><span class="w sm" data-t="CONTRACT">CONTRACT</span><svg class="arw" viewBox="0 0 16 12" aria-hidden="true"><path d="M15 6H2M6 2 2 6l4 4"/></svg></button>`
  : `<button class="chip more row-more nchip red" type="button" data-k="${k}" aria-expanded="false"><svg class="arw" viewBox="0 0 16 12" aria-hidden="true"><path d="M15 6H2M6 2 2 6l4 4"/></svg><span class="w sm" data-t="EXPAND">EXPAND</span><svg class="arw" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M10 2l4 4-4 4"/></svg></button>`;
// Cover Art: what's on the cover (tags from scripts/cover_tags.py). Half-width neon signs, two to a column.
const COVER_ART = [
  ['animal','Animal','<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M7 10.5 Q6.2 7.6 8.6 6.6 L10.4 5.8 Q11.6 3.4 12.6 6 L14.2 8.2 Q15.4 10.6 18.4 11 L29.4 11 Q32 11 33.4 9.4 L36.6 5.4"/><path d="M7 10.5 Q4.4 10.9 4.2 12.4 Q5.2 13.6 8.2 13 Q10.6 12.6 11.6 14 Q12.6 16.2 13.6 16.8"/><path d="M13.6 16.8 L13.2 22.4 M17.4 17.6 L17.6 22.4 M13.6 16.8 Q15 17.6 17.4 17.6 L28.2 17.6 Q30.8 17.4 31.2 15.6 L31.8 12 M28.2 17.6 L27.8 22.4 M31.4 16 L32.4 22.4"/><circle cx="9.4" cy="8.8" r=".55" fill="#fff" stroke="none"/></svg>'],
  ['plant','Plant','<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M6 22 Q16 17 24 12 Q31 7.6 38 5"/><path d="M14.6 17.6 Q10.8 10.8 15.2 6.4 Q19.4 11.2 14.6 17.6 Z"/><path d="M24 12 Q24.6 4.4 30.6 3.2 Q31 9.8 24 12 Z"/><path d="M21 14 Q25.8 20.8 32.4 19.4 Q30 12.8 21 14 Z"/><path d="M15 15.8 L15.1 9.6 M24.8 11 L28.8 5.8 M23.4 14.6 L29.6 18"/></svg>'],
  ['food','Food','<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><g transform="translate(22 13.6) rotate(-62) scale(1.12) translate(0 -12.8)"><path d="M-1.6 14.6 L-1.6 24.4 Q0 26.4 1.6 24.4 L1.6 14.6"/><path d="M-1.6 14.6 Q-5 12.4 -5 8 L-5 1.2 Q-5 0 -4.2 0.6 M1.6 14.6 Q5 12.4 5 8 L5 1.2 Q5 0 4.2 0.6"/><path d="M-1.7 9 L-1.7 0.6 M1.7 9 L1.7 0.6"/></g></svg>'],
  ['words','Words','<span class="L abc">ABC</span>'],
  ['faces','Faces','<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M14.6 13.4 Q14 4.2 22 3.6 Q30 4.2 29.4 13.4 Q29 22.4 22 22.8 Q15 22.4 14.6 13.4 Z"/><path d="M14.8 11.2 Q17.4 6 22.6 7.4 Q26.4 8.2 29.2 6.8"/><path d="M18.6 13.2 h.01 M25.4 13.2 h.01" stroke-width="2.2"/><path d="M18.8 17.2 Q22 20 25.2 17.2"/></svg>'],
  ['naked','Naked','<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M5.6 4 Q8.4 9.6 7.8 13.2 Q7.2 20.8 13.8 21 Q19.6 21 21.4 15.6 Q22 14.2 22.6 15.6 Q24.4 21 30.2 21 Q36.8 20.8 36.2 13.2 Q35.6 9.6 38.4 4"/></svg>'],
  ['red','Red','<span class="L">R</span>','cr'],['orange','Orange','<span class="L">O</span>','co'],['yellow','Yellow','<span class="L">Y</span>','cy'],
  ['green','Green','<span class="L">G</span>','cg'],['blue','Blue','<span class="L">B</span>','cb'],['purple','Purple','<span class="L">P</span>','cp'],['black_white','Black & White','<span class="L sm">B&amp;W</span>','cbw']];
// with nothing chosen every sign is lit; once one or more are chosen, only those stay lit
const coverBtn = ([k, name, inner, cls]) => { const n = ALBUMS.filter(a => (a.ct || []).includes(k)).length, on = state.cover.includes(k), lit = on || !state.cover.length;
  return `<button class="chip nchip blue mini ${cls || ''}" data-v="${k}" aria-pressed="${lit}" aria-label="${name}${on ? ' (chosen)' : ''}: ${n} albums" title="${name} · ${n} albums">${inner}</button>`; };
const COLOURS = ['red','orange','yellow','green','blue','purple','black_white'];
const SUBJECTS = ['animal','plant','food','words','faces','naked'];
// Genre signs: twelve small neon pictures on the Genre row's first line; choosing one swaps it for a full-size lit sign with the genre's name
const GENRE_SIGNS = [
  ["Disco", "gk-pnk", "DISCO", '<span class="spk"><svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M22 .4V5.6"/><circle cx="22" cy="15.3" r="9.6"/><path d="M12.8 12.4 Q22 14.6 31.2 12.4 M12.4 16.6 Q22 19 31.6 16.6 M14.6 21.3 Q22 23 29.4 21.3 M14.4 9.2 Q22 10.9 29.6 9.2"/><path d="M22 5.7 V24.9 M17.2 6.9 Q13.8 15.3 17.2 23.7 M26.8 6.9 Q30.2 15.3 26.8 23.7"/></svg></span>'],
  ["Yacht Rock", "gk-tea", "YACHT ROCK", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M11 19.6 H33.6"/><path d="M12.2 20.2 Q14 24.6 22 24.6 Q29.8 24.6 32.2 20.2"/><path d="M15.8 22.4 H26.6" stroke-width="1"/><path d="M23 19.2 V2.2"/><path d="M23 2.4 Q26.6 2.2 28.4 3.6 Q26.4 4 25.8 5.4 Q24.6 4.4 23 4.6"/><path d="M22.2 6.2 L13.6 18.2 H22.2 Z"/><path d="M24.4 9 L30.4 18.2 H24.4 Z"/></svg>'],
  ["Punk", "gk-wht", "PUNK", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M17.6 13.6 L15.8 3.2 Q15.6 1.6 17 1.4 Q18.4 1.4 18.8 3 L20.6 10.8"/><path d="M27.6 11.8 L29.4 3.2 Q29.8 1.6 31.2 1.8 Q32.6 2.2 32.2 3.8 L30.2 14.4"/><path d="M20.6 10.8 Q22.6 9.6 24.4 10.8 Q26.2 9.8 27.6 11.8"/><path d="M17.6 13.6 Q15.4 15.2 16.4 18.4 Q18 23.8 23.8 24.4 Q28.8 24.6 30 19.4 L30.2 14.4"/><path d="M20.6 10.8 Q20.8 13.6 22.6 13.8 M24.4 10.8 Q24.4 13.8 26 13.8 Q27.6 13.6 27.6 11.8"/><path d="M17.6 13.6 Q19.4 16.4 23 15.6 Q25.4 15 26.4 16.8"/></svg>'],
  ["Rock", "gk-red", "ROCK", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M18.6 13.2 Q17.4 10.4 15 11.8 Q13.6 12.8 14.4 14.6 Q11.4 13.4 9 15.6 Q6.6 18.2 8 21.4 Q9.8 24.8 13.8 24.2 Q17 23.6 18.2 21 Q18.8 19.6 20.6 19.4 Q22.6 19 22.2 17.2 Q21.8 15.8 20.4 16.2"/><path d="M18.6 13.2 L33.4 5 M20.4 16.2 L34.4 6.8"/><path d="M33.4 5 L35 2.4 Q36.8 1.2 38.4 2.4 Q39 3.8 37.6 4.8 L34.4 6.8"/><path d="M12.8 17.4 L15.8 15.8 M12 19.6 L15 18 M11.4 21.8 L14.2 20.2" stroke-width="1.1"/></svg>'],
  ["Reggae", "gk-grn", "REGGAE", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M22.00 21.50 Q19.30 12.50 22.00 1.50 Q24.70 12.50 22.00 21.50 Z"/><path d="M22.00 21.50 Q24.08 13.46 31.33 6.57 Q28.32 16.11 22.00 21.50 Z"/><path d="M22.00 21.50 Q15.68 16.11 12.67 6.57 Q19.92 13.46 22.00 21.50 Z"/><path d="M22.00 21.50 Q26.85 16.43 35.07 14.55 Q28.91 20.32 22.00 21.50 Z"/><path d="M22.00 21.50 Q15.09 20.32 8.93 14.55 Q17.15 16.43 22.00 21.50 Z"/><path d="M22.00 21.50 Q26.26 19.65 31.59 21.16 Q26.38 23.05 22.00 21.50 Z"/><path d="M22.00 21.50 Q17.62 23.05 12.41 21.16 Q17.74 19.65 22.00 21.50 Z"/><path d="M22 21.5 V25.4"/></svg>'],
  ["Electronic", "gk-pur", "ELECTRONIC", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><circle cx="22" cy="5.4" r="3.6"/><path d="M14.4 15.4 Q14.8 9.8 22 9.6 Q29.2 9.8 29.6 15.4"/><path d="M18.2 3.6 Q22 -.2 25.8 3.6 M17.6 4.4 V7 M26.4 4.4 V7"/><rect x="8" y="15.6" width="28" height="7.6" rx="1"/><path d="M12 15.6 V23.2 M16 15.6 V23.2 M20 15.6 V23.2 M24 15.6 V23.2 M28 15.6 V23.2 M32 15.6 V23.2" stroke-width=".9"/><path d="M12 15.8 V19.6 M16 15.8 V19.6 M24 15.8 V19.6 M28 15.8 V19.6 M32 15.8 V19.6" stroke-width="2.2" stroke-linecap="butt"/></svg>'],
  ["Jazz", "gk-yel", "JAZZ", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M9.6 6.8 L12.6 5.4 L13.6 6.8 L10.4 8 Z"/><path d="M13.2 6 Q17 2.8 19.8 4.4 Q21.2 5.4 21.6 7.4 L24.4 19.8 Q25.2 22.4 27.2 22 Q28.6 21.6 28.6 19.6 L28.4 14.4 Q27.6 12.6 26 11.6 L34.2 10 Q31.4 11.8 31 14 L31.2 20.4 Q31 24.8 27.2 25 Q23.2 25.1 22.2 21 L19.2 8.6 Q18.8 7 17.4 7 Q15.6 7 13.6 6.8"/><circle cx="21.9" cy="10.6" r="1.15"/><circle cx="22.6" cy="13.7" r="1.15"/><circle cx="23.3" cy="16.8" r="1.15"/><circle cx="28" cy="17" r="1.5"/></svg>'],
  ["Pop", "gk-ice", "POP", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><g transform="rotate(22 22 13)"><rect x="18.2" y="1.2" width="7.6" height="9.6" rx="3.8"/><path d="M18.4 4.2 H25.6 M18.2 6.2 H25.8 M18.4 8.2 H25.6" stroke-width=".8"/><path d="M22 1.4 V10.6" stroke-width=".8"/><path d="M17.6 11 H26.4"/><path d="M18.8 11.2 L20.6 21.4 Q22 22.6 23.4 21.4 L25.2 11.2"/><path d="M21.2 14.2 H22.8" stroke-width="1.2"/><path d="M22 22 Q22.2 24.4 25 24.4"/></g></svg>'],
  ["Country", "gk-amb", "COUNTRY", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M15.6 15.2 Q15.8 8 17.6 5 Q18.6 3.6 20.4 4.2 Q22 4.8 23.6 4.2 Q25.4 3.6 26.4 5 Q28.2 8 28.4 15.2"/><path d="M15.6 15.2 Q22 16.6 28.4 15.2"/><path d="M15.8 12.8 Q22 14.2 28.2 12.8" stroke-width=".9"/><path d="M6.4 10.8 Q5.4 11 6 13.4 Q8.6 21.4 22 22.2 Q35.4 21.4 38 13.4 Q38.6 11 37.6 10.8 Q35.4 15 28.4 15.2 M15.6 15.2 Q8.6 15 6.4 10.8"/></svg>'],
  ["Rap", "gk-lim", "HIP HOP", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><path d="M14 7.4 V4.6 Q14 3 15.6 3 H28.4 Q30 3 30 4.6 V7.4"/><rect x="7.4" y="7.4" width="29.2" height="15.6" rx="2"/><circle cx="13.8" cy="16" r="4.4"/><circle cx="13.8" cy="16" r="1.6"/><circle cx="30.2" cy="16" r="4.4"/><circle cx="30.2" cy="16" r="1.6"/><rect x="19.4" y="13" width="5.2" height="5.6" rx=".6" stroke-width="1"/><circle cx="21" cy="15.8" r=".7" stroke-width=".8"/><circle cx="23" cy="15.8" r=".7" stroke-width=".8"/><path d="M10 10.2 H34" stroke-width=".9"/></svg>'],
  ["Blues", "gk-blu", "BLUES", '<svg class="ic" aria-hidden="true" viewBox="0 0 44 26"><g transform="rotate(-16 21 14)"><rect x="9" y="9.4" width="24" height="9" rx="1.6"/><path d="M9 12.4 H33 M9 15.4 H33" stroke-width=".9"/><path d="M12.4 13.1 v1.6 M15.6 13.1 v1.6 M18.8 13.1 v1.6 M22 13.1 v1.6 M25.2 13.1 v1.6 M28.4 13.1 v1.6" stroke-width="1.5" stroke-linecap="butt"/></g><path d="M33.6 6 Q35.6 7.6 34.8 10 M36.4 4 Q39.4 6.8 37.8 10.6" stroke-width="1"/></svg>'],
  ["Funk / Soul", "gk-org", "FUNK/SOUL", '<span class="soul">Funk</span>']];
const SIGN_GENRES = GENRE_SIGNS.map(x => x[0]);
const signChosen = () => state.genre.find(g => SIGN_GENRES.includes(g)) || '';
const genreSign = ([g, cls, big, inner], counts) => { const n = counts[g] || 0, ch = signChosen();
  return `<button class="chip nchip blue mini ${cls}" data-v="${esc(g)}" aria-pressed="${!ch || g === ch}" title="${esc(g === 'Rap' ? 'Hip Hop' : g)} · ${n} albums"${n || g === ch ? '' : ' disabled'}>${inner}</button>`; };
const HIDE_DECADES = ['50s','60s'];
const BEST_SHOWN = ['rs','apple','pitchfork'];
function renderShelf(){
  if (SEARCH_STASH && !state.q.trim()){ Object.assign(state, SEARCH_STASH); SEARCH_STASH = null; }
  const genres = {}; ALBUMS.forEach(a => a.genres.forEach(g => genres[g]=(genres[g]||0)+1));
  const decades = {}; ALBUMS.forEach(a => { if (a.decade) decades[a.decade]=(decades[a.decade]||0)+1; });
  const formats = { Vinyl: sumBy(ALBUMS, recCopies), 'Colored Vinyl': sumBy(ALBUMS, colCopies), CD: ALBUMS.filter(isCD).length };
  const speeds = { '33': ALBUMS.filter(rpmIs('33')).length, '45': ALBUMS.filter(rpmIs('45')).length };
  $('#view').innerHTML = `
    <div class="tools">
      <div class="field grow"><label class="label" for="q">Search</label>
        <div class="qrow"><span class="qbox${state.q ? ' has' : ''}"><input id="q" type="search" enterkeyhint="search" placeholder="Artist, album, track, year, genre, style, label or catalog #" value="${esc(state.q)}"><button class="qx nx" id="qX" type="button" aria-label="Clear search" title="Clear search"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg></button></span><button class="qgo" id="qGo" type="button" aria-label="Search" title="Search (or press Return)"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M13 3v5.5a1.5 1.5 0 0 1-1.5 1.5H4M7 6.5 3.5 10 7 13.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square"/></svg></button></div></div>
      <div class="field live-f"><a class="neon" href="#live" aria-label="Live! Concerts seen"><span class="w" data-t="LIVE">LIVE</span></a><div class="neon-cap" aria-hidden="true"><span>C</span><span>o</span><span>n</span><span>c</span><span>e</span><span>r</span><span>t</span><span>s</span></div></div>
      <div class="field songs-f"><a class="neon orange" href="#top-songs" aria-label="Top songs: all the 3-octopus songs"><span class="ol">${(ensureOcto(), [0,1,2].map(() => '<svg class="oc" aria-hidden="true"><use href="#octo"/></svg>').join(''))}</span></a><div class="neon-cap" aria-hidden="true"><span>T</span><span>o</span><span>p</span><span>&nbsp;</span><span>S</span><span>o</span><span>n</span><span>g</span><span>s</span></div></div>
      <div class="field"><label class="label" for="sort">Sort by</label>
      <select id="sort">
        <option value="acquired">Recently acquired</option><option value="artist">Artist A–Z</option>
        <option value="yearAsc">Release Year (Oldest First)</option><option value="yearDesc">Release Year (Newest First)</option><option value="title">Album title</option>
      </select></div>
    </div>
    <div class="filters">
      <div class="filter-row"><span class="label">Media</span>
        <div class="chips${state.format.length ? ' picked' : ''}" role="group" aria-label="Filter by media" data-kind="format">
          <button class="chip nchip blue" data-v="" aria-pressed="${!state.format.length}" aria-label="All"><span class="w" data-t="ALL">ALL</span></button>
          <span class="chip-gap" aria-hidden="true"></span>
          <div class="rest">
          ${['Vinyl','Colored Vinyl','CD'].map(f => `<button class="chip" data-v="${f}" aria-pressed="${state.format.includes(f)}"${formats[f]?'':' disabled'}>${f}<small>${formats[f]}</small></button>`).join('')}
           ${[['33','33⅓ RPM','gk-org'],['45','45 RPM','gk-pnk']].map(([v, w, c]) => `<button class="chip nchip blue rpm ${c}" data-v="${v}" aria-pressed="${state.format.includes(v)}" title="${w.replace(' RPM',' rpm')} records · ${speeds[v]} albums"${speeds[v]?'':' disabled'}><span class="w sm" data-t="${w}">${w}</span></button>`).join('')}
          </div>
        </div></div>
      <div class="filter-row"><span class="label">Favorites</span>
        <div class="chips${state.fav.length ? ' picked' : ''}" role="group" aria-label="Filter by my star ratings" data-kind="fav">
          <button class="chip nchip blue" data-v="" aria-pressed="${!state.fav.length}" aria-label="All"><span class="w" data-t="ALL">ALL</span></button>
          <span class="chip-gap favgap" aria-hidden="true"></span>
          <div class="rest">${[5,4,3,2,1].map(n => { const c = ALBUMS.filter(a => starsOf(a) === n).length;
            return n === 5 ? `<button class="chip nchip blue gk-yel fav top" data-v="5" aria-pressed="${state.fav.includes('5')}" aria-label="Top 100: albums rated 5 stars" title="mrjonessf Top 100: ${c} album${c===1?'':'s'} rated 5 stars"><span class="w fw" data-t="TOP 100">TOP 100</span><span class="stars"><svg class="st" viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg><svg class="st" viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg><svg class="st" viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg><svg class="st" viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg><svg class="st" viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg></span></button>`
              : `<button class="chip nchip blue gk-yel fav" data-v="${n}" aria-pressed="${state.fav.includes(String(n))}" aria-label="${n} star${n>1?'s':''}" title="${c} album${c===1?'':'s'} rated ${n} star${n>1?'s':''}"><span class="stars">${'<svg class="st" viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg>'.repeat(n)}</span></button>`; }).join('')}</div>
        </div></div>
      <div class="filter-row"><span class="label">Genre</span>
        <div class="chips" role="group" aria-label="Filter by genre" data-kind="genre">
          <button class="chip nchip blue" data-v="" aria-pressed="${!state.genre.length}" aria-label="All"><span class="w" data-t="ALL">ALL</span></button>
          ${moreBtn('genre')}
          <div class="rest">
          ${(gc => GENRE_SIGNS.map(x => genreSign(x, gc)).join(''))(Object.fromEntries(genreList(genres)))}
          ${(() => { const word = ([g,n]) => `<button class="chip" data-v="${esc(g)}" aria-pressed="${state.genre.includes(g)}"${n?'':' disabled'}>${tagLabel(g)}<small>${n}</small></button>`;
            const list = genreList(genres).filter(([g]) => !GENRE_SIGNS.some(x => x[0] === g));   // a chosen sign's genre shows only as the sign at the top
            return isOpen('genre') ? '<span class="gbreak" aria-hidden="true"></span>' + list.map(word).join('') + moreBtn('genre')
              : list.filter(([g]) => state.genre.includes(g)).map(word).join(''); })()}
          </div>
        </div></div>
      <div class="filter-row"><span class="label">Decade</span>
        <div class="chips${state.decade.length ? ' picked' : ''}" role="group" aria-label="Filter by decade" data-kind="decade">
          <button class="chip nchip blue" data-v="" aria-pressed="${!state.decade.length}" aria-label="All"><span class="w" data-t="ALL">ALL</span></button>
          ${moreBtn('decade')}
          <div class="rest">
          ${DECADES.filter(d => isOpen('decade') || !HIDE_DECADES.includes(d) || state.decade.includes(d)).map(d=>{ const n=decades[d]||0; return `<button class="chip" data-v="${d}" aria-pressed="${state.decade.includes(d)}"${n?'':' disabled'}>${decS(d)}<small>${n}</small></button>`; }).join('')}
          </div>
        </div></div>
      <div class="filter-row"><span class="label">Best Of</span>
        <div class="chips${state.best.length ? ' picked' : ''}" role="group" aria-label="Filter by best-of list" data-kind="best">
          <button class="chip nchip blue" data-v="" aria-pressed="${!state.best.length}" aria-label="All"><span class="w" data-t="ALL">ALL</span></button>
          ${moreBtn('best')}
          <div class="rest">
          ${BEST_LISTS.filter(L => isOpen('best') || BEST_SHOWN.includes(L.key) || state.best.includes(L.key)).map(L=>{ const n=ALBUMS.filter(a=>a.best.some(b=>b.list===L.key)).length; return `<button class="chip" data-v="${L.key}" aria-pressed="${state.best.includes(L.key)}"${n?'':' disabled'}>${decS(L.name)}<small>${n}</small></button>`; }).join('')}
          </div>
        </div></div>
      <div class="filter-row"><span class="label">New Releases</span>
        <div class="chips${state.newyr.length ? ' picked' : ''}" role="group" aria-label="Filter by release year" data-kind="newyr">
          <button class="chip nchip blue" data-v="" aria-pressed="${!state.newyr.length}" aria-label="All"><span class="w" data-t="ALL">ALL</span></button>
          ${moreBtn('newyr')}
          <div class="rest">
          ${NEW_YEARS().filter((y, i, all) => isOpen('newyr') || i >= all.length - 6 || state.newyr.includes(String(y))).reverse().map(y=>{ const n=ALBUMS.filter(a=>+a.year===y).length; return `<button class="chip" data-v="${y}" aria-pressed="${state.newyr.includes(String(y))}">${y}<small>${n}</small></button>`; }).join('')}
          </div>
        </div></div>
      <div class="filter-row"><span class="label">Album Cover</span>
        <div class="chips" role="group" aria-label="Filter by album cover" data-kind="cover">
          <button class="chip nchip blue" data-v="" aria-pressed="${!state.cover.length}" aria-label="All"><span class="w" data-t="ALL">ALL</span></button>
          ${moreBtn('cover')}
          <div class="rest">${COVER_ART.filter(c => c[0] !== 'naked').map(coverBtn).join('')}</div>
        </div></div>
      ${state.person ? `<div class="filter-row"><span class="label">Personnel</span>
        <div class="chips"><button class="chip" id="clearPerson" aria-pressed="true" title="Show everyone">${esc(personOf(state.person).name)}<small>${personOf(state.person).ids.size}</small> ×</button></div></div>` : ''}
      ${state.style ? `<div class="filter-row"><span class="label">Style</span>
        <div class="chips"><button class="chip" id="clearStyle" aria-pressed="true" title="Show all styles">${esc(state.style)}<small>${ALBUMS.filter(a=>a.styles.includes(state.style)).length}</small> ×</button></div></div>` : ''}
    </div>
    <div class="decwall" id="decWall" hidden></div>
    <div class="grid" id="grid"></div>
    <div id="bestFull"></div>`;
  $('#sort').value = state.sort;
  // search runs when Return (or the ↵ box) is pressed, not on every keystroke; clearing the box shows everything again
  const runSearch = () => { const v = $('#q').value; if (v === state.q) return; state.q = v; fillGrid(); };
  $('#q').addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); runSearch(); $('#q').blur(); } });
  $('#q').addEventListener('search', () => { if (!$('#q').value && phoneSearchEnd()) return; runSearch(); });          // the browser's own × clear button in the box
  $('#q').addEventListener('input', e => $('#q').parentNode.classList.toggle('has', !!e.target.value));
  $('#qX').addEventListener('click', () => { const q = $('#q'); q.value = ''; q.focus({ preventScroll:true }); q.dispatchEvent(new Event('input', { bubbles:true }));
    const x = $('#qX'); if (x){ x.classList.remove('flick'); void x.offsetWidth; x.classList.add('flick'); } });   // blinks like the other neon signs (the box may have been redrawn)   // × empties the box: everything comes back
  $('#q').addEventListener('input', e => { const v = e.target.value;
    if (v.trim()) phoneSearchStart(); else if (phoneSearchEnd()) return;
    if (!v && state.q) runSearch(); });
  $('#view').classList.toggle('searching', !!SEARCH_STASH);
  $('#qGo').addEventListener('click', e => { const b = e.currentTarget; b.classList.remove('flick'); void b.offsetWidth; b.classList.add('flick'); runSearch(); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; savePrefs(); fillGrid(); });
  ROOT.querySelectorAll('.chips[data-kind]').forEach(group => group.querySelectorAll('.chip[data-v]').forEach(b => b.addEventListener('click', () => {
    // All clears the row; any other button toggles on/off, and turning the last one off goes back to All
    const k = group.dataset.kind, v = b.dataset.v;
    // Decade picks one at a time (a new button replaces the old); Media, Genre and Best Of combine (Vinyl + CD = albums owned in both)
    const single = k === 'decade' || k === 'newyr';
    state[k] = !v ? [] : state[k].includes(v) ? state[k].filter(x => x !== v) : single ? [v] : [...state[k], v];
    if (k === 'genre' && SIGN_GENRES.includes(v) && state.genre.includes(v)) state.genre = state.genre.filter(x => x === v || !SIGN_GENRES.includes(x));   // one sign genre at a time
    // Album Cover: one subject (Animal, Plant, Food, Naked, Faces) and one colour at a time; a new pick replaces the old one in its group
    if (k === 'cover' && state.cover.includes(v)) { const grp = COLOURS.includes(v) ? COLOURS : SUBJECTS; state.cover = state.cover.filter(x => x === v || !grp.includes(x)); }
    if (location.hash !== '#shelf' && location.hash) history.replaceState(null, '', '#shelf');
    // the button that just lit up (or the row's ALL when the row is cleared) flickers like the other neon signs
    FLICK_NEXT = { k, v: state[k].length ? (state[k].includes(v) ? v : null) : '' };
    if (!isOpen(k) && k !== 'format') return renderShelf();   /* B2: Genre and Album Cover relight in place too */   // Cover Art relights its whole row   // e.g. All drops a button that only shows after EXPAND
    if (k !== 'genre' && k !== 'cover') group.classList.toggle('picked', state[k].length > 0);
    const ch = signChosen();
    group.querySelectorAll('.chip[data-v]').forEach(c => { const cv = c.dataset.v; let on = cv ? state[k].includes(cv) : !state[k].length;
      if (cv && k === 'genre' && c.classList.contains('mini')) { const n = +((c.title.match(/· (\d+) albums/) || [])[1] || 0); on = !ch || cv === ch; c.disabled = !n && cv !== ch; }
      if (cv && k === 'cover') on = state.cover.includes(cv) || !state.cover.length;
      c.setAttribute('aria-pressed', on); }); fitChips(); flickPending(); fillGrid(); })));
  equalizeChips(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(equalizeChips);
  ROOT.querySelectorAll('.row-more').forEach(b => b.addEventListener('click', () => { const k = b.dataset.k; if (k === 'genre') state.expanded = !state.expanded; else state.exp[k] = !state.exp[k]; FLICK_NEXT = { more:k }; renderShelf(); }));
  flickPending();
  const cp = $('#clearPerson');
  if (cp) cp.addEventListener('click', () => { state.person = ''; history.replaceState(null, '', '#shelf'); renderShelf(); });
  const cs = $('#clearStyle');
  if (cs) cs.addEventListener('click', () => { state.style = ''; history.replaceState(null, '', '#shelf'); renderShelf(); });
  fillGrid();
}
// neon flicker for the filter buttons (they are redrawn on click, so the flicker is applied to the new button)
let FLICK_NEXT = null;
function flickPending(){
  const f = FLICK_NEXT; FLICK_NEXT = null; if (!f) return;
  const el = f.more ? ROOT.querySelector(`.row-more[data-k="${f.more}"]`) : f.v === null ? null
    : [...ROOT.querySelectorAll(`.chips[data-kind="${f.k}"] .chip[data-v]`)].find(c => c.dataset.v === f.v);
  if (!el) return;
  el.classList.remove('flick'); void el.offsetWidth; el.classList.add('flick');
  setTimeout(() => el.classList.remove('flick'), 600);
}
// every button in a filter row gets the width of that row's widest button
// the "s" after a decade ("80s", "Best 90s 150") is set apart, so a lit sign can show it as a small lowercase s
const decS = t => esc(t).replace(/(\d)s\b/g, '$1<span class="ds">s</span>');
function fitChips(){
  ROOT.querySelectorAll('.chip:not(.nchip)[aria-pressed="false"]').forEach(c => { c.style.maxWidth = ''; c.style.fontSize = '';
    c.style.maxWidth = c.style.minWidth; let f = 13;   // a long name in a standard box: smaller type rather than a wider box
    while (c.scrollWidth > c.clientWidth + 1 && f > 7){ f -= .5; c.style.fontSize = f + "px"; } });
  ROOT.querySelectorAll('.chip:not(.nchip)[aria-pressed="true"]').forEach(c => { c.style.fontSize = ''; c.style.maxWidth = c.style.minWidth; let f = 12.5;
    while (c.scrollWidth > c.clientWidth + 1 && f > 7){ f -= .5; c.style.fontSize = f + 'px'; } });
}
let CHIP_RW = 0;   // re-fit the filter boxes when a phone turns sideways (or a window crosses the phone width)
addEventListener('resize', () => { const w = innerWidth; if (w === CHIP_RW) return; CHIP_RW = w; if ($('.filters')) equalizeChips(); });
const CHIP_W = () => parseFloat(getComputedStyle($('.filters')).getPropertyValue('--cw')) || 124;   // the standard filter box (set in the CSS: smaller on a laptop, a little bigger on a phone)
function equalizeChips(){
  // phones: two boxes fill the width exactly (half the row each, less the gap)
  const fl = $('.filters'); if (fl){ fl.style.removeProperty('--cw'); if (PHONE()){ const W = fl.querySelector('.chips').getBoundingClientRect().width; fl.style.setProperty('--cw', Math.floor((W - 8) / 2 - .5) + 'px'); } }
  ROOT.querySelectorAll('.chips[data-kind]').forEach(group => {
    const chips = [...group.querySelectorAll('.chip:not(.nchip)')];   // the neon ALL / EXPAND signs keep their own width
    chips.forEach(c => { c.style.minWidth = ''; c.style.maxWidth = ''; c.style.fontSize = ''; c.classList.add('measure'); });   // measured as plain buttons, so a lit sign doesn't widen its row
    const w = group.dataset.kind === 'best' ? CHIP_W() * 2 + 8 : CHIP_W();   // a Best Of box spans two standard columns (and the gap between)
    chips.forEach(c => c.classList.remove('measure'));
    chips.forEach(c => c.style.minWidth = w + 'px');
  });
  fitChips();
}
// album grids: a one-word title that doesn't fit on one line ("Hyperphantasia") is shrunk until it does, instead of breaking mid-word.
// New cards are measured as they appear; a window resize measures them all again. Reads and writes are batched, so it stays quick.
const FitTitles = (() => {
  // only titles on or near the screen are measured (measuring all ~1,600 cards at once froze phones for seconds after every search)
  const ONE = e => !/\s/.test((e.textContent || '').trim());
  const fit = els => {
    els.forEach(e => { e.style.fontSize = ''; e.style.whiteSpace = 'nowrap'; });
    const m = els.map(e => [e, e.clientWidth, e.scrollWidth, parseFloat(getComputedStyle(e).fontSize) || 0]);
    m.forEach(([e, cw, sw, fs]) => {
      if (!cw){ e.style.whiteSpace = ''; io.observe(e); return; }   // not laid out yet: try again when it shows
      if (sw > cw + 0.5 && fs) e.style.fontSize = Math.max(8, Math.floor(fs * cw / sw * 0.97 * 10) / 10) + 'px';
    });
  };
  const io = new IntersectionObserver(entries => {
    const els = entries.filter(x => x.isIntersecting).map(x => x.target);
    els.forEach(e => io.unobserve(e)); if (els.length) fit(els);
  }, { rootMargin: '400px 0px' });
  const seen = new WeakSet();
  let queued = false, all = false;
  const run = () => {
    queued = false; const redo = all; all = false;
    ROOT.querySelectorAll('.rec .meta .t').forEach(e => {
      if (!redo && seen.has(e)) return; seen.add(e);
      if (ONE(e)) io.observe(e);
    });
  };
  const later = everything => { if (everything) all = true; if (!queued){ queued = true; requestAnimationFrame(run); } };
  new MutationObserver(() => later(false)).observe(ROOT, { childList: true, subtree: true });
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => later(true), 150); });
  return { refit: () => later(true) };
})();
let GRID_TURN = 0;
function fillGrid(){
  const q = sfold(state.q.trim());
  // an album must match EVERY selected button, in the same row or different rows (Rock + 70s = rock albums from the 70s)
  const fmtOk = f => f==='CD' ? isCD : f==='Colored Vinyl' ? isColored : f in RPM_V ? rpmIs(f) : hasVinyl;
  // the speed buttons combine with Vinyl / Colored Vinyl (and each other: 33⅓ + 45 = records at either speed)
  const spd = state.format.filter(f => f in RPM_V), fmts = state.format.filter(f => !(f in RPM_V));
  const list = sorted(ALBUMS.filter(a => fmts.every(f => fmtOk(f)(a)) && (!spd.length || spd.some(f => rpmIs(f)(a))) &&
    state.genre.every(g => a.genres.includes(g) || a.styles.includes(g)) && state.decade.every(d => a.decade === d) && (!state.style || a.styles.includes(state.style)) && (!state.person || personOf(state.person).ids.has(a.id)) && (!state.fav.length || state.fav.includes(String(starsOf(a)))) && state.best.every(k => a.best.some(b => b.list === k)) && state.newyr.every(y => +a.year === +y) && state.cover.every(c => (a.ct || []).includes(c)) &&
    (!q || qHas(sfold([a.artist,ARTIST_AKA[a.artistKey]||'',a.title,a.label,a.catno,a.year,decadeWords(a),...a.genres,...a.styles,...a.tracks.map(t=>t.t),...a.personnel].join(' ')), q))));
  const filt = [state.format.map(f => RPM_V[f] || f).join(' + '), state.fav.map(n => n === '5' ? 'mrjonessf Top 100' : `${n} star${n === '1' ? '' : 's'}`).join(' + '), state.genre.join(' + '), state.decade.join(' + '), state.style, state.person ? personOf(state.person).name : '', state.best.map(k => (BEST_LISTS.find(L => L.key === k) || {}).name).join(' + '), state.newyr.map(y => `New releases ${y}`).join(''), state.cover.map(c => COVER_ART.find(x => x[0] === c)[1]).join(' + ')].filter(Boolean).join(' · ');
  setShuffleList(list, [state.q.trim() ? `“${state.q.trim()}”` : '', filt].filter(Boolean).join(' · ') || 'All albums');
  decadeWall(list);
  // the first screenful is drawn at once and the rest in batches, so the page answers taps and typing while it fills in (phones froze drawing all ~1,600)
  const gridTurn = ++GRID_TURN, g = $('#grid');
  g.innerHTML = list.length ? list.slice(0, 60).map(card).join('') : '<p class="empty">No Records Match</p>';
  const more = from => { if (gridTurn !== GRID_TURN || from >= list.length || !g.isConnected) return;
    g.insertAdjacentHTML('beforeend', list.slice(from, from + 150).map(card).join('')); setTimeout(() => more(from + 150), 0); };
  if (list.length > 60) setTimeout(() => more(60), 0);
  // the full lists under the grid; the Favorites TOP 100 button shows the mrjonessf Top 100 list too, same as its Best Of button
  const full = state.fav.includes('5') && !state.best.includes('mrjonessf') ? ['mrjonessf', ...state.best] : state.best;
  $('#bestFull').innerHTML = full.map(bestFullList).join('') + state.newyr.map(newReleaseList).join('');
}
// New Releases: the last 12 years, ending with this year (each January the newest year is added and the oldest drops off)
const NEW_YEARS = () => { const now = new Date().getFullYear(), out = []; for (let y = now - 11; y <= now; y++) out.push(y); return out; };
// the New Releases list for one year: albums by artists in the collection (from Discographies and the weekly check), yours highlighted
const NR_CACHE = {};
// artists whose albums here are mostly classical (composers, orchestras, Yo-Yo Ma ...): left out of New Releases
const CLASS_ARTISTS = (() => { const c = {}, t = {}; ALBUMS.forEach(a => { t[a.artistKey] = (t[a.artistKey] || 0) + 1; c[a.artistKey] = (c[a.artistKey] || 0) + (a.genres.includes('Classical') ? 1 : 0); });
  return new Set(Object.keys(t).filter(k => c[k] && c[k] * 2 >= t[k])); })();
function yearLists(yr){
  yr = +yr; if (NR_CACHE[yr]) return NR_CACHE[yr];
  const k = t => fold(String(t)).replace(/&|\+/g, ' and ').replace(/[^a-z0-9]/g, '');
  const b = t => k(String(t).replace(PAREN, ''));
  const STOP = new Set(['family', 'friends', 'hisband', 'band', 'orchestra', 'hisorchestra', 'others']);
  const members = n => new Set([k(n), ...fold(n).split(/\s*(?:&|,|\+|\band\b|\bwith\b|\bfeat\.?|\bfeaturing\b)\s*/).map(x => k(x.replace(/^the\s+/, ''))).filter(x => x.length > 2 && !STOP.has(x))]);
  // sources: [{key, artist, title, sp, orig}]; owned: [album, orig]
  function build(sources, owned){
    const rows = [], seen = {};
    sources.forEach(x => {
      const id = x.key + '|' + k(x.title), id2 = x.key + '|' + b(x.title), r = seen[id] || seen[id2];
      if (r){ if (!r.sp && x.sp) r.sp = x.sp; if (!r.orig && x.orig) r.orig = x.orig; return; }
      const row = { key:x.key, artist:x.artist, title:x.title, year:x.year || 0, sp:x.sp || '', orig:x.orig || 0, own:null }; rows.push(row); seen[id] = seen[id2] = row;
    });
    owned.forEach(([a, orig]) => {
      const want = DISCO_SAME[a.id] || a.title;
      // a different album with a similar name (Untitled (Black Is) / Untitled (Rise), I/O Bright-Side / Dark-Side Mixes) gets its own row
      const loose = seen[a.artistKey + '|' + b(want)];
      let r = seen[a.artistKey + '|' + k(want)] || (loose && (!loose.own || k(loose.own.title) === k(a.title)) ? loose : null);
      if (r && r.own && k(r.own.title) !== k(a.title)) r = null;
      if (DISCO_APART.has(a.id)) r = null;
      if (!r){ r = { key:a.artistKey, artist:a.artist, title:a.title, sp:'', orig:0, own:null }; rows.push(r); seen[a.artistKey + '|' + k(a.title)] = r; }
      if (!r.own) r.own = a; r.artist = r.own.artist; if (orig && !r.orig) r.orig = orig;
    });
    // the same album listed under several names for one artist ("Willie Nelson", "Willie Nelson & Family", "Willie Nelson & Ray Price";
    // "Neil Young" / "Neil Young & Crazy Horse") becomes one row, owned if any of them is in the collection
    const groups = {}, merged = [];
    rows.forEach(r => (groups[k(r.title)] = groups[k(r.title)] || []).push(r));
    Object.values(groups).forEach(list => {
      const sets = list.map(r => ({ rows:[r], m:members(r.artist) }));
      for (let i = 0; i < sets.length; i++) for (let j = i + 1; j < sets.length; j++){
        if (!sets[i] || !sets[j] || ![...sets[j].m].some(x => sets[i].m.has(x))) continue;
        sets[i].rows.push(...sets[j].rows); sets[j].m.forEach(x => sets[i].m.add(x)); sets[j] = null; j = i;
      }
      sets.filter(Boolean).forEach(g => {
        if (g.rows.length === 1) return merged.push(g.rows[0]);
        const own = g.rows.find(r => r.own), sp = (g.rows.find(r => r.sp) || {}).sp || '', orig = (g.rows.find(r => r.orig) || {}).orig || 0;
        // the name to show: yours if you own it, else the artist the names share ("Willie Nelson"), else the shortest
        const common = [...g.rows.map(r => members(r.artist)).reduce((x, y) => new Set([...x].filter(v => y.has(v))))];
        const named = g.rows.find(r => common.includes(k(r.artist))) || Object.values(ARTISTS).map(a => ({ artist:a.name || '' })).find(a => a.artist && common.includes(k(a.artist)));
        const artist = own ? own.artist : named ? named.artist : g.rows.map(r => r.artist).sort((x, y) => x.length - y.length)[0];
        const title = own ? own.title : g.rows.map(r => r.title).sort((x, y) => x.length - y.length)[0];
        merged.push({ ...(own || g.rows[0]), artist, title, sp:(own && own.sp) || sp, orig:(own && own.orig) || orig, own:own ? own.own : null });
      });
    });
    return merged.sort((x, y) => fold(x.artist.replace(/^the\s+/i, '')).localeCompare(fold(y.artist.replace(/^the\s+/i, ''))) || x.title.localeCompare(y.title));
  }
  const nameOf = key => (ARTISTS[key] || {}).name || key;
  // left out: classical works and composers/orchestras, and archival releases (old recordings put out now)
  const ARCH = /\b(unreleased|outtakes?|rarities|from the vaults?|the vaults?|archives?|archival|broadcasts?|bbc sessions|radio sessions|bootleg series|demos?|lost (?:\w+ )?(?:tapes|recordings|sessions|album|reels|concerts?|broadcasts?)|previously unissued)\b|\bcomplete\b.*\bsessions?\b/i;
  const LIVEISH = /\b(live|sessions?|concerts?|recordings?|tour|at the|in concert)\b/i;
  const CLASSICAL = /\b(symphon(y|ies|ic)|concertos?|sonatas?|op\.\s?\d|opus \d|bwv|requiem|cantatas?|string quartets?|oratorio|beethoven|mozart|bach|chopin|brahms|vivaldi|tchaikovsky|dvo[rř][aá]k|debussy|handel|schubert|mahler|haydn|rachmaninoff|stravinsky)\b/i;
  const EDITION = /anniversary|deluxe|remaster|expanded|\bedition\b|restored|\bremix(es|ed)?\b|reissue/i;   // reissued editions, not new albums
  const CONCERT = /^\d{4}[-‐‑]\d{2}[-‐‑]\d{2}|\b\d{1,2}[-‐./]\d{1,2}[-‐./]\d{2,4}\b|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? \d{1,2},? \d{4}|radio (session|concert)|on the air|\bvol\.? ?\d/i;   // one-off dated shows
  const archival = t => ARCH.test(t) || EDITION.test(t) || ((String(t).match(/\b(19\d\d|20\d\d)\b/g) || []).some(y => +y <= yr - 10) && LIVEISH.test(t));
  const keep = (key, title) => !CLASS_ARTISTS.has(key) && !CLASSICAL.test(title) && !archival(title);
  // New Releases: studio and live albums first released this year
  const fresh = build([
    ...Object.entries(ARTISTS).flatMap(([key, art]) => (art.studio_albums || []).filter(s => +s.year === yr && !s.archival && !/^(EP|Compilation|Remixes)$/.test(s.type || '') && keep(key, s.title)).map(s => ({ key, artist:art.name || key, title:s.title, year:+s.year, sp:s.sp || spOther(art.name || key, s.title) }))),
    // live albums count only when they're out on vinyl (MusicBrainz lists thousands of digital-only concert recordings)
    ...Object.entries(NEWREL.albums || {}).flatMap(([key, list]) => list.filter(n => +n.year === yr && !n.archival && keep(key, n.title) && (!n.live || (n.vinyl && !CONCERT.test(n.title)))).map(n => ({ key, artist:nameOf(key), title:n.title, year:+n.year, sp:n.sp || spOther(nameOf(key), n.title) })))
  ], ALBUMS.filter(a => +a.year === yr && !CLASS_ARTISTS.has(a.artistKey) && !archival(a.title)).map(a => [a, 0]));   // your own albums stay unless the artist is classical (Symphony Of Lungs stays)
  return (NR_CACHE[yr] = { fresh });
}
function yearSection(title, rows, note, pf){
  const own = rows.filter(r => r.own).length;
  return `<section class="bestfull${pf ? ' pfcol' : ''}"><h2>${title}</h2>
    <p class="sub">In the collection: <b>${own}</b> of ${rows.length}</p>
    ${rows.length ? `<ol>${rows.map((r, i) => { const extra = note ? ` <span class="xt">${esc(note(r))}</span>` : '';
      return `<li class="${r.own ? 'own' : ''}"><span class="n">${i + 1}</span>${r.own
      ? `<span><a href="#${esc(r.own.id)}">${esc(r.artist)} · ${esc(r.title)}</a>${extra}</span>`
      : `<span><span class="a">${esc(r.artist)}</span> · ${esc(r.title)}${extra}</span>`}${pf ? pfMini(r) : ''}${bestPlay(r)}</li>`; }).join('')}</ol>`
      : `<p class="sub">None found yet; the weekly check adds them as it finds them.</p>`}</section>`;
}
function newReleaseList(yr){
  const L = yearLists(yr);
  return yearSection(`New releases in ${yr}: every album by artists in the collection`, L.fresh, null, true);
}
// the complete list (e.g. Rolling Stone #1-#200) shown under the albums; the ones in the collection are highlighted and link to their page
function bestFullList(key){
  if (key === 'mrjonessf'){   // the mrjonessf Top 100 (every 5-star album, all in the collection): by artist, with the year where other lists show a rank
    const top = ALBUMS.filter(a => starsOf(a) === 5).sort((x, y) => sortName(x.artist).localeCompare(sortName(y.artist)) || (x.year || 0) - (y.year || 0) || x.title.localeCompare(y.title));
    return `<section class="bestfull top100full"><h2>MRJONESSF Top 100: the full list</h2>
      <p class="sub"><b>${top.length}</b> albums · <a href="#top100">Open the Top 100 page →</a></p>
      <ol>${top.map(a => `<li class="own"><span class="n">${esc(a.year || '')}</span><a href="#${esc(a.id)}">${esc(a.artist)} · ${esc(a.title)}</a>${bestPlay({ own: a, title: a.title, artist: a.artist, year: a.year })}</li>`).join('')}</ol></section>`;
  }
  const L = BEST_LISTS.find(x => x.key === key);
  // #1 first; Pitchfork by score (highest first); Grammy by year (newest first)
  const rows = [...(BEST_FULL[key] || [])].sort((x, y) => key === 'pitchfork' ? y.score - x.score || x.rank - y.rank : key === 'grammy' ? y.rank - x.rank : x.rank - y.rank);
  const own = rows.filter(r => r.own).length;
  const num = r => key === 'pitchfork' ? Number(r.score).toFixed(1) : key === 'grammy' ? String(r.rank) : '#' + r.rank;
  return `<section class="bestfull"><h2>${esc(L.name)}: the full list</h2>
    <p class="sub">In the collection: <b>${own}</b> of ${rows.length}</p>
    <ol>${rows.map(r => `<li class="${r.own ? 'own' : ''}"><span class="n">${esc(num(r))}</span>${r.own
      ? `<a href="#${esc(r.own.id)}">${esc(r.artist)} · ${esc(r.title)}</a>`
      : `<span><span class="a">${esc(r.artist)}</span> · ${esc(r.title)}</span>`}${bestPlay(r)}</li>`).join('')}</ol></section>`;
}
// play button at the end of each row: an album you own plays its own songs from track 1 (orange); any other album plays from Spotify (black)
function bestPlay(r){
  const uri = r.own ? playUri(r.own) : (r.sp ? `spotify:album:${r.sp}` : '');
  if (!uri) return '<span></span>';
  return `<button class="mini-play${r.own ? ' mine' : ''}" type="button" ${r.own ? `data-album="${esc(r.own.id)}" ` : ''}data-uri="${esc(uri)}" data-label="${esc(r.title)}" data-artist="${esc(r.artist || '')}" data-year="${esc(r.year || '')}" aria-label="Play ${esc(r.title)}" title="Play ${esc(r.title)}"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M1.4 1.2v9.6l7.6-4.8z"/></svg></button>`;
}

const ICON = {
  spotify:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 9.5c3.5-1 7-.6 10 1M7.6 12.6c2.9-.8 5.8-.4 8.3 1M8.2 15.5c2.3-.6 4.5-.3 6.5.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};

function sideGroups(tracks){
  const groups = [];
  tracks.forEach(t => {
    const m = /^(\d+)-/.exec(t.p); const s = /^([A-H])/.exec(t.p) || /^([I-Z])(?=\d|$)/.exec(t.p); const r = /^(\d+)[A-D]$/.exec(t.p);   // sides A-Z (big box sets); 1A/1B = a box of singles
    const name = m ? `Disc ${m[1]}` : s ? `Side ${s[1]}` : r ? `Record ${r[1]}` : 'Tracks';
    let g = groups.find(x => x.name === name); if (!g) groups.push(g = {name, tracks:[]});
    g.tracks.push(t);
  });
  return groups;
}

// albums whose title on the label differs from Wikipedia's (so they don't appear twice in a Discography)
const DISCO_SAME = { ALB0249:'Exotica Volume III', ALB0408:'Exotica Vol. 2', ALB0412:'Al Green Explores Your Mind', ALB0570:'Rejuvenation',
  ALB0702:'Uh Oh... No Breaks!', ALB0976:'Cowboy Carter', ALB1092:'Game, Dames and Guitar Thangs', ALB0302:'Untitled' };
// singles that share a name with an album (Chaka Khan's I Feel For You single vs her I Feel for You LP): their own Discography row; the LP is not marked owned
const DISCO_APART = new Set(['ALB1273']);
// the Discography rows for an album's artist, with each BestEverAlbums-ranked album's place among them (1, 2, 3...)
function discoData(a, onArtistPage){
  const gk = groupKey(a.artistKey), art = ARTISTS[gk]; if (!art || !art.studio_albums || !art.studio_albums.length) return null;
  const mine = ALBUMS.filter(x => groupKey(x.artistKey) === gk);
  const dk = t => titleKey(String(t).replace(/\s*&\s*/g, ' and ').replace(/\s*\+\s*/g, ' and '));   // "Amyl & The Sniffers" = "Amyl and the Sniffers"
  const bare = t => dk(String(t).replace(PAREN, ''));   // "The Beatles (White Album)" ~ "The Beatles"
  const rows = art.studio_albums.map(s => ({ year:s.year, title:s.title, extra:s.type || '', id:null, cur:false, sp:s.sp || spOther(art.name || a.artist, s.title), isNew:!!s.isNew }));   // type: e.g. a live album added by hand
  const extras = [];
  mine.forEach(x => {
    const want = DISCO_SAME[x.id] || x.title;
    let row = DISCO_APART.has(x.id) ? null : [...rows, ...extras].find(r => dk(r.title) === dk(want));   // a second copy of an album joins the first
    if (!row && !DISCO_APART.has(x.id)) { const c = rows.filter(r => bare(r.title) === bare(want)); row = c.length === 1 ? c[0] : c.find(r => +r.year === +x.year) || null; }   // four "Peter Gabriel"s: the one from the same year
    if (!row) extras.push(row = { year:x.year || 0, title:x.title, extra:/studio album|debut album/i.test(x.type || '') ? '' : x.type || '', id:null, cur:false });   // a studio album needs no label
    row.id = x.id; if (x === a && !onArtistPage) row.cur = true; if (row.isNew) row.title = x.title;   // an album found by the weekly check shows with your copy's name
  });
  mine.filter(x => x.boxAlbums).forEach(x => x.boxAlbums.forEach(b => {   // a box set's albums: in the collection, linked to the box
    let row = [...rows, ...extras].find(r => dk(r.title) === dk(b.t)) || rows.find(r => bare(r.title) === bare(b.t) && +r.year === +b.y);
    if (!row) extras.push(row = { year:b.y, title:b.t, extra:'', id:null, cur:false });
    if (!row.id) { row.id = x.id; row.box = true; }
  }));
  // live albums, compilations, EPs etc. in the collection join the list at their original release year
  // BestEverAlbums: number the ranked albums 1, 2, 3... by their overall BEA rank (art.bea from research/bea_results.json)
  const MB = art.bea && art.bea.r ? art.bea : null, bpos = {};
  const bk = s => String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/\s*[\(\[].*?[\)\]]/g, '').split(/\s+-\s+/)[0]
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/^the\s+/, '').replace(/[^a-z0-9]+/g, '');
  if (MB) { const used = new Set(); [...rows, ...extras].map(r => [r, MB.r[bk(r.title)]]).filter(([r, v]) => v).sort((p, q) => p[1] - q[1])
    .forEach(([r, v]) => { if (used.has(bk(r.title))) return; used.add(bk(r.title)); bpos[r.title] = [Object.keys(bpos).length + 1, v]; }); }
  return { art, rows, extras, MB, bpos };
}
// an album's BestEverAlbums place among its artist's albums ([place, overall rank]), as numbered in the Discography; null if not ranked
const BEA_POS = {};
function beaPlace(a){
  const gk = groupKey(a.artistKey);
  if (!(gk in BEA_POS)) { const d = discoData(a, true), m = {}; if (d) [...d.rows, ...d.extras].forEach(r => { if (r.id && d.bpos[r.title]) m[r.id] = d.bpos[r.title]; }); BEA_POS[gk] = m; }
  return BEA_POS[gk][a.id] || null;
}
function discography(a, onArtistPage){
  const D = discoData(a, onArtistPage); if (!D) return '';
  const { art, rows, extras, MB, bpos } = D;
  const beaUrl = MB ? 'https://www.besteveralbums.com/thechart.php?b=' + MB.id : '';
  const beaBtn = s => { const v = bpos[s.title]; return v ? `<a class="beamini${v[0] <= 3 ? ' top' : ''}" href="${beaUrl}" target="_blank" rel="noopener" title="BestEverAlbums: #${v[0]} of ${esc(art.name || a.artist)}'s albums ${v[1] < 1e7 ? `(#${v[1].toLocaleString()} overall)` : '(not on the overall chart yet)'}" aria-label="BestEverAlbums rank ${v[0]}"><b>${v[0]}</b></a>` : '<span></span>'; };
  const hasBea = Object.keys(bpos).length > 0;
  // my star rating (1-5) for albums in the collection: published ratings, plus ones in this browser not published yet
  const myStars = id => { const o = id && ALBUMS.find(x => x.id === id); if (!o) return 0; let L = 0; try { L = +((JSON.parse(localStorage.getItem('tc-ratings') || '{}')[o.id] || {}).s || 0); } catch (e) {} return starsOf(o) || L; };
  const hasStars = !!onArtistPage && [...rows, ...extras].some(r => myStars(r.id));   // artist pages only
  const STP = '<svg viewBox="0 0 14 14" aria-hidden="true"><polygon points="7.00,1.40 8.48,5.36 12.71,5.55 9.40,8.18 10.53,12.25 7.00,9.92 3.47,12.25 4.60,8.18 1.29,5.55 5.52,5.36"/></svg>';
  const starCell = s => { const n = myStars(s.id); return n ? `<span class="dstars" role="img" aria-label="mrjonessf rating: ${n} of 5 stars" title="mrjonessf rating: ${n} of 5 stars">${[1,2,3,4,5].map(i => `<i class="${i > 5 - n ? 'on' : 'off'}">${STP}</i>`).join('')}</span>` : '<span></span>'; };
  let hasPf = false;   // the legend shows each source only when at least one album here has it
  const list = [...rows, ...extras].sort((x,y) => x.year - y.year || (x.extra ? 1 : 0) - (y.extra ? 1 : 0)).map(s => {
    const name = !s.cur && s.id ? `<a href="#${s.id}">${esc(s.title)}</a>` : esc(s.title);
    // play button: an album in the collection plays its own songs; any other album plays from Spotify
    const own = s.id && ALBUMS.find(x => x.id === s.id), uri = own ? playUri(own) : (s.sp ? `spotify:album:${s.sp}` : '');
    const btn = uri ? `<button class="mini-play${own ? ' mine' : ''}" type="button" ${own ? `data-album="${own.id}" ` : ''}data-uri="${esc(uri)}" data-label="${esc(s.title)}" data-artist="${esc(art.name || a.artist || '')}" data-year="${esc(s.year || '')}" aria-label="Play ${esc(s.title)}" title="Play ${esc(s.title)}"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M1.4 1.2v9.6l7.6-4.8z"/></svg></button>` : '<span></span>';
    // the Pitchfork score (blue double circle, links to the review), when there is one
    const pf = own ? [own.id, ...(own.alsoIds || []), own.cdId].map(i => i && PF[i]).find(pfReal) : PFNR[titleKey(art.name || a.artist) + '|' + titleKey(s.title)];
    if (pfReal(pf)) hasPf = true;
    const dot = pfReal(pf) ? `<a class="pfmini" href="${esc(pf.u)}" target="_blank" rel="noopener" title="Pitchfork review: ${pfScore(pf.s)}${pf.y ? ' (' + pf.y + ')' : ''}" aria-label="Pitchfork review, ${pfScore(pf.s)}"><b>${pfScore(pf.s)}</b></a>` : '<span></span>';
    return `<li class="${s.cur?'current':s.id?'owned':''}"><span class="yr">${s.year||''}</span><span>${name}${s.extra?` <span class="xt">${esc(s.extra)}</span>`:''}</span>${hasStars ? starCell(s) : ''}${hasBea ? beaBtn(s) : ''}${dot}${btn}</li>`; }).join('');
  const key = hasStars || hasBea || hasPf ? `<div class="srckey">${hasStars ? `<div><span class="dstars" aria-hidden="true">${[1,2,3,4,5].map(i => `<i class="${i > 1 ? 'on' : 'off'}">${STP}</i>`).join('')}</span><span>Album rating by mrjonessf</span></div>` : ''}${hasBea ? `<div><a class="beamini top" href="${beaUrl}" target="_blank" rel="noopener" title="${esc(art.name || a.artist)} on BestEverAlbums"><b>1</b></a><span>Album rank by besteveralbums.com</span></div>` : ''}${hasPf ? `<div><span class="pfmini" aria-hidden="true"><b>10.0</b></span><span>Album score by Pitchfork.com</span></div>` : ''}</div>` : '';
  return `<div class="disco${hasBea ? ' hasbea' : ''}${hasStars ? ' hasstars' : ''}"><h3>Discography</h3><ol>${list}</ol>${key}</div>`;
}
function wikiSection(a){
  const art = ARTISTS[a.artistKey] || {};
  // the artist side shows only when the artist has a Wikipedia article; otherwise it stays blank
  const artistWiki = /^https?:\/\/[a-z]+\.wikipedia\.org\/wiki\//.test(art.wiki_url || '') && art.summary;
  // the album side shows only when the album has its own Wikipedia article; otherwise it stays blank
  const hasWiki = /^https?:\/\/[a-z]+\.wikipedia\.org\/wiki\//.test(a.wiki || '') && a.about;
  const albumSide = hasWiki ? `<div class="label">The album</div><h3>${esc(a.title)}</h3><p>${esc(a.about)}</p><a class="more" href="${esc(a.wiki)}" target="_blank" rel="noopener">Read more on Wikipedia ↗</a>` : '';
  if (!artistWiki && !hasWiki) return '';   // nothing from Wikipedia: no section at all
  return `<section class="wiki">
    <div>${artistWiki ? `<div class="label">The artist</div><h3>${esc(art.name || a.artist)}</h3><p>${esc(art.summary)}</p><a class="more" href="${esc(art.wiki_url)}" target="_blank" rel="noopener">Read more on Wikipedia ↗</a>` : ''}</div>
    <div>${albumSide}</div>
  </section>`;
}
// Play Album: same look as Shuffle Play, sits under the cover, plays the album in order from track 1
function playBtn(a){
  const uri = playUri(a), art = LookInside.button(a); if (!uri) return art ? `<div class="playalb-row">${art}</div>` : '';
  const n = albumQueue(a).length || a.tracks.length;
  return `<div class="playalb-row">${art}<span class="play-f"><button class="neon blue play" type="button" data-album="${a.id}" data-uri="${esc(uri)}" data-label="${esc(a.title)}" aria-label="Play ${esc(a.title)}"><span class="lit"><svg class="spl" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.2" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M6.8 9.4c3.6-1 7.6-.6 10.6 1.1M7.4 12.4c3-.8 6.2-.4 8.7 1M8 15.2c2.4-.6 4.8-.3 6.8.8" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg><span class="w" data-t="PLAY">PLAY</span></span></button><span class="label shuf-count">${num(n)} song${n===1?'':'s'}</span><span class="ph-note">Plays in the Spotify app</span></span></div>`;
}
// each name in a credit links to every album in the collection that credits that person
function personLinks(n){
  const names = creditNames(n + ' – ');
  if (!names.length) return esc(n);
  let out = esc(n);
  names.forEach(x => { const k = pkeyA(x), c = personOf(k).ids.size;
    out = out.replace(esc(x), `<a class="person" href="#person=${encodeURIComponent(k)}" title="${c > 1 ? `${c} albums in the collection` : 'Only this album so far'}">${esc(x)}</a>`); });
  return out;
}
// small cover under the Previous / Next links (part of the same link)
const pagerCover = a => a.cover ? `<img class="pg-cover" src="${esc(CV(a.cover))}" alt="" loading="lazy">` : '';
// an album you own more than one copy of: one page, each copy's catalog # links to its Discogs pressing
function versionFacts(a, total){
  const vs = a.versions, uniq = xs => [...new Set(xs.filter(Boolean))];
  const copies = uniq(vs.map(v => v.edition === 'Reissue' && v.reissue ? `${v.reissue} Reissue` : v.edition === 'Original' ? 'Original pressing' : ''));
  const cats = [], seen = new Set();
  vs.forEach(v => { if (!v.catno || seen.has(v.catno)) return; seen.add(v.catno);
    cats.push(v.discogs ? `<a href="${esc(v.discogs)}" target="_blank" rel="noopener" title="This pressing on Discogs">${esc(v.catno)}</a>` : esc(v.catno)); });
  const years = uniq(vs.map(v => v.acqLabel || String(v.acquired || '').slice(0, 4))).sort();
  const labels = uniq(vs.map(v => v.label));
  return `
    ${a.year?`<dt>Released</dt><dd>${fmtRelease(a.released || String(a.year))}</dd>`:''}
    ${copies.length?`<dt>Pressing</dt><dd>${esc(copies.map(c => c.replace('Original pressing','Original')).join(' & '))}</dd>`:''}
    <dt>Media</dt><dd>${mediaFull(a)}${vs.length > 1 ? `<span style="display:block;color:var(--muted)">${vs.length} copies${(cs => cs.length ? ': ' + esc(cs.join(' & ')) : '')(vs.map(v => String(v.color || '').replace(/\s*\[.*?\]/g, '').trim()).filter(Boolean))}</span>` : ''}</dd>
    ${labels.length?`<dt>Label</dt><dd>${esc(labels.join(' & '))}</dd>`:''}
    ${cats.length?`<dt>Catalog #</dt><dd class="mono cats">${cats.join(' &amp; ')}</dd>`:''}
    ${years.length?`<dt>Acquired</dt><dd>${years.join(' & ')}</dd>`:''}
    ${total?`<dt>Running time</dt><dd class="mono">${mmss(total)}</dd>`:''}`;
}
function renderAlbum(a){
  setShuffleList([a], `${a.artist} · ${a.title}`);
  const order = sorted(ALBUMS); const i = order.indexOf(a);
  const prev = order[(i-1+order.length)%order.length], next = order[(i+1)%order.length];
  const term = encodeURIComponent(`${a.artist} ${a.title}`.replace(/[:.]+/g,' '));
  const disc = a.discs ? a.discs.split(';').map(s=>s.trim()) : [];
  const groups = sideGroups(a.tracks);
  const ranks = songRanks(a);   // octopus rankings, shown once any song on the album is ranked
  const total = a.tracks.every(t=>secs(t.d)!=null) && a.tracks.length ? a.tracks.reduce((n,t)=>n+secs(t.d),0) : null;
  const others = ALBUMS.filter(x => x.aslug===a.aslug && x!==a)   // oldest first, by original release date (no date: last)
    .sort((x, y) => (+!x.year - +!y.year) || relKey(x).localeCompare(relKey(y)) || x.title.localeCompare(y.title));
  $('#view').innerHTML = `
    <a class="back neonhome" href="#shelf" aria-label="Back to The Collection"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4M10 5 3 12l7 7"/></svg><span class="w" data-t="THE COLLECTION">THE COLLECTION</span></span></a>
    <article class="album">
      <div class="cover-col">${sleeve(a)}${playBtn(a)}</div>
      <div class="side-col">
        <div>
          <div class="label">${a.year?`${a.year} · `:''}${esc(a.type || 'Album')}</div>
          <h2>${esc(a.title)}</h2>
          <div class="by"><a href="#artist-${a.aslug}">${esc(a.artist)}</a></div>
        </div>
        <div class="pills">
          <span class="pill ed">${!hasVinyl(a) ? 'CD' : a.edition==='Reissue' ? `${esc(a.reissue)} Reissue` : a.edition ? 'Original pressing' : 'Vinyl'}</span>
          ${a.genres.map(g=>`<a class="pill" href="#genre=${encodeURIComponent(g)}" title="See all ${esc(g)} albums">${tagLabel(g)}</a>`).join('')}${a.styles.filter(x => !a.genres.includes(x)).slice(0, Math.max(0, MAX_TAGS - a.genres.length)).map(g=>`<a class="pill" href="#style=${encodeURIComponent(g)}" title="See all ${esc(g)} albums">${esc(g)}</a>`).join('')}
        </div>
        <div class="listen">
          ${rankBadge(starsOf(a))}
          ${pfButton(a)}
          <a class="btn" href="${a.spAlbum ? `https://open.spotify.com/album/${esc(a.spAlbum)}` : `https://open.spotify.com/search/${term}`}" target="_blank" rel="noopener">${ICON.spotify}<span class="t">Spotify</span></a>
          <a class="btn" href="https://music.youtube.com/search?q=${term}" target="_blank" rel="noopener">${ICON.play}<span class="t">YouTube Music</span></a>
        </div>
        <div class="info">
        <div class="facts-col"><dl class="facts">
          ${a.versions ? versionFacts(a, total) : `
          ${a.year?`<dt>Released</dt><dd>${fmtRelease(a.released || String(a.year))}</dd>`:''}
          ${a.edition==='Reissue'?`<dt>Pressing</dt><dd>${a.reissue?esc(a.reissue)+' ':''}Reissue</dd>`:a.edition==='Original'?`<dt>Pressing</dt><dd>Original</dd>`:''}
          <dt>Media</dt><dd>${mediaFull(a)}</dd>
          ${a.label?`<dt>Label</dt><dd>${esc(a.label)}</dd>`:''}
          ${a.catno?`<dt>Catalog #</dt><dd class="mono">${esc(a.catno)}</dd>`:''}
          ${a.acquired?`<dt>Acquired</dt><dd>${(() => { const vy = a.acqLabel || a.acquired.slice(0,4), cy = a.cdAcquired ? (a.cdAcqLabel || a.cdAcquired.slice(0,4)) : '';   // CDs from before 2025 show "1990 - 2005"
            return cy && cy !== vy ? `${vy} (vinyl) · ${cy} (CD)` : vy; })()}</dd>`:''}
          ${total?`<dt>Running time</dt><dd class="mono">${mmss(total)}</dd>`:''}
          ${a.discogs?`<dt>Discogs</dt><dd><a href="${esc(a.discogs)}" target="_blank" rel="noopener">${hasVinyl(a) ? 'View this pressing' : 'View this CD release'} ↗</a></dd>`:''}`}
        </dl>${albumLive(a)}</div>
        ${discography(a)}
        </div>
        ${a.best.length?`<div class="best-row"><div class="best-lab">Best of</div><div class="best-links">${a.best.map(b=>{ const L=BEST_LISTS.find(x=>x.key===b.list);
            return b.list === 'mrjonessf' ? `<span style="display:block"><a href="#top100">${esc(bestText(b).line)} →</a></span>`
              : `<span style="display:block"><a href="${esc(bestUrl(b))}" target="_blank" rel="noopener">${esc(bestText(b).line)} ↗</a></span>`; }).join('')}</div>
            <div class="awards">${a.best.map(b=>{ const t=bestText(b);
              const [l1, l2] = awardWords(b.list, t.top), [c1, c2] = AWARD_TUBES[b.list] || AWARD_TUBES.rs;
              return `<a class="award${b.list === 'mrjonessf' ? ' mj' : l2.length > 5 ? ' long' : ''}" href="${esc(bestUrl(b))}"${b.list === 'mrjonessf' ? '' : ' target="_blank" rel="noopener"'} title="${esc(b.list === 'mrjonessf' ? 'mrjonessf Top 100: every album I rated 5 stars' : t.line)}"><span class="nm">${esc(t.name)}</span><span class="sg" style="--t:${c1};--t2:${c2}"><i class="l1">${esc(l1)}</i><i class="l2">${b.list === 'mrjonessf' ? '<b class="tp">TOP</b> 100' : esc(l2)}</i></span><span class="rk">${esc(t.val)}</span></a>`; }).join('')}</div></div>`:''}
      </div>
      <div class="track-col">
        <h3>Tracklist</h3>
        <div class="sides${ranks ? ' ranked' : ''}">
          ${groups.map((g,gi)=>{ const ts=g.tracks.map(t=>secs(t.d)); const st=ts.every(x=>x!=null)?ts.reduce((n,x)=>n+x,0):null;
            const sub = g.name.startsWith('Disc') && disc[gi] ? disc[gi].replace(/^Disc \d+:\s*/,'') : '';
            const bx = (a.boxAlbums || []).find(b => g.tracks[0] && b.from === g.tracks[0].p);   // a box set: the album this side starts
            return `${bx ? `<div class="boxalb">${bx.id ? `<a href="#${esc(bx.id)}">${esc(bx.t)}</a>` : esc(bx.t)} <span>(${esc(bx.y)})</span></div>` : ''}<div class="side"><h4><span class="label">${esc(g.name)}${sub?` · ${esc(sub)}`:''}</span><span>${st?mmss(st):''}</span></h4><ol>
              ${g.tracks.map(t=>{ const pa = `data-album="${a.id}" data-uri="spotify:track:${esc(t.sp)}" data-label="${esc(t.t)}"`;   // song title, length and ▶ all play the song
                return `<li data-sp="${esc(t.sp||'')}"><span class="p">${esc(t.p)}</span>${t.sp ? `<span class="tt"><button class="song" type="button" ${pa} aria-label="Play ${esc(t.t)} on Spotify"><span>${esc(t.t)}</span></button>${songArtists(a, t)}</span>` : `<span>${esc(t.t)}${songArtists(a, t)}</span>`}${ranks ? (t.sp ? octoRank(ranks[a.tracks.indexOf(t)]) : '<span class="octr none" aria-hidden="true"></span>') : ''}<span class="d">${t.sp ? `<button class="song tm" type="button" ${pa} tabindex="-1" aria-hidden="true"><span class="len">${esc(t.d)}</span></button>` : `<span class="len">${esc(t.d)}</span>`}<span class="rec-spin${hasVinyl(a)?'':' cd'}" aria-hidden="true"></span>${t.sp ? `<button class="song pb" type="button" ${pa} aria-label="Play ${esc(t.t)}" title="Play"><span class="ic">▶</span></button>` : '<span class="pb none" aria-hidden="true"></span>'}</span></li>`; }).join('')}
            </ol></div>`; }).join('')}
        </div>
        <div class="pers">${a.personnel.length?`<h3>Personnel</h3><ul class="credits">${a.personnel.map(p=>{ const [n,...r]=p.split(' – '); return `<li>${personLinks(n)}${r.length?` <span class="role">— ${esc(r.join(' – '))}</span>`:''}</li>`; }).join('')}</ul>`:''}</div>
      </div>
    </article>
    ${LookInside.section(a)}
    ${others.length?`<section class="more-by"><h3>More albums by <a href="#artist-${a.aslug}">${esc(a.artist)}</a></h3><div class="grid">${others.map(card).join('')}</div></section>`:''}
    ${wikiSection(a)}
    <nav class="pager" aria-label="Browse records">
      <a href="#${prev.id}"><div class="label">Previous</div><span>${esc(prev.artist)} — ${esc(prev.title)}</span>${pagerCover(prev)}</a>
      <a href="#${next.id}" class="pg-nx"><div class="label">Next</div><span>${esc(next.artist)} — ${esc(next.title)}</span>${pagerCover(next)}</a>
    </nav>`;
}

// artist page: the same Wikipedia write-up as the album pages' "The artist" side, at the bottom left (nothing when the artist has no article)
function artistWikiSection(list){
  const ok = art => /^https?:\/\/[a-z]+\.wikipedia\.org\/wiki\//.test(art.wiki_url || '') && art.summary;
  const a = list.find(x => x.artist === artistName[x.aslug] && ok(ARTISTS[x.artistKey] || {})) || list.find(x => ok(ARTISTS[x.artistKey] || {}));
  if (!a) return '';
  const art = ARTISTS[a.artistKey];
  return `<section class="wiki"><div><div class="label">The artist</div><h3>${esc(art.name || a.artist)}</h3><p>${esc(art.summary)}</p><a class="more" href="${esc(art.wiki_url)}" target="_blank" rel="noopener">Read more on Wikipedia ↗</a></div><div></div></section>`;
}
function renderArtist(s){
  const list = sorted(ALBUMS.filter(a=>a.aslug===s)).sort((x,y)=>(x.year||0)-(y.year||0));
  if (!list.length) return renderShelf();
  setShuffleList(list, artistName[s]);
  $('#view').innerHTML = `<a class="back neonhome" href="#shelf" aria-label="Back to The Collection"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4M10 5 3 12l7 7"/></svg><span class="w" data-t="THE COLLECTION">THE COLLECTION</span></span></a>
    <div class="artist-head artist-top"><div><div class="label">${(n => `${n} record${n>1?'s':''}`)(sumBy(list, a => recCopies(a) + (isCD(a) ? 1 : 0)))} in the collection</div><h2>${esc(artistName[s])}</h2></div>
      ${(() => { const n = songsOf(list).length; return n ? `<span class="shuf-f"><span class="label shuf-count">${num(list.length)} album${list.length===1?'':'s'} · ${num(n)} song${n===1?'':'s'}</span><button class="neon blue" id="artistShuffle" type="button" aria-label="Shuffle play these albums"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg><span class="w" data-t="SHUFFLE">SHUFFLE</span></span></button></span>` : ''; })()}</div>
    ${((d, l) => d || l ? `<div class="artist-disco${d && l ? ' two' : ''}">${d}${l}</div>` : '')(discography(list[0], true), albumLive(list[0]))}
    <div class="grid">${list.map(card).join('')}</div>
    ${artistWikiSection(list)}`;
  const as = $('#artistShuffle'); if (as) as.addEventListener('click', shufflePlay);
}


// ---- Live!: concerts seen, each linked to the artist's page; below them every album by those artists ----
const CONCERTS_ALL = (readJSON('bestof').concerts || []);   // concerts: {artist, date 'YYYY-MM-DD', end (last day, festivals), venue, city, tour (optional)}; kept in bestof.json under "concerts"
// a concert counts as seen once its (last) day has passed, in the visitor's own time zone; until then it's listed under Upcoming Concerts
const TODAY_ISO = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; })();
const CONCERTS = CONCERTS_ALL.filter(c => (c.end || c.date) < TODAY_ISO);
const UPCOMING = CONCERTS_ALL.filter(c => (c.end || c.date) >= TODAY_ISO);
const liveState = { sort:'date' };   // lands sorted by date, newest first
const showDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
function concertSlug(name){ const k = titleKey(name), sl = slug(name); const a = ALBUMS.find(x => x.artist === name) || ALBUMS.find(x => titleKey(x.artist) === k) || ALBUMS.find(x => x.aslug === sl); return a ? a.aslug : sl; }
const cSlug = c => concertSlug(c.link || c.artist);
// album page: this artist's concerts you've been to, oldest first, under the LIVE sign;
// for shows they headlined, the opening acts in small type under the tour name
function albumLive(a){
  const mine = CONCERTS.filter(c => cSlug(c) === a.aslug).sort((x, y) => x.date.localeCompare(y.date));
  if (!mine.length) return '';
  const isOp = c => /^Opening for /i.test(c.tour || '');
  const openers = c => CONCERTS.filter(o => o !== c && isOp(o) && o.date === c.date && o.venue === c.venue).map(o => o.artist);
  return `<div class="alb-live"><a class="neon" href="#live" aria-label="Live! Concerts seen"><span class="w" data-t="LIVE">LIVE</span></a>
    <ol class="alb-shows">${mine.map(c => { const ops = isOp(c) ? [] : openers(c);
      return `<li><span class="d">${fmtDate(c.date)}</span><span class="v">${esc(c.venue)}<small>${esc(c.city || '')}</small>${c.tour ? `<small class="t">${esc(c.tour)}</small>` : ''}${ops.length ? `<small class="o">With ${ops.map(esc).join(', ')}</small>` : ''}</span></li>`; }).join('')}</ol></div>`;
}   // "link": the artist's name in the collection when the ticket shows it differently (e.g. OMD)
// Upcoming Concerts: headliners soonest first, their opening acts under the tour name
function upcomingHTML(){
  if (!UPCOMING.length) return '';
  const isOp = c => /^Opening for /i.test(c.tour || '');
  const when = c => { if (!c.end || c.end === c.date) return showDate(c.date);
    const a = new Date(c.date + 'T12:00:00'), b = new Date(c.end + 'T12:00:00');
    return a.getMonth() === b.getMonth() ? `${a.toLocaleDateString('en-US', { month:'short' })} ${a.getDate()}–${b.getDate()}, ${b.getFullYear()}` : `${showDate(c.date).replace(/, \d{4}$/, '')} – ${showDate(c.end)}`; };
  const rows = UPCOMING.filter(c => !isOp(c)).sort((x, y) => x.date.localeCompare(y.date)).map(c => {
    const sl = cSlug(c), has = artistName[sl];
    const ops = UPCOMING.filter(o => isOp(o) && o.date === c.date && o.venue === c.venue).map(o => o.artist);
    return `<li class="hl"><span class="ar">${has ? `<a class="nm" href="#artist-${esc(sl)}">${esc(c.artist)}</a>` : `<span class="nm">${esc(c.artist)}</span>`}${c.tour ? `<small>${esc(c.tour)}</small>` : ''}${ops.length ? `<small>With ${ops.map(esc).join(', ')}</small>` : ''}</span><span class="dt">${when(c)}</span><span class="vn">${esc(c.venue)}<small>${esc(c.city || '')}</small></span></li>`; });
  UP_ROWS = rows;   // laid out in 1 or 2 side-by-side sections, like Past Concerts (layShows)
  return `<h3 class="live-sec">Upcoming Concerts <span class="label">${UPCOMING.filter(c => !isOp(c)).length}</span></h3>
    <ol class="shows-wrap shows upcoming" id="upWrap"></ol>`;
}
let UP_ROWS = [];
// a concert list in 1 or 2 side-by-side sections (each with its own Artist / Date / Venue heading), as the window allows;
// one grid, filled row by row (left section's row, then right section's), so the two rows side by side always share a height
function layShows(wrap, items){
  if (!wrap) return; let cols = 0;
  const lay = () => { const w = wrap.clientWidth, n = w >= 840 ? 2 : 1;
    if (n === cols) return; cols = n;
    const per = Math.ceil(items.length / n) || 0, head = '<li class="hd-row"><span class="hd">Artist</span><span class="hd">Date</span><span class="hd">Venue</span></li>';
    const cells = [];
    for (let r = 0; r < per; r++) for (let i = 0; i < n; i++) cells.push(items[i * per + r] || '<li class="empty"></li>');
    wrap.style.setProperty('--cols', n);
    wrap.innerHTML = items.length ? head.repeat(n) + cells.join('') : ''; };
  lay(); if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!wrap.isConnected) return ro.disconnect(); lay(); }); ro.observe(wrap); }
}
// the mrjonessf Top 100 page: every album I've rated 5 stars (RATED, from data/ratings.json); album pages link here
const topState = { sort:'artist' };
function renderTop100(){
  const TOP = ALBUMS.filter(a => starsOf(a) === 5);
  const by = { artist:(x,y)=> sortName(x.artist).localeCompare(sortName(y.artist)) || (x.year||0)-(y.year||0),
               year:(x,y)=> (x.year||0)-(y.year||0) || sortName(x.artist).localeCompare(sortName(y.artist)),
               added:(x,y)=> String(y.acquired||'').localeCompare(String(x.acquired||'')) };
  const list = [...TOP].sort(by[topState.sort]);
  setShuffleList(list, 'mrjonessf Top 100');
  const n = songsOf(list).length;
  $('#view').innerHTML = `
    <div class="artist-head top-hero"><a class="back neonhome" href="#shelf" aria-label="Back to The Collection"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4M10 5 3 12l7 7"/></svg><span class="w" data-t="THE COLLECTION">THE COLLECTION</span></span></a>
      <div class="top-title"><div class="award mj big"><span class="sg" style="--t:255,216,64;--t2:255,140,56"><i class="l1">MRJONESSF</i><i class="l2"><b class="tp">TOP</b> 100</i></span></div>
        <div class="top-stars" aria-hidden="true">★★★★★</div>
        </div>
      <span class="shuf-f"><span class="label shuf-count">${num(list.length)} albums · ${num(n)} songs</span><button class="neon blue" id="topShuffle" type="button"${n?'':' disabled'} aria-label="Shuffle play these albums"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg><span class="w" data-t="SHUFFLE">SHUFFLE</span></span></button></span></div>
    <div class="live-sort"><span class="label">Sort by</span>${[['artist','Artist'],['year','Year'],['added','Recently added']].map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${topState.sort===k}">${t}</button>`).join('')}</div>
    <div class="decwall" id="topWall" hidden></div>
    ${list.length ? `<div class="grid">${list.map(card).join('')}</div>` : '<p class="empty">No albums rated 5 stars yet.</p>'}`;
  collectionWall(list, '#topWall', false);
  $('#topShuffle').addEventListener('click', shufflePlay);
  ROOT.querySelectorAll('.live-sort button').forEach(b => b.addEventListener('click', () => { topState.sort = b.dataset.k; renderTop100(); }));
}
// Top Songs (#top-songs): every song ranked 3 octopuses, by artist, with a shuffle button; reached from any 3-octopus ranking
function renderTopSongs(){
  const L = SONGR(), list = [];
  ALBUMS.forEach(a => a.tracks.forEach((t, i) => { if (t.sp && songRankIn(L, songKey(a, t, i)) === 3) list.push({ a, t, i }); }));
  list.sort((x, y) => sortName(x.a.artist).localeCompare(sortName(y.a.artist)) || String(x.a.released || x.a.year || '').localeCompare(String(y.a.released || y.a.year || '')) || x.a.title.localeCompare(y.a.title) || x.i - y.i);
  const q = list.filter(x => x.t.sp).map(x => ({ uri:`spotify:track:${x.t.sp}`, label:x.t.t, sub:`${songArtist(x.a, x.t)} · ${x.a.title}`, albumId:x.a.id, dur:secs(x.t.d) || 0 }));
  ensureOcto();
  $('#view').innerHTML = `
    <div class="artist-head top-hero songs"><a class="back neonhome" href="#shelf" aria-label="Back to The Collection"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4M10 5 3 12l7 7"/></svg><span class="w" data-t="THE COLLECTION">THE COLLECTION</span></span></a>
      <div class="top-title"><div class="award mj big"><span class="sg" style="--t:242,107,42;--t2:255,170,120"><i class="l1">MRJONESSF</i><i class="l2"><b class="tp">TOP</b> <b class="tp">SONGS</b></i></span></div>
        <div class="top-octo" aria-hidden="true">${octoSvg(true).repeat(3)}</div></div>
      <span class="shuf-f"><span class="label shuf-count">${num(q.length)} song${q.length === 1 ? '' : 's'} to play</span><button class="neon blue" id="songShuffle" type="button"${q.length ? '' : ' disabled'} aria-label="Shuffle play these songs"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg><span class="w" data-t="SHUFFLE">SHUFFLE</span></span></button></span></div>
    ${list.length ? `<ol class="topsongs" id="topSongs">${list.map(({ a, t }) => { const pa = `data-album="${a.id}" data-uri="spotify:track:${esc(t.sp)}" data-label="${esc(t.t)}"`;
      return `<li><a class="cv" href="#${a.id}" tabindex="-1">${sleeve(a)}</a>
      <span class="tt"><button class="song" type="button" ${pa} aria-label="Play ${esc(t.t)} on Spotify" title="${esc(t.t)}">${esc(t.t)}</button>
        <a class="from" href="#${a.id}" title="${esc(songArtist(a, t))} · ${esc(a.title)}">${esc(songArtist(a, t))} · ${esc(a.title)}${a.year ? ` (${esc(a.year)})` : ''}</a></span>
      <span class="d"><button class="song tm" type="button" ${pa} tabindex="-1" aria-hidden="true">${esc(t.d || '')}</button><button class="song pb" type="button" ${pa} aria-label="Play ${esc(t.t)}" title="Play">▶</button></span></li>`; }).join('')}</ol>`
      : '<p class="empty">No songs ranked 3 octopuses yet.</p>'}`;
  const mix = () => { const m = q.slice(); for (let i = m.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [m[i], m[j]] = [m[j], m[i]]; } return m; };
  $('#songShuffle').addEventListener('click', () => { if (!q.length) return; Player.listName = 'mrjonessf Top Songs'; startQueue(mix(), 0, null, true); });
  // a song here plays on through the Top Songs list (not the rest of its album)
  const ol = ROOT.querySelector('#topSongs');
  if (ol) ol.addEventListener('click', e => { const b = e.target.closest('button.song[data-uri]'); if (!b) return;
    e.stopPropagation(); Player.listName = 'mrjonessf Top Songs'; startQueue(q, Math.max(0, q.findIndex(x => x.uri === b.dataset.uri)), null, false); });
}
function renderLive(){
  const by = { artist:(x,y)=> sortName(x.artist).localeCompare(sortName(y.artist)) || x.date.localeCompare(y.date),
               date:(x,y)=> y.date.localeCompare(x.date),
               venue:(x,y)=> x.venue.localeCompare(y.venue) || y.date.localeCompare(x.date) };
  const rows = [...CONCERTS].sort(by[liveState.sort]);
  const slugs = new Set(CONCERTS.map(cSlug));
  const albums = ALBUMS.filter(a => slugs.has(a.aslug)).sort((x,y) => sortName(x.artist).localeCompare(sortName(y.artist)) || (x.year||0)-(y.year||0));
  setShuffleList(albums, 'Live!');
  $('#view').innerHTML = `
    <!-- each artist counts once, however many times they were seen -->
    <div class="artist-head live-head live-hero"><video class="live-bg" autoplay muted loop playsinline preload="auto" poster="${BASE}images/live_poster.jpg" aria-hidden="true"><source src="${BASE}images/live_loop_sm.mp4" type="video/mp4" media="(max-width:620px)"><source src="${BASE}images/live_loop.mp4" type="video/mp4"></video><a class="back neonhome" href="#shelf" aria-label="Back to The Collection"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4M10 5 3 12l7 7"/></svg><span class="w" data-t="THE COLLECTION">THE COLLECTION</span></span></a><div class="live-title"><div class="label">${(() => { const acts = new Set(CONCERTS.map(c => titleKey(c.link || c.artist))).size;
      return `${num(acts)} artist${acts===1?'':'s'} seen in concert`; })()}</div><h2><button class="neon" type="button" aria-label="Live!"><span class="w" data-t="LIVE">LIVE</span></button></h2></div>
      ${(() => { const n = songsOf(albums).length; return `<span class="shuf-f"><span class="label shuf-count">${num(albums.length)} albums · ${num(n)} songs</span><button class="neon blue" id="liveShuffle" type="button"${n?'':' disabled'} aria-label="Shuffle play these albums"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg><span class="w" data-t="SHUFFLE">SHUFFLE</span></span></button></span>`; })()}</div>
    ${upcomingHTML()}
    ${UPCOMING.length ? '<h3 class="live-sec">Past Concerts</h3>' : ''}
    <div class="live-sort"><span class="label">Sort by</span>${['date','artist','venue'].map(k=>`<button type="button" data-k="${k}" aria-pressed="${liveState.sort===k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div>
    ${CONCERTS.length ? '' : '<p class="sub">No concerts added yet.</p>'}
    <ol class="shows-wrap shows" id="showsWrap"></ol>
    <section class="live-albums"><h3>Albums by artists seen live <span class="label" style="margin-left:10px">${albums.length} records</span></h3><div class="grid">${albums.map(card).join('')}</div></section>`;
  // the list runs down 1 or 2 side-by-side sections (each with its own Artist / Date / Venue heading), as the window allows
  // headliners in the larger bold type, opening acts in the smaller plain type; an orange underline marks anyone in The Collection
  const items = rows.map(c=>{ const sl = cSlug(c), has = artistName[sl], op = /^Opening for /.test(c.tour || ''); return `<li class="${op ? 'op' : 'hl'}"><span class="ar">${has ? `<a class="nm" href="#artist-${esc(sl)}">${esc(c.artist)}</a>` : `<span class="nm">${esc(c.artist)}</span>`}${c.tour ? `<small>${esc(c.tour)}</small>` : ''}</span><span class="dt">${showDate(c.date)}</span><span class="vn">${esc(c.venue)}<small>${esc(c.city || '')}</small></span></li>`; });
  const wrap = $('#showsWrap'); let cols = 0;
  // one grid, filled row by row (left section's row, then right section's), so the two rows side by side always share a height
  const lay = () => { const w = wrap.clientWidth, n = w >= 840 ? 2 : 1;   // at most 2 sections, so names and venues rarely wrap
    if (n === cols) return; cols = n;
    const per = Math.ceil(items.length / n) || 0, head = '<li class="hd-row"><span class="hd">Artist</span><span class="hd">Date</span><span class="hd">Venue</span></li>';
    const cells = [];
    for (let r = 0; r < per; r++) for (let i = 0; i < n; i++) cells.push(items[i * per + r] || '<li class="empty"></li>');
    wrap.style.setProperty('--cols', n);
    wrap.innerHTML = items.length ? head.repeat(n) + cells.join('') : ''; };
  lay(); if (window.ResizeObserver) { const ro = new ResizeObserver(() => { if (!wrap.isConnected) return ro.disconnect(); lay(); }); ro.observe(wrap); }
  layShows($('#upWrap'), UP_ROWS);
  const ls = $('#liveShuffle'); if (ls) ls.addEventListener('click', shufflePlay);
  $('#view').querySelectorAll('.live-sort button').forEach(b => b.addEventListener('click', () => { liveState.sort = b.dataset.k; renderLive(); }));
}
// ---- Spotify player (official embed, controlled through Spotify's iFrame API) ----
// song / album name and cover art from Spotify's public oEmbed (for albums not in the collection, which have no track list here)
const SP_INFO = new Map();
const spInfo = (kind, id) => {
  const k = kind + ':' + id;
  if (!SP_INFO.has(k)) SP_INFO.set(k, fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(`https://open.spotify.com/${kind}/${id}`))
    .then(r => r.ok ? r.json() : null).catch(() => null));
  return SP_INFO.get(k);
};
const Player = { api:null, ctrl:null, loading:false, failed:false, pending:null,
  queue:[], idx:0, albumId:null, current:null, lastPos:0, lastDur:0, advanced:false };
// the artist's name in the players links to their page on the site (when they have one: an artist in the collection)
const artistLinkHTML = (name, aslugKnown) => { const sl = aslugKnown || slug(groupKey(name)); return artistName[sl] ? `<a class="art" href="#artist-${sl}" title="Go to ${esc(groupKey(name))}">${esc(name)}</a>` : esc(name); };
function showPlayer(label, sub){ $('#player').hidden=false; STAGE().classList.add('has-player'); $('#nowTitle').textContent=label;
  // the album name links to its page, so you can look at the record while it plays
  const cur = Player.queue[Player.idx], al = ALBUMS.find(x => x.id === ((Player.queue.length && cur && cur.albumId) || Player.albumId));
  if (al) $('#nowSub').innerHTML = `${artistLinkHTML(al.artist, al.aslug)} · <a class="alb" href="#${al.id}" title="Go to this album">${esc(al.title)}</a>`;
  else { const [who, ...rest] = String(sub || '').split(' · '); $('#nowSub').innerHTML = who ? artistLinkHTML(who) + (rest.length ? ' · ' + esc(rest.join(' · ')) : '') : ''; }
  $('#nowLabel').textContent = Player.shuffle ? `Shuffle · ${Player.idx+1} of ${num(Player.queue.length)}` : 'Now playing';
  const many = Player.queue.length > 1 || albumModeList().length > 1; $('#prevSong').hidden = !many; $('#nextSong').hidden = !many; }
// Whole-album play (Spotify moves through the album itself): the album's songs, so ‹ › can still step to the
// previous / next song. Albums in the collection use their track list; others the song list from spotify_other_lookup.py.
const SPT = () => { try { return (readJSON('bestof') || {})._spt || {}; } catch (e) { return {}; } };
function extQueue(ext){
  const id = (ext.uri || '').split(':').pop();
  return (SPT()[id] || []).map(([sid, name, sec]) => ({ uri:`spotify:track:${sid}`, label:name, sub:ext.artist ? `${ext.artist} · ${ext.album}` : ext.album, albumId:null, dur:sec || 0 }));
}
function albumModeList(){
  if (Player.queue.length) return [];
  try {
    const al = ALBUMS.find(x => x.id === Player.albumId);
    return al ? albumQueue(al) : Player.ext ? extQueue(Player.ext) : [];
  } catch (e) { return []; }   // called before the player code has loaded (restoring a session): no buttons yet
}
// ‹ › during whole-album play: carry on song by song from the song before / after the one Spotify is on
function stepAlbum(dir){
  const list = albumModeList(); if (list.length < 2) return;
  const cur = (Player.nowURI || '').split(':').pop(), i = list.findIndex(x => x.uri.endsWith(':' + cur));
  const to = i < 0 ? (dir > 0 ? 1 : 0) : Math.min(list.length - 1, Math.max(0, i + dir));
  const al = ALBUMS.find(x => x.id === Player.albumId);
  Player.listName = al ? `${al.artist} · ${al.title}` : Player.ext ? `${Player.ext.artist} · ${Player.ext.album}` : '';
  startQueue(list, to, Player.albumId, false, true);
}
function playerFallback(uri){
  const [, kind, id] = uri.split(':');
  $('#embedWrap').hidden = true; const m = $('#playerMsg'); m.hidden = false;
  m.innerHTML = `Songs play right here once The Collection is on mrjonessf.com; this preview can't load Spotify's player. <a href="https://open.spotify.com/${kind}/${esc(id)}" target="_blank" rel="noopener">Open in Spotify ↗</a>`;
}
// highlight the current song (orange title, spinning record) and the album's play button
function refreshHighlight(){
  const uri = Player.current || '';
  ROOT.querySelectorAll('.side li').forEach(li => li.classList.toggle('playing', !!li.dataset.sp && uri.endsWith(':'+li.dataset.sp)));
  ROOT.querySelectorAll('.mini-play').forEach(b => b.classList.toggle('on', !!uri && (b.dataset.album === Player.albumId || b.dataset.uri === uri)));
  const sh = $('#shuffle'); if (sh) sh.classList.toggle('on', !!uri && !!Player.shuffle);
}
function setLive(live, paused){
  STAGE().classList.toggle('sp-live', live);
  STAGE().classList.toggle('sp-paused', live && paused);
}
// keeps the page counted as "playing sound" between songs (a 15 Hz tone at -34 dB: below human hearing, loud enough for Chrome to count),
// so the browser doesn't put the page to sleep when it's in the background
const KeepAwake = {
  ctx:null,
  start(){
    try {
      if (!this.ctx){
        const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
        this.ctx = new C(); const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.frequency.value = 15; g.gain.value = 0.02; o.connect(g); g.connect(this.ctx.destination); o.start();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) {}
  },
  stop(){ try { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend(); } catch (e) {} }
};
function play(uri, label, sub){
  KeepAwake.start(); if (typeof Meter !== 'undefined' && Meter.skip) Meter.skip();   // new song: the needle drops to 0 and rests a second
  Player.current = uri; Player.nowURI = ''; Player.lastPos = 0; Player.lastDur = 0; Player.advanced = false;
  showPlayer(label, sub); refreshHighlight(); setLive(false, false);
  if (Player.failed) return playerFallback(uri);
  if (Player.ctrl){ Player.ctrl.loadUri(uri); Player.ctrl.play(); Player.loadedAt = Date.now(); return; }
  Player.pending = uri;
  if (Player.api) return makeController();
  if (Player.loading) return;
  Player.loading = true;
  window.onSpotifyIframeApiReady = api => { Player.api = api; makeController(); };
  const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true;
  s.onerror = () => { Player.failed = true; playerFallback(Player.pending); };
  document.head.appendChild(s);
  setTimeout(() => { if (!Player.api && !Player.failed){ Player.failed = true; playerFallback(Player.pending); } }, 6000);
}
// play a list of songs in order; each song's record spins while it plays, then the next one starts
function startQueue(queue, idx, albumId, shuffle, keepExt){
  if (!keepExt) Player.ext = null;
  Player.queue = queue; Player.shuffle = !!shuffle; Player.albumId = albumId;
  playAt(idx);
}
function playAt(i){
  const s = Player.queue[i]; if (!s) return;
  Player.idx = i; if (s.albumId) Player.albumId = s.albumId;
  $('#resumeBtn').hidden = true; $('#embedWrap').hidden = false;
  play(s.uri, s.label, s.sub);
  saveSpot(0, true);
  // in the background Spotify may send no updates at all for the new song: use its known length to move on
  clearTimeout(Player.endTimer);
  if (document.hidden && s.dur){
    const uri = s.uri;
    Player.endTimer = setTimeout(() => {
      if (Player.current !== uri || Player.advanced) return;
      if (Date.now() - (Player.lastPlayingAt || 0) < 1500) return;
      Player.advanced = true; nextInQueue();
    }, s.dur * 1000 + 2500);
  }
}
// ---- after a reload: offer to carry on with the same list from the same song (browsers need one click to start sound) ----
const SPOT_KEY = 'collection-player';
function saveSpot(pos, force){
  if (!Player.queue.length) return;
  const now = Date.now();
  if (!force && now - (Player.savedAt || 0) < 4000) return;
  Player.savedAt = now;
  try {
    if (force || !Player.savedQueue){
      localStorage.setItem(SPOT_KEY + '-q', JSON.stringify(Player.queue.map(s => [s.uri.split(':').pop(), s.albumId || ''])));
      Player.savedQueue = true;
    }
    localStorage.setItem(SPOT_KEY, JSON.stringify({ idx:Player.idx, pos:Math.floor((pos || 0) / 1000), shuffle:!!Player.shuffle, at:now }));
  } catch(e) {}
}
function clearSpot(){ try { localStorage.removeItem(SPOT_KEY); localStorage.removeItem(SPOT_KEY + '-q'); } catch(e) {} }
function offerResume(){
  let spot, q;
  try { spot = JSON.parse(localStorage.getItem(SPOT_KEY)); q = JSON.parse(localStorage.getItem(SPOT_KEY + '-q')); } catch(e) { return; }
  if (!spot || !q || !q.length || Date.now() - spot.at > 14 * 864e5) return;    // forget after two weeks
  const byId = Object.fromEntries(ALBUMS.map(a => [a.id, a]));
  const queue = q.map(([sp, id]) => { const a = byId[id]; const t = a && a.tracks.find(x => x.sp === sp);
    return { uri:`spotify:track:${sp}`, label:t ? t.t : 'Song', sub:a ? `${songArtist(a, t)} · ${a.title}` : '', albumId:id }; });
  const s = queue[spot.idx]; if (!s) return;
  Player.queue = queue; Player.idx = spot.idx; Player.shuffle = spot.shuffle; Player.albumId = s.albumId;
  showPlayer(s.label, s.sub);
  $('#nowLabel').textContent = `Continue ${spot.shuffle ? 'shuffle' : 'listening'} · song ${spot.idx + 1} of ${num(queue.length)}`;
  $('#embedWrap').hidden = true; $('#resumeBtn').hidden = false;
  $('#resumeBtn').onclick = () => { Player.resumeAt = spot.pos > 5 ? spot.pos - 2 : 0; Player.savedQueue = true; playAt(spot.idx); };
}
function nextInQueue(){
  if (Player.idx + 1 < Player.queue.length) playAt(Player.idx + 1);
  else setLive(false, false);
}
// ---- Shuffle Play: every song (with a Spotify match) on the albums currently showing, in random order ----
let SHUFFLE_LIST = [];
const songsOf = list => list.flatMap(a => a.tracks.filter(t => t.sp).map(t => ({ uri:`spotify:track:${t.sp}`, label:t.t, sub:`${songArtist(a, t)} · ${a.title}`, albumId:a.id, dur:secs(t.d) || 0 })));
let SHUFFLE_LABEL = '';
function setShuffleList(list, label){
  SHUFFLE_LIST = list; SHUFFLE_LABEL = label || '';
  const b = $('#shuffle'); if (!b) return;
  if ($('#stats')) setStats(PHONE() ? list : ALBUMS);
  requestAnimationFrame(placeSpNote);
  const n = songsOf(list).length;
  $('#shuffleCount').textContent = n ? `${num(list.length)} album${list.length===1?'':'s'} · ${num(n)} song${n===1?'':'s'}` : 'No songs to play';
  b.disabled = !n;
}
function shufflePlay(){
  const q = songsOf(SHUFFLE_LIST);
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
  Player.listName = SHUFFLE_LABEL;
  if (q.length) startQueue(q, 0, null, true);
}
function onPlayback(d){
  if (!d) return;
  const pos = d.position || 0, dur = d.duration || 0;
  if (dur > 0 && !d.isBuffering) setLive(true, !!d.isPaused);
  if (!d.isPaused && dur > 0){ Player.lastPos = pos; Player.lastDur = dur; saveSpot(pos); }
  if (!Player.queue.length && d.playingURI && d.playingURI !== Player.nowURI){   // album play: show which song Spotify is on
    if (Player.nowURI && Meter.skip) Meter.skip();   // Spotify moved to the next song of the album
    const al = ALBUMS.find(x => x.id === Player.albumId), id = d.playingURI.split(':').pop();
    // safety net: if the first song Spotify plays isn't one of this album's songs, the Spotify album link is wrong;
    // play the album's own songs one by one instead
    const ids = al ? al.tracks.map(x => x.sp).filter(Boolean) : [];
    if (!Player.nowURI && (Player.current || '').startsWith('spotify:album:') && ids.length >= 3 && !ids.includes(id)){
      const q = albumQueue(al); if (q.length){ Player.listName = `${al.artist} · ${al.title}`; return startQueue(q, 0, al.id); }
    }
    Player.nowURI = d.playingURI;
    const t = al && al.tracks.find(x => x.sp === id);
    if (t) $('#nowTitle').textContent = t.t;
    else { const uriNow = d.playingURI; spInfo('track', id).then(o => { if (o && o.title && Player.nowURI === uriNow) $('#nowTitle').textContent = o.title; }); }
    ROOT.querySelectorAll('.side li').forEach(li => li.classList.toggle('playing', !!li.dataset.sp && li.dataset.sp === id));
  }
  if (Player.resumeAt && dur > 0 && !d.isPaused && Player.ctrl){ const s = Player.resumeAt; Player.resumeAt = 0; try { Player.ctrl.seek(s); } catch(e) {} }
  // a song has finished when playback stops at (or snaps back from) its end
  const atEnd = Player.lastDur > 0 && Player.lastPos >= Player.lastDur - 1500;
  if (d.isPaused && atEnd && !Player.advanced && Player.queue.length){ Player.advanced = true; nextInQueue(); }
  // in a background tab the browser may not let a new song start once the music has stopped,
  // so there the next song is started in the last second of this one, while it is still playing
  else if (document.hidden && !d.isPaused && dur > 0 && pos >= dur - 3000 && !Player.advanced && Player.queue.length){ Player.advanced = true; nextInQueue(); }
  if (!d.isPaused && dur > 0) Player.lastPlayingAt = Date.now();
  // Spotify's player stops sending updates while the page is in the background, so the end of a song can go
  // unnoticed. A timer set for when this song should end moves on anyway; each new update resets it.
  clearTimeout(Player.endTimer);
  if (!d.isPaused && dur > 0 && Player.queue.length){
    const uri = Player.current, left = Math.max(0, dur - pos);
    Player.endTimer = setTimeout(() => {
      if (Player.current !== uri || Player.advanced) return;
      if (Date.now() - (Player.lastPlayingAt || 0) < 1500) return;   // still getting updates: the normal end-of-song check will handle it
      Player.advanced = true; nextInQueue();
    }, left + 1200);
  }
}
// background safety net: if the next song was loaded but hasn't started within a few seconds, nudge it
setInterval(() => {
  if (!Player.ctrl || !Player.current || !Player.queue.length || !document.hidden) return;
  if (Player.loadedAt && Date.now() - Player.loadedAt > 4000 && (Player.lastPlayingAt || 0) < Player.loadedAt){
    try { Player.ctrl.play(); } catch (e) {}
    Player.loadedAt = Date.now();
  }
}, 2000);
document.addEventListener('visibilitychange', () => { if (document.hidden && Player.current) KeepAwake.start(); });
function makeController(){
  Player.api.createController($('#embed'), { uri: Player.pending, width:'100%', height: 80 }, ctrl => {
    Player.ctrl = ctrl;
    ctrl.addListener('playback_update', e => onPlayback(e && e.data));
    ctrl.addListener('playback_update', e => SpecvizNowPlaying.update(e && e.data));   // Specviz now-playing publisher (block below makeController)
    ctrl.play();
  });
}
// ---- Specviz now-playing publisher (for Jim's Raspberry Pi visualizer) ----
// Sends one small message straight to the Pi (published through Tailscale Funnel) each time the song playing here starts, pauses, resumes or ends.
// Off for everyone by default: it only sends from a browser where it was switched on by visiting the page with
// ?specviz=on (?specviz=off switches it off again). It never changes the page or playback.
// To remove it: delete this block and the one SpecvizNowPlaying line in makeController() above.
const SPECVIZ_RELAY_URL = 'https://specviz.<TAILNET>.ts.net/nowplaying';   // placeholder until the Pi's real tailnet name is known; posts fail quietly until then
const SpecvizNowPlaying = (() => {
  const KEY = 'specvizNowPlaying', MIN_GAP = 2000;
  try {
    const want = new URLSearchParams(location.search).get('specviz');
    if (want === 'on' && localStorage.getItem(KEY) !== 'on'){ localStorage.setItem(KEY, 'on'); console.log('Specviz now-playing publisher: ON in this browser'); }
    else if (want === 'off' && localStorage.getItem(KEY) !== null){ localStorage.removeItem(KEY); console.log('Specviz now-playing publisher: OFF in this browser'); }
  } catch (e) {}
  const enabled = () => { try { return localStorage.getItem(KEY) === 'on'; } catch (e) { return false; } };
  let trackIndex = null;   // Spotify track id -> { album, track }, built the first time it is needed
  const findTrack = id => {
    if (!trackIndex){ trackIndex = {}; ALBUMS.forEach(a => (a.tracks || []).forEach(t => { if (t.sp && !trackIndex[t.sp]) trackIndex[t.sp] = { a, t }; })); }
    return trackIndex[id];
  };
  const describe = (id, d, event) => {
    const m = { v: 1, event }, hit = findTrack(id);
    if (hit){
      m.title = hit.t.t; m.artist = songArtist(hit.a, hit.t); m.album = hit.a.title;
      const u = hit.a.cover ? CV(hit.a.cover) : '';
      if (/^https:/.test(u)) m.art_url = u; else if (/^https:/.test(hit.a.coverHi || '')) m.art_url = hit.a.coverHi;
    } else {   // a song that isn't in the collection (e.g. from an album I don't own): use what the player bar shows
      const title = ($('#nowTitle').textContent || '').trim(), sub = ($('#nowSub').textContent || '').split(' · ');
      if (title) m.title = title; if (sub[0] && sub[0].trim()) m.artist = sub[0].trim(); if (sub[1] && sub[1].trim()) m.album = sub[1].trim();
      if (Player.ext && /^https:/.test(Player.ext.cover || '')) m.art_url = Player.ext.cover;
    }
    m.spotify_url = 'https://open.spotify.com/track/' + id;
    if (d.duration > 0) m.duration_ms = Math.round(d.duration);
    m.position_ms = Math.max(0, Math.round(d.position || 0));
    m.source = 'mrjonessf';
    return m;
  };
  let lastSent = 0, pending = null, timer = null;
  const post = m => { try { m.ts = Date.now(); fetch(SPECVIZ_RELAY_URL, { method: 'POST', body: JSON.stringify(m), keepalive: true }).catch(() => {}); } catch (e) {} };
  // at most one message every 2 seconds: a change inside that window waits, and only the newest one is sent
  const send = m => {
    const wait = lastSent + MIN_GAP - Date.now();
    if (wait <= 0 && !timer){ lastSent = Date.now(); post(m); return; }
    pending = m;
    if (!timer) timer = setTimeout(() => { timer = null; if (pending){ lastSent = Date.now(); const p = pending; pending = null; post(p); } }, Math.max(0, wait));
  };
  let uri = '', state = '', lastPos = 0, lastDur = 0;   // state: 'playing' | 'paused' | 'ended'
  const update = d => {
    try {
      if (!d || !enabled() || d.isBuffering || !(d.duration > 0) || !/^spotify:track:/.test(d.playingURI || '')) return;
      const id = d.playingURI.split(':').pop(), paused = !!d.isPaused;
      if (d.playingURI !== uri){                       // a different song: announce it once it is actually playing
        if (paused) return;
        uri = d.playingURI; state = 'playing'; lastPos = d.position || 0; lastDur = d.duration;
        send(describe(id, d, 'play')); return;
      }
      if (!paused){
        const restarted = state === 'ended';
        if (state !== 'playing'){ state = 'playing'; send(describe(id, d, restarted ? 'play' : 'resume')); }
        lastPos = d.position || 0; lastDur = d.duration; return;
      }
      if (state === 'playing'){                         // stopped: at (or snapped back from) the end = ended, otherwise paused
        const atEnd = lastDur > 0 && lastPos >= lastDur - 1500;
        state = atEnd ? 'ended' : 'paused';
        send(describe(id, atEnd ? { duration: lastDur, position: lastDur } : d, state === 'ended' ? 'ended' : 'pause'));
      }
    } catch (e) {}
  };
  return { update };
})();
const albumQueue = a => a ? a.tracks.filter(t => t.sp).map(t => ({ uri:`spotify:track:${t.sp}`, label:t.t, sub:`${songArtist(a, t)} · ${a.title}`, albumId:a.id, dur:secs(t.d) || 0 })) : [];
$('#shuffle').addEventListener('click', shufflePlay);
// neon LIVE sign: the letters flicker off and on, then (on the home page) the Live! page opens
ROOT.addEventListener('click', e => {
  const n = e.target.closest && e.target.closest('.neon, .neonhome'); if (!n) return;
  e.preventDefault(); n.classList.remove('flick'); void n.offsetWidth; n.classList.add('flick');
  const to = n.getAttribute('href'); if (to) setTimeout(() => { location.hash = to; }, 560);
});
// a 3-octopus song ranking: the octopuses blink like the neon signs, then the Top Songs page opens
ROOT.addEventListener('click', e => {
  const o = e.target.closest && e.target.closest('a.octr.top3'); if (!o) return;
  e.preventDefault(); e.stopPropagation(); o.classList.remove('flick'); void o.offsetWidth; o.classList.add('flick');
  setTimeout(() => { if ($('#player').classList.contains('big')) BigPlayer.close(); location.hash = 'top-songs'; }, 560);
});
// the 5-star ranking badge: blinks like the other neon signs, then opens the Top 100 page (the big player shrinks first)
ROOT.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('a.rankb'); if (!b) return;
  e.preventDefault(); e.stopPropagation(); b.classList.remove('flick'); void b.offsetWidth; b.classList.add('flick');
  setTimeout(() => { if ($('#player').classList.contains('big')) BigPlayer.close(); location.hash = 'top100'; }, 560);
}, true);
offerResume();
$('#nextSong').addEventListener('click', () => Player.queue.length ? nextInQueue() : stepAlbum(1));

// ---- bigger player ----
const BigPlayer = (() => {
  const P = $('#player'), back = $('#bigBack');
  const sync = () => {
    if (!P.classList.contains('big')) return;
    const q = Player.queue[Player.idx], al = ALBUMS.find(x => x.id === (q && q.albumId || Player.albumId));
    $('#bigLabel').textContent = $('#nowLabel').textContent;
    const t = $('#nowTitle').textContent;
    $('#bigTitle').textContent = t;
    $('#bigTitle').parentNode.style.fontSize = t.length > 60 ? '28px' : t.length > 34 ? '32px' : '';   // long titles a bit smaller, so they take fewer lines
    const sub = $('#nowSub');
    const who = (sub.textContent || '').split(' · ')[0] || (al ? al.artist : '');
    $('#bigArtist').innerHTML = who ? artistLinkHTML(who, al && al.artist === who ? al.aslug : '') : '';
    const link = sub.querySelector('a.alb');
    const ext = !al ? Player.ext : null;   // an album not in the collection
    $('#bigAlbum').innerHTML = link ? link.outerHTML : esc(al ? al.title : ext ? ext.album : '');
    { const n = al ? starsOf(al) : 0, rb = $('#bigRank'); rb.hidden = !n; if (n) rb.outerHTML = rankBadge(n, 'bigrank').replace(/^<(a|span) class="rankb/, '<$1 id="bigRank" class="rankb'); }
    $('#bigYear').textContent = al && al.year ? '· ' + al.year : ext && ext.year ? '· ' + ext.year : '';
    // covers live with the site files (BASE), not on the Squarespace page; show the small one at once, swap in the large one when it arrives
    const small = al && al.cover ? CV(al.cover) : '', src = al ? (al.coverHi || small) : ext ? ext.cover : '';
    const img = $('#bigCover');
    img.style.visibility = src ? '' : 'hidden';   // no cover known (yet): leave the space empty rather than show the last album's
    if (src && img.dataset.src !== src){ img.dataset.src = src; img.src = small || src; if (al && al.coverHi){ const hi = new Image(); hi.onload = () => { if (img.dataset.src === src) img.src = al.coverHi; }; hi.src = al.coverHi; } }
  };
  // the Lyrics button sits right after the song title in the big player, and goes back under its spot in the small one
  const lyr = $('#lyricsBtn'), lyrHome = lyr.parentNode, bigBtn = $('#bigBtn');
  const open = () => { P.classList.add('big'); back.hidden = false; $('#bigTitle').parentNode.appendChild(lyr); sync(); };
  const close = () => { P.classList.remove('big'); back.hidden = true; lyrHome.insertBefore(lyr, bigBtn); };
  $('#bigBtn').addEventListener('click', open);
  $('#bigClose').addEventListener('click', close);
  back.addEventListener('click', close);                       // a click anywhere off the big player shrinks it
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && P.classList.contains('big')) close(); });
  new MutationObserver(sync).observe($('#nowTitle'), { childList:true, characterData:true, subtree:true });
  new MutationObserver(sync).observe($('#nowSub'), { childList:true, characterData:true, subtree:true });
  // following the artist or album link from the big player goes back to the small one, so the page underneath shows
  P.addEventListener('click', e => { if (P.classList.contains('big') && e.target.closest('#bigArtist a, #bigAlbum a')) $('#bigClose').click(); });
  return { close, sync };
})();
// the neon × buttons flicker when clicked
ROOT.addEventListener('click', e => { const b = e.target.closest('.nx'); if (!b) return; b.classList.remove('flick'); void b.offsetWidth; b.classList.add('flick'); }, true);
// back / next: a click flickers the arrow
ROOT.addEventListener('click', e => { const b = e.target.closest('.skip'); if (!b) return; b.classList.remove('flick'); void b.offsetWidth; b.classList.add('flick'); });
// Lyrics: open the Genius lyrics page for the song playing now (Musixmatch answered every link with 403 Forbidden) (worked out at the moment of the click, so it follows every song change)
$('#lyricsBtn').addEventListener('click', e => {
  const q = Player.queue[Player.idx], al = ALBUMS.find(x => x.id === (q && q.albumId || Player.albumId));
  const title = ($('#nowTitle').textContent || '').replace(/\s+-\s+(\d{4}\s+)?(remaster(ed)?|mono|stereo|live|single|edit|version).*$/i, '').replace(/\s*[\(\[][^\)\]]*(remaster|version|edit|mono|stereo|feat)[^\)\]]*[\)\]]/gi, '').trim();
  const artist = (q && q.sub ? q.sub.split(' · ')[0] : '') || (al ? al.artist : '') || ($('#nowSub').textContent || '').split(' · ')[0];
  // straight to the song's Genius page, whose address is built from artist + title ("Rush", "Tom Sawyer" -> genius.com/Rush-tom-sawyer-lyrics).
  // (DuckDuckGo's "!ducky" jump used to do this, but since Nov 2026 it shows a results page instead.) Trailing (Remix) / [Edit] notes are dropped.
  const t2 = title.replace(/(\s*[\(\[][^\)\]]*[\)\]])+\s*$/, '').trim() || title;
  const slug = `${artist} ${t2}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[&+]/g, ' and ').replace(/['’`.]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
  e.currentTarget.href = slug ? `https://genius.com/${slug[0].toUpperCase()}${slug.slice(1)}-lyrics` : 'https://genius.com/search?q=' + encodeURIComponent(`${artist} ${title}`);
});
$('#prevSong').addEventListener('click', () => { if (Player.queue.length) playAt(Math.max(0, Player.idx - 1)); else stepAlbum(-1); });
// ---- quick-scroll bar (album cover pages with more than 6 rows) ----
const FastScroll = (() => {
  const el = document.createElement('div'); el.className = 'fastscroll'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="th"></div><div class="bub"></div>';
  (STAGE() || ROOT).appendChild(el);
  const th = el.querySelector('.th'), bub = el.querySelector('.bub');
  let hideT = 0, dragging = false, grabOff = 0;
  const grid = () => { const g = $('#grid'); return g && g.offsetParent !== null && g.children.length ? g : null; };
  const cols = g => getComputedStyle(g).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
  const enough = g => g && g.querySelector('.rec') && Math.ceil(g.querySelectorAll('.rec').length / cols(g)) > 6;
  // the stretch of page the bar covers: from the top of the albums to where the last row is in view
  const range = g => { const r = g.getBoundingClientRect(), top = r.top + scrollY; return { top, end:Math.max(top + 1, top + r.height - innerHeight + 160) }; };
  const trackH = () => el.clientHeight - th.offsetHeight;
  function place(){
    const g = grid(); if (!enough(g)){ el.classList.remove('on'); return null; }
    const R = range(g), f = Math.min(1, Math.max(0, (scrollY - R.top) / (R.end - R.top)));
    th.style.top = (f * trackH()) + 'px'; bub.style.top = (f * trackH() + th.offsetHeight / 2) + 'px';
    // which album is at the top of the screen now
    const recs = g.querySelectorAll('.rec'), c = cols(g), rowH = recs.length > c ? recs[c].getBoundingClientRect().top - recs[0].getBoundingClientRect().top : 300;
    const i = Math.min(recs.length - 1, Math.max(0, Math.floor((140 - g.getBoundingClientRect().top) / rowH) * c));
    const m = recs[i] && recs[i].querySelector('.meta');
    if (m) bub.innerHTML = `${esc(m.querySelector('.a').textContent)} · ${esc(m.querySelector('.t').textContent)}<small>${num(i + 1)} of ${num(recs.length)}</small>`;
    return g;
  }
  function show(){
    const pl = $('#player'); el.style.setProperty('--fs-bottom', (pl && !pl.hidden ? pl.offsetHeight + 16 : 24) + 'px');
    if (!place()) return;
    el.classList.add('on'); clearTimeout(hideT);
    hideT = setTimeout(() => { if (!dragging && !el.matches(':hover')) el.classList.remove('on'); }, 1600);
  }
  addEventListener('scroll', () => { if (scrollY > 40) show(); else if (!dragging) el.classList.remove('on'); }, { passive:true });
  addEventListener('resize', () => { if (el.classList.contains('on')) place(); });
  el.addEventListener('mouseleave', () => { if (!dragging) show(); });
  const go = clientY => {
    const g = grid(); if (!g) return;
    const box = el.getBoundingClientRect(), f = Math.min(1, Math.max(0, (clientY - box.top - grabOff) / trackH())), R = range(g);
    scrollTo(0, R.top + f * (R.end - R.top));
  };
  th.addEventListener('pointerdown', e => { e.preventDefault(); dragging = true; el.classList.add('drag'); grabOff = e.clientY - th.getBoundingClientRect().top; th.setPointerCapture(e.pointerId); });
  th.addEventListener('pointermove', e => { if (dragging) go(e.clientY); });
  const end = () => { if (!dragging) return; dragging = false; el.classList.remove('drag'); show(); };
  th.addEventListener('pointerup', end); th.addEventListener('pointercancel', end);
  // clicking the bar (not the handle) jumps there
  el.addEventListener('pointerdown', e => { if (e.target === el){ grabOff = th.offsetHeight / 2; go(e.clientY); } });
  return { hide(){ el.classList.remove('on'); } };
})();
// ---- the meter's needle: swings to a beat while music plays, settles to the left when paused ----
// (Spotify doesn't let a page hear its audio, so the movement is a lifelike imitation, not a measurement)
// ---- the octopus DJ as shuffled clips (on by default; window.__DJ_CLIPS = false brings back the single loop) ----
const DJ_CLIPS_ON = window.__DJ_CLIPS !== false;
// Every clip starts and ends on the same pose, so they play back to back in any order: a shuffle bag, so every routine
// comes up once before any repeats. Two videos take turns so the next clip is ready the moment the current one ends.
// Paused: the idle clip (records stopped, a slow tap on the deck, the odd blink). Speed follows the song's tempo (Tempo).
const DJ_FLAME_CHANCE = window.__DJ_FLAME_CHANCE ?? 0.28, DJ_LASER_CHANCE = window.__DJ_LASER_CHANCE ?? 0.25, DJ_SPARKLE_CHANCE = window.__DJ_SPARKLE_CHANCE ?? 0.22, DJ_SMOKE_CHANCE = window.__DJ_SMOKE_CHANCE ?? 0.14, DJ_PSYCH_CHANCE = window.__DJ_PSYCH_CHANCE ?? 0.35;
const DJ_SWIRL_CHANCE = window.__DJ_SWIRL_CHANCE ?? 0.35, DJ_DISCO_CHANCE = window.__DJ_DISCO_CHANCE ?? 0.28;    // per routine
const DJ_CLIPS = ['groove', 'scratch', 'pointer', 'listen', 'jesus', 'ears', 'dance', 'taps', 'air', 'build', 'pump', 'handstand', 'phones'];
const Tempo = (() => {
  // the song's BPM from Deezer's public catalogue (free, no key); his dance is drawn at 122 BPM, so playback speed = BPM / 122.
  // If the answer takes more than 1.5 s, or Deezer has no BPM for the song, he stays at 122.
  let rate = 1, key = '';
  const jsonp = (url, ms) => new Promise((res, rej) => {
    const cb = 'dzcb' + Math.random().toString(36).slice(2), sc = document.createElement('script');
    const done = () => { clearTimeout(t); try { delete window[cb]; } catch (e) { window[cb] = undefined; } sc.remove(); };
    const t = setTimeout(() => { done(); rej(new Error('slow')); }, ms);
    window[cb] = d => { done(); res(d); };
    sc.onerror = () => { done(); rej(new Error('failed')); };
    sc.src = url + (url.includes('?') ? '&' : '?') + 'output=jsonp&callback=' + cb;
    document.head.appendChild(sc);
  });
  const toRate = bpm => {
    if (!(bpm > 0)) return 1;
    while (bpm > 150) bpm /= 2; while (bpm < 76) bpm *= 2;      // half- or double-time songs: dance to the felt beat
    return Math.min(1.3, Math.max(0.75, bpm / 122));
  };
  async function look(artist, title){
    const k = (artist + '|' + title).toLowerCase(); if (!title || k === key) return; key = k; Tempo.bpm = null;   // unknown until Deezer answers
    let bpm = null;
    try { const v = localStorage.getItem('djbpm:' + k); if (v !== null) bpm = +v; } catch (e) {}
    if (bpm === null){
      const t0 = Date.now();
      try {
        const q = `artist:"${artist.replace(/"/g, '')}" track:"${title.replace(/"/g, '')}"`;
        const sr = await jsonp('https://api.deezer.com/search?limit=1&q=' + encodeURIComponent(q), 1500);
        const id = sr && sr.data && sr.data[0] && sr.data[0].id;
        if (id){ const tr = await jsonp('https://api.deezer.com/track/' + id, Math.max(200, 1500 - (Date.now() - t0))); bpm = +(tr && tr.bpm) || 0; }
        else bpm = 0;
        try { localStorage.setItem('djbpm:' + k, String(bpm)); } catch (e) {}
      } catch (e) { bpm = 0; }                                 // too slow or failed: stay at 122 for this song (not remembered, so it's tried again next time)
    }
    if (key === k){ rate = toRate(bpm); Tempo.bpm = bpm; listeners.forEach(f => f(rate)); }
  }
  const listeners = [];
  const watch = () => {
    const t = ($('#nowTitle') || {}).textContent || '', a = (($('#nowSub') || {}).textContent || '').split(' · ')[0] || '';
    look(a.trim(), t.trim());
  };
  if (DJ_CLIPS_ON && $('#nowTitle')){
    let tm; new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(watch, 150); }).observe($('#nowTitle'), { childList:true, characterData:true, subtree:true });
  }
  return { rate:() => rate, on:f => listeners.push(f), bpm:0 };
})();
// ---- ambient octopus: for albums with any of these genre or style tags he plays his slow, dreamy routines (flowing arms,
// slow blinks, no bopping; no disco ball, flamethrowers or colour swirl; lasers in dark blue and purple, slow sparkle rain).
// But if Deezer says the song itself is faster than 100 BPM he goes back to dancing. No tempo for the song: the genre decides.
const DJ_AMB_TAGS = new Set(['yacht rock', 'jazz', 'blues', 'classical', 'ambient', 'soul', 'soft rock', 'vocal', 'stage & screen', 'ballad', 'acoustic',
  'easy listening', 'downtempo', 'folk', 'conscious', 'soul-jazz', 'contemporary jazz', 'jazz-funk', "children's", 'cool jazz', 'gospel', 'holiday',
  'dream pop', 'new age', 'piano blues', 'spoken word', 'ethereal', 'modern classical', 'orchestra', 'contemporary r&b', 'neo soul']);
const DJ_AMB_BPM = 100;
const DJ_AMB_CLIPS = ['amb_drift', 'amb_ears', 'amb_listen', 'amb_float', 'amb_conduct'];
const DJMode = {
  album(){ const cur = Player.queue[Player.idx], id = (Player.queue.length && cur && cur.albumId) || Player.albumId; return id ? ALBUMS.find(x => x.id === id) : null; },
  genre(){ const al = this.album(); return !!al && [...(al.genres || []), ...(al.styles || [])].some(t => DJ_AMB_TAGS.has(String(t).toLowerCase())); },
  ambient(){
    if (window.__DJ_AMBIENT === true || window.__DJ_AMBIENT === false) return window.__DJ_AMBIENT;     // a test page can force it
    return this.genre() && !(Tempo.bpm > DJ_AMB_BPM);
  }
};
// ---- sparkler flamethrowers (black site): two launchers rise from the bottom corners, fire on and off for two routines
// (both sides together twice as often as one side alone), then sink away. Drawn live on a canvas over the octopus video.
class DJFlames {
  constructor(host){
    this.host = host; this.on = false; this.P = []; this.t = 0; this.run = false;
    host.insertAdjacentHTML('beforeend', '<canvas class="djfx"></canvas>');
    this.cv = host.querySelector('canvas.djfx'); this.cx = this.cv.getContext('2d');
    this.small = host.classList.contains('meter');
  }
  start(){ this.on = true; this.t = 0; this.lift = 0; this.lowering = false; this.watch = null; this.burst = null; this.nextAt = 1.0; this.P = []; this.loop(); }
  finishWith(v){ if (this.on) this.watch = v; }               // the second routine: sink away as it ends
  stopNow(){ if (this.on) { this.lowering = true; this.watch = null; } }
  pause(){ this.run = false; }
  resume(){ if (this.on) this.loop(); }
  loop(){
    if (this.run) return; this.run = true; let last = performance.now();
    const tick = now => {
      if (!this.run) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      this.step(dt); this.draw();
      if (!this.on) { this.run = false; this.cx.clearRect(0, 0, this.cv.width, this.cv.height); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  geom(sd){
    const up = this.lift * this.lift * (3 - 2 * this.lift), inw = sd === 'L' ? 1 : -1, th = 16 * Math.PI / 180 * inw;
    const px = sd === 'L' ? 58 : 692, py = 543 + (1 - up) * 190, ax = [Math.sin(th), -Math.cos(th)];
    return { px, py, ax, nr:[-ax[1], ax[0]], nz:[px + ax[0] * 18, py + ax[1] * 18], inw };
  }
  env(sd){
    const b = this.burst; if (!b || !b.sides.includes(sd)) return 0;
    const u = this.t - b.t0; return Math.max(0, Math.min(1, u / 0.15, (b.len - u) / 0.25));
  }
  step(dt){
    this.t += dt;
    // up, fire, down
    if (this.watch && !this.lowering){
      const v = this.watch, left = (v.duration - v.currentTime) / (v.playbackRate || 1);
      if (isFinite(left) && left < 1.0) this.lowering = true;
      else if (isFinite(left) && left < 2.4) this.nextAt = Infinity;      // no new bursts this close to the end
    }
    this.lift = this.lowering ? Math.max(0, this.lift - dt / 0.8) : Math.min(1, this.lift + dt / 0.8);
    if (this.burst && this.t > this.burst.t0 + this.burst.len) { this.burst = null; this.nextAt = this.t + 0.3 + Math.random() * 0.35; }
    if (!this.burst && !this.lowering && this.lift >= 1 && this.t >= this.nextAt){
      const r = Math.random(); this.burst = { t0:this.t, len:1.3, sides: r < 0.5 ? ['L', 'R'] : r < 0.75 ? ['L'] : ['R'] };
    }
    if (this.lowering && this.lift <= 0 && !this.P.length) { this.on = false; return; }
    const gauss = () => Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * Math.cos(2 * Math.PI * Math.random());
    const rate = this.small ? 260 : 480;
    for (const sd of ['L', 'R']){
      const e = this.env(sd); if (e <= 0 || this.lowering) continue;
      const g = this.geom(sd); let n = rate * e * dt; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
      for (let i = 0; i < n; i++){
        const fly = Math.random() < 0.22;
        const ang = (fly ? gauss() * 16 + g.inw * 26 : gauss() * 7 + g.inw * 16) * Math.PI / 180;
        const sp = (fly ? 300 + Math.random() * 220 : 400 + Math.random() * 200) * 1.1;
        this.P.push({ x:g.nz[0] + gauss() * 3, y:g.nz[1] - Math.random() * 10, vx:Math.sin(ang) * sp, vy:-Math.cos(ang) * sp, a:0,
          life: fly ? 2.3 + Math.random() * 1.2 : 1.2 + Math.random() * 0.8, sz: fly ? 1.6 + Math.random() : 1 + Math.random() * 1.2, k: fly ? 2 : 0 });
      }
    }
    const drag = Math.pow(0.914, dt), kids = [];
    for (const p of this.P){
      if (p.k === 0 && p.a / p.life < 0.7 && Math.random() < 1.05 * dt){       // sparkler crackle
        const n = 3 + (Math.random() * 4 | 0);
        for (let i = 0; i < n; i++){ const a = Math.random() * 6.283, v = 60 + Math.random() * 120;
          kids.push({ x:p.x, y:p.y, vx:p.vx * 0.6 + Math.cos(a) * v, vy:p.vy * 0.6 + Math.sin(a) * v, a:0, life:0.12 + Math.random() * 0.18, sz:0.9, k:1 }); }
      }
      p.vy += 330 * dt * (p.k === 1 ? 0.5 : 1); p.vx *= drag; p.vy *= drag;
      p.x += p.vx * dt; p.y += p.vy * dt; p.a += dt;
    }
    this.P = this.P.filter(p => p.a < p.life && p.y < 620).concat(kids);
  }
  draw(){
    const cv = this.cv, cx = this.cx, r = this.host.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; }
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, w, h);
    const s = Math.min(w / 750, h / 600), ox = (w - 750 * s) / 2, oy = (h - 600 * s) / 2;     // the video's picture (object-fit: contain)
    cx.setTransform(s, 0, 0, s, ox, oy);
    cx.save(); cx.beginPath(); cx.rect(0, 0, 750, 600); cx.clip();
    const STOPS = [0, 0.16, 0.34, 0.6, 1], COLS = [[255, 252, 240], [255, 196, 110], [255, 100, 28], [230, 38, 18], [130, 12, 8]];
    const col = a => { let i = 0; while (i < 3 && a > STOPS[i + 1]) i++; const f = Math.min(1, Math.max(0, (a - STOPS[i]) / (STOPS[i + 1] - STOPS[i])));
      return COLS[i].map((c, j) => Math.round(c + (COLS[i + 1][j] - c) * f)); };
    // launchers
    if (this.lift > 0) for (const sd of ['L', 'R']){
      const g = this.geom(sd);
      cx.strokeStyle = 'rgb(40,40,45)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(g.px, g.py); cx.lineTo(g.px, 640); cx.stroke();
      cx.beginPath(); cx.moveTo(g.px - g.nr[0] * 13, g.py - g.nr[1] * 13); cx.lineTo(g.px + g.nr[0] * 13, g.py + g.nr[1] * 13);
      cx.lineTo(g.nz[0] + g.nr[0] * 15, g.nz[1] + g.nr[1] * 15); cx.lineTo(g.nz[0] - g.nr[0] * 15, g.nz[1] - g.nr[1] * 15); cx.closePath();
      cx.fillStyle = 'rgb(48,48,54)'; cx.fill(); cx.strokeStyle = 'rgb(125,72,50)'; cx.lineWidth = 1; cx.stroke();
    }
    cx.globalCompositeOperation = 'lighter';
    // flame jets
    for (const sd of ['L', 'R']){
      const e = this.env(sd); if (e <= 0 || this.lowering) continue;
      const g = this.geom(sd), hgt = (205 + 50 * Math.sin(this.t * 23) + 30 * Math.random()) * e;
      for (let j = 13; j >= 0; j--){
        const u = j / 13, x = g.nz[0] + g.ax[0] * u * hgt, y = g.nz[1] + g.ax[1] * u * hgt, rad = 6 + 22 * Math.pow(u, 0.7), c = col(u * 0.85);
        const gr = cx.createRadialGradient(x, y, 0, x, y, rad * 1.6);
        gr.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${(0.55 * Math.pow(1 - u, 1.2) * e).toFixed(3)})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = gr; cx.beginPath(); cx.arc(x, y, rad * 1.6, 0, 6.283); cx.fill();
      }
      const gr = cx.createRadialGradient(g.nz[0], g.nz[1], 0, g.nz[0], g.nz[1], 70);
      gr.addColorStop(0, `rgba(255,150,60,${(0.35 * e).toFixed(3)})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      cx.fillStyle = gr; cx.beginPath(); cx.arc(g.nz[0], g.nz[1], 70, 0, 6.283); cx.fill();
    }
    // sparks: a soft wide stroke for the glow, a thin bright one for the spark
    cx.lineCap = 'round';
    for (const p of this.P){
      const a = p.a / p.life, c = col(p.k === 1 ? a * 0.4 : p.k === 2 ? a * 0.75 : a), br = Math.pow(1 - a, 0.8);
      const x1 = p.x - p.vx * 0.047, y1 = p.y - p.vy * 0.047;
      cx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${(0.16 * br).toFixed(3)})`; cx.lineWidth = p.sz * 4;
      cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(x1, y1); cx.stroke();
      cx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${(0.95 * br).toFixed(3)})`; cx.lineWidth = p.sz;
      cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(x1, y1); cx.stroke();
    }
    cx.restore(); cx.globalCompositeOperation = 'source-over';
  }
}
// ---- lasers (black site): blue and white beams fanning down from the upper left corner for two routines, slow sweeps with
// a soft trail. Each time one of three styles: 1 sweep with the colour flipping each bar, 4 two chases crossing, 5 soft fan.
class DJLasers {
  constructor(host){
    this.host = host; this.on = false; this.run = false;
    host.insertAdjacentHTML('beforeend', '<canvas class="djfx djlz"></canvas>');
    this.cv = host.querySelector('canvas.djlz'); this.cx = this.cv.getContext('2d');
  }
  start(amb){ this.on = true; this.amb = !!amb; this.b = 0; this.fade = 0; this.ending = false; this.watch = null; this.style = [1, 4, 5][Math.random() * 3 | 0]; this.loop(); }
  finishWith(v){ if (this.on) this.watch = v; }
  stopNow(){ if (this.on) { this.ending = true; this.watch = null; } }
  pause(){ this.run = false; }
  resume(){ if (this.on) this.loop(); }
  loop(){
    if (this.run) return; this.run = true; let last = performance.now();
    const tick = now => {
      if (!this.run) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      this.step(dt); this.draw();
      if (!this.on) { this.run = false; this.cx.clearRect(0, 0, this.cv.width, this.cv.height); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  step(dt){
    this.b += dt * 122 / 60 * (this.amb ? 1 : Tempo.rate());    // its own beat count, at the song's tempo
    if (this.watch && !this.ending){
      const v = this.watch, left = (v.duration - v.currentTime) / (v.playbackRate || 1);
      if (isFinite(left) && left < 0.8) this.ending = true;
    }
    this.fade = this.ending ? Math.max(0, this.fade - dt / 0.6) : Math.min(1, this.fade + dt / 0.5);
    if (this.ending && this.fade <= 0) this.on = false;
  }
  draw(){
    const cv = this.cv, cx = this.cx, r = this.host.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; }
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, w, h);
    if (!this.on) return;
    const s = Math.min(w / 750, h / 600), ox = (w - 750 * s) / 2, oy = (h - 600 * s) / 2;
    cx.setTransform(s, 0, 0, s, ox, oy); cx.save(); cx.beginPath(); cx.rect(0, 0, 750, 600); cx.clip();
    const A = this.amb;                                            // ambient: dark blue and dark purple, half the speed, no strobe
    const BLUE = A ? [25, 45, 210] : [40, 110, 255], WHITE = A ? [110, 35, 190] : [235, 240, 255], mix = f => BLUE.map((c, j) => Math.round(c + (WHITE[j] - c) * f));
    const b = A ? this.b / 2 : this.b, n = 16, flash = A ? 0.25 * Math.exp(-(this.b % 8) * 3) : Math.exp(-(b % 4) * 7), bar = Math.floor(b / 4) % 2 === 0, tr = A ? 0.5 : 0.7, sx = 28, sy = 18;
    const trail = (st, i) => Math.exp(-(((st - i) % n) + n) % n * tr);
    const beams = [];
    if (this.style === 1){ const st = Math.floor(b * 4) % n; for (let i = 0; i < n; i++) beams.push([i, bar ? BLUE : WHITE, 0.08 + 0.9 * trail(st, i) + 0.9 * flash]); }
    else if (this.style === 4){ const sa = Math.floor(b * 4) % n, sb = n - 1 - sa;
      for (let i = 0; i < n; i++){ const ia = trail(sa, i), ib = Math.exp(-(((i - sb) % n) + n) % n * tr); beams.push([i, mix(ib / (ia + ib + 1e-6)), 0.08 + 0.9 * Math.max(ia, ib) + 0.5 * flash]); } }
    else { const st = Math.floor(b * 4) % n, sw = 0.5 - 0.5 * Math.cos(2 * Math.PI * b / 4);
      for (let i = 0; i < n; i++) beams.push([i, bar ? BLUE : WHITE, 0.18 + 0.1 * sw + 0.75 * trail(st, i)]); }
    cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
    for (const [i, c, raw] of beams){
      const inten = Math.min(1, raw) * this.fade * 0.85;
      const ang = (22 + 64 * i / (n - 1)) * Math.PI / 180, dx = Math.cos(ang), dy = Math.sin(ang);
      let t = Math.min(dx > 0 ? (755 - sx) / dx : 1e9, dy > 0 ? (605 - sy) / dy : 1e9), floor = false;
      if (dy > 0.05 && (575 - sy) / dy < t){ t = (575 - sy) / dy; floor = true; }
      const ex = sx + dx * t, ey = sy + dy * t, rgb = c.join(',');
      for (const [lw, al] of [[14, 0.05], [5, 0.16], [1.3, 0.95]]){
        cx.strokeStyle = `rgba(${rgb},${(al * inten).toFixed(3)})`; cx.lineWidth = lw;
        cx.beginPath(); cx.moveTo(sx, sy); cx.lineTo(ex, ey); cx.stroke();
      }
      if (floor && inten > 0.25){                                 // where a bright beam hits the floor
        cx.save(); cx.translate(ex, ey); cx.scale(1, 0.25);
        const g = cx.createRadialGradient(0, 0, 0, 0, 0, 30); g.addColorStop(0, `rgba(${rgb},${(0.6 * inten).toFixed(3)})`); g.addColorStop(1, `rgba(${rgb},0)`);
        cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, 30, 0, 6.283); cx.fill(); cx.restore();
      }
    }
    cx.globalCompositeOperation = 'source-over';                 // the laser head
    cx.fillStyle = 'rgb(50,50,56)'; cx.beginPath(); cx.arc(sx, sy, 9, 0, 6.283); cx.fill();
    cx.fillStyle = `rgba(150,190,255,${(0.4 + 0.6 * this.fade).toFixed(3)})`; cx.beginPath(); cx.arc(sx, sy, 4, 0, 6.283); cx.fill();
    cx.restore();
  }
}
// ---- sparkle rain: sparkles drift down from the top, twinkling, and burst into a little star where they land on the octopus,
// the deck or the floor. Where he is comes from a small map per routine (media/clips2/top/<routine>.png: the height of the
// topmost surface in each 6-pixel column, 15 times a second), fetched only while the sparkles are falling.
const DJTops = (() => {
  const cache = {};
  const get = n => {
    if (cache[n] !== undefined) return cache[n];
    cache[n] = null;
    const img = new Image(); img.crossOrigin = 'anonymous';      // the site is embedded on mrjonessf.com: without this the browser won't let us read the map
    img.onload = () => { try { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, img.width, img.height).data, a = new Uint8Array(img.width * img.height);
      for (let i = 0; i < a.length; i++) a[i] = d[i * 4];
      cache[n] = { w:img.width, h:img.height, a }; } catch (e) {} };
    img.src = BASE + 'media/clips2/top/' + n + '.png?v=2';
    return null;
  };
  // the y (in the 750 x 600 picture) of the first thing a sparkle at x would land on, at this moment of this routine
  const top = (n, t, x) => {
    const m = get(n); if (!m) return 572;
    const r = Math.min(m.h - 1, Math.max(0, Math.floor(t * 15))), c = Math.min(m.w - 1, Math.max(0, Math.floor(x / 6)));
    return m.a[r * m.w + c] * 600 / 255;
  };
  return { get, top };
})();
class DJSparkles {
  constructor(host, deck){
    this.host = host; this.deck = deck; this.on = false; this.run = false; this.P = []; this.S = [];
    this.light = !window.__COLLECTION_DARK;
    host.insertAdjacentHTML('beforeend', '<canvas class="djfx djsp' + (this.light ? ' lt' : '') + '"></canvas>');
    this.cv = host.querySelector('canvas.djsp'); this.cx = this.cv.getContext('2d');
    this.COLS = this.light ? [[226, 150, 20], [214, 112, 24], [190, 140, 40], [90, 110, 210]] : [[255, 250, 235], [255, 220, 150], [255, 190, 120], [210, 225, 255]];
  }
  start(slow){ this.on = true; this.falling = true; this.watch = null; this.slow = !!slow; this.t = 0; this.loop(); }
  finishWith(v){ if (this.on) this.watch = v; }
  stopNow(){ this.falling = false; this.watch = null; }
  pause(){ this.run = false; }
  resume(){ if (this.on) this.loop(); }
  loop(){
    if (this.run) return; this.run = true; let last = performance.now();
    const tick = now => {
      if (!this.run) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      this.step(dt); this.draw();
      if (!this.on) { this.run = false; this.cx.clearRect(0, 0, this.cv.width, this.cv.height); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  step(dt){
    this.t += dt;
    const v = this.deck.v[this.deck.cur], name = v.dataset.clip, vt = v.currentTime || 0;
    DJTops.get(name);
    if (this.watch && this.falling){ const left = (this.watch.duration - this.watch.currentTime) / (this.watch.playbackRate || 1); if (isFinite(left) && left < 1.5) this.falling = false; }
    const sp = this.slow ? 1 : 2, rate = (this.slow ? 13 : 26) * (this.deck.fx && this.deck.fx.small ? 0.7 : 1);
    if (this.falling){ let n = rate * dt; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
      for (let i = 0; i < n; i++) this.P.push({ x:5 + Math.random() * 740, y:-6, vx:(Math.random() - .5) * 12, vy:(48 + Math.random() * 42) * sp, ph:Math.random() * 6.28,
        tw:5 + Math.random() * 6, sz:1.1 + Math.random() * 1.1, c:Math.random() * 4 | 0 }); }
    const keep = [];
    for (const p of this.P){
      p.x += (p.vx + 9 * Math.sin(this.t * 0.9 + p.ph)) * dt; p.y += p.vy * dt;
      const ty = p.y > 8 ? DJTops.top(name, vt, p.x) : 999;
      if (p.y >= ty || p.y >= 572){
        const y = Math.min(p.y, ty, 572); this.S.push({ x:p.x, y, a:0, k:0, c:p.c });
        const m = 3 + (Math.random() * 3 | 0);
        for (let i = 0; i < m; i++){ const a = -Math.random() * Math.PI, vv = 25 + Math.random() * 45; this.S.push({ x:p.x, y, a:0, k:1, vx:Math.cos(a) * vv, vy:Math.sin(a) * vv, c:p.c }); }
      } else keep.push(p);
    }
    this.P = keep;
    this.S = this.S.filter(s => { s.a += dt; if (s.k === 1){ s.vy += 160 * dt; s.x += s.vx * dt; s.y += s.vy * dt; } return s.a < (s.k ? 0.5 : 0.45); });
    if (!this.falling && !this.P.length && !this.S.length) this.on = false;
  }
  draw(){
    const cv = this.cv, cx = this.cx, r = this.host.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; }
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, w, h);
    const s = Math.min(w / 750, h / 600), ox = (w - 750 * s) / 2, oy = (h - 600 * s) / 2;
    cx.setTransform(s, 0, 0, s, ox, oy); cx.save(); cx.beginPath(); cx.rect(0, 0, 750, 600); cx.clip();
    cx.globalCompositeOperation = this.light ? 'source-over' : 'lighter';
    const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
    for (const p of this.P){
      const tw = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(this.t * p.tw + p.ph), 2), c = this.COLS[p.c];
      if (!this.light){ cx.fillStyle = rgba(c, 0.18 * tw); cx.beginPath(); cx.arc(p.x, p.y, p.sz * 4, 0, 6.283); cx.fill(); }
      cx.fillStyle = rgba(c, tw); cx.beginPath(); cx.arc(p.x, p.y, p.sz, 0, 6.283); cx.fill();
      if (tw > 0.8){ const g = 5 * p.sz; cx.strokeStyle = rgba(c, (tw - 0.5) * 1.4); cx.lineWidth = 0.8;
        cx.beginPath(); cx.moveTo(p.x - g, p.y); cx.lineTo(p.x + g, p.y); cx.moveTo(p.x, p.y - g); cx.lineTo(p.x, p.y + g); cx.stroke(); }
    }
    for (const q of this.S){
      const c = this.COLS[q.c];
      if (q.k === 0){ const u = q.a / 0.45, a = 1 - u, g = 4 + 10 * Math.sqrt(u);
        cx.strokeStyle = rgba(c, a); cx.lineWidth = 1; cx.beginPath();
        cx.moveTo(q.x - g, q.y); cx.lineTo(q.x + g, q.y); cx.moveTo(q.x, q.y - g); cx.lineTo(q.x, q.y + g);
        const d = g * 0.4; cx.moveTo(q.x - d, q.y - d); cx.lineTo(q.x + d, q.y + d); cx.moveTo(q.x - d, q.y + d); cx.lineTo(q.x + d, q.y - d); cx.stroke();
        if (!this.light){ cx.fillStyle = rgba(c, 0.25 * a); cx.beginPath(); cx.arc(q.x, q.y, 9, 0, 6.283); cx.fill(); }
        cx.fillStyle = rgba(c, a); cx.beginPath(); cx.arc(q.x, q.y, 2, 0, 6.283); cx.fill(); }
      else { cx.fillStyle = rgba(c, 1 - q.a / 0.5); cx.beginPath(); cx.arc(q.x, q.y, 1, 0, 6.283); cx.fill(); }
    }
    cx.restore(); cx.globalCompositeOperation = 'source-over';
  }
}
// ---- smoke cannons (black site): the same two launchers rise, and blast thick white smoke from both sides together for
// two routines: dense at the nozzle, thinning out as it rolls across toward the middle. Never at the same time as the flamethrowers.
class DJSmoke {
  constructor(host){
    this.host = host; this.on = false; this.run = false; this.P = []; this.t = 0;
    host.insertAdjacentHTML('beforeend', '<canvas class="djfx djsm"></canvas>');
    this.cv = host.querySelector('canvas.djsm'); this.cx = this.cv.getContext('2d');
    this.small = host.classList.contains('meter');
    // a few soft, slightly blotchy puffs drawn once and reused
    this.sprites = [0, 1, 2].map(k => {
      const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
      for (let i = 0; i < 7; i++){
        const px = 32 + (Math.random() - .5) * 18, py = 32 + (Math.random() - .5) * 18, r = 14 + Math.random() * 14;
        const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(218,220,230,0.16)'); g.addColorStop(1, 'rgba(218,220,230,0)');
        x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      }
      return c;
    });
  }
  start(){ this.on = true; this.t = 0; this.lift = 0; this.lowering = false; this.watch = null; this.burst = null; this.nextAt = 1.0; this.P = []; this.loop(); }
  finishWith(v){ if (this.on) this.watch = v; }
  stopNow(){ if (this.on) { this.lowering = true; this.watch = null; } }
  pause(){ this.run = false; }
  resume(){ if (this.on) this.loop(); }
  loop(){
    if (this.run) return; this.run = true; let last = performance.now();
    const tick = now => {
      if (!this.run) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      this.step(dt); this.draw();
      if (!this.on) { this.run = false; this.cx.clearRect(0, 0, this.cv.width, this.cv.height); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  geom(sd){
    const up = this.lift * this.lift * (3 - 2 * this.lift), inw = sd === 'L' ? 1 : -1, th = 16 * Math.PI / 180 * inw;
    const px = sd === 'L' ? 58 : 692, py = 543 + (1 - up) * 190, ax = [Math.sin(th), -Math.cos(th)];
    return { px, py, ax, nr:[-ax[1], ax[0]], nz:[px + ax[0] * 18, py + ax[1] * 18], inw };
  }
  env(){ const b = this.burst; if (!b) return 0; const u = this.t - b.t0; return Math.max(0, Math.min(1, u / 0.15, (b.len - u) / 0.25)); }
  step(dt){
    this.t += dt;
    if (this.watch && !this.lowering){
      const v = this.watch, left = (v.duration - v.currentTime) / (v.playbackRate || 1);
      if (isFinite(left) && left < 1.0) this.lowering = true; else if (isFinite(left) && left < 2.4) this.nextAt = Infinity;
    }
    this.lift = this.lowering ? Math.max(0, this.lift - dt / 0.8) : Math.min(1, this.lift + dt / 0.8);
    if (this.burst && this.t > this.burst.t0 + this.burst.len) { this.burst = null; this.nextAt = this.t + 0.45 + Math.random() * 0.3; }
    if (!this.burst && !this.lowering && this.lift >= 1 && this.t >= this.nextAt) this.burst = { t0:this.t, len:1.3 };
    if (this.lowering && this.lift <= 0 && !this.P.length) { this.on = false; return; }
    const e = this.lowering ? 0 : this.env(), gauss = () => Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * Math.cos(2 * Math.PI * Math.random());
    if (e > 0) for (const sd of ['L', 'R']){
      const g = this.geom(sd); let n = (this.small ? 80 : 140) * e * dt; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
      const a0 = Math.atan2(g.ax[1], g.ax[0]);
      for (let i = 0; i < n; i++){
        const a = a0 + (gauss() * 5 + g.inw * 16) * Math.PI / 180, sp = 525 + Math.random() * 225;
        this.P.push({ x:g.nz[0] + gauss() * 2, y:g.nz[1], vx:Math.cos(a) * sp, vy:Math.sin(a) * sp, age:0, life:2 + Math.random(), x0:g.nz[0], y0:g.nz[1], k:Math.random() * 3 | 0, rot:Math.random() * 6.28 });
      }
    }
    for (const p of this.P){
      p.age += dt; const dr = Math.pow(p.age < 0.7 ? 0.955 : 0.97, dt * 30);
      p.vx *= dr; p.vy = p.vy * dr - 18 * dt + gauss() * 25 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
    this.P = this.P.filter(p => p.age < p.life);
  }
  draw(){
    const cv = this.cv, cx = this.cx, r = this.host.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; }
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, w, h);
    const s = Math.min(w / 750, h / 600), ox = (w - 750 * s) / 2, oy = (h - 600 * s) / 2;
    cx.setTransform(s, 0, 0, s, ox, oy); cx.save(); cx.beginPath(); cx.rect(0, 0, 750, 600); cx.clip();
    if (this.lift > 0) for (const sd of ['L', 'R']){                     // the launchers
      const g = this.geom(sd);
      cx.strokeStyle = 'rgb(40,40,45)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(g.px, g.py); cx.lineTo(g.px, 640); cx.stroke();
      cx.beginPath(); cx.moveTo(g.px - g.nr[0] * 13, g.py - g.nr[1] * 13); cx.lineTo(g.px + g.nr[0] * 13, g.py + g.nr[1] * 13);
      cx.lineTo(g.nz[0] + g.nr[0] * 15, g.nz[1] + g.nr[1] * 15); cx.lineTo(g.nz[0] - g.nr[0] * 15, g.nz[1] - g.nr[1] * 15); cx.closePath();
      cx.fillStyle = 'rgb(48,48,54)'; cx.fill(); cx.strokeStyle = 'rgb(125,72,50)'; cx.lineWidth = 1; cx.stroke();
    }
    for (const p of this.P){                                              // the smoke: thickest near the nozzle, thinning as it goes
      const dist = Math.min(1, Math.hypot(p.x - p.x0, p.y - p.y0) / 520);
      const a = (0.85 - 0.7 * Math.pow(dist, 0.8)) * Math.min(1, (p.life - p.age) / 1.0) * 0.32, rad = 9 + 66 * Math.pow(p.age, 0.65);
      if (a <= 0.01) continue;
      cx.globalAlpha = Math.min(1, a); cx.drawImage(this.sprites[p.k], p.x - rad * 1.4, p.y - rad * 1.4, rad * 2.8, rad * 2.8);
    }
    const e = this.lowering ? 0 : this.env();
    if (e > 0) for (const sd of ['L', 'R']){                             // the blast: a bright, dense jet right out of the nozzle
      const g = this.geom(sd), ln = (170 + 25 * Math.sin(this.t * 31)) * e;
      for (let j = 0; j < 12; j++){ const u = j / 11, x = g.nz[0] + g.ax[0] * u * ln, y = g.nz[1] + g.ax[1] * u * ln, rad = 4 + 22 * u;
        cx.globalAlpha = 0.6 * e * (1 - 0.6 * u); cx.drawImage(this.sprites[j % 3], x - rad * 1.5, y - rad * 1.5, rad * 3, rad * 3); }
    }
    cx.globalAlpha = 1; cx.restore();
  }
}
class ClipDeck {
  constructor(host, hd){
    this.host = host; this.hd = hd; this.bag = []; this.state = 'stopped';
    host.insertAdjacentHTML('beforeend', '<video class="cd" muted playsinline preload="auto"></video><video class="cd" muted playsinline preload="auto"></video>');
    this.v = [...host.querySelectorAll('video.cd')]; this.cur = 0;
    this.v.forEach((v, i) => v.addEventListener('ended', () => { if (i === this.cur) this.advance(); }));
    Tempo.on(r => this.v.forEach(v => { if (v.dataset.clip !== 'idle' && v.dataset.amb !== '1') v.playbackRate = r; }));
    this.v[1].style.visibility = 'hidden';
    this.fx = window.__COLLECTION_DARK ? new DJFlames(host) : null; this.vfx = ['', ''];
    this.lz = window.__COLLECTION_DARK ? new DJLasers(host) : null;
    this.sp = new DJSparkles(host, this);
    this.sm = window.__COLLECTION_DARK ? new DJSmoke(host) : null;
  }
  // Three things are shuffled separately: which routine comes next, whether the deck's lines swirl with colour,
  // and (black site only) whether the disco ball drops in. The ball stays for two routines: 'din' brings it in, 'dout' takes it away.
  url(c){ return BASE + 'media/clips2/' + c.n + '_' + (window.__COLLECTION_DARK ? 'dark' : 'light') + '_' + c.v + (this.hd ? '_hd' : '') + '.mp4?v=1'; }
  pick(){
    if (DJMode.ambient()){
      if (!this.abag || !this.abag.length){ this.abag = DJ_AMB_CLIPS.slice(); for (let i = this.abag.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [this.abag[i], this.abag[j]] = [this.abag[j], this.abag[i]]; } }
      const n = this.abag.pop();
      this.discoNext = false; this.flameNext = false; this.smokeNext = false;   // no disco ball, flamethrowers or smoke in ambient mode
      let l = '', k = '';
      if (this.laserNext){ l = 'lout'; this.laserNext = false; this.laserWait = 2; }
      else if (this.lz && !(this.laserWait > 0) && Math.random() < DJ_LASER_CHANCE){ l = 'lin'; this.laserNext = true; }
      else if (this.laserWait > 0) this.laserWait--;
      if (this.sparkNext){ k = 'kout'; this.sparkNext = false; this.sparkWait = 2; }
      else if (!(this.sparkWait > 0) && Math.random() < DJ_SPARKLE_CHANCE){ k = 'kin'; this.sparkNext = true; }
      else if (this.sparkWait > 0) this.sparkWait--;
      const v = window.__COLLECTION_DARK && Math.random() < DJ_PSYCH_CHANCE ? 'psych' : 'plain';   // black site: sometimes the colour waves
      return { n, v, f:'', l, k, amb:true };
    }
    if (!this.bag.length){ this.bag = DJ_CLIPS.slice(); for (let i = this.bag.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]; } }
    const n = this.bag.pop();
    let d = '';
    if (this.discoNext){ d = 'dout'; this.discoNext = false; this.discoWait = 2; }            // the ball leaves at the end of the second routine
    else if (window.__COLLECTION_DARK && !(this.discoWait > 0) && Math.random() < DJ_DISCO_CHANCE){ d = 'din'; this.discoNext = true; }
    else if (this.discoWait > 0) this.discoWait--;
    let f = '';                                                 // flamethrowers: decided on their own, also two routines long
    if (this.flameNext){ f = 'fout'; this.flameNext = false; this.flameWait = 2; }
    else if (this.fx && !(this.flameWait > 0) && !this.smokeNext && Math.random() < DJ_FLAME_CHANCE){ f = 'fin'; this.flameNext = true; }
    else if (this.flameWait > 0) this.flameWait--;
    // smoke cannons: half as often as the flamethrowers, and never with them (nor straight after them, while their smoke clears)
    let m = '';
    if (this.smokeNext){ m = 'mout'; this.smokeNext = false; this.smokeWait = 2; this.flameWait = Math.max(this.flameWait || 0, 1); }
    else if (this.sm && !f && !this.flameNext && !(this.smokeWait > 0) && Math.random() < DJ_SMOKE_CHANCE){ m = 'min'; this.smokeNext = true; }
    else if (this.smokeWait > 0) this.smokeWait--;
    if (f === 'fout') this.smokeWait = Math.max(this.smokeWait || 0, 1);
    let l = '';                                                 // lasers: their own coin toss, also two routines long
    if (this.laserNext){ l = 'lout'; this.laserNext = false; this.laserWait = 2; }
    else if (this.lz && !(this.laserWait > 0) && Math.random() < DJ_LASER_CHANCE){ l = 'lin'; this.laserNext = true; }
    else if (this.laserWait > 0) this.laserWait--;
    let k = '';                                                 // sparkle rain: its own coin toss, two routines long
    if (this.sparkNext){ k = 'kout'; this.sparkNext = false; this.sparkWait = 2; }
    else if (!(this.sparkWait > 0) && Math.random() < DJ_SPARKLE_CHANCE){ k = 'kin'; this.sparkNext = true; }
    else if (this.sparkWait > 0) this.sparkWait--;
    const sw = Math.random() < DJ_SWIRL_CHANCE ? 'swirl' : '';
    return { n, v: (d + sw) || 'plain', f, l, k, m };
  }
  load(v, c){
    if (typeof c === 'string') c = { n:c, v:'plain' };
    const key = c.n + '/' + c.v;
    if (v.dataset.key === key && v.src) { v.dataset.fx = c.f || ''; v.dataset.lz = c.l || ''; v.dataset.sp = c.k || ''; v.dataset.amb = c.amb ? '1' : ''; v.dataset.sm = c.m || ''; v.currentTime = 0; return; }
    v.dataset.fx = c.f || ''; v.dataset.lz = c.l || ''; v.dataset.sp = c.k || ''; v.dataset.amb = c.amb ? '1' : ''; v.dataset.sm = c.m || '';
    v.dataset.key = key; v.dataset.clip = c.n; v.src = this.url(c); v.loop = c.n === 'idle'; v.load();
  }
  show(i){ this.cur = i; this.v[i].style.visibility = ''; this.v[1 - i].style.visibility = 'hidden'; }
  started(v){                                                 // a clip just began: start or wind down the flamethrowers
    if (this.fx){ if (v.dataset.fx === 'fin') this.fx.start(); else if (v.dataset.fx === 'fout') this.fx.finishWith(v); else this.fx.stopNow(); }
    const amb = v.dataset.amb === '1';
    if (this.lz){ if (v.dataset.lz === 'lin') this.lz.start(amb); else if (v.dataset.lz === 'lout') this.lz.finishWith(v); else this.lz.stopNow(); }
    if (this.sm){ if (v.dataset.sm === 'min') this.sm.start(); else if (v.dataset.sm === 'mout') this.sm.finishWith(v); else this.sm.stopNow(); }
    if (v.dataset.sp === 'kin') this.sp.start(amb); else if (v.dataset.sp === 'kout') this.sp.finishWith(v); else this.sp.stopNow();
  }
  go(v){ v.playbackRate = (v.dataset.clip === 'idle' || v.dataset.amb === '1') ? 1 : Tempo.rate(); const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  // music playing: dance through the shuffled clips
  dance(){
    if (this.state === 'dance') return;
    const from = this.state; this.state = 'dance';
    const v = this.v[this.cur];
    if (from === 'paused-dance' && v.dataset.clip && v.dataset.clip !== 'idle'){ this.go(v); if (this.fx) this.fx.resume(); if (this.lz) this.lz.resume(); if (this.sm) this.sm.resume(); this.sp.resume(); return; }   // carry on where he was
    this.load(v, this.pick()); this.go(v); this.started(v); this.preload();
  }
  preload(){ const nx = this.v[1 - this.cur]; this.load(nx, this.pick()); nx.pause(); }
  advance(){
    if (this.state !== 'dance') return;
    const nx = this.v[1 - this.cur];
    if ((nx.dataset.amb === '1') !== DJMode.ambient()) this.load(nx, this.pick());      // the song changed mode since this one was picked
    if (nx.readyState < 2){ nx.addEventListener('canplay', () => this.advance(), { once:true }); return; }   // not loaded yet: hold on the last frame (the rest pose)
    this.go(nx); this.show(1 - this.cur); this.started(nx);  // the next clip starts on the same pose the last one ended on
    this.preload();
  }
  // music paused: the idle clip
  idle(){
    if (this.state === 'idle') return;
    this.state = 'idle'; this.discoNext = false; this.flameNext = false; this.laserNext = false; this.sparkNext = false; this.smokeNext = false; if (this.fx) this.fx.stopNow(); if (this.lz) this.lz.stopNow(); if (this.sm) this.sm.stopNow(); this.sp.stopNow();                 // the music stopped: the lights go off and the ball goes with them
    const v = this.v[this.cur]; v.pause();
    const other = this.v[1 - this.cur];
    this.load(other, 'idle'); this.go(other); this.show(1 - this.cur);
  }
  // not on screen: hold still
  stop(){ if (this.state === 'stopped' || this.state === 'paused-dance') return; this.state = this.state === 'dance' ? 'paused-dance' : 'stopped'; this.v.forEach(v => v.pause()); if (this.fx) this.fx.pause(); if (this.lz) this.lz.pause(); if (this.sm) this.sm.pause(); this.sp.pause(); }
}
const Meter = (() => {
  const el = $('.player .meter'); if (!el) return {};
  const needle = el.querySelector('.m-needle');
  // ---- the octopus DJ stands in for the meter. The meter is kept (switched off) for later:
  // window.__METER_MODE = 'meter' shows only the meter, 'alternate' takes turns song by song (first song a coin toss), 'dj' (default) only the octopus.
  const MODE = window.__METER_MODE || 'dj';
  let dj = MODE === 'dj' || (MODE !== 'meter' && Math.random() < 0.5);
  let vid = null, djOn = false;
  let deck = null;
  const showDJ = () => {
    if (dj && DJ_CLIPS_ON && !deck){ el.classList.add('clips'); deck = new ClipDeck(el, false); vid = deck.v[0]; }
    if (dj && !vid){   // the loop is fetched the first time the octopus is needed
      const f = BASE + 'media/octopus_dj_' + (window.__COLLECTION_DARK ? 'dark' : 'light');   // the black version's build sets __COLLECTION_DARK
      el.insertAdjacentHTML('beforeend', `<video class="m-dj" muted loop playsinline preload="auto" poster="${f}.jpg?v=6" src="${f}.mp4?v=6"></video>`);
      vid = el.querySelector('.m-dj');
    }
    el.classList.toggle('dj', dj);
    if (!dj && vid && djOn){ vid.pause(); djOn = false; }
  };
  showDJ();
  // ---- a click on the little octopus opens him big in the middle of the screen (about the size of an enlarged cover);
  // a click on the big one puts him back. The music and the player's buttons carry on as normal while he's big.
  let stage = null, sdeck = null, big = false;
  const placeStage = () => {
    if (!stage) return;
    const pr = $('#player').getBoundingClientRect(), vh = innerHeight, vw = innerWidth;
    const room = Math.max(160, (pr.top > 0 ? pr.top : vh) - 32);              // the space above the player
    const h = Math.min(room, vh * .75, vw * .75 / 1.25), w = h * 1.25;
    Object.assign(stage.style, { width: w + 'px', height: h + 'px', left: (vw - w) / 2 + 'px', top: Math.max(12, (room + 32 - h) / 2) + 'px' });
  };
  const expand = () => {
    if (big || !deck) return;
    if (!stage){
      $('#player').insertAdjacentHTML('beforebegin', '<div class="dj-stage" role="button" tabindex="0" aria-label="Make the octopus DJ small again" hidden></div>');
      stage = $('#player').previousElementSibling; sdeck = new ClipDeck(stage, true);
      stage.addEventListener('click', shrink);
      stage.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape'){ e.preventDefault(); shrink(); } });
      addEventListener('resize', placeStage);
    }
    big = true; stage.hidden = false; placeStage(); el.classList.add('dj-out');
    stage.classList.remove('pop'); void stage.offsetWidth; stage.classList.add('pop');
    deck.stop();
  };
  const shrink = () => { if (!big) return; big = false; stage.hidden = true; el.classList.remove('dj-out'); sdeck.stop(); };
  el.addEventListener('click', () => { if (dj && deck) expand(); });
  const djSync = on => {
    if (deck){ const vis = dj && $('.player') && !$('#player').hidden && !$('#player').classList.contains('big');
      if (big && !vis) shrink();
      if (big){ deck.stop(); if (on) sdeck.dance(); else sdeck.idle(); return; }
      if (!vis) deck.stop(); else if (on) deck.dance(); else deck.idle(); return; }
    on = on && dj; if (!vid || on === djOn) return; djOn = on; if (on){ const pr = vid.play(); if (pr && pr.catch) pr.catch(() => { djOn = false; }); } else vid.pause(); };
  const CX = 100, CY = -74.19, SPAN = 25;   // pivot above the face (the centre of the curved scale); the needle hangs down and swings across it
  const at = (deg, r) => [CX + r * Math.sin(deg * Math.PI / 180), CY + r * Math.cos(deg * Math.PI / 180)];
  let pos = 0, vel = 0, target = 0, nextBeat = 0, beatGap = 500, last = 0, resting = false, restFrom = 0;
  const playing = () => { const w = STAGE(); return w && w.classList.contains('sp-live') && !w.classList.contains('sp-paused') && !$('#player').hidden; };
  function frame(t){
    const dt = Math.min(50, t - (last || t)); last = t;
    // after a song change: fall to 0, stay there 1 second, then pick up the beat again
    if (resting){
      if (!restFrom && pos < .02 && Math.abs(vel) < .0005) restFrom = t;
      if (restFrom && t - restFrom >= 1000){ resting = false; restFrom = 0; nextBeat = t; }
    }
    djSync(playing());
    if (resting) target += (0 - target) * dt / 120;
    else if (playing()){
      if (t >= nextBeat){
        target = .55 + Math.random() * .4;                         // a beat kicks the needle up
        beatGap = Math.max(380, Math.min(640, beatGap + (Math.random() - .5) * 60));
        nextBeat = t + beatGap * (Math.random() < .15 ? .5 : 1);   // now and then an off-beat
      } else target += ((.38 + Math.random() * .08) - target) * dt / 260;   // falls back between beats
    } else target += (0 - target) * dt / 300;
    // a real meter's needle has weight: it overshoots a little and settles
    vel += (target - pos) * dt * .00055; vel *= Math.pow(.86, dt / 16); pos += vel * dt;
    pos = Math.max(-.02, Math.min(1.04, pos));
    const [x, y] = at(-SPAN + pos * SPAN * 2, 138), [x0, y0] = at(-SPAN + pos * SPAN * 2, 76);
    needle.setAttribute('x1', x0.toFixed(2)); needle.setAttribute('y1', y0.toFixed(2));
    needle.setAttribute('x2', x.toFixed(2)); needle.setAttribute('y2', y.toFixed(2));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return { skip(){ resting = true; restFrom = 0; if (MODE !== 'dj' && MODE !== 'meter'){ dj = !dj; showDJ(); } } };   // a new song: switch meter <-> octopus
})();
// ---- the octopus DJ in the bigger player. Three steps, one click each:
//   'small' (each time the big player opens): centred in the space between the song details and Spotify's player, as big as fits
//   'large': fills the space right of the cover and above Spotify's player; the song details step aside while he's there
//   'off':   gone, the song details are back; a click on his small spot brings him back small
// A page can turn him off with window.__BIG_DJ = false.
const BigDJ = (() => {
  if (window.__BIG_DJ === false) return {};
  const P = $('#player'); if (!P) return {};
  const MAXH = 150, MINH = 56, RATIO = DJ_CLIPS_ON ? 750 / 600 : 810 / 600;
  let box = null, vid = null, mode = 'small', wasBig = false, deck = null;
  const NEXT = { small:'large', large:'off', off:'small' };
  const make = () => {
    if (box) return;
    const f = BASE + 'media/octopus_dj_' + (window.__COLLECTION_DARK ? 'dark' : 'light') + '_hd';   // the sharp version: he can be big here
    if (DJ_CLIPS_ON){
      P.insertAdjacentHTML('beforeend', `<div class="big-dj clips" role="button" tabindex="0"></div>`);
      box = P.querySelector('.big-dj'); deck = new ClipDeck(box, true); vid = deck.v[0];
    } else {
      P.insertAdjacentHTML('beforeend', `<div class="big-dj" role="button" tabindex="0"><video muted loop playsinline preload="auto" poster="${f}.jpg?v=1" src="${f}.mp4?v=1"></video></div>`);
      box = P.querySelector('.big-dj'); vid = box.querySelector('video');
    }
    const step = () => { mode = NEXT[mode]; place(); };
    box.addEventListener('click', e => { e.stopPropagation(); step(); });
    box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); step(); } });
  };
  const vis = e => e && !e.hidden && e.offsetParent !== null && e.getBoundingClientRect().height > 0;
  const put = (pr, l, t, w, h) => {
    const st = { left:Math.round(l - pr.left) + 'px', top:Math.round(t - pr.top) + 'px', width:Math.round(w) + 'px', height:Math.round(h) + 'px' };
    for (const k in st) if (box.style[k] !== st[k]) box.style[k] = st[k];
  };
  function place(){
    const big = P.classList.contains('big');
    if (big && !wasBig) mode = 'small';                   // each time the big player opens, he starts small
    wasBig = big;
    if (!big){ if (box){ box.hidden = true; deck ? deck.stop() : vid.pause(); } P.classList.remove('dj-large'); return; }
    make();
    P.classList.toggle('dj-large', mode === 'large');
    const pr = P.getBoundingClientRect(), info = $('.big-info').getBoundingClientRect();   // still laid out while hidden, so it measures the same
    const below = ['#embedWrap', '#playerMsg', '#resumeBtn', '#prevSong'].map(q => $(q)).filter(vis).map(e => e.getBoundingClientRect().top);
    const bottom = below.length ? Math.min(...below) : pr.bottom - 120;
    box.hidden = false;
    box.classList.toggle('off', mode === 'off');
    box.classList.toggle('large', mode === 'large');
    box.title = mode === 'small' ? 'Make the DJ bigger' : mode === 'large' ? 'Hide the DJ' : 'Show the DJ';
    box.setAttribute('aria-label', box.title);
    if (mode === 'large'){
      // the whole space right of the cover, above Spotify's player, keeping clear of the close button
      const L = info.left, R = pr.right - 64, T = pr.top + 28, B = bottom - 14;
      let w = R - L, h = w / RATIO;
      if (h > B - T){ h = B - T; w = h * RATIO; }
      put(pr, L + (R - L - w) / 2, T + (B - T - h) / 2, w, h);
    } else {
      const gap = bottom - info.bottom - 24;               // 12px clear above and below
      const h = Math.min(MAXH, gap);
      if (h < MINH){ box.hidden = true; deck ? deck.stop() : vid.pause(); return; }
      const w = h * RATIO;
      const col = ['#embedWrap', '#playerMsg', '#resumeBtn'].map(q => $(q)).find(vis);   // centred over Spotify's player
      const cr = col ? col.getBoundingClientRect() : info;
      put(pr, (cr.left + cr.right) / 2 - w / 2, info.bottom + 12 + (gap - h) / 2, w, h);
    }
    sync();
  }
  const playing = () => { const w = STAGE(); return w && w.classList.contains('sp-live') && !w.classList.contains('sp-paused'); };
  function sync(){
    if (!vid) return;
    const shown = mode !== 'off' && !box.hidden && P.classList.contains('big');
    if (deck){ if (!shown) deck.stop(); else if (playing()) deck.dance(); else deck.idle(); return; }
    const go = shown && playing();
    if (go && vid.paused){ const pr = vid.play(); if (pr && pr.catch) pr.catch(() => {}); }
    else if (!go && !vid.paused) vid.pause();
  }
  new MutationObserver(() => requestAnimationFrame(place)).observe(P, { attributes:true, attributeFilter:['class'], childList:true, subtree:true, characterData:true });
  window.addEventListener('resize', () => requestAnimationFrame(place));
  setInterval(() => { if (P.classList.contains('big')) place(); }, 500);   // keep clear of anything that loads late (fonts, Spotify's player); follow play / pause
  return { place };
})();
// ---- big cover view ----

// ---- Look Inside: the album's other artwork (back, labels, inner sleeves, booklet) from Discogs ----
// Nothing is fetched until the ALBUM ART sign is pressed. On unless a page sets window.__LOOK_INSIDE otherwise:
// { caa:true } the Cover Art Archive (default) · { relay:'https://…' } Discogs through a relay · { demo:{…} } stand-ins.
const LookInside = (() => {
  const CFG = window.__LOOK_INSIDE || { caa:true };   // live: the Cover Art Archive (a page may set Discogs via a relay instead)
  const on = () => !!(CFG && (CFG.relay || CFG.demo || CFG.caa));
  const caaMode = () => !!(CFG && CFG.caa && !CFG.relay && !CFG.demo);
  const relId = url => { const m = /\/release\/(\d+)/.exec(url || ''); return m ? m[1] : ''; };
  const releases = a => { if (caaMode()) return [{ id:'caa:' + a.id, url:'', name:'' }];
    const out = [], seen = new Set();
    (a.versions && a.versions.length ? a.versions : [a]).forEach(v => { const id = relId(v.discogs); if (!id || seen.has(id)) return; seen.add(id);
      out.push({ id, url:v.discogs, name:[v.label, v.catno].filter(Boolean).join(' ') || 'This copy',
        note:v.edition === 'Reissue' && v.reissue ? `${v.reissue} reissue` : v.edition === 'Original' ? 'Original pressing' : (v.color || v.vinylColor || '') }); });
    return out; };
  const okUrl = u => typeof u === 'string' && (/^https:\/\/i\.discogs\.com\//.test(u) || !!(CFG && CFG.demo && /^data:image\/svg\+xml,/.test(u)));

  // ==== CAA-LOOKUP-START: the Cover Art Archive (MusicBrainz) — free, no key; matched by artist and title ====
  // Picks the edition of the album in the same format (vinyl or CD) with the most pictures, nearest in year to this copy.
  // MusicBrainz allows one request a second, so its requests wait their turn.
  const CAA = (() => {
    const tmo = ms => (AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined);
    const pause = ms => new Promise(r => setTimeout(r, ms));
    let line = Promise.resolve(), last = 0;
    // MusicBrainz often answers "busy" (503) to websites when it's under load, even at one request a second, so keep trying
    // for up to about 45 seconds, and remember every answer on this device so the next visit needs no MusicBrainz at all.
    const ask = async path => {
      const t0 = Date.now();
      for (let k = 0; Date.now() - t0 < 45000; k++){
        const w = last + 1100 - Date.now(); if (w > 0) await pause(w);
        last = Date.now();
        let r; try { r = await fetch('https://musicbrainz.org/ws/2/' + path + '&fmt=json', { signal:tmo(15000) }); } catch (e) { await pause(1500); continue; }
        if (r.status === 503 || r.status === 429){ CAA.busy && CAA.busy(k + 1); await pause(Math.min(4000, 900 + 500 * k) + Math.random() * 600); continue; }
        if (!r.ok) throw new Error('MusicBrainz ' + r.status);
        return r.json();
      }
      throw new Error('MusicBrainz is busy');
    };
    const mb = path => { const run = line.then(() => ask(path)); line = run.catch(() => {}); return run; };
    const q = t => String(t || '').replace(/[\\"]/g, ' ').replace(/\s+/g, ' ').trim();
    const bare = t => q(t).replace(/\s*[\(\[][^\)\]]*(remaster|deluxe|edition|anniversary|expanded|mono|stereo|reissue|version|bonus)[^\)\]]*[\)\]]/ig, '').trim();
    async function group(title, artist){
      const tries = [...new Set([q(title), bare(title)])].filter(Boolean);
      for (const t of tries){
        const g = await mb(`release-group?limit=5&query=${encodeURIComponent(`releasegroup:"${t}" AND artist:"${q(artist)}"`)}`);
        const hit = (g['release-groups'] || []).find(x => x.score >= 90); if (hit) return hit.id;
      }
      const r = await mb(`release?limit=5&query=${encodeURIComponent(`release:"${tries[0]}" AND artist:"${q(artist)}"`)}`);
      const hit = (r.releases || []).find(x => x.score >= 90 && x['release-group']); return hit ? hit['release-group'].id : '';
    }
    const PLACE = { GB:'UK', XE:'European', XW:'worldwide', US:'US', DE:'German', JP:'Japanese', FR:'French', CA:'Canadian', NL:'Dutch', IT:'Italian', AU:'Australian', ES:'Spanish', SE:'Swedish', BR:'Brazilian' };
    function edition(r, vinyl){
      const fm = (r.media || []).map(m => m.format || '').find(Boolean) || (vinyl ? 'vinyl' : 'CD');
      const kind = /vinyl/i.test(fm) ? 'vinyl' : /CD/.test(fm) ? 'CD' : fm.toLowerCase();
      const li = (r['label-info'] || []).find(x => x.label) || {};
      const lab = [li.label && li.label.name, li['catalog-number']].filter(x => x && !/^\[none\]$/i.test(x)).join(' ');
      return [(r.date || '').slice(0, 4), PLACE[r.country] || r.country || '', kind, 'edition'].filter(Boolean).join(' ') + (lab ? ` (${lab})` : '');
    }
    async function pick(rg, vinyl, year){
      const b = await mb(`release?release-group=${rg}&inc=media+labels&limit=100`);
      const want = x => (x.media || []).some(m => vinyl ? /vinyl/i.test(m.format || '') : /CD/.test(m.format || ''));
      const rank = x => { const c = x['cover-art-archive'] || {}, y = parseInt((x.date || '').slice(0, 4)) || 0;
        return [want(x) ? 1 : 0, c.count || 0, c.back ? 1 : 0, -(year && y ? Math.abs(year - y) : 50)]; };
      const cmp = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return b[i] - a[i]; return 0; };
      const withArt = (b.releases || []).filter(x => (x['cover-art-archive'] || {}).count > 0);
      return withArt.map(x => [x, rank(x)]).sort((p, r) => cmp(p[1], r[1])).map(p => p[0])[0] || null;
    }
    const NAMES = { Front:'Front Cover', Back:'Back Cover', Booklet:'Booklet', Liner:'Inner Sleeve', Tray:'Tray', Obi:'Obi', Spine:'Spine', Track:'Track', Sticker:'Sticker', Poster:'Poster', Watermark:'Watermark', 'Matrix/Runout':'Matrix / Runout', 'Raw/Unedited':'Unedited Scan', Top:'Top', Bottom:'Bottom', Panel:'Panel', Other:'Other' };
    const https = u => typeof u === 'string' ? u.replace(/^http:\/\//, 'https://') : '';
    // Which edition to show for each album is looked up ahead of time by a GitHub job (weekly/album_art.py), which saves it
    // in album_art_editions.json; then the site goes straight to the Cover Art Archive. Albums the job hasn't reached yet
    // (just added) fall back to searching MusicBrainz from the browser, as before.
    let EDS = null;
    const editions = () => EDS || (EDS = fetch(BASE + 'album_art_editions.json?d=' + new Date().toISOString().slice(0, 10), { signal:tmo(8000) })
      .then(r => r.ok ? r.json() : {}).catch(() => ({})));
    async function find(a, vinyl){
      const E = await editions(), pre = E[a.id];
      if (pre && pre.r) return fromCAA({ id:pre.r }, vinyl, pre.ed);
      if (pre && !pre.r && pre.at && Date.now() - Date.parse(pre.at) < 30 * 864e5) return pre.g ? { images:[], found:true, group:pre.g } : { images:[], found:false };
      // which MusicBrainz edition to show is remembered on this device for six months: after the first visit only the
      // Cover Art Archive is asked, and it's quick and reliable
      const pk = 'caaPick:' + [a.artist, a.title, vinyl ? 'v' : 'c'].join('|');
      let r = null;
      try { const v = JSON.parse(localStorage.getItem(pk) || 'null'); if (v && Date.now() - v.at < 180 * 864e5) r = v.r; } catch (e) {}
      if (!r){
        const rg = await group(a.title, a.artist); if (!rg) return { images:[], found:false };
        const full = await pick(rg, vinyl, parseInt(a.reissue || a.year) || 0);
        if (!full) return { images:[], found:true, group:rg };
        r = { id:full.id, date:full.date, country:full.country, media:(full.media || []).map(m => ({ format:m.format })), 'label-info':(full['label-info'] || []).slice(0, 1) };
        try { localStorage.setItem(pk, JSON.stringify({ at:Date.now(), r })); } catch (e) {}
      }
      return fromCAA(r, vinyl, edition(r, vinyl));
    }
    async function fromCAA(r, vinyl, ed){
      let c = null;
      for (let k = 0; k < 3 && !(c && c.ok); k++){ try { c = await fetch('https://coverartarchive.org/release/' + r.id, { signal:tmo(15000) }); } catch (e) { c = null; } if (!(c && c.ok)) await pause(1200); }
      if (!c || !c.ok) throw new Error('Cover Art Archive ' + (c ? c.status : 'unreachable'));
      const j = await c.json();
      const order = x => x.front ? 0 : x.back ? 1 : 2;
      const imgs = (j.images || []).slice().sort((x, y) => order(x) - order(y)).map(x => {
        const t = (x.types || []).map(k => k === 'Medium' ? (vinyl ? 'Label' : 'Disc') : NAMES[k] || k);
        const th = x.thumbnails || {};
        return { uri:https(th['1200'] || th.large || x.image), thumb:https(th['500'] || th.large || x.image),
          title:[t.join(' + ') || 'Image', (x.comment || '').trim()].filter(Boolean).join(' · ').slice(0, 60) };
      }).filter(x => /^https:\/\/([a-z0-9-]+\.)*(coverartarchive|archive)\.org\//.test(x.uri));
      return { images:imgs, found:true, edition:ed, link:'https://musicbrainz.org/release/' + r.id };
    }
    return { find, busy:null };
  })();
  // ==== CAA-LOOKUP-END ====
  const cache = new Map();
  async function load(id){
    const c = cache.get(id); if (c && Date.now() - c.at < 3600e3) return c.data;
    if (id.startsWith('caa:')){   // remembered on this device for two weeks, so a second visit skips the slow lookup
      // (when nothing was found, it looks again after two days)
      const key = 'albumArt:' + id.slice(4); let data = null;
      try { const v = JSON.parse(localStorage.getItem(key) || 'null'); if (v && v.data && Array.isArray(v.data.images) && Date.now() - v.at < (v.data.images.length > 1 ? 14 : 2) * 864e5) data = v.data; } catch (e) {}
      if (!data){ data = await CAA.find(S.album, hasVinyl(S.album)); try { localStorage.setItem(key, JSON.stringify({ at:Date.now(), data })); } catch (e) {} }
      data.source = 'caa'; cache.set(id, { at:Date.now(), data }); return data;
    }
    const raw = CFG.demo ? await demo(id) : await fetch(CFG.relay.replace(/\/$/, '') + '/release/' + id, { signal:AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined }).then(r => { if (!r.ok) throw new Error('relay ' + r.status); return r.json(); });
    const list = (raw.images || []).filter(x => okUrl(x.uri));
    const data = { source:'discogs', images:list.map((x, i) => ({ uri:x.uri, w:+x.width || 0, h:+x.height || 0,
      title:typeof x.title === 'string' && x.title ? x.title : x.type === 'primary' ? 'Front Cover' : `Image ${i + 1}` })) };
    cache.set(id, { at:Date.now(), data }); return data;
  }
  // ---- stand-in pictures for the test page ----
  const KINDS = [['Back cover',1,1],['Label · Side A',1,1,1],['Label · Side B',1,1,1],['Inner sleeve · front',1,1],['Inner sleeve · back',1,1],['Gatefold · inside',2,1],['Booklet · page 1',3,4],['Booklet · page 2',3,4],['Disc',1,1,1],['Spine',1,4],['Hype sticker',4,3],['Obi strip',1,3],['Matrix / runout',4,3]];
  const svg = (t, w, h, round, n) => { const W = 600, H = Math.round(600 * h / w);
    const shape = round ? `<rect width="${W}" height="${H}" fill="#1b1b1e"/><circle cx="${W/2}" cy="${H/2}" r="${W*0.42}" fill="#3a3530" stroke="#6a5f55" stroke-width="3"/><circle cx="${W/2}" cy="${H/2}" r="10" fill="#1b1b1e"/>`
      : `<rect width="${W}" height="${H}" fill="#2b2a2e"/><rect x="14" y="14" width="${W-28}" height="${H-28}" fill="none" stroke="#5c5850" stroke-width="2" stroke-dasharray="10 8"/>`;
    const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${shape}<text x="50%" y="${round ? H/2 - 70 : H/2 - 6}" text-anchor="middle" font-family="sans-serif" font-size="34" font-weight="700" fill="#efe9df">${t}</text><text x="50%" y="${round ? H/2 - 30 : H/2 + 34}" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#a59d92">stand-in image ${n}</text></svg>`;
    return { uri:'data:image/svg+xml,' + encodeURIComponent(s), width:W, height:H }; };
  const tries = {};
  function demo(id){
    const D = CFG.demo || {}; tries[id] = (tries[id] || 0) + 1;
    return new Promise((res, rej) => setTimeout(() => {
      if ((D.fail || []).includes(id) && tries[id] === 1) return rej(new Error('demo: no connection'));
      const n = D.counts && id in D.counts ? D.counts[id] : 3 + (+id % 10);
      const list = []; if (n > 0) list.push({ type:'primary', ...svg('Front cover', 1, 1, 0, 1) });
      for (let i = 1; i < n; i++){ const k = KINDS[(i - 1) % KINDS.length]; list.push({ type:'secondary', title:D.titles ? k[0] : '', ...svg(k[0], k[1], k[2], k[3], i + 1) }); }
      res({ images:list });
    }, D.delay || 800));
  }
  // ---- page parts ----
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="12" height="15" rx="1"/><path d="M15 7.5a6 6 0 0 1 0 10"/><circle cx="15" cy="12.5" r="1.3"/><path d="M6 9h6M6 12h4"/></svg>';
  const button = a => on() && releases(a).length ? `<span class="play-f art-f"><button class="neon orange art li-btn" type="button" aria-expanded="false" aria-controls="lookInside" aria-label="Album art"><span class="lit"><span class="w2"><span class="w">ALBUM</span><span class="w">ART</span></span></span></button><span class="label shuf-count li-sub">${caaMode() ? 'Look inside' : 'From Discogs'}</span></span>` : '';
  const section = a => on() && releases(a).length ? `<section class="li" id="lookInside" hidden data-album="${esc(a.id)}"></section>` : '';
  const S = { album:null, rel:0, data:null };
  function draw(state, err){
    const sec = $('#lookInside'); if (!sec) return;
    const a = S.album, rels = releases(a), r = rels[S.rel];
    const tabs = rels.length > 1 ? `<div class="li-tabs" role="group" aria-label="Copies">${rels.map((x, i) => `<button class="li-tab" type="button" data-rel="${i}" aria-pressed="${i === S.rel}">${esc(x.name)}${x.note ? `<small>${esc(x.note)}</small>` : ''}</button>`).join('')}</div>` : '';
    let body;
    const viaCAA = caaMode();
    if (viaCAA) CAA.busy = n => { const el = $('.li-count'); if (el && n >= 2) el.textContent = 'MusicBrainz is busy right now. Still trying…'; };
    if (state === 'loading') body = `<p class="li-count">${viaCAA ? 'Looking up artwork… (this takes a few seconds)' : 'Fetching artwork from Discogs…'}</p><div class="li-grid">${'<figure class="li-fig"><div class="li-tile sk"></div><figcaption>&nbsp;</figcaption></figure>'.repeat(4)}</div>`;
    else if (state === 'error') body = `<p class="li-msg">Couldn't reach ${viaCAA ? 'the Cover Art Archive' : 'Discogs'} just now.<button class="li-retry" type="button">Try again</button></p>`;
    else { const imgs = S.data.images;
      body = imgs.length <= 1
        ? `<p class="li-msg">${viaCAA
            ? (imgs.length ? 'The Cover Art Archive only has the front cover for this album so far.' : S.data.found ? 'The Cover Art Archive has no pictures of this album yet.' : 'Couldn\'t find this album in the Cover Art Archive.')
            : (imgs.length ? 'Discogs only has the front cover for this pressing so far.' : 'Discogs has no pictures of this pressing yet.')}</p>`
        : `<p class="li-count">${imgs.length} images${viaCAA && S.data.edition ? ` · from the ${esc(S.data.edition)}` : ` of this ${hasVinyl(a) ? 'pressing' : 'release'}`}</p><div class="li-grid">${imgs.map((x, i) => `<figure class="li-fig"><button class="li-tile" type="button" data-i="${i}" aria-label="${esc(x.title)} (${i + 1} of ${imgs.length})"><img src="${esc(x.thumb || x.uri)}" alt="" loading="lazy"></button><figcaption>${esc(x.title)}</figcaption></figure>`).join('')}</div>`; }
    sec.innerHTML = `<div class="li-head"><div><div class="label">Look inside</div><h3>Album artwork</h3></div>${tabs}</div>${body}
      <p class="li-credit">${viaCAA
        ? `Pictures from the <a href="https://coverartarchive.org/" target="_blank" rel="noopener">Cover Art Archive</a>${S.data && S.data.link ? ` (<a href="${esc(S.data.link)}" target="_blank" rel="noopener">this edition on MusicBrainz</a>)` : ''}, added by its contributors · may differ from this copy's pressing`
        : `Data provided by <a href="${esc(r.url)}" target="_blank" rel="noopener">Discogs</a> · pictures by Discogs contributors · The Collection isn't affiliated with Discogs.`}</p>`;
  }
  async function show(i){
    S.rel = i; S.data = null; const rels = releases(S.album), id = rels[i].id;
    if (!cache.has(id)) draw('loading');
    try { S.data = await load(id); if (S.rel === i && $('#lookInside')) draw('done'); }
    catch (e) { if (S.rel === i) draw('error', e); }
  }
  // the full-size viewer goes on the page itself, above the mrjonessf.com header, like the big cover
  function view(start){
    const imgs = S.data.images; let i = start;
    const z = document.createElement('div'); z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', 'Album artwork'); z.tabIndex = -1;
    Object.assign(z.style, { position:'fixed', inset:'0', zIndex:'2147483000', display:'grid', placeItems:'center', background:'rgba(10,10,10,.92)', WebkitBackdropFilter:'blur(4px)', backdropFilter:'blur(4px)', outline:'none', touchAction:'none' });
    const img = document.createElement('img'); Object.assign(img.style, { maxWidth:'min(88vw,1100px)', maxHeight:'80vh', objectFit:'contain', boxShadow:'0 20px 60px rgba(0,0,0,.6)', display:'block', userSelect:'none' });
    const cap = document.createElement('div'); Object.assign(cap.style, { position:'absolute', left:'0', right:'0', bottom:'max(14px,3vh)', textAlign:'center', color:'#ddd', font:'400 13px/1.4 Poppins, system-ui, sans-serif', letterSpacing:'.04em' });
    const btn = (txt, css, label) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', label);
      Object.assign(b.style, { all:'unset', position:'absolute', cursor:'pointer', color:'#f3f0ea', font:'300 44px/1 system-ui, sans-serif', padding:'10px 16px', textShadow:'0 0 8px #000', ...css }); return b; };
    const prev = btn('‹', { left:'max(8px,2vw)', top:'50%', transform:'translateY(-50%)' }, 'Previous image'),
          next = btn('›', { right:'max(8px,2vw)', top:'50%', transform:'translateY(-50%)' }, 'Next image'),
          x = btn('×', { right:'max(10px,2vw)', top:'max(10px,2vh)', fontSize:'36px' }, 'Close');
    const set = k => { i = (k + imgs.length) % imgs.length; img.src = imgs[i].uri; img.alt = `Album artwork, image ${i + 1} of ${imgs.length}`;
      cap.textContent = `${S.album.artist} · ${S.album.title}  —  ${imgs[i].title}  ·  ${i + 1} of ${imgs.length}`;
      [i + 1, i - 1].forEach(n => { const p = new Image(); p.src = imgs[(n + imgs.length) % imgs.length].uri; }); };
    const html = document.documentElement, was = html.style.overflow; html.style.overflow = 'hidden';
    const close = () => { z.remove(); html.style.overflow = was; document.removeEventListener('keydown', key, true); };
    const key = ev => { if (ev.key === 'Escape'){ ev.preventDefault(); close(); } else if (ev.key === 'ArrowRight'){ ev.preventDefault(); set(i + 1); } else if (ev.key === 'ArrowLeft'){ ev.preventDefault(); set(i - 1); } };
    prev.onclick = ev => { ev.stopPropagation(); set(i - 1); }; next.onclick = ev => { ev.stopPropagation(); set(i + 1); }; x.onclick = ev => { ev.stopPropagation(); close(); };
    z.addEventListener('click', ev => { if (ev.target === z) close(); });
    let tx = null; z.addEventListener('touchstart', ev => { tx = ev.touches[0].clientX; }, { passive:true });
    z.addEventListener('touchend', ev => { if (tx == null) return; const dx = ev.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 40) set(i + (dx < 0 ? 1 : -1)); });
    z.addEventListener('wheel', ev => ev.preventDefault(), { passive:false });
    if (imgs.length < 2){ prev.hidden = next.hidden = true; }
    z.append(img, cap, prev, next, x); set(i); document.addEventListener('keydown', key, true); document.body.appendChild(z); z.focus();
    try { z.animate([{ opacity:0 }, { opacity:1 }], { duration:200 }); } catch (e) {}
  }
  ROOT.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('.li-btn, .li-tab, .li-retry, .li-tile:not(.sk)'); if (!t) return;
    const sec = $('#lookInside'); if (!sec) return;
    if (t.classList.contains('li-btn')){
      const a = ALBUMS.find(x => x.id === sec.dataset.album); if (!a) return;
      const open = sec.hidden; sec.hidden = !open; t.setAttribute('aria-expanded', open);
      const sub = t.parentNode.querySelector('.li-sub'); if (sub) sub.textContent = open ? 'Hide artwork' : caaMode() ? 'Look inside' : 'From Discogs';
      if (open){ if (S.album !== a){ S.album = a; show(0); } else if (!sec.firstChild) show(S.rel); sec.scrollIntoView({ behavior:'instant', block:'start' }); window.scrollBy({ top:-80, behavior:'instant' }); }
    } else if (t.classList.contains('li-tab')) show(+t.dataset.rel);
    else if (t.classList.contains('li-retry')) show(S.rel);
    else if (S.data) view(+t.dataset.i);
  });
  return { button, section, reset:() => { S.album = null; } };
})();
let ZOOM = null;
function openZoom(a){
  if (!a || !a.cover || ZOOM) return;
  // The big cover goes on the page itself (outside The Collection's box) and above everything,
  // including the mrjonessf.com header, so the whole cover is always on screen.
  const z = ZOOM = document.createElement('div');
  z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', `Cover of ${a.title}`); z.tabIndex = -1;
  Object.assign(z.style, { position:'fixed', inset:'0', zIndex:'2147483000', display:'grid', placeItems:'center', cursor:'zoom-out',
    background:'rgba(10,10,10,.9)', WebkitBackdropFilter:'blur(4px)', backdropFilter:'blur(4px)', outline:'none' });
  const img = document.createElement('img');
  img.src = CV(a.cover); img.alt = `Cover of ${a.title} by ${a.artist}`;
  Object.assign(img.style, { width:'min(75vw,75vh)', height:'min(75vw,75vh)', objectFit:'contain', boxShadow:'0 20px 60px rgba(0,0,0,.6)', display:'block' });
  const cap = document.createElement('div'); cap.textContent = `${a.artist} · ${a.title}`;
  Object.assign(cap.style, { position:'absolute', left:'0', right:'0', bottom:'max(14px,3vh)', textAlign:'center', color:'#ddd',
    font:'400 13px/1.4 Poppins, system-ui, sans-serif', letterSpacing:'.04em' });
  z.append(img, cap);
  if (a.coverHi){       // show the stored cover at once, then switch to the large version when it has loaded
    const hi = new Image(); hi.onload = () => { img.src = a.coverHi; }; hi.src = a.coverHi;
  }
  const html = document.documentElement, prev = html.style.overflow;
  html.style.overflow = 'hidden';                                   // the page behind can't scroll while the cover is open
  const close = ev => { if (ev) { ev.preventDefault(); ev.stopPropagation(); } z.remove(); ZOOM = null; html.style.overflow = prev; document.removeEventListener('keydown', key, true); };
  const key = ev => { if (ev.key === 'Escape' || ev.key === 'Enter' || ev.key === ' ') close(ev); else if (ev.key === 'Tab') ev.preventDefault(); };
  z.addEventListener('click', close); z.addEventListener('wheel', ev => ev.preventDefault(), { passive:false }); z.addEventListener('touchmove', ev => ev.preventDefault(), { passive:false });
  document.addEventListener('keydown', key, true);
  document.body.appendChild(z); z.focus();
  try { z.animate([{ opacity:0 }, { opacity:1 }], { duration:250, easing:'ease' });
        img.animate([{ transform:'scale(.6)', opacity:0 }, { transform:'none', opacity:1 }], { duration:300, easing:'cubic-bezier(.2,.7,.2,1)' }); } catch (e) {}
}
ROOT.addEventListener('click', e => {
  const cv = e.target.closest('.album .cover-col .sleeve');
  if (cv) { const h = location.hash.slice(1); return openZoom(ALBUMS.find(x => x.id === h) || ALBUMS.find(x => (x.alsoIds || []).includes(h))); }
});
// phones: Spotify's embedded player only plays 30-second previews in phone browsers, so every play button opens the album or song in the Spotify app instead
ROOT.addEventListener('click', e => {
  if (!PHONE()) return;
  const b = e.target.closest('[data-uri]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const [, kind, sid] = (b.dataset.uri || '').split(':');
  const al = ALBUMS.find(x => x.id === b.dataset.album);
  let url = kind && sid ? `https://open.spotify.com/${kind}/${sid}` : '';
  if (!url && al) url = `https://open.spotify.com/search/${encodeURIComponent(al.artist + ' ' + al.title)}`;
  if (url) window.open(url, '_blank', 'noopener');
}, true);
ROOT.addEventListener('click', e => {
  const b = e.target.closest('[data-uri]'); if (!b) return;
  const albumId = b.dataset.album || null;
  const q = albumQueue(ALBUMS.find(x => x.id === albumId));
  if (b.classList.contains('song') && q.length){
    const i = q.findIndex(x => x.uri === b.dataset.uri);
    return startQueue(q, Math.max(0, i), albumId);
  }
  const al = ALBUMS.find(x => x.id === albumId);
  // Play Album: hand Spotify the whole album, so Spotify itself moves from song to song.
  // That keeps playing when the page is in the background (Chrome won't let a page start a new song there).
  Player.ext = null;
  if (al && al.spAlbum){
    clearTimeout(Player.endTimer);
    Player.queue = []; Player.idx = 0; Player.shuffle = false; Player.albumId = albumId; Player.listName = `${al.artist} · ${al.title}`;
    return play(`spotify:album:${al.spAlbum}`, al.title, `${al.artist} · ${al.title}`);
  }
  if (q.length){ Player.listName = al ? `${al.artist} · ${al.title}` : ''; return startQueue(q, 0, albumId); }   // no Spotify album link: play its songs one by one
  Player.queue = []; Player.shuffle = false; Player.albumId = albumId;   // album with no song IDs: let Spotify play the album
  // an album not in the collection: keep its artist, title and year for the player, and fetch its cover from Spotify
  const ext = Player.ext = { uri:b.dataset.uri, artist:b.dataset.artist || '', album:b.dataset.label || '', year:b.dataset.year || '', cover:'' };
  const [, kind, sid] = b.dataset.uri.split(':');
  if (kind === 'album') spInfo('album', sid).then(o => { if (o && Player.ext === ext){ ext.cover = o.thumbnail_url || ''; if (!ext.album) ext.album = o.title || ''; if (typeof BigPlayer !== 'undefined') BigPlayer.sync(); } });
  play(b.dataset.uri, b.dataset.label || '', ext.artist ? `${ext.artist} · ${ext.album}` : '');
});
$('#closePlayer').addEventListener('click', () => {
  if (typeof BigPlayer !== 'undefined') BigPlayer.close();
  clearTimeout(Player.endTimer);
  if (Player.ctrl) { try { Player.ctrl.pause(); } catch(err) {} }
  $('#player').hidden = true; STAGE().classList.remove('has-player');
  Player.current = null; Player.queue = []; Player.albumId = null; Player.shuffle = false;
  KeepAwake.stop(); clearSpot(); $('#resumeBtn').hidden = true; $('#embedWrap').hidden = false;
  refreshHighlight(); setLive(false, false);
});

// the "← THE COLLECTION" sign is 2/3 as wide as the album cover (on pages without a cover, 2/3 of the usual cover width)
// the Spotify note under the home banner starts at the left edge of the SHUFFLE button (phones: no SHUFFLE, so the left margin)
// the albums count sits centered under the RECORDS and CDs columns together
function placeSpNote(){
  const n = $('#spNote'); if (!n) return;
  n.style.marginLeft = '0px';
  const s = $('.mast .shuf-f .neon');
  const r = s && s.getBoundingClientRect();
  if (r && r.width) n.style.marginLeft = Math.max(0, r.left - n.getBoundingClientRect().left) + 'px';
}
addEventListener('resize', () => requestAnimationFrame(placeSpNote));
function sizeHomeSign(){
  const sign = ROOT.querySelector('.back.neonhome'); if (!sign) return;
  const cov = ROOT.querySelector('.cover-col .sleeve'), vw = (ROOT.host || document.documentElement).clientWidth || innerWidth;
  const w = cov ? cov.getBoundingClientRect().width : Math.min(374, vw * .78);
  sign.style.setProperty('--nh', (w * 2 / 3 / 34.6).toFixed(2) + 'px');   // the sign is 34.6 "em" wide
  if (cov && HOME_SIGN_RO && !cov.dataset.ro){ cov.dataset.ro = '1'; HOME_SIGN_RO.observe(cov); }
}
addEventListener('resize', () => requestAnimationFrame(sizeHomeSign));
const HOME_SIGN_RO = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => sizeHomeSign()) : null;   // follows the cover as it settles into place

// ------------------------------------------------------------------ the hidden rating page (only reached by its secret address)
// Ratings live in this browser only (localStorage): { albumId: { s: 1-5 (0 = cleared), t: time of Enter } }. Nothing is sent anywhere.
// ---- Shelves (#shelves): the records as they'd stand in 8-wide cube shelving, 35 to a cubby, one spine per physical copy.
// A spine is the left-most 1/8 inch of that record's cover (images/spines.jpg, made by build_spines.py) with the artist and title on it.
// Sections each start a new cubby and are sorted by artist: Jazz and Punk have their own cubbies, the rest go by decade.
const WALL = { cols: 8, per: 35, sw: 14 };   // 8 cubbies across, 35 records per cubby, spine width (px at full size)
const WALL_SECTIONS = [
  { k:'jazz',  name:'Jazz',   test: a => (a.genres || [])[0] === 'Jazz' },
  { k:'punk',  name:'Punk',   test: a => (a.styles || []).includes('Punk') },
  { k:'70s',   name:'70s',    test: a => (+a.year || 0) < 1980 },        // the 50s and 60s stand with the 70s for now
  { k:'80s',   name:'80s',    test: a => (+a.year || 0) < 1990 },
  { k:'90s',   name:'90s',    test: a => (+a.year || 0) < 2000 },
  { k:'2000s', name:'2000s+', test: () => true } ];
const WALL_ORDER = ['70s', '80s', '90s', '2000s', 'jazz', 'punk'];
let wallData = null;
const hashN = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
// the shelves for a list of [album, spine record] pairs: cubbies = [{label, recs}]. cols: how many cubbies across.
const wallRecs = (albums, anyMedia) => { const byKey = {}; albums.forEach(a => { byKey[a.id] = a; if (a.cdId) byKey[a.cdId] = a; });
  const fm = anyMedia ? [] : state.format, vinylOk = !fm.length || fm.some(f => f !== 'CD'), cdOk = !fm.length || fm.includes('CD');
  return wallData.recs.filter(r => r[4] ? cdOk : vinylOk).map(r => [byKey[r[0]] || byKey[r[1]], r]).filter(([a]) => a); };
const wallSort = (p, q) => artistSortKey(p[0]).localeCompare(artistSortKey(q[0])) || (+p[0].year || 0) - (+q[0].year || 0) || p[0].title.localeCompare(q[0].title);
// even rows: at most 8 across; fewer across when that fills the rows more evenly (9 cubbies = 2 rows of 5, the last one empty)
// records fill cubbies 35 at a time; then the CDs fill cubbies with a shelf across the middle, 35 above and 35 below
const wallCubbies = (recs, label) => { const out = [], v = recs.filter(([, r]) => !r[4]), c = recs.filter(([, r]) => r[4]);
  for (let i = 0; i < v.length; i += WALL.per) out.push({ label: i ? '' : 'Vinyl', recs: v.slice(i, i + WALL.per) });   // the plate names the media; the neon sign names the filter
  return out.concat(cdCubbies([['CDs', c]])); };
// CDs: half-shelves of 35, two to a cubby (above and below the middle shelf). Each section starts on the next half-shelf,
// so a cubby's top can hold one decade and its bottom the next; a section starting on a bottom half is labeled beside the middle shelf.
const cdCubbies = sections => { const halves = [];
  sections.forEach(([name, L, sec]) => { for (let i = 0; i < L.length; i += WALL.per) halves.push({ label: i ? '' : name, sec, recs: L.slice(i, i + WALL.per) }); });
  const out = []; for (let i = 0; i < halves.length; i += 2){ const t = halves[i], b = halves[i + 1] || { label:'', recs:[] };
    out.push({ cd: true, label: t.label, label2: b.label, top: t.recs, bot: b.recs, sec: t.sec, sec2: b.sec }); }
  return out; };
const plateText = l => l.toUpperCase().replace(/(\d|CD)S\b/g, '$1s');   // capitals, but CDs, 70s, 2000s keep a small s
// at most 2 rows of cubbies: up to 8 cubbies stand in one row; more make 2 rows that run off to the right (scroll to see them)
const wallRows = n => n > WALL.cols ? 2 : 1;
const wallCols = n => Math.max(1, Math.ceil(n / wallRows(n)));
function wallHTML(cubbies, cols){
  const rows = wallRows(cubbies.length); while (cubbies.length < rows * cols) cubbies.push({ label:'', recs:[] });
  const W = wallData, spine = ([a, r]) => { const n = r[2], x = (n % W.cols) * W.w, y = Math.floor(n / W.cols) * W.h, h = hashN(r[1]);
    const ht = r[4] ? 198 : 498 - (h % 5) * 3, sx = WALL.sw / W.w, sy = ht / W.h;   // record spines differ a little in height, as real sleeves do; a CD is 4.9 / 12.375 = 40% as tall
    return `<a class="sp${r[3] ? ' dk' : ''}${r[4] ? ' cd' : ''}" href="#${a.id}" data-id="${a.id}" data-c="${r[1]}" style="height:${ht}px;--lean:${((h % 13) - 6) / 10}deg;background-size:${(W.cols * W.w * sx).toFixed(1)}px ${(W.rows * W.h * sy).toFixed(1)}px;background-position:-${(x * sx).toFixed(1)}px -${(y * sy).toFixed(1)}px" aria-label="${esc(a.artist)}, ${esc(a.title)}"><i>${esc(a.artist)} · ${esc(a.title)}</i></a>`; };
  const rk = (recs, cls = '', sec) => `<div class="rk${cls}${WALL.per - recs.length > 3 ? ' loose' : ''}"${sec != null ? ` data-sec="${esc(sec)}"` : ''}>${recs.map(spine).join('')}</div>`;
  return cubbies.map(c => `<div class="cub${c.label ? ' first' : ''}${c.cd ? ' cdc' : ''}">${c.label ? `<span class="plate">${esc(plateText(c.label))}</span>` : ''}${c.cd
    ? rk(c.top || [], ' top', c.sec) + `<span class="midshelf"></span>${c.label2 ? `<span class="plate mid">${esc(plateText(c.label2))}</span>` : ''}` + rk(c.bot || [], ' bot', c.sec2) : rk(c.recs, '', c.sec)}</div>`).join('');
}
// draws the shelves into box (which holds .wall-bar, .wall-scroll > .wall-size > .wall, .wall-pop) and wires zoom + cover pop-ups
function mountWall(box, cubbies, cols){
  const wall = box.querySelector('.wall'), scroll = box.querySelector('.wall-scroll'), size = box.querySelector('.wall-size'), zoom = box.querySelector('.wall-zoom'), pop = box.querySelector('.wall-pop');
  const rows = wallRows(cubbies.length);
  // cubbies fill top then bottom, column by column, so each section reads left to right along the wall
  wall.style.gridTemplateColumns = ''; wall.style.gridTemplateRows = `repeat(${rows},540px)`; wall.style.gridAutoFlow = 'column'; wall.style.gridAutoColumns = '520px';
  wall.innerHTML = wallHTML(cubbies, cols);
  wall.style.setProperty('--sprite', `url("${BASE}images/spines.jpg?v=20261221011742")`);
  const fit = () => (scroll.clientWidth - 2) / Math.min(wall.offsetWidth, 28 * 2 + WALL.cols * 520 + (WALL.cols - 1) * 26);   // fits 8 cubbies across; scroll for the rest
  const setZoom = v => { const f = Math.min(1, fit()), z = f + (1 - f) * v / 100; wall.style.transform = `scale(${z})`;
    size.style.width = wall.offsetWidth * z + 'px'; size.style.height = wall.offsetHeight * z + 'px'; };
  setZoom(+zoom.value);
  { const n = Math.ceil(wall.children.length / rows); if (n > WALL.cols) box.querySelector('.wall-bar').insertAdjacentHTML('beforeend', `<span class="label wall-more">${n} cubbies across · scroll right →</span>`); }
  zoom.addEventListener('input', e => { const v = +e.currentTarget.value, cx = (scroll.scrollLeft + scroll.clientWidth / 2) / size.offsetWidth, cy = (scroll.scrollTop + scroll.clientHeight / 2) / Math.max(1, size.offsetHeight);
    setZoom(v); scroll.scrollLeft = cx * size.offsetWidth - scroll.clientWidth / 2; scroll.scrollTop = cy * size.offsetHeight - scroll.clientHeight / 2; });
  const onResize = () => { if (!wall.isConnected) return removeEventListener('resize', onResize); setZoom(+zoom.value); };
  addEventListener('resize', onResize);
  const byId = Object.fromEntries(ALBUMS.map(a => [a.id, a]));
  let moved = 0;   // when the shelves last scrolled: no cover pops up while they slide under the pointer
  wall.addEventListener('pointerover', e => { const sp = e.target.closest('.sp'); if (!sp || Date.now() - moved < 350) return; const a = byId[sp.dataset.id];
    pop.querySelector('img').src = CV(a.cover); pop.querySelector('.t').innerHTML = `<b>${esc(a.title)}</b><span>${esc(a.artist)}${a.year ? ' · ' + a.year : ''}</span>`;
    const r = sp.getBoundingClientRect(), pw = 300;
    let x = r.right + 12, y = r.top - 40; if (x + pw > innerWidth - 8) x = r.left - pw - 12; y = Math.max(8, Math.min(y, innerHeight - pw - 70));
    pop.style.left = x + 'px'; pop.style.top = y + 'px'; pop.hidden = false; sp.classList.add('up'); });
  wall.addEventListener('pointerout', e => { const sp = e.target.closest('.sp'); if (!sp || sp.contains(e.relatedTarget)) return; sp.classList.remove('up'); pop.hidden = true; });
  const hidePop = () => { pop.hidden = true; wall.querySelectorAll('.sp.up').forEach(x => x.classList.remove('up')); };
  scroll.addEventListener('wheel', hidePop, { passive:true });
  scroll.addEventListener('scroll', () => { moved = Date.now(); hidePop(); }, { passive:true });
  // sideways scrolling (trackpad swipe, or Shift + mouse wheel) also works with the pointer up to an inch above or below the shelves,
  // so the shelves can be moved without any covers popping up; up-and-down scrolling there still scrolls the page
  const zone = e => {
    if (!scroll.isConnected) return removeEventListener('wheel', zone, { passive:false });
    const r = scroll.getBoundingClientRect(), inch = 96, x = e.clientX, y = e.clientY;
    if (x < r.left || x > r.right || (y >= r.top && y <= r.bottom) || y < r.top - inch || y > r.bottom + inch) return;
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx || scroll.scrollWidth <= scroll.clientWidth) return;
    e.preventDefault(); scroll.scrollLeft += dx * (e.deltaMode === 1 ? 32 : 1);
  };
  addEventListener('wheel', zone, { passive:false });
}
const wallBox = (hint = true) => `<div class="wall-bar"><span class="label">Zoom</span><input type="range" class="wall-zoom" min="0" max="100" value="0" aria-label="Zoom">${hint ? '<span class="label">Point at a spine to see the cover · click to open the album</span>' : ''}</div>
    <div class="wall-scroll"><div class="wall-size"><div class="wall"></div></div></div><div class="wall-pop" hidden><img alt=""><div class="t"></div></div>`;
const loadWall = async () => { if (!wallData) wallData = await (await fetch(BASE + 'data/spines.json')).json(); return wallData; };
async function renderWall(){
  $('#view').innerHTML = `<div class="artist-head wall-head"><a class="back neonhome" href="#shelf" aria-label="Back to The Collection"><span class="lit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4M10 5 3 12l7 7"/></svg><span class="w" data-t="THE COLLECTION">THE COLLECTION</span></span></a><div><h2 class="wall-title">The Shelves</h2>
      <div class="label" id="wallCount">Loading the records…</div></div><div id="wallBox">${wallBox()}</div>`;
  try { await loadWall(); } catch (e) { $('#wallCount').textContent = 'The shelves could not load.'; return; }
  if (location.hash.slice(1) !== 'shelves') return;
  const sec = Object.fromEntries(WALL_SECTIONS.map(x => [x.k, []]));
  wallData.recs.forEach(r => { if (r[4]) return; const a = ALBUMS.find(x => x.id === r[0]); if (!a) return; sec[WALL_SECTIONS.find(x => x.test(a)).k].push([a, r]); });   // records only here
  const cubbies = [];
  WALL_ORDER.forEach(k => { const L = sec[k].sort(wallSort), name = WALL_SECTIONS.find(x => x.k === k).name;
    for (let i = 0; i < L.length; i += WALL.per) cubbies.push({ label: i ? '' : name, recs: L.slice(i, i + WALL.per) }); });
  const cols = wallCols(cubbies.length);
  mountWall($('#wallBox'), cubbies, cols);
  $('#wallCount').textContent = `${num(wallData.recs.length)} records · ${Math.ceil(cubbies.length / cols) * cols} cubbies · 70s, 80s, 90s, 2000s+, Jazz, Punk`;
}
// the shelves above the album covers, for every view of the home page (and the Top 100 page): the albums showing, by artist,
// records first and then CDs, with the chosen filters' lit neon signs hung across the middle. With no filter and no search,
// every record and CD stands by decade (each decade starts a new cubby), records first.
const noFilters = () => !state.q.trim() && !state.format.length && !state.fav.length && !state.genre.length && !state.decade.length && !state.style && !state.person
  && !state.best.length && !state.newyr.length && !state.cover.length;
const WALL_DEC = [...DECADES, ''];   // '' = no year known
function wallByDecade(recs){
  const sec = cd => WALL_DEC.map(d => [(cd ? 'CDs · ' : 'Vinyl · ') + (d || 'Other'), recs.filter(([a, r]) => (r[4] ? 1 : 0) === cd && (DECADES.includes(a.decade) ? a.decade : '') === d).sort(wallSort), d]).filter(([, L]) => L.length);
  const out = [];
  sec(0).forEach(([name, L, d]) => { for (let i = 0; i < L.length; i += WALL.per) out.push({ label: i ? '' : name, sec: d, recs: L.slice(i, i + WALL.per) }); });
  return out.concat(cdCubbies(sec(1)));
}
// with no filter: each decade's lit neon sign (a copy of its Decade button) hangs across the middle of that decade's shelves
function wallSectionSigns(wall){
  const groups = {}; wall.querySelectorAll('.rk[data-sec]').forEach(rk => { const k = rk.dataset.sec + (rk.classList.contains('top') || rk.classList.contains('bot') ? '|cd' : ''); (groups[k] = groups[k] || []).push(rk); });
  const wb = wall.getBoundingClientRect(), z = wb.width / wall.offsetWidth || 1;
  wall.insertAdjacentHTML('beforeend', Object.entries(groups).map(([k, rks]) => {
    const [d, cd] = k.split('|'); if (!d) return '';
    const mid = rks[Math.floor((rks.length - 1) / 2)].getBoundingClientRect();
    const x = (mid.left + mid.width / 2 - wb.left) / z, y = (mid.top + mid.height / 2 - wb.top) / z;
    // the same markup as a lit Decade button (the 50s and 60s buttons aren't on the page until EXPAND is clicked, so it's built here)
    return `<div class="secsign${cd ? ' cd' : ''}" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px" aria-hidden="true"><div class="chips picked" data-kind="decade"><span class="chip" data-v="${esc(d)}" aria-pressed="true">${esc(d.replace(/s$/, ''))}<span class="ds">s</span></span></div></div>`; }).join(''));
}
const wallSignsHTML = () => {
  const lit = [...ROOT.querySelectorAll('.filters .chips[data-kind] .chip[aria-pressed="true"]:not([data-v=""]):not(.mini):not(.row-more)')]
    .concat([...ROOT.querySelectorAll('.filters .chips[data-kind="cover"] .chip')].filter(b => state.cover.includes(b.dataset.v)));
  return lit.map(b => { const k = b.closest('.chips').dataset.kind, c = b.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('style'); c.tabIndex = -1; c.setAttribute('aria-pressed', 'true');
    c.querySelectorAll('small').forEach(x => x.remove());   // the sign without its album count
    return `<div class="chips picked" data-kind="${k}">${c.outerHTML.replace(/^<button/, '<span').replace(/<\/button>$/, '</span>')}</div>`; }).join('');
};
let wallTurn = 0;
const WALL_MIN = 1;   /* B2: Shelf View shows the shelf for any number of albums */
async function collectionWall(list, sel = '#decWall', signs = true){
  const box = $(sel); if (!box) return;
  const turn = ++wallTurn;
  try { await loadWall(); } catch (e) { box.hidden = true; return; }
  if (turn !== wallTurn || !box.isConnected) return;   // the filters changed again while the spines were loading
  const recs = wallRecs(list, sel !== '#decWall').sort(wallSort);   // the Top 100 page ignores the home page's Media filter
  // the shelves show only when there are at least 70 records or at least 70 CDs (two cubbies' worth); fewer: just the cover grid
  const nV = recs.filter(([, r]) => !r[4]).length, nC = recs.length - nV;
  if (!recs.length || (nV < WALL_MIN && nC < WALL_MIN)){ box.innerHTML = ''; box.hidden = true; return; }
  const all = sel === '#decWall' && noFilters(), cubbies = all ? wallByDecade(recs) : wallCubbies(recs);
  box.hidden = false; box.innerHTML = wallBox() + '<div class="wall-signs" aria-hidden="true"></div>';
  mountWall(box, cubbies, wallCols(cubbies.length));
  const sg = box.querySelector('.wall-signs'); sg.innerHTML = signs && !all ? wallSignsHTML() : '';
  if (all) wallSectionSigns(box.querySelector('.wall'));
  const place = () => { const sc = box.querySelector('.wall-scroll'), r = sc.getBoundingClientRect(), b = box.getBoundingClientRect();
    sg.style.left = (r.left - b.left + r.width / 2) + 'px'; sg.style.top = (r.top - b.top + Math.min(r.height, sc.scrollHeight) / 2) + 'px'; };
  place(); box.querySelector('.wall-zoom').addEventListener('input', place);
}
// the black version keeps its shelf hidden until SHELF VIEW is pressed (window.__COLLECTION_SHELF === false): don't build it until then
let WALL_PENDING = null;
const decadeWall = list => { if (window.__COLLECTION_SHELF === false){ WALL_PENDING = list; return; } WALL_PENDING = null; collectionWall(list); };
window.__COLLECTION_SHELF_SHOW = () => { window.__COLLECTION_SHELF = true; if (WALL_PENDING){ const l = WALL_PENDING; WALL_PENDING = null; collectionWall(l); } };
window.__COLLECTION_SHELF_HIDE = () => { window.__COLLECTION_SHELF = false; };
// ---- Albums to Buy: a private shopping list (not linked anywhere; open it at #buy-03edd594). Check-offs stay in this browser only;
// nothing here changes The Collection. Rows: [group, artist, album, year, pitchfork, BEA rank in discography, BEA overall, lists, review url, key]
const BUY_HASH = 'buy-03edd594', BUY_KEY = 'tc-buy-got';
const BUY_LIST = [["top", "Belle And Sebastian", "If You're Feeling Sinister", "1996", 10, 1, 139, "Pitchfork 200 · Pitchfork Best 90s 150 #25", "https://pitchfork.com/reviews/albums/belle-and-sebastian-if-youre-feeling-sinister/", "belleandsebastian|ifyourefeelingsinister"], ["top", "Björk", "Homogenic", "1997", 10, 1, 91, "Apple Music 100 #45 · Pitchfork 200 · Acclaimed Music 200 #189 · Pitchfork Best 90s 150 #6", "https://pitchfork.com/reviews/albums/22835-homogenic/", "bjork|homogenic"], ["top", "Bruce Springsteen", "Born to Run", "1975", 10, 1, 81, "Rolling Stone 200 #21 · Apple Music 100 #22 · Pitchfork 200 · Acclaimed Music 200 #16", "https://pitchfork.com/reviews/albums/7728-born-to-run-30th-anniversary-edition/", "brucespringsteen|borntorun"], ["top", "Fiona Apple", "Fetch the Bolt Cutters", "2020", 10, 1, 392, "Pitchfork 200", "https://pitchfork.com/reviews/albums/fiona-apple-fetch-the-bolt-cutters/", "fionaapple|fetchtheboltcutters"], ["top", "Herbie Hancock", "Head Hunters", "1973", 10, 1, 516, "Pitchfork 200 · Pitchfork Best 70s 100 #68", "https://pitchfork.com/reviews/albums/herbie-hancock-head-hunters/", "herbiehancock|headhunters"], ["top", "Nick Drake", "Pink Moon", "1972", 10, 1, 58, "Pitchfork Best 70s 100 #13", "https://pitchfork.com/reviews/albums/18793-nick-drake-tuck-box/", "nickdrake|pinkmoon"], ["top", "Talk Talk", "Spirit of Eden", "1988", 10, 1, 122, "Pitchfork 200 · Pitchfork Best 80s 200 #24", "https://pitchfork.com/reviews/albums/talk-talk-spirit-of-eden/", "talktalk|spiritofeden"], ["top", "The Replacements", "Let It Be", "1984", 10, 1, 205, "Rolling Stone 200 #156 · Pitchfork Best 80s 200 #35", "https://pitchfork.com/reviews/albums/11676-sorry-ma-forgot-to-take-out-the-trash-stink-hootenanny-let-it-be/", "thereplacements|letitbe"], ["top", "X-Ray Spex", "Germfree Adolescents", "1978", 10, 1, 2178, "Pitchfork 200 · Rolling Stone Punk 100 #2", "https://pitchfork.com/reviews/albums/22316-germfree-adolescents/", "xrayspex|germfreeadolescents"], ["top", "Bruce Springsteen", "Born in the U.S.A.", "1984", 10, 2, 193, "Rolling Stone 200 #142 · Pitchfork 200 · Acclaimed Music 200 #135 · Pitchfork Best 80s 200 #56", "https://pitchfork.com/reviews/albums/bruce-springsteen-born-in-the-usa/", "brucespringsteen|bornintheusa"], ["top", "Joni Mitchell", "Hejira", "1976", 10, 2, 458, "Rolling Stone 200 #133 · Pitchfork 200", "https://pitchfork.com/reviews/albums/joni-mitchell-hejira/", "jonimitchell|hejira"], ["top", "Metallica", "Ride the Lightning", "1984", 10, 2, 151, "Pitchfork Best 80s 200 #69", "https://pitchfork.com/reviews/albums/21755-kill-em-allride-the-lightning/", "metallica|ridethelightning"], ["top", "Talk Talk", "Laughing Stock", "1991", 10, 2, 180, "Pitchfork Best 90s 150 #33", "https://pitchfork.com/reviews/albums/15957-laughing-stock-mark-hollis/", "talktalk|laughingstock"], ["top", "The Replacements", "Tim", "1985", 10, 2, 436, "Pitchfork 200 · Pitchfork Best 80s 200 #54", "https://pitchfork.com/reviews/albums/the-replacements-tim-let-it-bleed-edition/", "thereplacements|tim"], ["top", "Wire", "Chairs Missing", "1978", 10, 2, 785, "Pitchfork Best 70s 100 #33", "https://pitchfork.com/reviews/albums/11866-pink-flag-chairs-missing-154/", "wire|chairsmissing"], ["top", "Björk", "Post", "1995", 10, 3, 248, "Pitchfork 200 · Acclaimed Music 200 #197 · Pitchfork Best 90s 150 #28", "https://pitchfork.com/reviews/albums/bjork-post/", "bjork|post"], ["top", "Radiohead", "Kid A", "2000", 10, 3, 9, "Rolling Stone 200 #20 · Apple Music 100 #33 · Pitchfork 200 · Acclaimed Music 200 #35", "https://pitchfork.com/reviews/albums/13385-kid-a-special-collectors-edition/", "radiohead|kida"], ["top", "The Meters", "Look-Ka Py Py", "1969", 10, 3, 9775, "Pitchfork 200", "https://pitchfork.com/reviews/albums/the-meters-look-ka-py-py/", "themeters|lookkapypy"], ["top", "The Kinks", "The Kinks Are the Village Green Preservation Society", "1968", 9.5, 1, 148, "Acclaimed Music 200 #185", "https://pitchfork.com/reviews/albums/4457-the-village-green-preservation-society/", "thekinks|thekinksarethevillagegreenpreservationsociety"], ["top", "Kendrick Lamar", "Good Kid, M.A.A.D City", "2012", 9.5, 2, 37, "Rolling Stone 200 #115 · Apple Music 100 #7 · Pitchfork 200 · Acclaimed Music 200 #128", "https://pitchfork.com/reviews/albums/17253-good-kid-maad-city/", "kendricklamar|goodkidmaadcity"], ["top", "Nick Drake", "Five Leaves Left", "1969", 9.5, 2, 163, "Acclaimed Music 200 #178", "https://pitchfork.com/reviews/albums/18793-nick-drake-tuck-box/", "nickdrake|fiveleavesleft"], ["top", "Roxy Music", "For Your Pleasure", "1973", 9.5, 2, 502, "Pitchfork 200 · Acclaimed Music 200 #137 · Pitchfork Best 70s 100 #87", "https://pitchfork.com/reviews/albums/roxy-music-for-your-pleasure/", "roxymusic|foryourpleasure"], ["top", "Ramones", "Leave Home", "1977", 9.5, 3, 1445, "Pitchfork 200", "https://pitchfork.com/reviews/albums/ramones-leave-home/", "ramones|leavehome"], ["top", "Eminem", "The Marshall Mathers LP", "2000", 9.4, 1, 332, "Rolling Stone 200 #145 · Apple Music 100 #80 · Acclaimed Music 200 #192", "https://pitchfork.com/reviews/albums/eminem-the-marshall-mathers-lp/", "eminem|themarshallmatherslp"], ["top", "Misfits", "Walk Among Us", "1982", 9.4, 1, 1827, "Pitchfork Best 80s 200 #116", "https://pitchfork.com/reviews/albums/misfits-walk-among-us/", "misfits|walkamongus"], ["top", "Simon And Garfunkel", "Bridge over Troubled Water", "1970", 9.4, 1, 104, "Rolling Stone 200 #172 · Acclaimed Music 200 #138 · Grammy Album of the Year (1971)", "https://pitchfork.com/reviews/albums/15197-bridge-over-troubled-water/", "simonandgarfunkel|bridgeovertroubledwater"], ["top", "The Roots", "Things Fall Apart", "1999", 9.4, 1, 905, "Pitchfork Best 90s 150 #77", "https://pitchfork.com/reviews/albums/22132-things-fall-apart/", "theroots|thingsfallapart"], ["top", "Stevie Wonder", "Hotter than July", "1980", 9.4, 2, 2699, "Pitchfork Best 80s 200 #156", "https://pitchfork.com/reviews/albums/stevie-wonder-hotter-than-july/", "steviewonder|hotterthanjuly"], ["top", "The Band", "Music from Big Pink", "1968", 9.4, 2, 297, "Rolling Stone 200 #100 · Acclaimed Music 200 #93", "https://pitchfork.com/reviews/albums/the-band-music-from-big-pink/", "theband|musicfrombigpink"], ["top", "Wilco", "Summerteeth", "1999", 9.4, 2, 473, "Pitchfork Best 90s 150 #102", "https://pitchfork.com/reviews/albums/8677-summer-teeth/", "wilco|summerteeth"], ["top", "Vampire Weekend", "Modern Vampires of the City", "2013", 9.3, 1, 133, "Acclaimed Music 200 #152", "https://pitchfork.com/reviews/albums/17963-vampire-weekend-modern-vampires-of-the-city/", "vampireweekend|modernvampiresofthecity"], ["top", "Kendrick Lamar", "Damn", "2017", 9.2, 3, 228, "Rolling Stone 200 #175 · Acclaimed Music 200 #181", "https://pitchfork.com/reviews/albums/23147-damn/", "kendricklamar|damn"], ["top", "The Strokes", "Is This It", "2001", 9.1, 1, 23, "Rolling Stone 200 #114 · Apple Music 100 #68 · Acclaimed Music 200 #34", "https://pitchfork.com/reviews/albums/7537-is-this-it/", "thestrokes|isthisit"], ["top", "Wire", "154", "1979", 9.1, 3, 1132, "Pitchfork Best 70s 100 #85", "https://pitchfork.com/reviews/albums/11866-pink-flag-chairs-missing-154/", "wire|154"], ["top", "Anita Baker", "Rapture", "1986", 9, 1, 3165, "Pitchfork Best 80s 200 #149", "https://pitchfork.com/reviews/albums/anita-baker-rapture/", "anitabaker|rapture"], ["top", "Grace Jones", "Nightclubbing", "1981", 9, 1, 1477, "Pitchfork Best 80s 200 #64", "https://pitchfork.com/reviews/albums/22014-warm-leatherette/", "gracejones|nightclubbing"], ["top", "Iggy Pop", "Lust for Life", "1977", 9, 1, 523, "Pitchfork Best 70s 100 #64", "https://pitchfork.com/reviews/albums/iggy-pop-the-bowie-years/", "iggypop|lustforlife"], ["top", "The B-52's", "The B-52's", "1979", 9, 1, 856, "Rolling Stone 200 #198", "https://pitchfork.com/reviews/albums/the-b-52s-the-b-52s/", "theb52s|theb52s"], ["top", "Madonna", "Like a Prayer", "1989", 9, 2, 839, "Apple Music 100 #77 · Pitchfork Best 80s 200 #78", "https://pitchfork.com/reviews/albums/madonna-like-a-prayer/", "madonna|likeaprayer"], ["top", "Oasis", "Definitely Maybe", "1994", 9, 2, 117, "Acclaimed Music 200 #111", "https://pitchfork.com/reviews/albums/19258-oasis-definitely-maybe-reissue/", "oasis|definitelymaybe"], ["top", "The Beach Boys", "Surf's Up", "1971", 8.9, 2, 770, "Pitchfork Best 70s 100 #61", "https://pitchfork.com/reviews/albums/11665-sunflowersurfs-up/", "thebeachboys|surfsup"], ["top", "ABBA", "The Visitors", "1981", 8.6, 2, 2210, "Pitchfork Best 80s 200 #182", "https://pitchfork.com/reviews/albums/16577-the-visitors-deluxe-edition/", "abba|thevisitors"], ["top", "Arcade Fire", "The Suburbs", "2010", 8.6, 2, 48, "Acclaimed Music 200 #120 · Grammy Album of the Year (2011)", "https://pitchfork.com/reviews/albums/14516-the-suburbs/", "arcadefire|thesuburbs"], ["top", "Iggy Pop", "The Idiot", "1977", 8.6, 2, 752, "Pitchfork Best 70s 100 #96", "https://pitchfork.com/reviews/albums/iggy-pop-the-bowie-years/", "iggypop|theidiot"], ["top", "Pet Shop Boys", "Behaviour", "1990", 8.5, 2, 1730, "Pitchfork Best 90s 150 #104", "https://pitchfork.com/reviews/albums/22753-behaviour/", "petshopboys|behaviour"], ["top", "Pixies", "Doolittle", "1989", null, 1, 17, "Rolling Stone 200 #141 · Acclaimed Music 200 #51 · Pitchfork Best 80s 200 #14", "", "pixies|doolittle"], ["top", "The Doors", "The Doors", "1967", null, 1, 28, "Rolling Stone 200 #86 · Acclaimed Music 200 #36", "", "thedoors|thedoors"], ["top", "Neil Young", "After the Gold Rush", "1970", null, 1, 82, "Rolling Stone 200 #90 · Apple Music 100 #81 · Acclaimed Music 200 #60 · Pitchfork Best 70s 100 #99", "", "neilyoung|afterthegoldrush"], ["top", "Blur", "Parklife", "1994", null, 1, 203, "Acclaimed Music 200 #164", "", "blur|parklife"], ["top", "Ramones", "Ramones", "1976", null, 1, 225, "Rolling Stone 200 #47 · Acclaimed Music 200 #41 · Rolling Stone Punk 100 #1 · Pitchfork Best 70s 100 #23", "", "ramones|ramones"], ["top", "Jefferson Airplane", "Surrealistic Pillow", "1967", null, 1, 291, "Acclaimed Music 200 #182", "", "jeffersonairplane|surrealisticpillow"], ["top", "Elvis Presley", "Elvis Presley", "1956", null, 1, 330, "Acclaimed Music 200 #133", "", "elvispresley|elvispresley"], ["top", "Crosby, Stills, Nash & Young", "Déjà Vu", "1970", null, 1, 338, "Acclaimed Music 200 #157", "", "crosbystillsnashyoung|dejavu"], ["top", "Dead Kennedys", "Fresh Fruit for Rotting Vegetables", "1980", null, 1, 365, "Rolling Stone Punk 100 #68", "", "deadkennedys|freshfruitforrottingvegetables"], ["top", "The Pretenders", "Pretenders", "1980", null, 1, 595, "Rolling Stone 200 #152 · Acclaimed Music 200 #153 · Pitchfork Best 80s 200 #121", "", "thepretenders|pretenders"], ["top", "Fugazi", "Repeater", "1990", null, 1, 665, "Rolling Stone Punk 100 #30 · Pitchfork Best 90s 150 #145", "", "fugazi|repeater"], ["top", "Snoop Dogg", "Doggystyle", "1993", null, 1, 738, "Apple Music 100 #84", "", "snoopdogg|doggystyle"], ["top", "Etta James", "At Last!", "1960", null, 1, 790, "Rolling Stone 200 #191", "", "ettajames|atlast"], ["top", "Pet Shop Boys", "Actually", "1987", null, 1, 1360, "Pitchfork Best 80s 200 #126", "", "petshopboys|actually"], ["top", "Al Green", "Call Me", "1973", null, 1, 1558, "Pitchfork Best 70s 100 #47", "", "algreen|callme"], ["top", "James Taylor", "Sweet Baby James", "1970", null, 1, 1602, "Rolling Stone 200 #182", "", "jamestaylor|sweetbabyjames"], ["top", "Lionel Richie", "Can't Slow Down", "1983", null, 1, 4856, "Grammy Album of the Year (1985)", "", "lionelrichie|cantslowdown"], ["more", "Jimi Hendrix", "Electric Ladyland", "1968", null, 2, 59, "Rolling Stone 200 #53", "", "jimihendrix|electricladyland"], ["more", "The Smiths", "The Smiths", "1984", null, 2, 197, "Acclaimed Music 200 #184", "", "thesmiths|thesmiths"], ["more", "The Clash", "The Clash", "1977", null, 2, 287, "Rolling Stone 200 #102 · Acclaimed Music 200 #68 · Rolling Stone Punk 100 #4 · Pitchfork Best 70s 100 #44", "", "theclash|theclash"], ["more", "John Lennon", "Imagine", "1971", null, 2, 354, "Acclaimed Music 200 #106", "", "johnlennon|imagine"], ["more", "A Tribe Called Quest", "Midnight Marauders", "1993", null, 2, 412, "Pitchfork Best 90s 150 #97", "", "atribecalledquest|midnightmarauders"], ["more", "Public Enemy", "Fear of a Black Planet", "1990", null, 2, 676, "Rolling Stone 200 #176 · Acclaimed Music 200 #130 · Pitchfork Best 90s 150 #27", "", "publicenemy|fearofablackplanet"], ["more", "Ray Charles", "Modern Sounds in Country and Western Music", "1962", null, 2, 1135, "Rolling Stone 200 #127", "", "raycharles|modernsoundsincountryandwesternmusic"], ["more", "Bob Marley & The Wailers", "Uprising", "1980", null, 2, 1308, "Pitchfork Best 80s 200 #74", "", "bobmarleythewailers|uprising"], ["more", "Paramore", "Brand New Eyes", "2009", null, 2, 1497, "Rolling Stone Punk 100 #99", "", "paramore|brandneweyes"], ["more", "Aimee Mann", "Whatever", "1993", null, 2, 6410, "Pitchfork Best 90s 150 #143", "", "aimeemann|whatever"], ["more", "Bruce Springsteen", "Darkness on the Edge of Town", "1978", null, 3, 220, "Rolling Stone 200 #91 · Acclaimed Music 200 #118", "", "brucespringsteen|darknessontheedgeoftown"], ["more", "Michael Jackson", "Bad", "1987", null, 3, 394, "Rolling Stone 200 #194 · Pitchfork Best 80s 200 #72", "", "michaeljackson|bad"], ["more", "PJ Harvey", "To Bring You My Love", "1995", null, 3, 476, "Acclaimed Music 200 #176", "", "pjharvey|tobringyoumylove"], ["more", "The Clash", "Sandinista!", "1980", null, 3, 681, "Pitchfork Best 80s 200 #144", "", "theclash|sandinista"], ["more", "Beyoncé", "Beyoncé", "2013", null, 3, 1314, "Rolling Stone 200 #81 · Apple Music 100 #36", "", "beyonce|beyonce"], ["more", "The B-52's", "Wild Planet", "1980", null, 3, 2466, "Pitchfork Best 80s 200 #183", "", "theb52s|wildplanet"], ["more", "Bad Religion", "Against the Grain", "1990", null, 3, 3659, "Rolling Stone Punk 100 #45", "", "badreligion|againstthegrain"], ["more", "Crass", "The Feeding of the 5000", "1978", null, 3, 12126, "Rolling Stone Punk 100 #77", "", "crass|thefeedingofthe5000"], ["more", "Barbra Streisand", "The Barbra Streisand Album", "1963", null, 3, 14586, "Grammy Album of the Year (1964)", "", "barbrastreisand|thebarbrastreisandalbum"]];
const buyState = { q: '', hide: false };
function renderBuyList(){
  const got = rateLoad(BUY_KEY), q = sfold(buyState.q.trim());
  const show = r => (!buyState.hide || !got[r[9]]) && (!q || qHas(sfold(r[1] + ' ' + r[2]), q));
  const row = (r, i) => { const g = got[r[9]];
    return `<li class="${g ? 'got' : ''}"><label class="ck"><input type="checkbox" data-k="${esc(r[9])}"${g ? ' checked' : ''} aria-label="Got ${esc(r[2])}"><span class="bx" aria-hidden="true"></span></label>
      <span class="no">${r[0] === 'top' ? i + 1 : ''}</span>
      <span class="ti"><b>${esc(r[1])}</b><span class="t">${esc(r[2])}</span><span class="m">${esc(r[3])}${r[7] ? ' · ' + esc(r[7]) : ''}</span>${g ? `<span class="gd">Got it ${esc(g)}</span>` : ''}</span>
      <span class="sc">${r[4] != null ? (r[8] ? `<a class="pfdot" href="${esc(r[8])}" target="_blank" rel="noopener" title="Pitchfork review"><b>${(+r[4]).toFixed(1)}</b></a>` : `<span class="pfdot"><b>${(+r[4]).toFixed(1)}</b></span>`) : ''}<span class="bea" title="Its place among ${esc(r[1])}'s albums on BestEverAlbums">BEA #${r[5]}</span></span></li>`; };
  // top picks A to Z by artist ("The" ignored); the number beside each is still its priority rank (1 = best)
  const abc = r => r[1].replace(/^the\s+/i, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const top = BUY_LIST.filter(r => r[0] === 'top').map((r, i) => [r, i]).sort((x, y) => abc(x[0]).localeCompare(abc(y[0])) || x[1] - y[1]),
    more = BUY_LIST.filter(r => r[0] === 'more').map((r, i) => [r, i]);
  const sec = (title, note, list) => { const items = list.map(([r, i]) => show(r) ? row(r, i) : '').join('');
    return `<h3>${title} <small>${note}</small></h3>${items ? `<ul class="buyl">${items}</ul>` : '<p class="msg">Nothing here.</p>'}`; };
  $('#buyList').innerHTML = sec('Top picks', 'A to Z by artist · the number is its priority (1 = best)', top) + sec('Also worth finding', 'BEA #2–3, no Pitchfork score found', more);
  const n = BUY_LIST.filter(r => got[r[9]]).length;
  $('#buyTally').innerHTML = `<span><span class="n">${BUY_LIST.length - n}</span> still to find</span><span><span class="n">${n}</span> got</span>`;
  $('#buyCopy').classList.toggle('off', !n); $('#buyCopy').disabled = !n;
}
function renderBuy(){
  $('#view').innerHTML = `<div id="rate" class="buypg"><h2>Albums to Buy</h2>
    <p class="sub">A private page for record shopping. Check an album when you buy it. Checks stay on this phone or computer only. Nothing is added to The Collection until you send the albums to Claude.</p>
    <div class="tally" id="buyTally"></div>
    <div class="bar"><input id="buyQ" type="search" placeholder="Search artist or album" value="${esc(buyState.q)}" autocomplete="off">
      <button type="button" class="sbtn${buyState.hide ? '' : ' off'}" id="buyHide"><span>Hide the ones I got</span></button>
      <button type="button" class="sbtn" id="buyCopy"><span>Copy my buys</span></button></div>
    <p class="msg" id="buyMsg" role="status"></p>
    <div id="buyList"></div></div>`;
  renderBuyList();
  let t; $('#buyQ').addEventListener('input', e => { const v = e.currentTarget.value; clearTimeout(t); t = setTimeout(() => { buyState.q = v; renderBuyList(); }, 150); });
  $('#buyHide').addEventListener('click', () => { buyState.hide = !buyState.hide; $('#buyHide').classList.toggle('off', !buyState.hide); renderBuyList(); });
  $('#buyList').addEventListener('change', e => { const c = e.target.closest('input[data-k]'); if (!c) return;
    const got = rateLoad(BUY_KEY); if (c.checked) got[c.dataset.k] = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); else delete got[c.dataset.k];
    rateSave(BUY_KEY, got); renderBuyList(); });
  $('#buyCopy').addEventListener('click', async () => { const got = rateLoad(BUY_KEY);
    const txt = 'Albums I bought (add to The Collection):\n' + BUY_LIST.filter(r => got[r[9]]).map(r => `${r[1]} – ${r[2]} (${r[3]})`).join('\n');
    try { await navigator.clipboard.writeText(txt); $('#buyMsg').textContent = 'Copied. Paste it to Claude to add these albums to The Collection.'; }
    catch (e) { $('#buyMsg').textContent = txt; } });
}
const RATE_HASH = 'rate-881bbe78';
const RATE_KEY = 'tc-ratings', RATE_META = 'tc-ratings-backup';
const rateLoad = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
const rateSave = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const rateState = { q: '', unrated: false, pending: {} };
const RATINGS = () => rateLoad(RATE_KEY);
const stars = id => (RATINGS()[id] || {}).s || 0;
const artistSortKey = a => String(a.artist || '').replace(/^the\s+/i, '').toLowerCase();
const STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.75 5.7 6.25.85-4.55 4.35 1.12 6.2L12 16.9l-5.57 3 1.12-6.2L3 9.35l6.25-.85z"/></svg>';
function rateRow(a, R){
  const saved = (R[a.id] || {}).s || 0, pend = a.id in rateState.pending ? rateState.pending[a.id] : null, show = pend == null ? saved : pend, changed = pend != null && pend !== saved, uri = playUri(a);
  return `<li data-id="${a.id}" class="${changed ? 'pend' : ''}"><a class="cv" href="#${a.id}" tabindex="-1">${sleeve(a)}</a>
    <a class="ti" href="#${a.id}"><b>${esc(a.artist)}</b> · <span class="t">${esc(a.title)}</span><span class="m">${a.year ? esc(a.year) + ' · ' : ''}${mediaLabel(a)}</span></a>
    <span class="pl">${(r => pfReal(r) ? `<a class="pfdot" href="${esc(r.u)}" target="_blank" rel="noopener" title="Pitchfork review: ${pfScore(r.s)}${r.y ? ' (' + r.y + ')' : ''}" aria-label="Pitchfork review, ${pfScore(r.s)}"><b>${pfScore(r.s)}</b></a>` : '')([a.id, ...(a.alsoIds || []), a.cdId].map(i => i && PF[i]).find(pfReal))}${uri ? `<button class="mini-play mine" type="button" data-album="${a.id}" data-uri="${esc(uri)}" data-label="${esc(a.title)}" aria-label="Play ${esc(a.title)}" title="Play from the first song"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M1.4 1.2v9.6l7.6-4.8z"/></svg></button>` : ''}</span>
    <span class="act"><a class="pg" href="#${a.id}">Album page →</a><span class="stars" role="group" aria-label="Stars">${[1,2,3,4,5].map(i => `<button type="button" class="st${i <= show ? ' on' : ''}" data-star="${i}" aria-label="${i} star${i > 1 ? 's' : ''}">${STAR_SVG}</button>`).join('')}</span></span>
    <button type="button" class="sbtn ent${changed ? '' : ' off'}"${changed ? '' : ' disabled'} data-enter="1"><span>Enter</span></button>
    ${changed ? `<span class="hint">${pend ? `${pend} star${pend > 1 ? 's' : ''} chosen · press Enter to ${saved ? 'save the new rating' : 'move it up to the rated list'}` : 'Rating cleared · press Enter to move it back to Not rated yet'}</span>` : ''}</li>`;
}
function renderRateList(){
  const box = ROOT.querySelector('#rateList'); if (!box) return;
  // an album page whose main copy changed (a new copy joined it, e.g. Blur's Magic Whip picture disc) keeps the rating given to its other copy
  { const R0 = RATINGS(); let moved = 0;
    ALBUMS.forEach(a => { if (R0[a.id]) return; const o = (a.alsoIds || []).find(i => (R0[i] || {}).s); if (o){ R0[a.id] = Object.assign({}, R0[o]); moved++; } });
    if (moved) rateSave(RATE_KEY, R0); }
  const R = RATINGS(), q = sfold(rateState.q.trim());
  const match = a => !q || qHas(sfold(a.artist + ' ' + a.title), q);
  const byArtist = (x, y) => artistSortKey(x).localeCompare(artistSortKey(y)) || String(x.year || '').localeCompare(String(y.year || '')) || x.title.localeCompare(y.title);
  const rated = ALBUMS.filter(a => (R[a.id] || {}).s), unrated = ALBUMS.filter(a => !(R[a.id] || {}).s);
  const counts = [5,4,3,2,1].map(n => rated.filter(a => R[a.id].s === n).length);
  const meta = rateLoad(RATE_META), since = Object.values(R).filter(r => r.t > (meta.t || 0)).length;
  ROOT.querySelector('#rateTally').innerHTML = `<span><span class="n">${num(rated.length)}</span> rated</span><span><span class="n">${num(unrated.length)}</span> to go</span>${counts.map((c, i) => `<span><span class="sm">${'★'.repeat(5 - i)}</span> ${c}</span>`).join('')}
    <span class="bk${since >= 25 ? ' due' : ''}">${meta.t ? `Last backup: ${new Date(meta.t).toLocaleString([], { month:'short', day:'numeric', hour:'numeric', minute:'2-digit' })} · ${since} rating${since === 1 ? '' : 's'} since` : `No backup yet${since ? ` · ${since} rating${since === 1 ? '' : 's'} to save` : ''}`}</span>`;
  let html = '';
  if (!rateState.unrated) for (const n of [5,4,3,2,1]) {
    const L = rated.filter(a => R[a.id].s === n && match(a)).sort(byArtist);
    if (L.length) html += `<h3><span class="sm">${'★'.repeat(n)}</span> ${n} star${n > 1 ? 's' : ''} <small>${L.length} album${L.length === 1 ? '' : 's'}</small></h3><ol>${L.map(a => rateRow(a, R)).join('')}</ol>`;
  }
  const U = unrated.filter(match).sort(byArtist);
  html += `<h3>Not rated yet <small>${num(U.length)} album${U.length === 1 ? '' : 's'}, by artist</small></h3><ol>${U.map(a => rateRow(a, R)).join('')}</ol>`;
  if (!U.length && q && !html.includes('<li')) html = '<p class="none">No albums match.</p>';
  box.innerHTML = html;
}
function renderRate(){
  $('#view').innerHTML = `<div id="rate"><h2>Rate the Collection</h2>
    <p class="sub">A private page: your ratings are kept in this browser only, and nobody else can see them. Click the stars, then Enter. Save a backup now and then, and load it on your other devices.</p>
    <div class="tally" id="rateTally"></div>
    <div class="bar"><input id="rateQ" type="search" placeholder="Search artist or title" value="${esc(rateState.q)}" autocomplete="off">
      <button type="button" class="sbtn${rateState.unrated ? '' : ' off'}" id="rateUnrated"><span>Unrated only</span></button>
      <button type="button" class="sbtn" id="rateSave"><span>Save backup</span></button>
      <button type="button" class="sbtn" id="rateLoad"><span>Load backup</span></button><input type="file" id="rateFile" accept=".json,application/json" hidden></div>
    <p class="msg" id="rateSync">${(() => { const mine = RATINGS(), diff = ALBUMS.filter(a => (mine[a.id] && mine[a.id].s || 0) !== (+RATED[a.id] || 0)).length,
      top = Object.values(mine).filter(r => r.s === 5).length;
      return diff ? `${diff} rating${diff === 1 ? '' : 's'} here differ${diff === 1 ? 's' : ''} from the site (you have ${top} five-star albums). Save backup, then run publish_site.py to update the site.` : `The site has all your ratings (${top} five-star albums in the mrjonessf Top 100).`; })()}</p>
    <p class="msg" id="rateMsg" role="status"></p>
    <div id="rateList"></div></div>`;
  renderRateList();
  let t; $('#rateQ').addEventListener('input', e => { const v = e.currentTarget.value; clearTimeout(t); t = setTimeout(() => { rateState.q = v; renderRateList(); }, 200); });   // read now: inside the shadow root e.target points at the host once the event is over
  $('#rateUnrated').addEventListener('click', () => { rateState.unrated = !rateState.unrated; $('#rateUnrated').classList.toggle('off', !rateState.unrated); renderRateList(); });
  $('#rateSave').addEventListener('click', () => {
    const R = RATINGS(), n = Object.values(R).filter(r => r.s).length, now = Date.now();
    const data = { kind: 'the-collection-ratings', saved: new Date(now).toISOString(), ratings: R,
      albums: Object.fromEntries(Object.entries(R).filter(([, r]) => r.s).map(([id]) => { const a = ALBUMS.find(x => x.id === id); return [id, a ? a.artist + ' - ' + a.title : '']; })) };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; const dd = new Date(now); link.download = `collection-ratings-${dd.getFullYear()}-${String(dd.getMonth() + 1).padStart(2, '0')}-${String(dd.getDate()).padStart(2, '0')}.json`;
    document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    rateSave(RATE_META, { t: now }); $('#rateMsg').textContent = `Saved ${n} rating${n === 1 ? '' : 's'} to your Downloads folder. Run publish_site.py to put them on the site (Favorites, the mrjonessf Top 100). Move the file into Box to load it on another device.`; renderRateList();
  });
  $('#rateLoad').addEventListener('click', () => $('#rateFile').click());
  $('#rateFile').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(txt => {
      const d = JSON.parse(txt), inc = (d && d.ratings) || {}, R = RATINGS(); let added = 0, updated = 0;
      for (const [id, r] of Object.entries(inc)) {
        if (!r || typeof r.t !== 'number') continue;
        const mine = R[id];
        if (!mine) { R[id] = r; if (r.s) added++; }
        else if (r.t > mine.t) { if (r.s !== mine.s) updated++; R[id] = r; }   // the newer rating wins
      }
      rateSave(RATE_KEY, R); rateState.pending = {};
      const st = Date.parse(d.saved || '') || 0, m = rateLoad(RATE_META); if (st > (m.t || 0)) rateSave(RATE_META, { t: st });   // what came from a backup is already saved
      $('#rateMsg').textContent = `Loaded ${Object.values(inc).filter(r => r && r.s).length} ratings from ${f.name} (${added} new, ${updated} updated).`;
      renderRateList();
    }).catch(() => { $('#rateMsg').textContent = "That file couldn't be read. Choose a collection-ratings file saved from this page."; });
    e.target.value = '';
  });
  $('#rateList').addEventListener('click', e => {
    const li = e.target.closest('li[data-id]'); if (!li) return;
    const id = li.dataset.id, star = e.target.closest('[data-star]'), enter = e.target.closest('[data-enter]');
    if (star) {
      const n = +star.dataset.star, saved = stars(id), cur = id in rateState.pending ? rateState.pending[id] : saved;
      rateState.pending[id] = n === cur ? 0 : n;   // the same star again clears it
      if (rateState.pending[id] === saved) delete rateState.pending[id];
      const R = RATINGS(); li.outerHTML = rateRow(ALBUMS.find(a => a.id === id), R); return;
    }
    if (enter && id in rateState.pending) {
      // keep the row after this one where it is on screen while the list re-sorts
      const next = li.nextElementSibling || li.previousElementSibling, nid = next && next.dataset.id, top = next && next.getBoundingClientRect().top;
      const R = RATINGS(); R[id] = { s: rateState.pending[id], t: Date.now() }; rateSave(RATE_KEY, R); delete rateState.pending[id];
      renderRateList();
      const again = nid && ROOT.querySelector(`#rateList li[data-id="${nid}"]`); if (again) window.scrollBy(0, again.getBoundingClientRect().top - top);
    }
  });
}

// Rate the Songs: a second private page, for star ratings of single songs (later: a Top Songs page).
// Ratings live in this browser (localStorage), saved and loaded with a backup file like the album ratings.
const SONG_HASH = 'songs-5c1e7a29';
const SONG_KEY = 'tc-song-ratings', SONG_META = 'tc-song-ratings-backup';
const songState = { q: '', unrated: false, show: 0, upto: 40 };
const SONGR = () => rateLoad(SONG_KEY);
const songKey = (a, t, i) => `${a.id}|${t.p || i + 1}`;   // album page id + the song's place on the album (A1, 2, ...)
const albumStars = a => stars(a.id) || +RATED[a.id] || 0;   // the album's own rating (from the album rating page), shown, not changed here
// only songs with a play link can be ranked; an album joins the page once any of its songs gets one
const songAlbums = () => ALBUMS.filter(a => a.tracks && a.tracks.some(t => t.sp));
// a song's ranking: my own browser's (not yet published) first, then the published one
const songRankIn = (L, k) => k in L ? (L[k].s || 0) : +(SONG_PUB[k] || 0);
// an album's song rankings (one per track), or null when no song on it is ranked yet
const songRanks = a => { const L = SONGR(), r = a.tracks.map((t, i) => t.sp ? songRankIn(L, songKey(a, t, i)) : -1); return r.some(n => n > 0) ? r : null; };   // -1: no play link, no ranking
const octoPick = n => { ensureOcto(); return `<span class="octr pick" role="group" aria-label="Rank this song">${[3, 2, 1].map(v => `<button type="button" class="ob" data-oct="${v}" aria-label="${v} octopus${v > 1 ? 'es' : ''}">${octoSvg(v <= n)}</button>`).join('')}</span>`; };
const octoMini = n => { ensureOcto(); return `<span class="octr mini">${Array.from({ length: n }, () => octoSvg(true)).join('')}</span>`; };
function songTally(S){
  const vals = [], all = songAlbums(); let total = 0;
  all.forEach(a => a.tracks.forEach((t, i) => { if (!t.sp) return; total++; const n = songRankIn(S, songKey(a, t, i)); if (n) vals.push(n); }));
  const counts = [3, 2, 1].map(n => vals.filter(v => v === n).length);
  const meta = rateLoad(SONG_META), since = Object.values(S).filter(r => r.t > (meta.t || 0)).length;
  ROOT.querySelector('#rateTally').innerHTML = `<span><span class="n">${num(vals.length)}</span> songs ranked</span><span><span class="n">${num(total - vals.length)}</span> not ranked</span>${counts.map((c, i) => `<span>${octoMini(3 - i)} ${c}</span>`).join('')}
    <span class="bk${since >= 25 ? ' due' : ''}">${meta.t ? `Last backup: ${new Date(meta.t).toLocaleString([], { month:'short', day:'numeric', hour:'numeric', minute:'2-digit' })} · ${since} ranking${since === 1 ? '' : 's'} since` : `No backup yet${since ? ` · ${since} ranking${since === 1 ? '' : 's'} to save` : ''}`}</span>`;
  ROOT.querySelectorAll('#songStars [data-show]').forEach(b => { const n = +b.dataset.show; b.classList.toggle('off', songState.show !== n); b.querySelector('small').textContent = counts[3 - n]; });
}
function songRow(a, t, i, S, withAlbum){
  const k = songKey(a, t, i), s = songRankIn(S, k);
  const name = t.sp ? `<button class="song" type="button" data-album="${a.id}" data-uri="spotify:track:${esc(t.sp)}" data-label="${esc(t.t)}" aria-label="Play ${esc(t.t)} on Spotify"><span class="ic">▶</span><span>${esc(t.t)}</span></button>` : esc(t.t);
  return `<li data-k="${esc(k)}" class="${s ? 'done' : ''}"><span class="ps">${esc(t.p || i + 1)}</span>
    <span class="nm">${name}${withAlbum ? `<a class="from" href="#${a.id}">${esc(a.artist)} · ${esc(a.title)}</a>` : ''}</span>
    <span class="dur">${esc(t.d || '')}</span>
    ${octoPick(s)}</li>`;
}
function songAlbum(a, S, only){
  const n = albumStars(a);
  const rows = a.tracks.map((t, i) => !t.sp || (only && !only(t)) ? '' : songRow(a, t, i, S)).join('');
  return `<div class="alb" data-id="${a.id}"><div class="ah"><a class="cv" href="#${a.id}" tabindex="-1">${sleeve(a)}</a>
    <a class="ti" href="#${a.id}"><b>${esc(a.artist)}</b> · <span class="t">${esc(a.title)}</span>${(v => v ? ` <span class="beamini${v[0] <= 3 ? ' top' : ''}" title="BestEverAlbums: #${v[0]} of ${esc(a.artist)}'s albums${v[1] < 1e7 ? ` (#${v[1].toLocaleString()} overall)` : ''}"><b>${v[0]}</b></span>` : '')(beaPlace(a))}<span class="m">${a.year ? esc(a.year) + ' · ' : ''}${mediaLabel(a)} · ${(n => `${n} song${n === 1 ? '' : 's'}`)(a.tracks.filter(t => t.sp).length)}${a.tracks.some(t => !t.sp) ? ` <i>(${a.tracks.filter(t => !t.sp).length} without a play link)</i>` : ''}</span></a>
    <span class="ast" title="Album rating (set on the album rating page)"><span class="lb">ALBUM</span>${[1,2,3,4,5].map(i => `<span class="${i <= n ? 'on' : ''}">${STAR_SVG}</span>`).join('')}${n ? '' : '<small>album not rated</small>'}</span></div>
    <ol class="sg">${rows}</ol></div>`;
}
function renderSongList(){
  const box = ROOT.querySelector('#songList'); if (!box) return;
  const S = SONGR(), q = sfold(songState.q.trim());
  const ALL = songAlbums().sort((x, y) => artistSortKey(x).localeCompare(artistSortKey(y)) || String(x.released || x.year || '').localeCompare(String(y.released || y.year || '')) || x.title.localeCompare(y.title));
  songTally(S);
  // the songs ranked N octopuses so far (a button above the albums)
  let picked = '';
  if (songState.show) {
    const L = [];
    ALL.forEach(a => a.tracks.forEach((t, i) => { if (t.sp && songRankIn(S, songKey(a, t, i)) === songState.show) L.push([a, t, i]); }));
    picked = `<h3>${octoMini(songState.show)} ${songState.show}-octopus songs <small>${L.length} so far, by artist</small></h3>`
      + (L.length ? `<ol class="sg">${L.map(([a, t, i]) => songRow(a, t, i, S, true)).join('')}</ol>` : '<p class="none">None yet.</p>');
  }
  ROOT.querySelector('#songPicked').innerHTML = picked;
  // the albums: search finds artist, album or song; Unrated shows albums with a song not rated yet
  const hitAlbum = a => !q || qHas(sfold(a.artist + ' ' + a.title), q);
  const hitSong = t => qHas(sfold(t.t), q);
  let L = ALL.filter(a => hitAlbum(a) || a.tracks.some(t => t.sp && hitSong(t)));
  if (songState.unrated) L = L.filter(a => a.tracks.some((t, i) => t.sp && !songRankIn(S, songKey(a, t, i))));
  const shown = L.slice(0, songState.upto);
  box.innerHTML = `<h3>${songState.unrated ? 'Albums with songs not ranked yet' : 'All albums'} <small>${num(L.length)} album${L.length === 1 ? '' : 's'}, by artist, then year</small></h3>`
    + (shown.length ? shown.map(a => songAlbum(a, S, q && !hitAlbum(a) ? hitSong : null)).join('') : '<p class="none">No albums or songs match.</p>')
    + (L.length > shown.length ? `<span class="more" id="songMore">Showing ${shown.length} of ${num(L.length)} albums · scroll for more</span>` : '');
  const more = ROOT.querySelector('#songMore');
  if (more && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); songState.upto += 40; renderSongList(); } }, { rootMargin: '600px' });
    io.observe(more);
  }
}
function renderSongs(){
  songState.upto = 40;
  $('#view').innerHTML = `<div id="rate" class="songpg"><h2>Rate the Songs</h2>
    <p class="sub">A private page, like the album rating page. Rank a song 1, 2 or 3 octopuses: click an octopus to light it and the ones to its right (click the same one again to clear). Songs can be left blank. Each album's own star rating is shown and doesn't change here. Rankings are kept in this browser: Save backup, then run publish_site.py to put them on the album pages and the Top Songs page.</p>
    <div class="tally" id="rateTally"></div>
    <div class="bar"><input id="rateQ" type="search" placeholder="Search artist, album or song" value="${esc(songState.q)}" autocomplete="off">
      <button type="button" class="sbtn${songState.unrated ? '' : ' off'}" id="rateUnrated"><span>Unrated only</span></button>
      <button type="button" class="sbtn" id="rateSave"><span>Save backup</span></button>
      <button type="button" class="sbtn" id="rateLoad"><span>Load backup</span></button><input type="file" id="rateFile" accept=".json,application/json" hidden></div>
    <div class="starbtns" id="songStars">${[3, 2, 1].map(n => `<button type="button" class="sbtn off" data-show="${n}"><span>${n} OCTOPUS${n > 1 ? 'ES' : ''} <small></small></span></button>`).join('')}</div>
    <p class="msg" id="rateMsg" role="status"></p>
    <div class="picked" id="songPicked"></div>
    <div id="songList"></div></div>`;
  renderSongList();
  let tm; $('#rateQ').addEventListener('input', e => { const v = e.currentTarget.value; clearTimeout(tm); tm = setTimeout(() => { songState.q = v; songState.upto = 40; renderSongList(); }, 250); });
  $('#rateUnrated').addEventListener('click', () => { songState.unrated = !songState.unrated; songState.upto = 40; $('#rateUnrated').classList.toggle('off', !songState.unrated); renderSongList(); });
  $('#songStars').addEventListener('click', e => { const b = e.target.closest('[data-show]'); if (!b) return; songState.show = songState.show === +b.dataset.show ? 0 : +b.dataset.show; renderSongList(); });
  $('#rateSave').addEventListener('click', () => {
    const S = SONGR(), n = Object.values(S).filter(r => r.s).length, now = Date.now();
    const byId = Object.fromEntries(ALBUMS.map(a => [a.id, a]));
    const songs = Object.fromEntries(Object.entries(S).filter(([, r]) => r.s).map(([k]) => { const [id, p] = k.split('|'), a = byId[id], t = a && a.tracks.find((x, i) => String(x.p || i + 1) === p); return [k, a && t ? `${a.artist} - ${t.t} (${a.title})` : '']; }));
    const url = URL.createObjectURL(new Blob([JSON.stringify({ kind: 'the-collection-song-ratings', saved: new Date(now).toISOString(), ratings: S, songs }, null, 1)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; const dd = new Date(now); link.download = `collection-song-ratings-${dd.getFullYear()}-${String(dd.getMonth() + 1).padStart(2, '0')}-${String(dd.getDate()).padStart(2, '0')}.json`;
    document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    rateSave(SONG_META, { t: now }); $('#rateMsg').textContent = `Saved ${n} song ranking${n === 1 ? '' : 's'} to your Downloads folder. Run publish_site.py to put them on the site (album pages, Top Songs). Move the file into Box to load it on another device.`; renderSongList();
  });
  $('#rateLoad').addEventListener('click', () => $('#rateFile').click());
  $('#rateFile').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(txt => {
      const d = JSON.parse(txt); if (!d || d.kind !== 'the-collection-song-ratings') throw 0;
      const inc = d.ratings || {}, S = SONGR(); let added = 0, updated = 0;
      for (const [k, r] of Object.entries(inc)) {
        if (!r || typeof r.t !== 'number') continue;
        if (!S[k]) { S[k] = r; if (r.s) added++; } else if (r.t > S[k].t) { if (r.s !== S[k].s) updated++; S[k] = r; }   // the newer rating wins
      }
      rateSave(SONG_KEY, S);
      const st = Date.parse(d.saved || '') || 0, m = rateLoad(SONG_META); if (st > (m.t || 0)) rateSave(SONG_META, { t: st });
      $('#rateMsg').textContent = `Loaded ${Object.values(inc).filter(r => r && r.s).length} song ratings from ${f.name} (${added} new, ${updated} updated).`;
      renderSongList();
    }).catch(() => { $('#rateMsg').textContent = "That file couldn't be read. Choose a collection-song-ratings file saved from this page."; });
    e.target.value = '';
  });
  // an octopus: saved right away; the list keeps its place (rows only redraw themselves)
  ROOT.querySelector('#rate').addEventListener('click', e => {
    const ob = e.target.closest('[data-oct]'); if (!ob) return;
    const li = ob.closest('li[data-k]'); if (!li) return;
    const k = li.dataset.k, S = SONGR(), n = +ob.dataset.oct, cur = songRankIn(S, k);
    S[k] = { s: n === cur ? 0 : n, t: Date.now() }; rateSave(SONG_KEY, S);
    ROOT.querySelectorAll(`li[data-k="${CSS.escape(k)}"]`).forEach(x => {
      x.classList.toggle('done', !!S[k].s);
      x.querySelectorAll('[data-oct] svg').forEach(g => { const on = +g.parentNode.dataset.oct <= S[k].s; g.classList.toggle('on', on); g.classList.toggle('off', !on); });
    });
    songTally(S);
  });
}

function route(){
  requestAnimationFrame(sizeHomeSign);
  const h = location.hash.slice(1);
  const a = ALBUMS.find(x => x.id === h) || ALBUMS.find(x => (x.alsoIds || []).includes(h));   // old links to a combined copy still work
  STAGE().classList.toggle('home', !a && !h.startsWith('artist-') && h !== 'live' && h !== 'top100' && h !== 'top-songs');
  STAGE().classList.toggle('albumpg', !!a);
  STAGE().classList.toggle('photo', !a && !h.startsWith('artist-') && h !== 'live' && h !== 'top100' && h !== 'top-songs');   // the photo banner shows on the home page only
  requestAnimationFrame(placeSpNote);
  const f = /^(genre|style|person)=(.+)$/.exec(h);
  if (f){   // a genre or style box on an album page: show the whole collection filtered to it
    Object.assign(state, { q:'', format:[], fav:[], decade:[], genre:[], style:'', person:'', best:[], newyr:[] }); const v = decodeURIComponent(f[2]); state[f[1]] = f[1] === 'genre' ? [v] : f[1] === 'person' ? pkeyA(v) : v;
    renderShelf(); toTop(); refreshHighlight(); return;
  }
  if (h === BUY_HASH){ STAGE().classList.remove('home', 'albumpg', 'artistpg', 'livepg'); STAGE().classList.add('photo', 'ratepg'); renderBuy(); toTop(); return; }
  if (h === SONG_HASH){ STAGE().classList.remove('home', 'albumpg', 'artistpg', 'livepg'); STAGE().classList.add('photo', 'ratepg'); renderSongs(); toTop(); return; }
  if (h === RATE_HASH){ STAGE().classList.remove('home', 'albumpg', 'artistpg', 'livepg'); STAGE().classList.add('photo', 'ratepg'); renderRate(); toTop(); return; }
  STAGE().classList.remove('ratepg');
  STAGE().classList.toggle('livepg', h === 'live' || h === 'top100' || h === 'top-songs' || h === 'shelves');
  STAGE().classList.toggle('artistpg', h.startsWith('artist-'));
  if (a) renderAlbum(a);
  else if (h === 'top100') { renderTop100(); toTop(); }
  else if (h === 'top-songs') { renderTopSongs(); toTop(); }
  else if (h === 'shelves') { renderWall(); toTop(); }
  else if (h === 'live') { liveState.sort = 'date'; renderLive(); toTop(); }   // every visit starts in date order
  else if (h.startsWith('artist-')) renderArtist(h.slice(7));
  else renderShelf();
  if (a || h.startsWith('artist-')) toTop();
  refreshHighlight();
}
STAGE().style.setProperty('--banner', `url("${BASE}images/receiver-full.jpg")`);
STAGE().style.setProperty('--banner-sm', `url("${BASE}images/receiver-1400.jpg")`);
window.addEventListener('hashchange', route);
route();


    })();
  }).catch(function (e) { root.innerHTML = '<p style="font-family:sans-serif">The Collection could not load (' + e + ').</p>'; });
})();

/* Black version extras (from black_extras.js, added by build_black.py): the black theme, the filter column on the left of the
   home page, Filters / CLEAR ALL / SHOW FILTERS, EXPAND / CONTRACT per section, Shelf View, and the wheel and scroll handling. */
(async () => {
  const css = "/* ===== Option B2 test page: black, filters in a left column (safe to delete with b2.html and b2.js) ===== */\n:host{--paper:#0a0a0b;--panel:#17171a;--line:#2c2c31;--muted:#a9a6ad;--ink:#f3f0ea;--accent:#ff7a3d;--on-ink:#0a0a0b;\n  --sleeve-shadow:rgba(0,0,0,.7);--shadow-near:rgba(0,0,0,.8);--vinyl:#050505;--vinyl-hi:#777;background:#0a0a0b;color:#f3f0ea}\n.beamini b{color:#4be37f;text-shadow:0 0 2px rgba(75,227,127,.9),0 0 7px rgba(75,227,127,.5)}\n.meta-row{position:relative;z-index:2}\n.meta .t{color:#fff;-webkit-text-fill-color:#fff;font-weight:700}\n\n/* ---- layout: filters on the left (300px), search, shelf and covers on the right ---- */\n.wrap.home #view:has(> .filters){display:grid;grid-template-columns:336px minmax(0,1fr);column-gap:0;align-items:start}\n.wrap.home #view:has(> .filters) > :not(.filters){margin-left:36px}\n.wrap.home #view:has(> .filters) > *{grid-column:2;min-width:0}\n.wrap.home #view:has(> .filters) > .filters{grid-column:1;grid-row:1 / span 30;align-self:start;position:sticky;top:0;max-height:100vh;overflow-y:auto;overscroll-behavior:contain;overflow-anchor:none;display:flex;flex-direction:column;gap:22px;margin:0;padding:8px 36px 40px 4px;box-sizing:border-box;border-right:1px solid #26262e;scrollbar-width:thin;scrollbar-color:#4a4a56 transparent}\n.wrap.home .tools{flex-wrap:wrap}\n.wrap.home .filter-row{display:flex;flex-direction:column;align-items:stretch;gap:9px;margin:0}\n.wrap.home .filter-row:has(.chips[data-kind=\"format\"]){order:90}                      /* Media goes to the bottom */\n.wrap.home .filter-row > .label{font-size:11px;letter-spacing:2px;color:#a9a6ad;width:auto;min-width:0;line-height:1.2;height:auto}\n.wrap.home .filter-row br{display:none}\n.wrap.home .chips{display:block;width:100%}\n.wrap.home .chips > .chip[data-v=\"\"], .wrap.home .chips > .row-more, .wrap.home .chips > .chip-gap{display:none!important}\n.wrap.home .chips .rest{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;max-width:none!important;width:100%;margin:0;box-sizing:border-box;padding:4px 6px 4px 4px;overflow:hidden}\n.wrap.home .chips .rest .chip{width:100%!important;min-width:0!important;max-width:none!important;margin:0}\n.wrap.home .chips[data-kind=\"fav\"] .rest .top{grid-column:1 / -1}\n.wrap.home .chips[data-kind=\"best\"] .rest{grid-template-columns:1fr}\n.wrap.home .chips[data-kind=\"genre\"] .rest{grid-template-columns:repeat(6,minmax(0,1fr));row-gap:6px}\n.wrap.home .chips[data-kind=\"genre\"] .rest > .b2cell{grid-column:span 2}\n.wrap.home .chips[data-kind=\"genre\"] .rest > .chip{grid-column:span 3}\n.wrap.home .chips[data-kind=\"genre\"] .rest > .gbreak{display:none}\n.wrap.home .chips[data-kind=\"cover\"] .rest{grid-template-columns:repeat(4,minmax(0,1fr));row-gap:6px}\n.wrap.home .chips[data-kind=\"genre\"] .rest .chip,.wrap.home .chips[data-kind=\"cover\"] .rest .chip{height:38px}\n.b2lab{font:500 11px/1.2 Poppins,sans-serif;color:#b9b6c2;text-align:center;margin:-2px 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n/* ---- every button stays lit; when a row has a choice, the others dim and the choice gets a white halo ---- */\n.wrap.home .chips .rest .chip{transition:filter .15s}\n.wrap.home .chips .rest .chip[aria-pressed=\"false\"]{filter:brightness(.8) saturate(.9)}\n.wrap.home .chips:has(> .chip[data-v=\"\"][aria-pressed=\"false\"]) .rest .chip[aria-pressed=\"false\"]{filter:brightness(.68) saturate(.8)}\n.wrap.home .chips:has(> .chip[data-v=\"\"][aria-pressed=\"false\"]) .rest .chip[aria-pressed=\"false\"] + .b2lab{opacity:.75}\n.wrap.home .chips:has(> .chip[data-v=\"\"][aria-pressed=\"false\"]) .rest .chip[aria-pressed=\"true\"]{filter:brightness(1.08);box-shadow:0 0 0 2px #fff,0 0 16px rgba(255,255,255,.55)}\n.wrap.home .chips:has(> .chip[data-v=\"\"][aria-pressed=\"false\"]) .rest .chip[aria-pressed=\"true\"] + .b2lab{color:#fff;font-weight:700}\n.wrap.home .chips .rest .chip[aria-pressed=\"false\"]:hover{filter:brightness(.95)}\n\n/* ---- the extra buttons this page adds ---- */\n.b2bar{display:flex;justify-content:space-between;align-items:center;gap:10px;order:-1}\n.b2bar .ttl{font:600 16px Poppins,sans-serif;color:#f3f0ea}\n.b2btn{position:relative;height:34px;padding:0 14px;border:0;border-radius:6px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;\n  background:radial-gradient(ellipse 70% 75% at 50% 50%,rgba(var(--t),.45),rgba(var(--t),0) 70%),linear-gradient(160deg,var(--w1),var(--w2));\n  font:800 12px/1 var(--f-head,Manrope),sans-serif;letter-spacing:.16em;color:transparent;-webkit-text-stroke:1px #fff;\n  text-shadow:0 0 2px rgba(var(--l),.95),0 0 6px rgba(var(--l),.8),0 0 12px rgba(var(--l),.5)}\n.b2btn::before{content:\"\";position:absolute;inset:3.5px;border-radius:4px;border:1.3px solid rgb(var(--t));pointer-events:none;\n  box-shadow:0 0 1.5px rgba(var(--t),1),0 0 4px rgba(var(--t),.9),0 0 9px rgba(var(--t),.55),inset 0 0 4px rgba(var(--t),.6)}\n.b2btn.org{--w1:#5e2a08;--w2:#281003;--t:255,140,56;--l:255,150,70}\n.b2btn.blu{--w1:#0b2a6e;--w2:#03133d;--t:46,119,250;--l:205,225,255}\n.b2btn[disabled]{filter:brightness(.4) saturate(.6);cursor:default}\n.b2shelf{order:99;display:flex;flex-direction:column;gap:8px}\n.b2shelf .b2btn{width:100%;height:44px;font-size:15px}\n.b2shelf .b2btn[aria-pressed=\"false\"]{filter:brightness(.8) saturate(.9)}\n.b2shelf .b2btn[aria-pressed=\"true\"]{box-shadow:0 0 0 2px #fff,0 0 16px rgba(255,255,255,.55)}\n.b2shelf small{font:500 11px Poppins,sans-serif;color:#8a8794;text-align:center}\n/* shelf off unless Shelf View is on (any number of albums) */\n.wrap.home:not(.b2-shelf-on) #decWall{height:0!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;visibility:hidden;border:0!important}\n@media (max-width:900px){\n  .wrap.home #view:has(> .filters){display:block}\n  .wrap.home #view:has(> .filters) > .filters{border-right:0;padding-right:0}\n}\n.b2cell:has(.chip .w) .b2lab{display:none}\n\n/* section heading: name on the left, EXPAND / CONTRACT centred in the column; open sections show every row */\n.wrap.home .b2head{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;min-height:30px}\n.wrap.home .b2head .label{grid-column:1}\n.wrap.home .b2head .b2exp{grid-column:2;height:28px;padding:0 12px;font-size:10px;letter-spacing:.18em}\n.wrap.home .filter-row.b2-open .chips .rest{max-height:none!important}\n/* search, sort, LIVE and TOP SONGS stay put at the top while the album covers scroll */\n.wrap.home #view:has(> .filters) > .tools{position:sticky;top:0;z-index:20;align-self:start;background:#0a0a0b;padding-top:10px;padding-bottom:30px;margin-bottom:0;box-shadow:0 10px 14px -10px rgba(0,0,0,.9)}\n/* LIVE / TOP SONGS sort buttons: all lit, the ones not chosen a little dimmer */\n.live-sort button[aria-pressed=\"false\"]{filter:brightness(.8) saturate(.9)}\n.live-sort button[aria-pressed=\"false\"]:hover{filter:brightness(.95)}\n/* Top 100 page: the banner is the same black as the page */\n.top-hero:not(.songs){background:#0a0a0b}\n/* album grids (home, artist pages, more albums): no \"4th Studio Album\" line; album pages keep it */\n.meta .ty{display:none}\n/* song octopuses: the unlit ones a third dimmer, the lit ones a quarter brighter */\n.octr svg.oc.off{fill:#8e8b87}\n.octr svg.oc.on{filter:brightness(1.25) drop-shadow(0 0 1px rgba(242,107,42,.9)) drop-shadow(0 0 3px rgba(242,107,42,.5))}\na.octr:hover svg.oc.on,a.octr:focus-visible svg.oc.on{filter:brightness(1.4) drop-shadow(0 0 1.5px rgba(242,107,42,1)) drop-shadow(0 0 5px rgba(242,107,42,.75))}\n/* Best Of badges on album pages: the neon badge and its letters 20% bigger (the words above and the rank below stay the same size) */\n.best-row .award{width:108px}\n.best-row .award .sg{zoom:1.2}\n\n/* home page: 6 album covers across on any desktop-size window (phones and tablets fit as many as suit the screen) */\n@media (min-width:1100px){\n  .wrap.home #view:has(> .filters) > .grid{grid-template-columns:repeat(6,minmax(0,1fr))}\n}\n\n/* album page: no pressing info (\"Original pressing\", \"2016 Reissue\", \"CD\") under the title; the details below still show it */\n.pill.ed{display:none !important}\n\n/* ---- phones and tablets (900px wide or less): one column. Search and sort sit at the top (not pinned), then the Filters bar\n   (tap SHOW to open the filter list, HIDE to fold it away), then the album covers ---- */\n.b2bar .b2bb{display:flex;gap:10px;align-items:center}\n.b2bar .b2ftog{display:none}\n@media (max-width:900px){\n  .wrap.home #view:has(> .filters) > :not(.filters){margin-left:0}\n  .wrap.home #view:has(> .filters) > .tools{position:static;box-shadow:none;padding-bottom:18px}\n  .wrap.home #view:has(> .filters) > .filters{position:static;max-height:none;overflow:visible;padding:10px 0 22px;margin:0 0 20px;border-right:0;border-bottom:1px solid #26262e}\n  .b2bar .b2ftog{display:inline-flex}\n  .wrap.home:not(.b2-fopen) #view > .filters > :not(.b2bar){display:none}\n}\n\n/* album pages: song-rating octopuses. Unlit 25% dimmer (#8e8b87 -> #6b6865), lit 25% brighter (brightness 1.25 -> 1.56) */\n.side .octr svg.oc.off{fill:#6b6865}\n.side .octr svg.oc.on{filter:brightness(1.56) drop-shadow(0 0 1px rgba(242,107,42,.9)) drop-shadow(0 0 3px rgba(242,107,42,.5))}\n.side a.octr:hover svg.oc.on,.side a.octr:focus-visible svg.oc.on{filter:brightness(1.75) drop-shadow(0 0 1.5px rgba(242,107,42,1)) drop-shadow(0 0 5px rgba(242,107,42,.75))}\n/* album pages: artist name under the album title 25% larger (18px -> 22px, the nearest standard size) */\n.album .by{font-size:22px}\n\n/* home filter column: the original site's own red More / CONTRACT buttons stay hidden (the neon EXPAND / CONTRACT signs do that job) */\n.wrap.home .filters .row-more{display:none !important}\n/* the CONTRACT sign at the bottom of an open section */\n.wrap.home .filter-row > .b2low{width:max-content;justify-self:start;align-self:start;height:28px;padding:0 12px;font-size:10px;letter-spacing:.18em;margin:14px 0 4px 2px}\n";   // filled in from black.css by build_black.py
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
