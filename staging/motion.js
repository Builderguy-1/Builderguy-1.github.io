/* MOVEMENT OF THE WORDS, PC and tablet (home.js). The room's own movement is src/hero/main.js (passages).
   1. The words of a screen come up in order as the screen lands: once, 0.44 s in all. A screen that is already in the window, a fast scroll,
      a jump by link, the keyboard and Find never wait: whatever is needed is simply there.
   2. Pointing at, or focusing, a row, an essay, a skill or a button sends one pulse of light from the word to the ring (window.room.link). */
(function () {
  var root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion:reduce)');
  if (!window.IntersectionObserver || reduce.matches) return;
  var scenes = [].slice.call(document.querySelectorAll('.scene')), vh = function () { return root.clientHeight || innerHeight; };
  function show(s, plain) { if (!s.classList.contains('mo-wait')) return; if (!plain) s.classList.add('mo-in'); s.classList.remove('mo-wait'); if (!plain) setTimeout(function () { s.classList.remove('mo-in'); }, 700); }
  function arm() {
    root.classList.add('mo');
    var lastY = scrollY, lastT = performance.now(), fast = false;
    addEventListener('scroll', function () { var t = performance.now(), d = Math.abs(scrollY - lastY) / Math.max(t - lastT, 1); fast = d > 3.2; lastY = scrollY; lastT = t; }, { passive: true });      // more than three windows a second: nobody is reading, nothing plays
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (!e.isIntersecting) return; io.unobserve(e.target); var s = e.target.closest('.scene');
      show(s, fast || root.dataset.still === '1' || e.boundingClientRect.top < vh() * 0.45);      // already well up the window: it was leapt to, so it is just there
    }); }, { rootMargin: '0px 0px -16% 0px' });
    scenes.forEach(function (s) {
      var say = s.querySelector('.say'); if (!say) return;
      if (say.getBoundingClientRect().top < vh() * 0.9) return;      // what is on show when the page opens (first screen, reload, Back) is never touched
      [].forEach.call(say.children, function (c, i) { c.style.setProperty('--mo-i', Math.min(i, 5)); });
      s.classList.add('mo-wait'); io.observe(say);
    });
    /* nothing that is asked for by keyboard, by Find or by a reader that walks the page may be waiting */
    document.addEventListener('focusin', function (e) { var s = e.target.closest && e.target.closest('.scene'); if (s) show(s, true); });
    addEventListener('beforeprint', function () { scenes.forEach(function (s) { show(s, true); }); });
    reduce.addEventListener && reduce.addEventListener('change', function () { if (reduce.matches) scenes.forEach(function (s) { show(s, true); }); });
    setTimeout(function () { if (!window.__ready) scenes.forEach(function (s) { show(s, true); }); }, 6000);      // no room after six seconds: the plain page
  }
  var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'motion.css'; css.onload = arm; document.head.append(css);

  /* light from the word to the ring */
  var SEL = '.rows li, .good > div, .btn, .social a, .more a', last = null, lastAt = 0, hovers = matchMedia('(hover:hover)');
  function send(el) {
    var now = performance.now(); if (!el || !window.room || (el === last && now - lastAt < 1200) || now - lastAt < 180) return; last = el; lastAt = now;
    var q = document.createRange(); q.selectNodeContents(el.querySelector('dt') || el); var r = q.getBoundingClientRect(); if (!r.width) r = el.getBoundingClientRect();
    var left = !!el.closest('.scene--left'), x = (left ? r.left - 10 : r.right + 10) / innerWidth, y = (r.top + r.height / 2) / innerHeight;      // the end of the words that looks at the machine
    try { window.room.link('', Math.min(Math.max(x, 0.02), 0.98), Math.min(Math.max(y, 0.03), 0.97)); } catch (e) { /* the page is complete without it */ }
  }
  document.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse' || !hovers.matches || root.dataset.still === '1') return; var el = e.target.closest && e.target.closest(SEL); if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) send(el); });
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest(SEL); if (el && e.target.matches && e.target.matches(':focus-visible')) send(el); });
})();
