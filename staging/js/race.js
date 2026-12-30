// A lap of CK. No libraries. Fixed-step physics so every lap is measured the same way.
(() => {
const $ = id => document.getElementById(id);
const W = 1200, H = 640, HALF = 31, LOST = 80, DT = 1 / 120;
const cv = $('c'), cx = cv.getContext('2d'), box = $('race');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// The circuit is the outline of the letters C and K. First point is the start line.
const P = [[570,570],[200,570],[70,440],[70,200],[200,70],[470,70],[470,200],[255,200],[200,255],[200,385],[255,440],[600,440],[600,70],
[730,70],[730,232],[790,232],[925,70],[1085,70],[1115,105],[905,300],[905,340],[1130,532],[1100,570],[950,570],[805,410],[730,410],[730,570]];
const path = new Path2D(), pts = [];
(() => {
  const n = P.length, seg = [];
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const to = (a, b, d) => { const l = len(a, b); return [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l]; };
  let prev = P[0]; path.moveTo(...prev);
  const line = (a, b) => { const l = len(a, b), k = Math.max(1, Math.round(l / 5)); for (let i = 0; i < k; i++) pts.push([a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k]); };
  for (let i = 1; i < n; i++) {
    const a = P[i - 1], b = P[i], c = P[(i + 1) % n], r = Math.min(46, len(a, b) / 2, len(b, c) / 2);
    const s = to(b, a, r), e = to(b, c, r);
    path.lineTo(...s); path.quadraticCurveTo(...b, ...e); line(prev, s);
    const k = Math.max(2, Math.round(r * 1.7 / 5));
    for (let j = 0; j < k; j++) { const t = j / k, u = 1 - t; pts.push([u*u*s[0] + 2*u*t*b[0] + t*t*e[0], u*u*s[1] + 2*u*t*b[1] + t*t*e[1]]); }
    prev = e;
  }
  path.closePath(); line(prev, P[0]);
})();
const N = pts.length, at = i => pts[((i % N) + N) % N];

const fresh = () => ({ x: 570, y: 570, a: Math.PI, vx: 0, vy: 0, i: 0, off: false, slip: 0, lost: 0 });
function step(c, steer, brake) {
  const fx = Math.cos(c.a), fy = Math.sin(c.a);
  let f = c.vx * fx + c.vy * fy, l = -c.vx * fy + c.vy * fx;
  const top = c.off ? 120 : 330;
  if (brake) f = Math.max(0, f - 620 * DT);
  else if (f < top) f = Math.min(top, f + 330 * DT);
  else f = Math.max(top, f - 700 * DT);
  c.a += steer * 4.3 * Math.min(1, f / 110) * DT;
  l *= Math.exp(-(c.off ? 5 : 7.5) * DT);
  if (steer) f -= f * .38 * DT;
  c.slip = Math.abs(l);
  c.vx = f * fx - l * fy; c.vy = f * fy + l * fx;
  c.x += c.vx * DT; c.y += c.vy * DT;
  // Only look near the last position, so cutting across the letters never counts.
  let best = 1e9, bi = c.i;
  for (let k = c.i - 12; k <= c.i + 24; k++) { const p = at(k), d = Math.hypot(p[0] - c.x, p[1] - c.y); if (d < best) { best = d; bi = k; } }
  c.i = bi; c.off = best > HALF;
  if (best > LOST) { const p = at(bi), q = at(bi + 3); c.x = p[0]; c.y = p[1]; c.a = Math.atan2(q[1] - p[1], q[0] - p[0]); c.vx = c.vy = 0; c.off = false; }
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function pilot(c) {
  const v = Math.hypot(c.vx, c.vy), p = at(c.i + 7 + Math.round(v / 45));
  const e = wrap(Math.atan2(p[1] - c.y, p[0] - c.x) - c.a);
  const h = (i) => { const a = at(i), b = at(i + 2); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  const bend = Math.abs(wrap(h(c.i + 20) - h(c.i + 4)));
  return [Math.max(-1, Math.min(1, e * 4)), v > 330 - bend * 85];
}
// The autopilot really drives the lap once, here, and that is the time to beat.
const auto = (() => { const c = fresh(), g = []; let n = 0; while (c.i < N && n < 120 * 120) { if (n % 4 === 0) g.push([c.x, c.y, c.a]); step(c, ...pilot(c)); n++; } return { t: n * DT, g }; })();
let mine = null;
try { const s = JSON.parse(localStorage.getItem('ck-lap-1')); if (s && s.t > 0 && Array.isArray(s.g)) mine = s; } catch (e) {}
const rival = () => mine && mine.t < auto.t ? mine : auto;

const skid = document.createElement('canvas'); skid.width = W; skid.height = H; const sx = skid.getContext('2d');
let mode = 'demo', car = fresh(), n = 0, rec = [], cam = null, foe = auto, acc = 0, last = 0, timer = 0, visible = true;
const key = { l: 0, r: 0, d: 0 };

function sim() {
  if (mode === 'demo') { step(car, ...pilot(car)); if (car.i >= N) car.i -= N; }
  else if (mode === 'race') {
    if (n % 4 === 0) rec.push([car.x, car.y, car.a]);
    step(car, key.r - key.l, key.d); n++;
    if (car.i >= N) finish();
  } else return;
  if (car.slip > 55 && !car.off) {
    sx.fillStyle = 'rgba(0,0,0,.3)';
    for (const s of [-8, 8]) sx.fillRect(car.x - Math.cos(car.a) * 11 - Math.sin(car.a) * s - 2, car.y - Math.sin(car.a) * 11 + Math.cos(car.a) * s - 2, 4, 4);
  }
}
function drawCar(x, y, a, ghost) {
  cx.save(); cx.translate(x, y); cx.rotate(a);
  if (ghost) { cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.setLineDash([5, 3]); cx.strokeRect(-17, -11, 34, 22); cx.restore(); return; }
  cx.fillStyle = 'rgba(0,0,0,.45)'; cx.fillRect(-17, -9, 38, 26);
  cx.fillStyle = '#050505'; for (const [u, v] of [[-18,-15],[8,-15],[-18,8],[8,8]]) cx.fillRect(u, v, 12, 7);
  cx.fillStyle = '#8b8b8b'; for (const [u, v] of [[-18,-15],[8,-15],[-18,8],[8,8]]) for (let q = 1; q < 12; q += 4) cx.fillRect(u + q, v, 1.4, 7);
  cx.fillStyle = '#fff'; cx.beginPath(); cx.moveTo(-17,-8); cx.lineTo(9,-8); cx.lineTo(19,-4); cx.lineTo(19,4); cx.lineTo(9,8); cx.lineTo(-17,8); cx.fill();
  cx.fillStyle = '#ff5503'; cx.fillRect(-17, -3, 35, 6);
  cx.fillStyle = '#0a0a0a'; cx.beginPath(); cx.moveTo(-6,-6); cx.lineTo(5,-5); cx.lineTo(5,5); cx.lineTo(-6,6); cx.fill();
  cx.fillStyle = '#0a0a0a'; cx.fillRect(-21, -10, 4, 20);
  cx.restore();
}
function draw() {
  const dpr = Math.min(2, devicePixelRatio || 1), w = box.clientWidth, h = box.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const full = box.classList.contains('full');
  let s = Math.min(w / W, h / H), ox = (w - W * s) / 2, oy = (h - H * s) / 2;
  if (full) {
    s = Math.max(s, Math.min(w, h) / 430);
    const tx = car.x + car.vx * .28, ty = car.y + car.vy * .28;
    if (!cam) cam = [tx, ty]; cam[0] += (tx - cam[0]) * .09; cam[1] += (ty - cam[1]) * .09;
    ox = w / 2 - cam[0] * s; oy = h * .4 - cam[1] * s;
  }
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height);
  cx.setTransform(s * dpr, 0, 0, s * dpr, ox * dpr, oy * dpr);
  cx.fillStyle = '#ff5503'; cx.fill(path);
  cx.lineJoin = 'round';
  cx.strokeStyle = '#fff'; cx.lineWidth = HALF * 2 + 8; cx.stroke(path);
  cx.strokeStyle = '#ff5503'; cx.setLineDash([16, 16]); cx.stroke(path); cx.setLineDash([]);
  cx.strokeStyle = '#242424'; cx.lineWidth = HALF * 2; cx.stroke(path);
  cx.drawImage(skid, 0, 0);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++) { cx.fillStyle = (i + j) % 2 ? '#0a0a0a' : '#fff'; cx.fillRect(546 + i * 7.75, 539 + j * 7.75, 7.75, 7.75); }
  if (mode === 'race') { const g = foe.g[Math.min(foe.g.length - 1, Math.floor(n / 4))]; if (g) drawCar(g[0], g[1], g[2], true); }
  drawCar(car.x, car.y, car.a);
}
function loop(t) {
  requestAnimationFrame(loop);
  const d = Math.min(.05, (t - last) / 1000 || 0); last = t;
  if (!visible && mode === 'demo') return;
  acc += d; while (acc >= DT) { sim(); acc -= DT; }
  if (mode === 'race') $('t').textContent = (n * DT).toFixed(2);
  draw();
}
const touch = () => matchMedia('(pointer: coarse)').matches || innerWidth <= 820;
function start() {
  clearTimeout(timer);
  foe = rival(); car = fresh(); n = 0; rec = []; cam = null; key.l = key.r = key.d = 0; mode = 'grid';
  const t = touch(); box.classList.toggle('full', t); document.body.classList.toggle('racing', t);
  $('done').hidden = true; $('hud').hidden = false; $('lights').hidden = false; $('pads').hidden = !t;
  $('t').textContent = '0.00'; $('ref').textContent = foe.t.toFixed(2); $('refl').textContent = foe === auto ? 'Autopilot' : 'Your best';
  box.parentNode.classList.add('on'); if (!t) scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  document.activeElement && document.activeElement.blur();
  const L = $('lights').children; let k = 0; for (const e of L) e.className = '';
  const tick = () => { if (k < 3) { L[k++].className = 'on'; timer = setTimeout(tick, 480); } else { $('lights').hidden = true; acc = 0; mode = 'race'; } };
  timer = setTimeout(tick, 350);
}
function finish() {
  mode = 'done'; const t = n * DT, d = t - foe.t, who = foe === auto ? 'the autopilot' : 'your best lap';
  $('dt').textContent = t.toFixed(2);
  $('dg').textContent = Math.abs(d) < .005 ? 'Dead level with ' + who + '.' : d < 0 ? (-d).toFixed(2) + ' seconds faster than ' + who + '.' : d.toFixed(2) + ' seconds behind ' + who + '.';
  if (!mine || t < mine.t) { mine = { t, g: rec.map(r => r.map(v => +v.toFixed(2))) }; try { localStorage.setItem('ck-lap-1', JSON.stringify(mine)); } catch (e) {} }
  $('pads').hidden = true; $('hud').hidden = true; $('done').hidden = false; $('again').focus({ preventScroll: true });
}
function quit() {
  clearTimeout(timer); mode = 'demo'; car = fresh(); if (still) mode = 'idle';
  for (const id of ['hud', 'lights', 'done', 'pads']) $(id).hidden = true;
  box.classList.remove('full'); box.parentNode.classList.remove('on'); document.body.classList.remove('racing');
}
$('go').onclick = $('again').onclick = start;
$('back').onclick = () => { scrollTo({ top: 0, behavior: 'auto' }); start(); };
$('quit').onclick = () => { quit(); $('go').focus({ preventScroll: true }); };
$('why').onclick = quit;
const map = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowDown: 'd', s: 'd', S: 'd' };
addEventListener('keydown', e => {
  if (mode !== 'race' && mode !== 'grid') { if (e.key === 'Escape' && mode === 'done') quit(); return; }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape') return quit();
  if (map[e.key]) { key[map[e.key]] = 1; e.preventDefault(); } else if (e.key === 'ArrowUp' || (e.key === ' ' && e.target === document.body)) e.preventDefault();
});
addEventListener('keyup', e => { if (map[e.key]) key[map[e.key]] = 0; });
addEventListener('blur', () => { key.l = key.r = key.d = 0; });
for (const [id, k] of [['pl', 'l'], ['pr', 'r']]) {
  const b = $(id);
  b.addEventListener('pointerdown', e => { e.preventDefault(); key[k] = 1; b.classList.add('on'); });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(ev, () => { key[k] = 0; b.classList.remove('on'); });
  b.addEventListener('contextmenu', e => e.preventDefault());
}
new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(box);
if (still) mode = 'idle';
if (/[?&]test/.test(location.search)) window.__ck = { auto, N, get mode() { return mode; }, get car() { return car; }, key, pilot };
requestAnimationFrame(loop);
})();
