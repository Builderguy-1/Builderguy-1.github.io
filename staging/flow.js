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
  // the words of the first scene catch the light as it arrives (site.css)
  document.addEventListener('room:light', function () { root.classList.add('catching'); setTimeout(function () { root.classList.remove('catching'); }, 1300); });

  // THE ENDING ANSWERS THE OPENING. The last scene waits in low light; each of its three doors, pointed at, focused or touched, sends light across the
  // room (html[data-ask], read by stage.js), and "Work with me" throws sparks too. Leaving lets it fall. Where nothing hovers the light comes by itself,
  // once, when the scene has come to rest, and stays until the scene is left
  var askAt = 0, askT = 0, askOn = null, came = false;
  function send(a) {
    var r = a.getBoundingClientRect(), x = (r.left + Math.min(r.width / 2, 90)) / innerWidth, y = (r.top + r.height / 2) / innerHeight; root.dataset.ask = '1';
    if (performance.now() - askAt < 500 || !window.room) return; askAt = performance.now();
    try { window.room.link('build', x, y); if (a.matches('.ask--lead')) window.room.strike(x, y); } catch (q) { /* the page never waits for the room */ }
  }
  function door(e) {
    var a = e.target.closest && e.target.closest('.ask'); if (!a || a === askOn || (e.type === 'pointerover' && e.pointerType !== 'mouse') || (e.type === 'focusin' && !a.matches(':focus-visible'))) return;
    askOn = a; clearTimeout(askT); askT = setTimeout(function () { send(a); }, e.type === 'pointerdown' ? 0 : 70);
  }
  function shut(e) { if (!askOn || (e.relatedTarget && askOn.contains(e.relatedTarget))) return; askOn = null; clearTimeout(askT); if (!came) askT = setTimeout(function () { delete root.dataset.ask; }, 120); }
  function comes() {
    var c = document.getElementById('contact'), a = c && c.querySelector('.ask--lead'), idle = 0, seenOnce = false; if (!a) return;
    function rest() { var r = a.getBoundingClientRect(); if (seenOnce || root.dataset.scene !== 'contact' || r.top < 60 || r.bottom > innerHeight - 8) return; seenOnce = came = true; send(a); }
    addEventListener('scroll', function () {
      if (came && root.dataset.scene !== 'contact') { came = false; delete root.dataset.ask; }
      if (!seenOnce) { clearTimeout(idle); idle = setTimeout(rest, 650); }
    }, { passive: true });
    setTimeout(rest, 2500);      // came by a link straight to the last scene
  }

  function leave(e) { if (last && !(e.relatedTarget && last.contains(e.relatedTarget))) { last = null; clearTimeout(wait); } }
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    document.addEventListener('pointerover', ask); document.addEventListener('focusin', ask);
    document.addEventListener('pointerout', leave); document.addEventListener('focusout', leave);
    ['pointerover', 'focusin', 'pointerdown'].forEach(function (k) { document.addEventListener(k, door, { passive: true }); });
    ['pointerout', 'focusout'].forEach(function (k) { document.addEventListener(k, shut); });
    if (matchMedia('(hover:none)').matches) comes();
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
