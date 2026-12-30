(() => {
'use strict';
const homeRoot = document.querySelector('.homepage');
if (!homeRoot) return;
// A duplicate load on the same page should reuse its current layout. A new
// homepage mount after client navigation gets a fresh runtime instance.
if (window.__gasingHomeRuntimePage === homeRoot) {
  window.__gasingHomeReflow?.();
  return;
}
window.__gasingHomeRuntimePage = homeRoot;
const previousRootFontSize = document.documentElement.style.fontSize;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (rate, dt) => 1 - Math.exp(-rate * dt);           // frame-rate independent smoothing
const wait = ms => new Promise(r => setTimeout(r, ms));

let vw, vh, u, mobile, maxScroll;
const measure = () => {
  vw = html.clientWidth; vh = innerHeight; mobile = vw < 900;
  html.style.fontSize = mobile ? '' : vw / 192 + 'px';
  u = mobile ? 1 : vw / 1920;                                  // one design pixel
};
measure();

/* ---------- looping typewriter ---------- */
(() => {
  const h1 = $('#type'), lines = $$('.ln', h1), em = $('em', h1), lead = lines[2].firstElementChild, by = $('.by');
  const caret = document.createElement('span'); caret.className = 'caret';
  const runs = [lines[0], lines[1], lead, em, $('span', by)].map(el => {
    const text = el.textContent, v = document.createElement('span'), h = document.createElement('span');
    h.className = 'h'; h.textContent = text; el.replaceChildren(v, h);
    return { el, text, v, h };
  });
  // untyped letters stay in the layout but hidden, so nothing around them moves
  const show = (r, n) => { r.v.textContent = r.text.slice(0, n); r.h.textContent = r.text.slice(n); r.h.before(caret); };
  h1.classList.add('ready');
  if (calm) { by.classList.add('on'); [...runs].reverse().forEach(r => show(r, r.text.length)); return; }
  const type = async (r, speed) => {
    caret.classList.add('busy');
    for (let n = 1; n <= r.text.length; n++) { show(r, n); await wait(speed * (.6 + Math.random() * .8) + (r.text[n - 1] === ',' ? 220 : 0)); }
    caret.classList.remove('busy');
  };
  const erase = async (r, speed) => {
    caret.classList.add('busy');
    for (let n = r.text.length; n >= 0; n--) { show(r, n); await wait(speed); }
    caret.classList.remove('busy');
  };
  (async () => {
    await wait(500);
    for (const r of runs.slice(0, 3)) await type(r, 38);
    for (let first = true; ; first = false) {                   // one full loop (type, rest, erase) takes 30 s
      const t0 = performance.now(), gone = runs[3].text.length * 60 + 1200;
      await type(runs[3], 120);
      if (first) {                                              // the name signs off the quote once, then stays
        await wait(500); by.classList.add('on'); await wait(350); await type(runs[4], 65); await wait(900); show(runs[3], runs[3].text.length);
      }
      await wait(30000 - gone - (performance.now() - t0)); await erase(runs[3], 60); await wait(30000 - (performance.now() - t0));
    }
  })();
})();

/* ---------- split headings into words / letters ---------- */
const splitLetters = el => {
  const t = el.textContent; el.setAttribute('aria-label', t); el.setAttribute('role', el.tagName === 'EM' ? 'text' : 'heading');
  if (el.tagName === 'H2') el.setAttribute('aria-level', 2);
  el.textContent = '';
  [...t].forEach((c, i) => { const s = document.createElement('span'); s.className = 'l'; s.style.setProperty('--i', i); s.textContent = c; s.ariaHidden = 'true'; el.append(s); });
  el.addEventListener('pointerover', e => { const l = e.target.closest('.l'); if (l) { l.classList.remove('hi'); void l.offsetWidth; l.classList.add('hi'); } });
};
$$('[data-words]').forEach(el => {
  let i = 0;
  [...el.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w); const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = w; f.append(s); });
      n.replaceWith(f);
    } else if (n.tagName === 'EM') { n.classList.add('w'); n.style.setProperty('--i', i++); }
  });
});
$$('[data-letters]').forEach(splitLetters);

/* ---------- logo tiles: give each tile + letter pair the same delay ---------- */
(() => {
  const svg = $('.homepage .logo svg');
  if (!svg) return;
  $$('[id="Group 293"] > *, [id="Group 294"] > *', svg).flatMap(g => g.id === 'Group 275' ? [...g.children] : [g]).forEach(g => {
    if (!g.getBBox) return; const b = g.getBBox();
    g.classList.add('tl'); g.style.setProperty('--i', Math.round((b.x + b.width / 2) / 19.4));
  });
  setTimeout(() => { $('.homepage .logo').classList.add('hop'); setTimeout(() => $('.homepage .logo').classList.remove('hop'), 1400); }, 900);
})();

/* ---------- trails ---------- */
// Each trail scales from Figma page coordinates into its container, so points are plain px.
class Trail {
  constructor(id, zone, desk, mob) {
    this.src = TRAILS[id]; this.zone = $(zone); this.desk = desk; this.mob = mob;
    this.base = $('.base', this.zone); this.ink = $('.ink', this.zone);
  }
  layout() {
    const W = this.zone.clientWidth, H = this.zone.clientHeight, [x, y, w, h0] = mobile ? this.mob : this.desk;
    const h = mobile ? h0 : H / u;                                // desktop keeps the Figma curve even where a section is taller
    this.map = (px, py) => [(px - x) * W / w, (py - y) * H / h];
    this.base.setAttribute('d', this.src.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => this.map(+a, +b).map(v => v.toFixed(1)).join(' ')));
    this.ink.setAttribute('d', this.base.getAttribute('d'));
    this.len = this.base.getTotalLength();
    this.dash = mobile ? [9, 9] : [16 * u, 15.5 * u];
    this.base.style.strokeDasharray = this.dash.join(' ');
    for (const p of [this.base, this.ink]) p.style.strokeWidth = p === this.ink ? Math.max(2, 3 * u) : Math.max(1.3, 2 * u);
    this.lut = Array.from({ length: 401 }, (_, i) => { const p = this.base.getPointAtLength(this.len * i / 400); return [p.x, p.y]; });
    this.top = this.zone.getBoundingClientRect().top + scrollY;
  }
  at(l) {                                                       // point at length l, sliding straight on past either end
    if (l < 0) return [this.lut[0][0] + l, this.lut[0][1]];
    if (l > this.len) return [this.lut[400][0] + l - this.len, this.lut[400][1]];
    const f = l / this.len * 400, i = Math.min(399, f | 0), a = this.lut[i], b = this.lut[i + 1];
    return [mix(a[0], b[0], f - i), mix(a[1], b[1], f - i)];
  }
  near(x, y, from = 0, to = 1) {
    let best = 1e9, bi = 0;
    for (let i = Math.floor(from * 400); i <= to * 400; i++) { const d = Math.hypot(this.lut[i][0] - x, this.lut[i][1] - y); if (d < best) { best = d; bi = i; } }
    return bi / 400 * this.len;
  }
  paint(from, to) {                                             // colour the dashes between two lengths
    const [d, g] = this.dash, seq = [0]; let pos = 0;
    for (let s = 0; s < to; s += d + g) { const a = Math.max(s, from), b = Math.min(s + d, to); if (b > a) { seq.push(+(a - pos).toFixed(1), +(b - a).toFixed(1)); pos = b; } }
    seq.push(99999);
    this.ink.style.strokeDasharray = seq.join(' '); this.ink.style.visibility = seq.length > 2 ? 'visible' : 'hidden';
  }
}
const t1 = new Trail(1, '#zone1', [0, 96, 1920, 940], [0, 500, 1180, 340]);
const t2 = new Trail(2, '#zone2', [0, 1036, 1920, 1406], [0, 1230, 1920, 1000]);
const t3 = new Trail(3, '#zone3', [0, 2442, 1920, 1453], [0, 2700, 1920, 1250]);
const trails = [t1, t2, t3];

/* hero bubbles sit on trail 1 */
const bubbles = BUBBLES.map(([label, c, x, y, d, rot, f, sprite, crop], i) => {
  const el = document.createElement('div'); el.className = 'bub'; el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Kecerdasan ' + label);
  const [ch, cl, ct, cw] = crop.split(' ');
  el.innerHTML = `<div class="bub-f" style="--t:${4.4 + i * .37}s;--dl:${-i * .9}s"><div class="bub-c"><div class="bub-i"><img src="/assets/home/${sprite}.webp" alt="" style="height:${ch}%;left:${cl}%;top:${ct}%;width:${cw}%"></div>
    <svg viewBox="0 0 115 115" aria-hidden="true"><path id="arc${i}" fill="none"/><text text-anchor="middle"><textPath href="#arc${i}" startOffset="50%">${label}</textPath></text></svg></div></div>`;
  el.style.cssText = `--c:${c};--rot:${rot}deg;--f:${f}%`;
  t1.zone.append(el);
  return { el, x, y, d, i };
});
const layoutBubbles = () => bubbles.forEach(b => {
  const d = mobile ? Math.max(34, b.d * .5) : b.d * u;
  b.el.style.setProperty('--d', d + 'px'); b.el.style.setProperty('--hs', Math.max(1.12, (mobile ? 92 : Math.max(130 * u, 100)) / d));
  // the name curves under the circle; on phones Musik sits right above the professor, so its name goes over the top
  $('path', b.el).setAttribute('d', mobile && b.i === 4 ? 'M-7 57.5A64.5 64.5 0 0 1 122 57.5' : 'M-17.5 57.5A75 75 0 0 0 132.5 57.5');
  [b.px, b.py] = t1.map(b.x, b.y + 96);
  // the loop crosses itself: search only the stretch each bubble belongs to
  const span = [[0, .15], [.05, .25], [.15, .3], [.2, .38], [.4, .55], [.5, .7], [.58, .8], [.65, .9]][b.i];
  b.l = t1.near(b.px, b.py, ...span); const p = t1.at(b.l); b.ox = b.px - p[0]; b.oy = b.py - p[1];
});

/* ---------- riders: shapes that travel along a trail with the page ---------- */
const riders = [
  { el: $('#star'), t: t2, a: .015, b: .985, spin: 1 },         // enters from the left edge and rides the whole trail
  { el: $('#heart'), t: t3, a: .02, b: .93 },
].map(r => ({ ...r, cur: null }));
const layoutRiders = () => riders.forEach(r => {
  const t = r.t, y0 = t.top + t.at(t.len * r.a)[1], y1 = t.top + t.at(t.len * r.b)[1];
  r.s0 = Math.max(0, y0 - vh * .82); r.s1 = Math.min(maxScroll - 4, y1 - vh * .38);
  if (r.s1 - r.s0 < vh * .5) r.s0 = Math.max(0, r.s1 - vh * .5);
  r.cur = null;
});

/* ---------- parallax + scroll spin ---------- */
const layers = $$('[data-p],[data-x],[data-in]').map(el => ({
  el, p: +el.dataset.p || 0, x: +el.dataset.x || 0, in: +el.dataset.in || 0, top: el.dataset.o === 'top' }));
const spinners = [{ el: $('#burst'), k: .28, base: 15 }, ...$$('[data-spin]').map(el => ({ el, k: +el.dataset.spin, base: 0 }))];
const layoutLayers = () => layers.forEach(l => { l.el.style.translate = 'none'; const b = l.el.getBoundingClientRect(); l.y = b.top + scrollY + b.height / 2; l.h = b.height; });

/* ---------- 8C wheel ---------- */
const wheel = (() => {
  const root = $('#wheel'), N = CARDS.length, box = o => `left:${o.x}em;top:${o.y}em;width:${o.w}em;height:${o.h}em;`;
  const mask = m => m ? `-webkit-mask-image:url(/assets/home/${m[0]});mask-image:url(/assets/home/${m[0]});-webkit-mask-position:${m[1]}em ${m[2]}em;mask-position:${m[1]}em ${m[2]}em;-webkit-mask-size:${m[3]}em ${m[4]}em;mask-size:${m[3]}em ${m[4]}em;` : '';
  const pic = c => `<img src="/assets/home/${c.img}.webp" alt="" draggable="false"${c.wide ? ' style="left:-23.88%;width:123.88%;object-fit:fill"' : ''}>`;
  // Figma masks stay upright while the artwork inside them is tilted, so the box below is the tilted art's bounds
  const art = (c, o, cls) => {
    const r = Math.abs(o.r) * Math.PI / 180, W = o.w * Math.cos(r) + o.h * Math.sin(r), H = o.w * Math.sin(r) + o.h * Math.cos(r);
    const dx = (W - o.w) / 2, dy = (H - o.h) / 2;
    return `<div class="${cls}" style="${box({ x: o.x - dx, y: o.y - dy, w: W, h: H })}${o.turn ? `transform:rotate(${o.turn}deg)` : ''}"><div class="mk" style="${mask(o.m)}"><div class="pic" style="${box({ x: dx, y: dy, w: o.w, h: o.h })}transform:rotate(${o.r}deg)">${pic(c)}</div></div></div>`;
  };
  const cards = CARDS.map((c, i) => {
    const el = document.createElement('div'), title = c.n.join('<br>');
    el.className = 'card' + (c.n[1] ? ' two' : ''); el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-expanded', 'false'); el.setAttribute('aria-label', c.n.join(' ') + ', buka kartu');
    el.style.cssText = `--a:${c.a};--b:${c.b};--sr:${c.sh.r || 0}deg`;
    el.innerHTML = `<div class="flip">
      <div class="front"><div class="pt1" style="${box(c.sh)}transform:rotate(${c.sh.r || 0}deg)"><img src="/assets/home/${c.sh.s}" alt="" draggable="false"></div>
        ${c.c ? art(c, c.c, 'ch') : ''}
        <h3 class="${c.thin ? 'thin' : ''}">${title}</h3></div>
      <div class="backside"><div class="back">${c.g ? art(c, c.g, 'gh') : ''}
        <div class="bk-h"><h3>${title}</h3><i>8C</i></div><div class="bk-t">${c.t.map(p => `<p>${p}</p>`).join('')}</div></div></div>
    </div>`;
    root.append(el);
    return { el, i, lift: 0, hov: 0, want: 0 };
  });

  let pos = 0, vel = 0, active = -1, aim = null, hover = -1, drag = null, em = 10, seen = false, kick = 0;
  const near = d => ((d + N / 2) % N + N) % N - N / 2;          // shortest way round the loop
  const layout = () => { em = parseFloat(getComputedStyle(root).fontSize); };

  const open = i => {
    if (active === i) return close();
    if (active >= 0) shut(cards[active]);
    active = i; aim = pos + near(i - pos); vel = 0;
    cards[i].el.setAttribute('aria-expanded', 'true');
  };
  const shut = c => { c.el.classList.remove('flipped'); c.el.setAttribute('aria-expanded', 'false'); c.hold = performance.now() + 260; };
  const close = () => { if (active < 0) return; shut(cards[active]); active = -1; aim = null; };

  /* pointer: drag to spin, tap to open */
  root.addEventListener('pointerdown', e => {
    if (e.button || !e.target.closest('.card')) return;
    drag = { x: e.clientX, y: e.clientY, last: e.clientX, t: performance.now(), pos, moved: false, id: e.pointerId, card: e.target.closest('.card') };
  });
  addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 7) { drag.moved = true; root.classList.add('drag'); close(); drag.pos = pos + dx / (39.6 * em); }
    if (!drag.moved) return;
    const now = performance.now(), dt = Math.max(.004, (now - drag.t) / 1000);
    vel = mix(vel, -(e.clientX - drag.last) / (39.6 * em) / dt, .35); drag.last = e.clientX; drag.t = now;
    pos = drag.pos - dx / (39.6 * em);
  });
  const up = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null; root.classList.remove('drag');
    if (d.moved) { if (performance.now() - d.t > 90) vel = 0; vel = clamp(vel, -5, 5); }
    else if (e.type === 'pointerup') open(cards.findIndex(c => c.el === d.card));
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  document.addEventListener('click', e => { if (active >= 0 && !e.target.closest('.card')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  cards.forEach(c => {
    c.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hover = c.i; c.want = 1; } });
    c.el.addEventListener('pointerleave', () => { if (hover === c.i) hover = -1; c.want = 0; });
    c.el.addEventListener('focus', () => { if (c.el.matches(':focus-visible') && active < 0) aim = pos + near(c.i - pos); });
    c.el.addEventListener('blur', () => { if (active < 0) aim = null; });
    c.el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c.i); }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); close(); cards[(c.i + (e.key === 'ArrowRight' ? 1 : N - 1)) % N].el.focus(); }
    });
  });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) close(); }, { rootMargin: '80px' }).observe(root);

  const tick = (dt, now, scrollV) => {
    if (!seen) return;
    if (aim !== null) pos += (aim - pos) * ease(6.5, dt);
    else if (!drag?.moved) {
      kick = mix(kick, clamp(scrollV * .0009, -1.6, 1.6), ease(6, dt));             // scrolling gives the wheel a push
      vel = mix(vel, calm ? 0 : (hover >= 0 ? .03 : .22), ease(hover >= 0 ? 5 : 1.8, dt));
      pos += (vel + kick) * dt;
    }
    const cardPx = 30 * em, up = Math.max(1.25, mobile ? Math.min(1.3, (vw - 44) / cardPx) : 290 / cardPx);
    for (const c of cards) {
      const d = near(c.i - pos), on = c.i === active, a = Math.abs(d);
      const raise = on && a < .9 || (c.hold > now && c.lift > .5) ? 1 : 0;
      c.lift += (raise - c.lift) * ease(7, dt); c.hov += (c.want - c.hov) * ease(12, dt);
      if (on && a < .05 && c.lift > .72) c.el.classList.add('flipped');
      const push = active >= 0 && !on ? Math.sign(near(c.i - cards[active].i)) * cards[active].lift * (up - 1) * 17 : 0;
      const x = d * 39.6 + push, y = 3 * Math.pow(a, 1.55) - 6 * c.lift - 1.8 * c.hov * (1 - c.lift);
      const r = d * 7.5 * (1 - c.lift), s = mix(1 + .04 * c.hov, up, c.lift);
      c.el.style.transform = `translate(${(x * em).toFixed(2)}px,${(y * em).toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(4)})`;
      c.el.style.zIndex = c.lift > .04 ? 200 + (on ? 1 : 0) : 100 - Math.round(a * 10);
      c.el.style.visibility = a > 3.75 ? 'hidden' : '';
    }
  };
  return { layout, tick };
})();

/* ---------- footer shapes ---------- */
const foot = $('#foot'), fs = $$('.fs').map((el, i) => {
  const b = el.getBBox(); el.style.setProperty('--i', i);
  return { el, right: b.x + b.width / 2 > 1031, k: [.5, .15, .3, .32, .7, .6, 1, .9, 1.1, .8][i] || .5, f: i * 1.3 };
});

/* ---------- reveals and counters ---------- */
const id = n => Math.round(n).toLocaleString('id-ID');
const count = el => {
  const to = +el.dataset.count; if (calm) return;
  el.parentElement.style.minWidth = ''; const t0 = performance.now(), dur = 5000;
  const step = t => { const p = clamp((t - t0) / dur, 0, 1); el.textContent = id(to * (1 - Math.pow(1 - p, 2.4))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
  el.classList.add('in'); setTimeout(() => el.classList.add('done'), 1700);
  $$('[data-count]', el).forEach(count);
}), { threshold: .25, rootMargin: '0px 0px -6% 0px' });
$$('[data-reveal],[data-words],[data-reveal-letters]').forEach(el => io.observe(el));

/* ---------- photos: piled in the middle, then dealt out to their places ---------- */
const photos = $('#photos'), layoutPhotos = () => {
  const first = photos.children[0], inside = first.offsetParent === photos;
  const cx = photos.clientWidth / 2 + (inside ? 0 : photos.offsetLeft);
  const cy = (mobile ? first.offsetHeight : photos.clientHeight) / 2 + (inside ? 0 : photos.offsetTop);   // phones: pile on the first photo, the grid is taller than the screen
  for (const p of photos.children) {
    p.style.setProperty('--dx', (cx - p.offsetLeft - p.offsetWidth / 2).toFixed(1) + 'px');
    p.style.setProperty('--dy', (cy - p.offsetTop - p.offsetHeight / 2).toFixed(1) + 'px');
  }
};
const spread = () => {
  photos.classList.add('in');
  if (calm) photos.classList.add('done');
  else setTimeout(() => photos.classList.add('done'), 1700);
};
if (calm) spread();
else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); setTimeout(spread, 250); } }, { rootMargin: '0px 0px -45% 0px' }).observe(photos);
if (foot) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); foot.classList.add('shown'); setTimeout(() => foot.classList.add('done'), 1600); } }, { threshold: .3 }).observe(foot);

/* ---------- layout + main loop ---------- */
let sy = scrollY, lastY = scrollY, sv = 0, start = performance.now(), prev = start, dirty = true;
const layout = () => {
  if (!homeRoot.isConnected) {
    if (window.__gasingHomeRuntimePage === homeRoot) html.style.fontSize = previousRootFontSize;
    return;
  }
  measure(); maxScroll = html.scrollHeight - vh;
  trails.forEach(t => t.layout()); layoutBubbles(); layoutLayers(); layoutRiders(); layoutPhotos(); wheel.layout(); dirty = true;
};

const frame = now => {
  const dt = Math.min(.05, (now - prev) / 1000); prev = now;
  if (!homeRoot.isConnected) {
    if (window.__gasingHomeRuntimePage === homeRoot) html.style.fontSize = previousRootFontSize;
    return;
  }
  const y = scrollY; sv = mix(sv, dt ? (y - lastY) / dt : 0, .3); lastY = y;
  sy = calm ? y : mix(sy, y, ease(9, dt)); if (Math.abs(sy - y) < .05) sy = y;
  $('.homepage header')?.classList.toggle('stuck', y > 30);

  if (!calm) {
    for (const l of layers) {
      const mid = sy + vh / 2 - l.y; if (!l.top && Math.abs(mid) > vh + l.h) continue;
      if (l.top && sy > vh * 1.6 && !dirty) continue;
      if (l.in) { l.el.style.translate = `0 ${clamp(mid * l.in, -.045 * l.h, .045 * l.h).toFixed(1)}px`; continue; }
      if (l.x) { l.el.style.translate = `${clamp(mid * l.x, -vw * .05, vw * .05).toFixed(1)}px 0`; continue; }
      const k = mobile ? .5 : 1, s = l.top ? sy : mid;
      l.el.style.translate = `0 ${(s * l.p * k).toFixed(1)}px`;
    }
    for (const s of spinners) s.el.style.rotate = (s.base + sy * s.k * (1920 / Math.max(vw, 900)) ** .5).toFixed(2) + 'deg';
  }

  // bubbles roll in along the trail on load, then ride it with the scroll
  if (sy < vh * 1.7) for (const b of bubbles) {
    const p = calm ? 1 : clamp((now - start - 500 - (7 - b.i) * 110) / 1700, 0, 1), e = 1 - Math.pow(1 - p, 3.2);
    const l = b.l - (1 - e) * (b.l + 160 * u) + (calm ? 0 : sy * (mobile ? .35 : .85)), q = t1.at(l);
    b.el.style.transform = `translate(${(q[0] + b.ox).toFixed(1)}px,${(q[1] + b.oy).toFixed(1)}px) rotate(${((e - 1) * 360).toFixed(1)}deg)`;
  }

  for (const r of riders) {
    const goal = mix(r.a, r.b, calm ? .12 : clamp((y - r.s0) / (r.s1 - r.s0), 0, 1)) * r.t.len;
    if (r.cur === null) r.cur = goal; const before = r.cur;
    r.cur = mix(r.cur, goal, ease(5, dt)); const moved = r.cur - before;
    const seen = r.spin && !calm && y + vh > r.t.top && y < r.t.top + r.t.zone.clientHeight;   // the blue shape keeps turning while on screen
    if (Math.abs(moved) < .02 && !dirty && !r.hot && !seen) continue;
    r.hot = Math.abs(moved) >= .02;
    const [px, py] = r.t.at(r.cur), [nx, ny] = r.t.at(r.cur + 6), sp = clamp(Math.abs(moved) / Math.max(dt, .008) / 2600, 0, .35);
    r.sp = mix(r.sp || 0, sp, .2);
    const rot = r.spin ? r.cur / u * .5 + (calm ? 0 : (now - start) * .04)                      // rolls with the scroll, plus 40 degrees a second
      : -10.6 + (py - ny) / (Math.hypot(px - nx, py - ny) || 1) * 22 + Math.sin(r.cur / u / 46) * 14;       // the heart leans with the curve and sways
    r.el.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${(1 + r.sp).toFixed(3)})`;
    r.t.paint(r.a * r.t.len, r.cur - (r.spin ? 34 : 22) * u);
  }

  wheel.tick(dt, now, sv);

  if (foot && sy > maxScroll - vh * 1.3) {
    const from = maxScroll - sy, W = 2062.86 / (foot.firstElementChild.nextElementSibling.clientWidth || 1), shift = mobile ? (vw * W - 1900) : 0;
    for (const f of fs) f.el.style.translate = `${f.right ? shift : 0}px ${calm ? 0 : clamp(from * f.k * .28, -40, 130) + Math.sin(now / 1100 + f.f) * 5 * f.k}px`;
  }
  dirty = false;
  requestAnimationFrame(frame);
};

layout();
window.__gasingHomeReflow = layout;
$('#hero').classList.add('go');
let rt; const relayout = () => { clearTimeout(rt); rt = setTimeout(layout, 120); };
addEventListener('resize', relayout); addEventListener('load', layout); document.fonts?.ready.then(layout);
requestAnimationFrame(frame);
})();
