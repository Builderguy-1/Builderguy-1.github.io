/* Which room this screen gets. PC and tablet: the live one (hero.js). A phone: still pictures in the page, and the music by itself (music.js),
   so nothing is drawn while a thumb scrolls and nothing can cut into the sound. */
(function () {
  var root = document.documentElement, phone = matchMedia('(max-width:43.74em),(max-height:32.5em)').matches;
  function add(src) { var s = document.createElement('script'); s.type = 'module'; s.src = src; document.body.append(s); }
  /* the sound sign goes right after the menu in the keyboard's order */
  if (window.MutationObserver) { var mo = new MutationObserver(function () { var b = document.getElementById('bg-sound'), n = document.querySelector('.bar .nav'); if (b && n) { if (b.previousElementSibling !== n) n.after(b); mo.disconnect(); } }); mo.observe(document.body, { childList: true }); }
  /* PC and tablet: the room, and the movement of the words (motion.js brings motion.css); neither is ever asked for by a phone */
  if (!phone) { add('hero.js'); var m = document.createElement('script'); m.src = 'motion.js'; document.body.append(m); return; }
  root.classList.add('phone'); window.__ready = true;
  /* THE ROOM FILLS THE SCREEN AND STAYS. Five films of it, one camera; the one that belongs to the words on screen fades in over the last. Only it plays.
     A still lies under every film, so low power mode, data saver or a browser that plays nothing inline still gets the whole room */
  var stage = document.querySelector('.stage'), scenes = [].slice.call(document.querySelectorAll('.scene')), films = {}, now = '', top = 1, gone = 0;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, c = navigator.connection, still = calm || !!(c && (c.saveData || /2g/.test(c.effectiveType || '')));
  function film(n) {
    if (films[n]) return films[n];
    var f = stage.querySelector('[data-n="' + n + '"]');
    if (!f) { f = document.createElement('div'); f.className = 'film'; f.dataset.n = n; var i = new Image(); i.alt = ''; i.decoding = 'async'; i.sizes = '100vw'; i.srcset = 'room/full/' + n + '-s.webp 720w, room/full/' + n + '.webp 1080w'; f.append(i); stage.append(f); }
    return (films[n] = f);
  }
  function play(n) {
    var f = film(n), v = f.querySelector('video'); if (still) return;
    if (!v) {
      v = document.createElement('video'); v.muted = v.defaultMuted = v.loop = v.playsInline = true; v.preload = 'auto'; v.disableRemotePlayback = true; v.tabIndex = -1;
      ['muted', 'playsinline', 'webkit-playsinline', 'loop'].forEach(function (k) { v.setAttribute(k, ''); });
      [['hevc.mp4', 'video/mp4; codecs="hvc1"'], ['mp4', 'video/mp4']].forEach(function (k) { var q = document.createElement('source'); q.src = 'room/full/' + n + '.' + k[0]; q.type = k[1]; v.append(q); });
      v.addEventListener('timeupdate', function seen() { if (v.currentTime > 0.05) { v.classList.add('on'); v.removeEventListener('timeupdate', seen); } });
      f.append(v);
    }
    var p = v.play(); if (p) p.catch(function () { /* the still stays */ });
  }
  function show(n) {
    if (n === now) return; var was = films[now]; now = n; var f = film(n); play(n);
    f.style.zIndex = ++top; f.classList.add('on'); clearTimeout(gone);
    gone = setTimeout(function () { for (var k in films) if (k !== now) { films[k].classList.remove('on'); var v = films[k].querySelector('video'); if (v) v.pause(); } }, 950);
    scenes.forEach(function (x) { x.classList.toggle('here', x.id === n); });
    /* the next one is made ready while this one is read */
    var at = scenes.findIndex(function (x) { return x.id === n; }), then = scenes[at + 1]; if (then) setTimeout(function () { film(then.id); }, 600);
    if (was) { stage.classList.remove('turned'); void stage.offsetWidth; stage.classList.add('turned'); }
  }
  root.classList.add('staged'); show('top');
  if (window.IntersectionObserver) { var eye = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) show(e.target.id); }); }, { rootMargin: '-50% 0px -49% 0px' }); scenes.forEach(function (x) { eye.observe(x); });
    /* the words leave as soon as the thumb moves the page, and come back if it changes its mind: between two screens there is only the room */
    var steps = []; for (var q = 0; q <= 20; q++) steps.push(q / 20);
    var off = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('away', e.intersectionRect.height < .84 * Math.min(innerHeight, e.boundingClientRect.height)); }); }, { threshold: steps });
    scenes.forEach(function (x) { off.observe(x); }); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) play(now); });
  /* an app that asks for a touch before any film may run gets one */
  document.addEventListener('touchend', function () { play(now); }, { passive: true });
  import('./music.js').then(function (m) {
    m.mountMusic(document.getElementById('music-slot'), { base: './', credit: document.getElementById('music-credit') });
    /* the mix follows the screen that is being read: one calm change per screen, never one per frame */
    var W = { top: .5, torqwars: .9, notes: .1, skills: .5, contact: .5 }, at = '';
    if (window.IntersectionObserver) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var id = e.target.id; if (!e.isIntersecting || id === at) return; at = id; var w = W[id];
      try { localStorage.setItem('builderguy.world', w > .5 ? 'metal' : 'piano'); } catch (x) { /* this visit only */ }
      document.dispatchEvent(new CustomEvent('world', { detail: { w: w, seam: 1 - w, world: w > .5 ? 'metal' : 'piano', moving: true } })); }); }, { rootMargin: '-50% 0px -49% 0px' });
      [].forEach.call(document.querySelectorAll('.scene'), function (s) { io.observe(s); }); }
  }).catch(function () { /* the page is complete without it */ });
})();
