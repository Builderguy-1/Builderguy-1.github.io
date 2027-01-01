/* Inner pages. Two jobs:
   1. Fit the text to one screen. The browser's own columns do the flowing; this picks one or two columns, finds the lowest
      height that keeps the same number of pages (so columns end level) and turns pages. Every word stays in the page, in order.
      When the window is too small for that (or the text is zoomed a long way) the page simply scrolls.
   2. Mount the site's one sound button in its place, on this page's side. */
var PHONE_SCROLL = true;      // phones: true = a note is one ordinary scroll; false = pages to tap through, as on a PC
(function () {
  var root = document.documentElement, side = root.getAttribute('data-side') === 'hot' ? 1 : 0;

  // ---------- phones: one ordinary scroll ----------
  // .flow is all there is to it (the end of reads.css does the rest): the browser scrolls, nothing here listens to it or measures anything while it does
  var phone = window.matchMedia('(max-width: 699px), (max-width: 999px) and (max-height: 520px)');
  function flows() { return phone.matches && (PHONE_SCROLL || (window.innerWidth < 700 && !!document.querySelector('.log'))); }
  function flow() { root.classList.toggle('flow', flows()); }
  flow(); if (phone.addEventListener) phone.addEventListener('change', flow);

  // ---------- flow (the front page's half is src/ui/flow.js) ----------
  // one title travels: from the link that was followed to the title of the page it opens, and back. The title of the page carries the name by
  // itself (reads.css); where the link on this page is the one that travels, the name moves to it for that moment
  var nav = window.navigation, title = document.querySelector('article h1'), lent = null;
  function free() { if (lent) lent.style.viewTransitionName = ''; if (title) title.style.viewTransitionName = ''; lent = null; }
  function lend(url) {
    free(); var p; try { p = new URL(url).pathname; } catch (e) { return; }
    var a = [].filter.call(document.querySelectorAll('.partner a,.list li a'), function (x) { return x.pathname === p; })[0]; if (!a) return;
    if (title) title.style.viewTransitionName = 'none'; a.style.viewTransitionName = 'piece'; lent = a;
  }
  var back = function (act) { return act && act.navigationType === 'traverse' && act.from && act.entry && act.from.index > act.entry.index; };
  ['pageswap', 'pagereveal'].forEach(function (n) {
    window.addEventListener(n, function (e) {
      var v = e.viewTransition, act = e.activation || (nav && nav.activation); if (!v) return free();
      // a cross-fade the browser skips or breaks off (Back, Forward, a quick second click) is no error: the page simply opens
      ['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (v[k] && v[k].catch) v[k].catch(function () {}); });
      if (n === 'pageswap') { if (act && act.entry && !back(act)) lend(act.entry.url); else free(); }
      else { if (back(act)) lend(act.from.url); else free(); v.finished.then(free, free); }
    });
  });
  // a link to the front page wakes the one we came from, still running and where it was left; it is opened anew only when there is none
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !nav || !nav.entries || !nav.currentEntry) return;
    var home = function (p) { return p.replace(/index\.html$/, ''); }, p = home(a.pathname), i, all = nav.entries();
    if (a.origin !== location.origin || p !== home(new URL('../', location.href).pathname)) return;
    for (i = nav.currentEntry.index - 1; i >= 0; i--) if (all[i].url && home(new URL(all[i].url).pathname) === p) {
      try { sessionStorage.setItem('builderguy.go', a.hash.slice(1) || 'top'); } catch (x) { return; }
      e.preventDefault(); nav.traverseTo(all[i].key).finished.catch(function () {}); return;
    }
  });
  // a page of this site that is pointed at or touched: its words, its styles and its one picture are fetched before the click
  var had = {};
  function ahead(e) {
    var a = e.target.closest && e.target.closest('a[href]'), c = navigator.connection; if (!a || a.origin !== location.origin || a.pathname === location.pathname || !/\/reads\/([\w-]+\.html)?$/.test(a.pathname) || had[a.pathname] || (c && c.saveData)) return;
    had[a.pathname] = 1; var u = a.origin + a.pathname;
    fetch(u).then(function (r) { return r.ok ? r.text() : ''; }).then(function (s) {
      var d = new DOMParser().parseFromString(s, 'text/html'), q = d.querySelector('.scene source'), i = d.querySelector('.scene img');
      var pic = q && matchMedia(q.media).matches ? q.getAttribute('srcset') : i && i.getAttribute('src'); if (pic) new Image().src = new URL(pic, u).href;
      [].forEach.call(d.querySelectorAll('link[rel=stylesheet],script[src]'), function (x) { var v = new URL(x.getAttribute('href') || x.getAttribute('src'), u).href; if (!had[v]) { had[v] = 1; fetch(v).catch(function () {}); } });
    }).catch(function () { had[a.pathname] = 0; });
  }
  document.addEventListener('pointerover', ahead, { passive: true }); document.addEventListener('touchstart', ahead, { passive: true }); document.addEventListener('focusin', ahead);

  // a picture that is missing leaves the plain dark ground
  Array.prototype.forEach.call(document.querySelectorAll('.scene img, .sliver img'), function (i) {
    var off = function () { i.style.visibility = 'hidden'; };
    i.addEventListener('error', off); if (i.complete && !i.naturalWidth) off();
  });

  // ---------- sound ----------
  var slot = document.querySelector('[data-music-slot]');
  if (slot) {
    var credit = document.createElement('p');                   // the credit itself stands in the contact scene
    var mount = function (path, base) {
      return import(path).then(function (m) {
        var made = m.mountMusic(slot, { base: base, credit: credit });
        document.dispatchEvent(new CustomEvent('world', { detail: { w: side, world: side ? 'metal' : 'piano', moving: false, source: 'reads' } }));
        return made;
      });
    };
    mount('../music.js', '../').catch(function () {});
  }

  // ---------- one screen ----------
  var read = document.querySelector('[data-read]');
  if (!read) { root.classList.add('ready'); return; }
  var stage = read.querySelector('.stage'), body = read.querySelector('.body');
  var pager = document.querySelector('.pager'), prev = pager.querySelector('.prev'), next = pager.querySelector('.next'), count = pager.querySelector('.count');
  var fill = document.createElement('i'); fill.className = 'fill'; fill.setAttribute('aria-hidden', 'true');
  var pages = 1, at = 0, stride = 0, cols = 1;
  function blocks() { return [].concat.apply([], [].map.call(body.children, function (c) { return c.matches('.log') ? [].slice.call(c.children) : [c]; })); }          // a log flows entry by entry

  function used(h) {                                            // columns the text takes at this height
    body.style.height = h + 'px';
    var w = stage.getBoundingClientRect().width, g = parseFloat(getComputedStyle(body).columnGap) || 0, cw = (w - g * (cols - 1)) / cols;
    return Math.round((stage.scrollWidth + g) / (cw + g));
  }
  function unpaged() {                                         // the plain page; once it is plain, a moving address bar changes nothing
    if (stride || root.classList.contains('paged')) {
      fill.remove(); body.style.height = body.style.columnCount = ''; stage.scrollLeft = 0; pager.hidden = true;
      root.classList.remove('paged', 'one', 'short', 'split', 'last', 'turned'); ['--fit', '--air'].forEach(function (k) { root.style.removeProperty(k); });
    }
    pages = 1; at = stride = 0; root.classList.add('ready');
  }
  function layout() {
    flow(); if (root.classList.contains('flow')) return unpaged();
    var first = firstOnPage();
    fill.remove(); body.style.height = body.style.columnCount = ''; pager.hidden = true;
    root.classList.add('paged'); root.classList.remove('one', 'short'); stage.scrollLeft = 0;
    var W = window.innerWidth, H = stage.clientHeight, low = window.innerHeight <= 520;
    root.style.removeProperty('--fit'); root.style.removeProperty('--air'); root.classList.remove('split');
    if (H < 150) {
       root.classList.remove('paged', 'last'); pages = 1; at = 0; root.style.setProperty('--p', .5); return done(); }
    var most = W >= 1000 || (low && W >= 700) ? (low ? 2 : +read.getAttribute('data-cols')) : 1;
    var fit = function (c) { cols = c; body.style.columnCount = c; return Math.ceil(used(H) / c); };
    var wide = W >= 700 && !low && window.innerHeight > 520, parts = body.classList.contains('parts'), sizes = !wide ? [] : parts ? [1.375, 1.3125, 1.25, 1.1875, 1.125] : W >= 1000 ? [1.4375, 1.375, 1.3125, 1.25, 1.1875] : [1.4375, 1.375, 1.3125, 1.25];
    if (wide) root.style.setProperty('--fit', sizes[sizes.length - 1] + 'rem');
    if (most > 1 && !low) { root.classList.add('one'); H = stage.clientHeight; }          // a short note keeps one column and more of the picture
    pages = fit(1);
    if (pages > 1 || low) { root.classList.remove('one'); H = stage.clientHeight; pages = fit(most); if (pages > 1) { pager.hidden = false; H = stage.clientHeight; pages = fit(most); } }
    if (wide && parts && pages > 1) { root.classList.add('split'); pages = fit(most); }          // the whole log on the first page, who it needs and the facts on the second
    // on a wide screen the text then grows, and after it the space between the lines of thought, as far as the same number of pages allows
    var holds = function (name, list) {
      for (var i = 0; i < list.length; i++) { root.style.setProperty(name, list[i]); if (Math.ceil(used(H) / cols) <= pages && fits(H)) return; }
    };
    if (wide) holds('--fit', sizes.map(function (x) { return x + 'rem'; }));
    if (!low) holds('--air', ['1.3em', '1.15em', '1em', '.85em', '.7em']);
    var hi = H, lo = parts ? H : 40, target = pages * cols;
    while (hi - lo > 3) { var mid = (lo + hi) >> 1; if (used(mid) <= target && fits(mid)) hi = mid; else lo = mid; }
    var n = used(hi);
    if (n < target && pages > 1) body.appendChild(fill);          // the last page keeps its empty column, so it lines up
    stride = stage.getBoundingClientRect().width + (parseFloat(getComputedStyle(body).columnGap) || 0);
    pager.hidden = pages < 2; root.classList.toggle('short', pages < 2);
    at = 0; go(first ? pageOf(first) : 0, true);
    done();
  }
  function fits(h) { return blocks().every(function (b) { return b.offsetHeight <= h; }); }
  function done() { root.classList.add('ready'); if (pages < 2 && root.classList.contains('paged')) light(); }
  function pageOf(el) { var r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); return stride ? Math.floor((r.left - s.left + stage.scrollLeft + 2) / stride) : 0; }
  function firstOnPage() { return at ? blocks().filter(function (b) { return pageOf(b) === at; })[0] || null : null; }
  function go(i, quiet) {
    i = Math.max(0, Math.min(pages - 1, i));
    var moved = i !== at; at = i; stage.scrollLeft = i * stride;
    count.textContent = pages > 1 ? (i + 1) + ' of ' + pages : '';
    prev.setAttribute('aria-disabled', i === 0); next.setAttribute('aria-disabled', i === pages - 1);
    if (moved && !quiet) { root.classList.remove('turned'); void body.offsetWidth; root.classList.add('turned', 'lights'); }
    light();
  }
  // the light goes with the reading: --p runs from 0 on the first page to 1 on the last (reads.css moves the picture with it).
  // a text of one page has no turn to carry it, so there the light comes up once, when the text is there
  var risen = false;
  function light() {
    if (pages < 2 && !risen) {
      root.style.setProperty('--p', 0); if (!root.classList.contains('ready')) return;
      void root.offsetWidth; root.classList.add('lights', 'rise'); risen = true;
    }
    root.style.setProperty('--p', pages > 1 ? at / (pages - 1) : 1); root.classList.toggle('last', at === pages - 1);
  }
  prev.addEventListener('click', function () { go(at - 1); });
  next.addEventListener('click', function () { go(at + 1); });
  stage.addEventListener('focusin', function (e) { if (pages > 1) go(pageOf(e.target)); });
  stage.addEventListener('scroll', function () { if (pages > 1 && Math.abs(stage.scrollLeft - at * stride) > 2) go(Math.round(stage.scrollLeft / stride)); });
  document.addEventListener('keydown', function (e) {
    if (pages < 2 || e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key, t = e.target.closest && e.target.closest('a,button');
    if (k === ' ' && t) return;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) { e.preventDefault(); go(at + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === ' ') { e.preventDefault(); go(at - 1); }
    else if (k === 'Home') go(0); else if (k === 'End') go(pages - 1);
  });
  var tx = null, ty = 0;
  read.addEventListener('touchstart', function (e) { tx = e.touches.length === 1 ? e.touches[0].clientX : null; ty = e.touches[0].clientY; }, { passive: true });
  read.addEventListener('touchend', function (e) {
    if (tx === null || pages < 2) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 44) return;
    go(at + ((Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0 ? 1 : -1));
  }, { passive: true });
  var last = 0;
  window.addEventListener('wheel', function (e) {               // one push of the wheel or trackpad, one page; nothing is blocked
    if (pages < 2 || e.ctrlKey) return;
    var fresh = e.timeStamp - last > 180, d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; last = e.timeStamp;
    if (fresh && Math.abs(d) > 1) go(at + (d > 0 ? 1 : -1));
  }, { passive: true });

  // again when the window, the fonts or the reader's own text settings change
  var timer = 0, seen = '';
  function sign() { return [window.innerWidth, window.innerHeight].concat(blocks().map(function (c) { return c.classList.contains('fill') ? '' : c.offsetHeight; })).join(); }
  function again() { clearTimeout(timer); timer = setTimeout(function () { if (sign() === seen) return; layout(); seen = sign(); }, 80); }
  layout(); seen = sign();
  // a scroll is drawn once, in the letters it will keep: they get a moment to arrive, and a line too slow for that reads in the stand-in letters to the end
  if (root.classList.contains('flow')) {
    if (document.fonts && document.fonts.status !== 'loaded') {
      root.classList.add('wait');
      var show = function (late) { if (!root.classList.contains('wait')) return; if (late) root.classList.add('late'); root.classList.remove('wait'); };
      document.fonts.ready.then(function () { show(false); }); setTimeout(show, 1000, true);
    }
  } else if (document.fonts && document.fonts.status !== 'loaded' && !root.classList.contains('crossed')) root.classList.remove('ready');   // first visit: wait for the letters
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { layout(); seen = sign(); });
  window.addEventListener('resize', again); window.addEventListener('load', again);
  if (window.ResizeObserver) { var ro = new ResizeObserver(again); blocks().forEach(function (c) { ro.observe(c); }); }
})();
