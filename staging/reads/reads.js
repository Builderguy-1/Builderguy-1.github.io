/* Inner pages. Two jobs:
   1. Fit the text to one screen. The browser's own columns do the flowing; this picks one or two columns, finds the lowest
      height that keeps the same number of pages (so columns end level) and turns pages. Every word stays in the page, in order.
      When the window is too small for that (or the text is zoomed a long way) the page simply scrolls.
   2. Mount the site's one sound button in its place, on this page's side. */
(function () {
  var root = document.documentElement, side = root.getAttribute('data-side') === 'hot' ? 1 : 0;

  // a cross-fade the browser skips or breaks off (Back, Forward, a quick second click) is no error: the page simply opens
  ['pageswap', 'pagereveal'].forEach(function (n) {
    window.addEventListener(n, function (e) {
      var v = e.viewTransition; if (!v) return;
      ['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (v[k] && v[k].catch) v[k].catch(function () {}); });
    });
  });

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

  function used(h) {                                            // columns the text takes at this height
    body.style.height = h + 'px';
    var w = stage.getBoundingClientRect().width, g = parseFloat(getComputedStyle(body).columnGap) || 0, cw = (w - g * (cols - 1)) / cols;
    return Math.round((stage.scrollWidth + g) / (cw + g));
  }
  function layout() {
    var first = firstOnPage();
    fill.remove(); body.style.height = body.style.columnCount = ''; pager.hidden = true;
    root.classList.add('paged'); root.classList.remove('one', 'short'); stage.scrollLeft = 0;
    var W = window.innerWidth, H = stage.clientHeight, low = window.innerHeight <= 520;
    if (H < 150) { root.classList.remove('paged'); pages = 1; at = 0; return done(); }
    var most = W >= 1000 || (low && W >= 700) ? (low ? 2 : +read.getAttribute('data-cols')) : 1;
        var fit = function (c) { cols = c; body.style.columnCount = c; return Math.ceil(used(H) / c); };
    if (most > 1 && !low) { root.classList.add('one'); H = stage.clientHeight; }          // a short note keeps one column and more of the picture
    pages = fit(1);
    if (pages > 1 || low) { root.classList.remove('one'); H = stage.clientHeight; pages = fit(most); if (pages > 1) { pager.hidden = false; H = stage.clientHeight; pages = fit(most); } }
    var hi = H, lo = body.classList.contains('parts') ? H : 40, target = pages * cols;          // a build page fills its first screen: what is hard and who it needs belong together
    while (hi - lo > 3) { var mid = (lo + hi) >> 1; if (used(mid) <= target && fits(mid)) hi = mid; else lo = mid; }
    var n = used(hi);
    if (n < target && pages > 1) body.appendChild(fill);          // the last page keeps its empty column, so it lines up
    stride = stage.getBoundingClientRect().width + (parseFloat(getComputedStyle(body).columnGap) || 0);
    pager.hidden = pages < 2; root.classList.toggle('short', pages < 2);
    at = 0; go(first ? pageOf(first) : 0, true);
    done();
  }
  function fits(h) { for (var i = 0; i < body.children.length; i++) if (body.children[i].offsetHeight > h) return false; return true; }
  function done() { root.classList.add('ready'); }
  function pageOf(el) { var r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); return stride ? Math.floor((r.left - s.left + stage.scrollLeft + 2) / stride) : 0; }
  function firstOnPage() { if (!at) return null; for (var i = 0; i < body.children.length; i++) if (pageOf(body.children[i]) === at) return body.children[i]; return null; }
  function go(i, quiet) {
    i = Math.max(0, Math.min(pages - 1, i));
    var moved = i !== at; at = i; stage.scrollLeft = i * stride;
    count.textContent = pages > 1 ? (i + 1) + ' of ' + pages : '';
    prev.setAttribute('aria-disabled', i === 0); next.setAttribute('aria-disabled', i === pages - 1);
    if (moved && !quiet) { root.classList.remove('turned'); void body.offsetWidth; root.classList.add('turned'); }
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
  function sign() { return [window.innerWidth, window.innerHeight].concat(Array.prototype.map.call(body.children, function (c) { return c.classList.contains('fill') ? '' : c.offsetHeight; })).join(); }
  function again() { clearTimeout(timer); timer = setTimeout(function () { if (sign() === seen) return; layout(); seen = sign(); }, 80); }
  layout(); seen = sign();
  if (document.fonts && document.fonts.status !== 'loaded' && !root.classList.contains('crossed')) root.classList.remove('ready');   // first visit: wait for the letters
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { layout(); seen = sign(); });
  window.addEventListener('resize', again); window.addEventListener('load', again);
  if (window.ResizeObserver) { var ro = new ResizeObserver(again); Array.prototype.forEach.call(body.children, function (c) { ro.observe(c); }); }
})();
