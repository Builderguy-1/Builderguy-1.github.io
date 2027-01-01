/* THE VISITOR'S PART. One easy question on each screen, answered with one tap. Every answer lights a piece of the ring (event 'visitor', html[data-you]),
   and together they begin the visitor's own note to CK on the last screen, where it can be changed before it is sent.
   Nothing leaves the browser until the visitor sends the mail; the answers live in this tab only. Without this script every line is still plain text and a link. */
(function () {
  var root = document.documentElement, KEY = 'builderguy.you', got = {}, mine = null;
  try { got = JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch (e) { /* this page only */ }
  var box = document.querySelector('.note'), text = document.getElementById('note'), send = document.getElementById('send'), ask = document.getElementById('ask');
  function lines() { var o = []; ['building', 'first', 'done', 'read'].forEach(function (k) { [].concat(got[k] || []).forEach(function (x) { o.push(x); }); }); return o; }
  function count() { return ['building', 'first', 'done', 'read'].filter(function (k) { return got[k] && got[k].length; }).length; }
  function draw(spark) {
    var l = lines(), n = count();
    root.dataset.you = n; document.dispatchEvent(new CustomEvent('visitor', { detail: { n: n, x: spark && spark.x, y: spark && spark.y } }));
    [].forEach.call(document.querySelectorAll('[data-q] button'), function (b) { var k = b.closest('[data-q]').dataset.q; b.setAttribute('aria-pressed', String([].concat(got[k] || []).indexOf(b.dataset.say) >= 0)); });
    if (!box) return;
    box.hidden = !l.length; ask.textContent = l.length ? 'You have already started. Add a line, change anything, and send it.' : 'I would like to hear from you, whoever you are and whatever stage you are at.';
    send.textContent = l.length ? 'Send it to me' : 'Say hello';
    if (mine === null) text.value = l.length ? 'Hi CK,\n' + l.join(' ') + '\n' : '';
    link();
  }
  function link() {
    var m = /^mailto:([^?]+)/.exec(send.href); if (!m) return;
    var v = text.value.trim(); send.href = 'mailto:' + m[1] + '?subject=' + encodeURIComponent('Hello CK') + (v && !box.hidden ? '&body=' + encodeURIComponent(v + '\n') : '');
  }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(got)); } catch (e) { /* this page only */ } }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-q] button'), a = !b && e.target.closest && e.target.closest('.rows--read a[data-say]'); if (!b && !a) return;
    if (a) { got.read = [a.dataset.say]; save(); return; }
    var k = b.closest('[data-q]').dataset.q, many = k === 'done', l = [].concat(got[k] || []), i = l.indexOf(b.dataset.say);
    if (i >= 0) l.splice(i, 1); else l = many ? l.concat(b.dataset.say) : [b.dataset.say];
    got[k] = l; save(); var r = b.getBoundingClientRect(), on = i < 0, x = r.left + r.width / 2, y = r.top + r.height / 2; draw(on ? { x: x, y: y } : null);
    if (on) { fly(x, y); if (window.room && window.room.strike) try { window.room.link('both', x / innerWidth, y / innerHeight); } catch (q) { /* the page never waits for the room */ } }
  });
  // the answer leaves as a spark and lands in the ring
  function fly(x, y) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || !document.body.animate) return;
    var s = document.createElement('i'), phone = root.classList.contains('phone'), tx = innerWidth * (phone ? .5 : .33), ty = innerHeight * (phone ? .27 : .5); s.className = 'spark'; document.body.append(s);
    var a = s.animate([{ transform: 'translate(' + x + 'px,' + y + 'px) scale(.5)', opacity: 0 }, { opacity: 1, offset: .12 }, { transform: 'translate(' + (x + tx) / 2 + 'px,' + (Math.min(y, ty) - innerHeight * .1) + 'px) scale(1.25)', opacity: 1, offset: .55 }, { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(.35)', opacity: 0 }], { duration: 950, easing: 'cubic-bezier(.35,0,.25,1)' });
    a.onfinish = function () { s.remove(); if (window.room && window.room.strike) try { window.room.strike(tx / innerWidth, ty / innerHeight); } catch (q) { /* as above */ } };
  }
  if (text) text.addEventListener('input', function () { mine = text.value; link(); });
  addEventListener('pageshow', function () { try { got = JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch (e) { /* as it was */ } draw(); });
  draw();
})();
