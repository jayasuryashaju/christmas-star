// The star's layout and its 37 effects, for the on-screen previews.
// Same maths as the firmware (star_map.h / effects.h) and the Android app;
// effects with randomness look alike rather than identical.
'use strict';

const EFFECTS = [
  ['solid', 'Solid', 0, 'Colour 1, steady'],
  ['breathe', 'Breathe', 0, 'Colour 1 slowly fading in and out'],
  ['rainbow', 'Rainbow', 0, 'The whole star changes colour together'],
  ['flow', 'Rainbow flow', 0, 'A rainbow running round both stars'],
  ['twinkle', 'Twinkle', 0, 'Random LEDs twinkle in colours 1 and 2'],
  ['sparkle', 'Sparkle', 0, 'White sparkles over colour 1'],
  ['glitter', 'Rainbow glitter', 0, 'Rainbow flow with white glitter'],
  ['candle', 'Candlelight', 0, 'Warm, flickering candle glow'],
  ['xmas', 'Red & green', 0, 'Sides alternate colours 1 and 2'],
  ['candy', 'Candy cane', 0, 'Red and white stripes running round'],
  ['chase', 'Chase', 0, 'Theatre-style chasing lights'],
  ['wipe', 'Colour wipe', 0, 'Colours 1 and 2 take turns filling the star'],
  ['fade2', 'Two-colour fade', 0, 'Slow fade between colours 1 and 2'],
  ['confetti', 'Confetti', 0, 'Random coloured specks'],
  ['snow', 'Snowfall', 0, 'Icy white twinkles on deep blue'],
  ['heart', 'Heartbeat', 0, 'Colour 1 beating like a heart'],
  ['pastel', 'Pastel drift', 0, 'Soft pastel colours drifting'],
  ['comet', 'Comets', 1, 'Comets race round each star in opposite directions'],
  ['orbit', 'Orbit', 1, 'Two lights chase each other round each star'],
  ['radar', 'Radar sweep', 1, 'A beam sweeps round the centre'],
  ['pinwheel', 'Pinwheel', 1, 'A rainbow wheel turning round the centre'],
  ['ripple', 'Ripples', 1, 'Rings spreading out from the centre'],
  ['pulse', 'Inner / outer pulse', 1, 'Inner star flashes, then the outer star'],
  ['points', 'Point by point', 1, 'One point lights at a time, going round'],
  ['tips', 'Glowing tips', 1, 'The tips glow, the corners stay dim'],
  ['rays', 'Rays', 1, 'Light shoots out to every tip'],
  ['fire', 'Fire', 1, 'Flames rising from the bottom point'],
  ['goldrain', 'Gold rain', 1, 'Gold bands falling down the star'],
  ['aurora', 'Aurora', 1, 'Northern-lights colours drifting over the star'],
  ['bethlehem', 'Bethlehem', 1, 'Warm glow, light pouring down the long point'],
  ['inout', 'Colour swap', 1, 'Inner and outer star swap colours'],
  ['spiral', 'Spiral', 1, 'A rainbow spiral turning'],
  ['draw', 'Draw the star', 1, 'The outline is drawn, then erased'],
  ['sides', 'Side by side', 1, 'One side at a time, going round'],
  ['kaleido', 'Kaleidoscope', 1, 'The same pattern on all five points'],
  ['scanner', 'Scanner', 1, 'A bar sweeping side to side'],
  ['glow', 'Centre glow', 1, 'Colour 1 in the middle fading to colour 2 at the tips'],
].map(([name, label, shape, about]) => ({ name, label, shape: !!shape, about }));
const effectLabel = n => (EFFECTS.find(e => e.name === n) || { label: n === 'cycle' ? 'Rainbow flow' : n }).label;

// ---------------------------------------------------------------- geometry
const StarMap = (() => {
  // [star, point, side, first, last]; points clockwise from upper right: 0 UR, 1 R, 2 bottom, 3 L, 4 UL
  const SEGS = [
    [0, 0, 0, 0, 7], [0, 0, 1, 8, 14], [0, 1, 0, 15, 20], [0, 1, 1, 21, 28],
    [0, 2, 0, 29, 44], [0, 2, 1, 46, 61], [0, 3, 0, 62, 68], [0, 3, 1, 69, 75],
    [0, 4, 0, 76, 82], [0, 4, 1, 83, 90],
    [1, 0, 0, 92, 95], [1, 0, 1, 96, 97], [1, 1, 0, 98, 100], [1, 1, 1, 101, 102],
    [1, 2, 0, 103, 106], [1, 2, 1, 107, 110], [1, 3, 0, 111, 112], [1, 3, 1, 113, 115],
    [1, 4, 0, 116, 117], [1, 4, 1, 118, 118],
  ];
  const STAR_FIRST = [0, 92], STAR_LAST = [90, 118];
  const TIP_DEG = [-54, 18, 90, 162, 234];
  const vertex = (star, deg, r) => {
    const s = star === 0 ? 1 : 0.5, a = deg * Math.PI / 180;
    return [Math.cos(a) * r * s, Math.sin(a) * r * s];
  };
  const leds = [];
  for (const [star, point, side, first, last] of SEGS) {
    const deg = TIP_DEG[point];
    const [tx, ty] = vertex(star, deg, point === 2 ? 1.35 : 1);
    const [vx, vy] = vertex(star, deg + (side === 0 ? -36 : 36), 0.42);
    const n = last - first + 1;
    for (let k = 0; k < n; k++) {
      const f = (k + 0.5) / n, tip = side === 0 ? f : 1 - f;
      leds.push({ idx: first + k, star, point, side, sideIdx: point * 2 + side, x: vx + (tx - vx) * tip, y: vy + (ty - vy) * tip, tip });
    }
  }
  const [bx, by] = vertex(0, 90, 1.35);
  leds.push({ idx: 45, star: 0, point: 2, side: 0, sideIdx: 4, x: bx, y: by, tip: 1 });
  leds.sort((a, b) => a.idx - b.idx);

  let ymin = Infinity, ymax = -Infinity;
  leds.forEach(l => { ymin = Math.min(ymin, l.y); ymax = Math.max(ymax, l.y); });
  const yc = (ymin + ymax) / 2, half = (ymax - ymin) / 2;
  let rmax = 0;
  leds.forEach(l => { l.y = (l.y - yc) / half; l.x /= half; rmax = Math.max(rmax, Math.hypot(l.x, l.y)); });
  let seed = 1234;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  leds.forEach(l => {
    l.u = (l.idx - STAR_FIRST[l.star]) / (STAR_LAST[l.star] - STAR_FIRST[l.star] + 1);
    l.ang = (Math.atan2(l.y, l.x) + Math.PI) / (2 * Math.PI);
    l.rad = Math.hypot(l.x, l.y) / rmax;
    l.yb = (l.y + 1) / 2;
    l.rnd = rand();
  });
  const jOf = new Int16Array(119).fill(-1);
  leds.forEach((l, j) => { jOf[l.idx] = j; });
  const xs = leds.map(l => l.x), ys = leds.map(l => l.y);
  return { leds, jOf, STAR_FIRST, STAR_LAST, minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
})();

// ---------------------------------------------------------------- colour maths
const TWO_PI = Math.PI * 2;
const frac = x => x - Math.floor(x);
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const wave = x => 0.5 + 0.5 * Math.sin(x * TWO_PI);
const bump = (d0, w) => { const d = d0 / w; return d * d < 1 ? (1 - d * d) * (1 - d * d) : 0; };
const rgbf = (r, g, b) => ((clamp01(r) * 255 | 0) << 16) | ((clamp01(g) * 255 | 0) << 8) | (clamp01(b) * 255 | 0);
const scale = (c, k0) => {
  const k = clamp01(k0);
  return (((c >> 16 & 255) * k | 0) << 16) | (((c >> 8 & 255) * k | 0) << 8) | ((c & 255) * k | 0);
};
const mix = (a, b, k0) => {
  const k = clamp01(k0);
  const ch = s => ((a >> s & 255) + ((b >> s & 255) - (a >> s & 255)) * k) | 0;
  return (ch(16) << 16) | (ch(8) << 8) | ch(0);
};
const lighter = (a, b) =>
  (Math.max(a >> 16 & 255, b >> 16 & 255) << 16) | (Math.max(a >> 8 & 255, b >> 8 & 255) << 8) | Math.max(a & 255, b & 255);
function hsv(h, s = 1, v = 1) {
  s = clamp01(s); v = clamp01(v);
  const x = frac(h) * 6, i = Math.floor(x) % 6, f = x - Math.floor(x);
  const p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f));
  const [r, g, b] = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i];
  return rgbf(r, g, b);
}
function hash(n0) {
  const n = ((n0 << 13) ^ n0) | 0;
  const a = (Math.imul(Math.imul(n, n), 15731) + 789221) | 0;
  return ((Math.imul(n, a) + 1376312589) & 0x7fffffff) / 2147483647;
}
function noise(x) {
  const i = Math.floor(x); let f = x - i;
  f = f * f * (3 - 2 * f);
  return hash(i) + (hash(i + 1) - hash(i)) * f;
}
const rint = n => Math.random() * n | 0;

// ---------------------------------------------------------------- renderer
// One per preview: some effects keep trails between frames.
class EffectRenderer {
  constructor() {
    this.n = StarMap.leds.length;
    this.out = new Int32Array(this.n);
    this.spk = new Int32Array(this.n);
    this.lastFx = '';
  }
  each(f) { const L = StarMap.leds; for (let j = 0; j < this.n; j++) this.out[j] = f(L[j], j); }
  fill(c) { this.out.fill(c); }
  setIdx(idx, c) { const j = StarMap.jOf[idx]; if (j >= 0) this.out[j] = c; }
  fade(keep) {
    const o = this.out;
    for (let j = 0; j < this.n; j++) { const c = o[j]; o[j] = (((c >> 16 & 255) * keep >> 8) << 16) | (((c >> 8 & 255) * keep >> 8) << 8) | ((c & 255) * keep >> 8); }
  }
  sparkStep(chance, perFrame, decay) {
    const s = this.spk;
    for (let j = 0; j < this.n; j++) s[j] = Math.max(0, s[j] - decay);
    for (let k = 0; k < perFrame; k++) if (rint(100) < chance) s[rint(this.n)] = 255;
  }

  render(fx, t, col, col2) {
    const n = this.n, out = this.out, spk = this.spk, { STAR_FIRST, STAR_LAST } = StarMap;
    if (fx === 'cycle') fx = 'flow';
    if (fx !== this.lastFx) { out.fill(0); spk.fill(0); this.lastFx = fx; }
    switch (fx) {
      case 'solid': this.fill(col); break;
      case 'breathe': this.fill(scale(col, 0.06 + 0.94 * (1 - Math.cos(t * 1.2)) / 2)); break;
      case 'rainbow': this.fill(hsv(t * 0.05)); break;
      case 'flow': this.each(l => hsv(l.u + l.star * 0.5 - t * 0.1)); break;
      case 'twinkle':
        this.fade(246);
        for (let k = 0; k < Math.max(1, n / 60 | 0); k++) if (rint(100) < 35) out[rint(n)] = Math.random() < 0.5 ? col : col2;
        break;
      case 'sparkle': this.sparkStep(55, 2, 18); this.each((l, j) => mix(scale(col, 0.28), 0xFFFFFF, spk[j] / 255)); break;
      case 'glitter': this.sparkStep(45, 1, 22); this.each((l, j) => mix(hsv(l.u + l.star * 0.5 - t * 0.1), 0xFFFFFF, spk[j] / 255)); break;
      case 'candle':
        this.each(l => scale(mix(0xFF4000, 0xFF9A30, noise(t * 1.3 + l.rnd * 20)), 0.45 + 0.55 * noise(t * 2.5 + l.rnd * 50)));
        break;
      case 'xmas': { const sh = t * 0.8 | 0; this.each(l => ((l.sideIdx + sh) & 1) ? col : col2); break; }
      case 'candy': this.each(l => (Math.floor(l.u * 14 + t * 1.5) & 1) ? 0xFF0000 : 0xFFFFFF); break;
      case 'chase': { const off = (t * 4 | 0) % 3; this.each(l => (l.idx + off) % 3 === 0 ? col : scale(col2, 0.15)); break; }
      case 'wipe': {
        const p = frac(t * 0.15) * 2, first = p < 1, edge = first ? p : p - 1;
        this.each(l => ((l.u < edge) === first) ? col : col2); break;
      }
      case 'fade2': this.fill(mix(col, col2, (1 - Math.cos(t * 0.8)) / 2)); break;
      case 'confetti': this.fade(240); if (rint(100) < 60) out[rint(n)] = hsv(Math.random()); break;
      case 'snow': this.sparkStep(30, 1, 5); this.each((l, j) => mix(0x000A20, 0xD8ECFF, spk[j] / 255)); break;
      case 'heart': {
        const p = frac(t * 0.45), v = Math.max(bump(p - 0.1, 0.08), 0.7 * bump(p - 0.3, 0.08));
        this.fill(scale(col, 0.06 + 0.94 * v)); break;
      }
      case 'pastel': this.each(l => hsv(l.rnd + t * 0.03 + 0.15 * Math.sin(t * 0.4 + l.u * 6), 0.45, 1)); break;
      case 'comet':
        this.fade(200);
        for (let s = 0; s < 2; s++) {
          const len = STAR_LAST[s] - STAR_FIRST[s] + 1, p = s === 0 ? frac(t * 0.22) : 1 - frac(t * 0.33);
          this.setIdx(STAR_FIRST[s] + Math.min(len - 1, p * len | 0), s === 0 ? col : col2);
        }
        break;
      case 'orbit':
        this.fade(215);
        for (let s = 0; s < 2; s++) {
          const len = STAR_LAST[s] - STAR_FIRST[s] + 1;
          for (let h = 0; h < 2; h++) {
            const p = frac((s === 1 ? -t : t) * 0.18 + h * 0.5);
            this.setIdx(STAR_FIRST[s] + Math.min(len - 1, p * len | 0), h === 1 ? col2 : col);
          }
        }
        break;
      case 'radar': { const a = frac(t * 0.12); this.each(l => { const d = frac(a - l.ang); return scale(col, 0.04 + 0.96 * (d < 0.3 ? (1 - d / 0.3) ** 2 : 0)); }); break; }
      case 'pinwheel': this.each(l => hsv(l.ang + t * 0.08)); break;
      case 'ripple':
        this.each(l => scale(mix(col, col2, l.rad), 0.08 + 0.92 * Math.max(0, Math.sin((l.rad * 2.5 - t * 0.6) * TWO_PI)) ** 2));
        break;
      case 'pulse': {
        const p = frac(t * 0.35), vi = bump(p - 0.15, 0.15), vo = bump(p - 0.45, 0.2);
        this.each(l => l.star === 1 ? scale(col2, 0.05 + 0.95 * vi) : scale(col, 0.05 + 0.95 * vo)); break;
      }
      case 'points': {
        const q = t * 0.6, act = (q | 0) % 5, prev = (act + 4) % 5, k = frac(q);
        this.each(l => mix(scale(col2, 0.06), col, l.point === act ? Math.min(1, k * 4) : l.point === prev ? Math.max(0, 1 - k * 4) : 0));
        break;
      }
      case 'tips': { const br = wave(t * 0.2); this.each(l => scale(col, 0.08 + 0.92 * l.tip ** 2.5 * (0.35 + 0.65 * br))); break; }
      case 'rays':
        this.each(l => { const d = frac(t * 0.6 - l.tip * 0.8); return scale(mix(col, col2, l.tip), 0.03 + 0.97 * (d < 0.25 ? 1 - d / 0.25 : 0)); });
        break;
      case 'fire':
        this.each(l => {
          const heat = clamp01(l.yb * 1.15 - 0.4 + 0.65 * noise(l.yb * 5 - t * 3 + l.x * 7 + l.star * 13));
          return rgbf(heat * 3, heat * 3 - 1.1, heat * 3 - 2.3) & 0xFFC8FF;
        });
        break;
      case 'goldrain':
        this.sparkStep(25, 1, 20);
        this.each((l, j) => mix(scale(0xFFA820, 0.06 + 0.94 * wave(l.yb * 2 - t * 0.4) ** 6), 0xFFF4D0, spk[j] / 255));
        break;
      case 'aurora':
        this.each(l => {
          const h = 0.36 + 0.2 * Math.sin(l.yb * 2.5 + t * 0.4) + 0.08 * Math.sin(l.x * 3 - t * 0.3);
          return hsv(h, 0.9, 0.2 + 0.8 * wave(l.yb * 0.8 + t * 0.15 + l.x * 0.3) ** 2);
        });
        break;
      case 'bethlehem':
        this.each(l => {
          const v = 0.16 + 0.3 * l.tip ** 3;
          let p = 0;
          if (l.point === 2) { const d = frac(t * 0.5 - l.tip); p = d < 0.3 ? 1 - d / 0.3 : 0; }
          return scale(mix(0xFFB060, 0xFFFFFF, p), v + 0.84 * p);
        });
        break;
      case 'inout': { const k = wave(t * 0.12), a = mix(col, col2, k), b = mix(col2, col, k); this.each(l => l.star === 1 ? b : a); break; }
      case 'spiral': this.each(l => hsv(l.ang + l.rad * 1.2 - t * 0.1)); break;
      case 'draw': { const p = frac(t * 0.12) * 2; this.each(l => (p < 1 ? l.u < p : l.u >= p - 1) ? (l.star === 1 ? col2 : col) : 0); break; }
      case 'sides': {
        this.fade(225); const act = (t * 1.5 | 0) % 10;
        StarMap.leds.forEach((l, j) => { if (l.sideIdx === act) out[j] = l.star === 1 ? col2 : col; }); break;
      }
      case 'kaleido': this.each(l => hsv(l.tip * 0.6 + t * 0.07 + l.star * 0.3, 1, 0.3 + 0.7 * wave(l.tip - t * 0.3))); break;
      case 'scanner': {
        this.fade(215); const pos = Math.sin(t * 0.7) * 0.75;
        StarMap.leds.forEach((l, j) => { const v = bump(l.x - pos, 0.18); if (v > 0.02) out[j] = lighter(out[j], scale(col, v)); }); break;
      }
      case 'glow': { const br = wave(t * 0.1); this.each(l => mix(col, col2, l.rad / (0.45 + 0.55 * br))); break; }
      default: this.fill(col);
    }
    return out;
  }
}

// ---------------------------------------------------------------- drawing
// Draws the LEDs where they really are. `view` is { canvas, ctx, renderer, glow, outline }.
function sizeView(view) {
  const c = view.canvas, r = c.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const { minX, maxX, minY, maxY, leds } = StarMap, bw = maxX - minX, bh = maxY - minY;
  const s = Math.min(w / bw, h / bh) * 0.86;
  const cx = w / 2 - (minX + bw / 2) * s, cy = h / 2 - (minY + bh / 2) * s;
  view.pos = leds.map(l => [cx + l.x * s, cy + l.y * s]);
  view.dot = s * (view.glow ? 0.022 : 0.03);
  view.sized = true;
}

function drawView(view, t, st) {
  if (!view.sized) sizeView(view);
  const { ctx, canvas, pos, dot, glow, outline } = view, leds = StarMap.leds;
  const colors = view.renderer.render(st.fx, t * st.spd / 25, st.col, st.col2);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (outline) {
    ctx.lineWidth = dot * 2.6; ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineJoin = 'round';
    for (let star = 0; star < 2; star++) {
      ctx.beginPath(); let first = true;
      leds.forEach((l, j) => { if (l.star === star) { first ? ctx.moveTo(pos[j][0], pos[j][1]) : ctx.lineTo(pos[j][0], pos[j][1]); first = false; } });
      ctx.closePath(); ctx.stroke();
    }
  }
  const level = 0.35 + 0.65 * st.bri / 255;     // keep dim settings visible on screen
  ctx.fillStyle = '#242c4c';
  ctx.beginPath();
  for (let j = 0; j < leds.length; j++) { ctx.moveTo(pos[j][0] + dot * 0.85, pos[j][1]); ctx.arc(pos[j][0], pos[j][1], dot * 0.85, 0, TWO_PI); }
  ctx.fill();
  if (!st.on) return;
  for (let j = 0; j < leds.length; j++) {
    const c = colors[j];
    const r = (c >> 16 & 255) / 255 * level, g = (c >> 8 & 255) / 255 * level, b = (c & 255) / 255 * level;
    const peak = Math.max(r, g, b);
    if (peak < 0.01) continue;
    // full colour, with brightness as opacity, so dim LEDs still read as their colour
    const R = r / peak * 255 | 0, G = g / peak * 255 | 0, B = b / peak * 255 | 0, a = Math.min(1, peak * 1.6);
    const [x, y] = pos[j];
    if (glow) {
      const gr = ctx.createRadialGradient(x, y, 0, x, y, dot * 4.2);
      gr.addColorStop(0, `rgba(${R},${G},${B},${0.55 * a})`); gr.addColorStop(1, `rgba(${R},${G},${B},0)`);
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, dot * 4.2, 0, TWO_PI); ctx.fill();
    }
    ctx.fillStyle = `rgba(${R},${G},${B},${a})`;
    ctx.beginPath(); ctx.arc(x, y, dot, 0, TWO_PI); ctx.fill();
    if (glow) { ctx.fillStyle = `rgba(255,255,255,${0.35 * peak})`; ctx.beginPath(); ctx.arc(x, y, dot * 0.45, 0, TWO_PI); ctx.fill(); }
  }
}
