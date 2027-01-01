/* FLOW, the front page's half (the reading pages' half is in reads/reads.js).
   One title travels between the page and the piece it opens (view-transition-name: piece, see "flow" in site.css and reads.css);
   coming back wakes the same live page where it was left; a page that is pointed at is fetched before it is asked for. */
(function () {
  var root = document.documentElement, KEY = 'builderguy.go', named = null, held = null;
  var quiet = function (v) { ['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (v[k] && v[k].catch) v[k].catch(function () {}); }); };
  function seen(el) { if (!el || el.closest('.risen')) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.bottom > 40 && r.top < innerHeight - 8; }
  // the title on this page that stands for the page at this address
  function twin(url) {
    var p; try { p = new URL(url).pathname; } catch (e) { return null; }
    var a = [].filter.call(document.querySelectorAll('.note__t,.acts a'), function (x) { return x.pathname === p; })[0];
    if (a && a.closest('#torqwars')) { var h = document.getElementById('torqwars-h'); return seen(h) ? h : null; }
    return seen(a) ? a : null;
  }
  function free() { if (named) named.style.viewTransitionName = ''; if (held) held.style.viewTransitionName = ''; named = held = null; }
  function name(url) {
    free(); held = document.querySelector('.note:target .note__t,#torqwars:target #torqwars-h'); if (held) held.style.viewTransitionName = 'none';
    named = twin(url); if (named) named.style.viewTransitionName = 'piece';
  }
  addEventListener('pageswap', function (e) { if (!e.viewTransition) return; quiet(e.viewTransition); if (e.activation && e.activation.entry) name(e.activation.entry.url); });
  addEventListener('pagereveal', function (e) {
    if (!e.viewTransition) return free();
    quiet(e.viewTransition); var n = window.navigation, from = n && n.activation && n.activation.from; if (from) name(from.url);
    e.viewTransition.finished.then(free, free);
  });
  // a reading page sent us back to this entry with the place it named: if that place is still on screen nothing moves
  addEventListener('pageshow', function () {
    var id = null; try { id = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (e) { /* stays where it was */ }
    var el = id && document.getElementById(id); if (!el) return;
    var r = el.getBoundingClientRect(); if (el.matches('.note') ? seen(el.querySelector('.note__t')) : r.top < innerHeight * .6 && r.bottom > innerHeight * .4) return;
    el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });

  // the room answers the title that is pointed at or focused: once, after a moment's rest, never in a run
  var wait = 0, last = null, at = 0;
  function ask(e) {
    var a = e.target.closest && e.target.closest('.note__t,.acts a,.half'); if (!a || a === last || (e.pointerType && e.pointerType !== 'mouse')) return;
    if (e.type === 'focusin' && !a.matches(':focus-visible')) return;
    last = a; clearTimeout(wait); wait = setTimeout(function () {
      if (performance.now() - at < 900 || !window.room) return; at = performance.now();
      var r = a.getBoundingClientRect(); try { window.room.link(a.matches('.note__t,.half--l') ? 'think' : 'build', (r.left + r.width / 2) / innerWidth, (r.top + r.height / 2) / innerHeight); } catch (x) { /* the page never waits for the room */ }
    }, 90);
  }
  function leave(e) { if (last && !(e.relatedTarget && last.contains(e.relatedTarget))) { last = null; clearTimeout(wait); } }
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    document.addEventListener('pointerover', ask); document.addEventListener('focusin', ask);
    document.addEventListener('pointerout', leave); document.addEventListener('focusout', leave);
  }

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
})();
