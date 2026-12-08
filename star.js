// The star's layout, colour palettes and effects, for the on-screen previews.
// Same maths as the firmware (star_map.h / effects.h): change both together.
// Effects with randomness look alike rather than identical.
'use strict';

// [name, label, star shape?, description, new in 1.3.0?]
const EFFECTS = [
  ['solid', 'Solid', 0, 'Each point in one of the colours'],
  ['breathe', 'Breathe', 0, 'Slowly fading in and out, a new colour each breath'],
  ['rainbow', 'Rainbow', 0, 'The whole star changes colour together'],
  ['flow', 'Rainbow flow', 0, 'A rainbow running round both stars'],
  ['twinkle', 'Twinkle', 0, 'Random LEDs twinkle in the colours'],
  ['sparkle', 'Sparkle', 0, 'White sparkles over soft colour'],
  ['glitter', 'Rainbow glitter', 0, 'Rainbow flow with white glitter'],
  ['candle', 'Candlelight', 0, 'Warm, flickering candle glow'],
  ['xmas', 'Alternating', 0, 'Sides take turns through the colours'],
  ['candy', 'Candy cane', 0, 'Red and white stripes running round'],
  ['chase', 'Chase', 0, 'Theatre-style chasing lights'],
  ['wipe', 'Colour wipe', 0, 'Each colour in turn fills the star'],
  ['fade2', 'Colour fade', 0, 'Slow fade through every colour'],
  ['confetti', 'Confetti', 0, 'Random coloured specks'],
  ['snow', 'Snowfall', 0, 'Icy white twinkles on deep blue'],
  ['heart', 'Heartbeat', 0, 'Beating like a heart, a new colour each beat'],
  ['pastel', 'Pastel drift', 0, 'Soft pastel colours drifting'],
  ['palette', 'Palette flow', 0, 'All the colours flowing round both stars', 1],
  ['fairy', 'Fairy lights', 0, 'A string of fairy lights, gently twinkling', 1],
  ['vintage', 'Vintage bulbs', 0, 'Old-fashioned coloured bulbs', 1],
  ['meteor', 'Meteor shower', 0, 'Meteors with long tails, round both stars', 1],
  ['flash', 'Colour flash', 0, 'Flashes of colour, fading out', 1],
  ['lava', 'Lava lamp', 0, 'Slow blobs of colour', 1],
  ['plasma', 'Plasma', 0, 'Swirling waves of colour', 1],
  ['shimmer', 'Shimmer', 0, 'Colours shimmering like tinsel', 1],
  ['popcorn', 'Popcorn', 0, 'Pops of colour all over', 1],
  ['rain', 'Colour rain', 0, 'Drops of colour falling down the star', 1],
  ['bounce', 'Bouncing', 0, 'Bands of colour bouncing on the bottom', 1],
  ['marquee', 'Marquee', 0, 'Groups of lights marching round', 1],
  ['blocks', 'Colour blocks', 0, 'Blocks of colour stepping round', 1],
  ['dissolve', 'Dissolve', 0, 'LEDs change to the next colour one by one', 1],
  ['lightning', 'Lightning', 0, 'Flickering lightning in a dark sky', 1],
  ['embers', 'Embers', 0, 'Glowing coals', 1],
  ['comet', 'Comets', 1, 'Comets race round each star in opposite directions'],
  ['orbit', 'Orbit', 1, 'Two lights chase each other round each star'],
  ['radar', 'Radar sweep', 1, 'A beam sweeps round the centre'],
  ['pinwheel', 'Pinwheel', 1, 'A rainbow wheel turning round the centre'],
  ['ripple', 'Ripples', 1, 'Rings spreading out from the centre'],
  ['pulse', 'Inner / outer pulse', 1, 'Inner star flashes, then the outer star'],
  ['points', 'Point by point', 1, 'One point lights at a time, going round'],
  ['tips', 'Glowing tips', 1, 'The tips glow, the corners stay dim'],
  ['rays', 'Rays', 1, 'Light shoots out to every tip'],
  ['fire', 'Fire', 1, 'Flames rising from the bottom point, with embers'],
  ['goldrain', 'Gold rain', 1, 'Gold bands falling down the star'],
  ['aurora', 'Aurora', 1, 'Northern-lights colours drifting over the star'],
  ['bethlehem', 'Bethlehem', 1, 'Warm glow, light pouring down the long point'],
  ['inout', 'Colour swap', 1, 'The two stars drift through the colours, out of step'],
  ['spiral', 'Spiral', 1, 'A rainbow spiral turning'],
  ['draw', 'Draw the star', 1, 'The outline is drawn, then erased'],
  ['sides', 'Side by side', 1, 'One side at a time, going round'],
  ['kaleido', 'Kaleidoscope', 1, 'The same pattern on all five points'],
  ['scanner', 'Scanner', 1, 'A bar sweeping side to side'],
  ['glow', 'Centre glow', 1, 'Colours from the centre out to the tips'],
  ['colorfire', 'Magic fire', 1, 'Flames in the palette colours', 1],
  ['burst', 'Starburst', 1, 'Bursts of colour from the centre', 1],
  ['twirl', 'Twirl', 1, 'The two stars turn opposite ways', 1],
  ['layers', 'Layers', 1, 'Inner and outer star breathe in turn', 1],
  ['tipsparkle', 'Sparkling tips', 1, 'Sparkles on the tips over soft colour', 1],
  ['fountain', 'Fountain', 1, 'Light shoots up from the bottom point and sprinkles down', 1],
  ['icicles', 'Icicles', 1, 'Icy drips sliding down every side', 1],
  ['mirror', 'Mirror', 1, 'Mirrored left and right, flowing outward', 1],
  ['pingpong', 'Ping pong', 1, 'Lights bouncing between corner and tip', 1],
  ['halo', 'Halo', 1, 'Inner star bright, a halo turning round it', 1],
  ['vortex', 'Vortex', 1, 'A whirlpool of colour', 1],
  ['searchlight', 'Searchlights', 1, 'Two beams sweeping round', 1],
  ['shoot', 'Shooting star', 1, 'A shooting star round the outline, the inner star twinkling', 1],
  ['bloom', 'Bloom', 1, 'Rings of new colour opening from the centre', 1],
  ['curtain', 'Curtain', 1, 'Colour sweeps down, then back up', 1],
  ['sweep', 'Side sweep', 1, 'Colour sweeps left to right, then back', 1],
  ['petals', 'Petals', 1, 'Waves running out along each point', 1],
].map(([name, label, shape, about, isNew]) => ({ name, label, shape: !!shape, about, isNew: !!isNew }));
const effectLabel = n => (EFFECTS.find(e => e.name === n) || { label: n === 'cycle' ? 'Rainbow flow' : n }).label;

// Named palettes, same order as the firmware's.
const PALETTES = [
  ['Classic Christmas', [0xFF0000, 0x00B020, 0xFFB000, 0xFFF0D0]],
  ['Candy cane', [0xFF0000, 0xFFFFFF]],
  ['Ice', [0xFFFFFF, 0x80D0FF, 0x0040FF]],
  ['Gold', [0xFFB000, 0xFFE8B0, 0xFF7000]],
  ['Royal', [0x7000FF, 0xFFB000]],
  ['Ocean', [0x0040FF, 0x00C0FF, 0x00FFB0]],
  ['Sunset', [0xFF2000, 0xFF7000, 0xFF0060, 0x8000FF]],
  ['Forest', [0x00B020, 0x60FF00, 0xFFB000]],
  ['Neon', [0xFF00C0, 0x00FFFF, 0xFFFF00]],
  ['Berry', [0xC00040, 0xFF2080, 0x6000C0]],
  ['Mint', [0x00FF80, 0xFFFFFF, 0x00C0A0]],
  ['Galaxy', [0x2000FF, 0xA000FF, 0xFF40C0, 0x00A0FF]],
  ['Vintage bulbs', [0xFF2000, 0x00A020, 0x0040FF, 0xFFA000, 0xFFD8A0]],
  ['Snowman', [0xFFFFFF, 0x0060FF, 0xFF6000]],
  ['Rose gold', [0xFF6070, 0xFFB090, 0xFFE0C0]],
  ['Fire & ice', [0xFF3000, 0x00A0FF]],
  ['Tropical', [0x00FFA0, 0xFFD000, 0xFF4080]],
  ['Peppermint', [0xFF0020, 0xFFFFFF, 0x00C040]],
  ['Lavender', [0xB060FF, 0xFFFFFF, 0x6080FF]],
  ['Emerald', [0x00FF60, 0x00A040, 0xFFD700]],
  ['Silver bells', [0xFFFFFF, 0xB0C8FF, 0xFFE8C0]],
  ['Cranberry', [0xC00010, 0xFF6040, 0xFFF0E0]],
  ['Aurora', [0x00FF80, 0x00A0FF, 0x8000FF]],
  ['Warm white', [0xFFB060, 0xFFE0B0]],
].map(([name, cols]) => ({ name, cols }));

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
const smooth = f => f * f * (3 - 2 * f);
const wave = x => 0.5 + 0.5 * Math.sin(x * TWO_PI);
const bump = (d0, w) => { const d = d0 / w; return d * d < 1 ? (1 - d * d) * (1 - d * d) : 0; };
const cdist = (a, b) => Math.abs(frac(a - b + 0.5) - 0.5);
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
  const i = Math.floor(x), f = smooth(x - i);
  return hash(i) + (hash(i + 1) - hash(i)) * f;
}
function noise2(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = smooth(x - ix), fy = smooth(y - iy);
  const a = hash(ix * 157 + iy * 311), b = hash((ix + 1) * 157 + iy * 311);
  const c = hash(ix * 157 + (iy + 1) * 311), d = hash((ix + 1) * 157 + (iy + 1) * 311);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
const fbm2 = (x, y) => (noise2(x, y) * 4 + noise2(x * 2.1 + 5.3, y * 2.1 + 1.7) * 2 + noise2(x * 4.3 + 9.1, y * 4.3 + 3.3)) / 7;
const rint = n => Math.random() * n | 0;
const HEAT_AT = [0, 0.22, 0.42, 0.62, 0.8, 0.93, 1];
const HEAT_COL = [0x000000, 0x400000, 0xB00800, 0xFF3800, 0xFF8A00, 0xFFC830, 0xFFF0B0];
function heatColor(h) {
  h = clamp01(h);
  for (let i = 1; i < 7; i++) if (h <= HEAT_AT[i]) return mix(HEAT_COL[i - 1], HEAT_COL[i], (h - HEAT_AT[i - 1]) / (HEAT_AT[i] - HEAT_AT[i - 1]));
  return HEAT_COL[6];
}

// ---------------------------------------------------------------- palettes
function genHarmony(n) {
  const h = Math.random(), scheme = n === 1 ? 0 : rint(5), out = [];
  for (let i = 0; i < n; i++) {
    let hi = h, s = 1;
    switch (scheme) {
      case 0: hi = h + (i - (n - 1) / 2) * 0.07; break;
      case 1: hi = h + i / n; break;
      case 2: hi = h + ((i & 1) ? 0.5 : 0) + (i >> 1) * 0.06; break;
      case 3: hi = h + (i === 0 ? 0 : (i & 1) ? 0.42 : 0.58) + Math.floor(i / 3) * 0.05; break;
      default: hi = h + i * 0.015; s = 1 - i * (0.75 / (n - 1)); break;
    }
    out.push(hsv(hi, s, 1));
  }
  return out;
}
// New colours, like the star picks them. ncol = how many (0 = decide).
function newPalette(ncol, old) {
  let pal;
  for (let attempt = 0; attempt < 4; attempt++) {
    let want = ncol;
    if (!want) { const r = rint(100); want = r < 6 ? 1 : r < 32 ? 2 : r < 68 ? 3 : r < 90 ? 4 : 5; }
    pal = null;
    if (rint(100) < 50) {
      let p = PALETTES[rint(PALETTES.length)].cols;
      for (let tries = 0; ncol && p.length < want && tries < 30; tries++) p = PALETTES[rint(PALETTES.length)].cols;
      if (!ncol || p.length >= want) {
        const n = ncol ? want : p.length, rot = rint(p.length);
        pal = Array.from({ length: n }, (_, i) => p[(i + rot) % p.length]);
      }
    }
    if (!pal) pal = genHarmony(want);
    if (!old || pal[0] !== old[0]) break;
  }
  return pal;
}

// ---------------------------------------------------------------- renderer
// One per preview: some effects keep trails and particles between frames.
class EffectRenderer {
  constructor() {
    this.n = StarMap.leds.length;
    this.out = new Int32Array(this.n);
    this.spk = new Int32Array(this.n);
    this.FS = new Float32Array(64);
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
  stepTime(t) {
    const FS = this.FS, dt = FS[63] > 0 ? t - FS[63] : 0;
    FS[63] = t;
    return dt < 0 || dt > 0.2 ? 0 : dt;
  }

  fireField(t, palette, P, palAt) {
    const dt = this.stepTime(t), FS = this.FS, out = this.out, L = StarMap.leds;
    this.each(l => {
      const h = 1 - l.yb;
      const n = fbm2(l.x * 2.4, h * 3.2 - t * 1.6), flick = noise(t * 6 + l.rnd * 40);
      const heat = clamp01(1.25 - h * 1.55 + (n - 0.5) * 1.15 + (flick - 0.5) * 0.22 + (l.star ? 0.15 : 0));
      if (!palette) return heatColor(heat);
      const c = scale(palAt(heat * 0.5 + t * 0.01), smooth(clamp01(heat * 1.3)));
      return heat > 0.88 ? mix(c, 0xFFFFFF, (heat - 0.88) * 4) : c;
    });
    for (let k = 0; k < 6; k++) {
      const o = k * 4;
      if (FS[o + 2] === 0 || FS[o + 1] < -1.05) {
        FS[o] = (Math.random() - 0.5) * 0.5; FS[o + 1] = 0.75 + Math.random() / 4;
        FS[o + 2] = 0.25 + Math.random() * 0.35; FS[o + 3] = Math.random();
      }
      FS[o + 1] -= FS[o + 2] * dt;
      FS[o] += (noise(t * 2 + k * 10) - 0.5) * dt * 0.6;
      const glow = clamp01((FS[o + 1] + 1) * 0.9) * (0.6 + 0.4 * noise(t * 8 + k * 3));
      const ec = palette ? palAt(FS[o + 3]) : 0xFFB040;
      for (let j = 0; j < this.n; j++) {
        const v = bump(L[j].x - FS[o], 0.13) * bump(L[j].y - FS[o + 1], 0.13) * glow;
        if (v > 0.05) out[j] = lighter(out[j], scale(ec, v));
      }
    }
  }

  render(fx, t, pal) {
    const n = this.n, out = this.out, spk = this.spk, FS = this.FS, L = StarMap.leds, { STAR_FIRST, STAR_LAST } = StarMap;
    const np = pal.length;
    const P = i => pal[((i % np) + np) % np];
    const PC = i => np === 1 ? ((i & 1) ? scale(pal[0], 0.12) : pal[0]) : P(i);
    const palAt = x => { if (np === 1) return pal[0]; const y = frac(x) * np, k = Math.floor(y); return mix(P(k), P(k + 1), smooth(y - k)); };
    const F = Math.floor;
    if (fx === 'cycle') fx = 'flow';
    if (fx !== this.lastFx) { out.fill(0); spk.fill(0); FS.fill(0); this.lastFx = fx; }
    switch (fx) {
      // ---------------- whole star
      case 'solid': this.each(l => P(l.point + l.star)); break;
      case 'breathe': { const c = scale(P(F(t * 1.2 / TWO_PI)), 0.06 + 0.94 * (1 - Math.cos(t * 1.2)) / 2); this.fill(c); break; }
      case 'rainbow': this.fill(hsv(t * 0.05)); break;
      case 'flow': this.each(l => hsv(l.u + l.star * 0.5 - t * 0.1)); break;
      case 'twinkle':
        this.fade(246);
        for (let k = 0; k < Math.max(1, n / 60 | 0); k++) if (rint(100) < 35) out[rint(n)] = P(rint(np));
        break;
      case 'sparkle': this.sparkStep(55, 2, 18); this.each((l, j) => mix(scale(palAt(l.u * 0.5 + l.star * 0.5 + t * 0.02), 0.28), 0xFFFFFF, spk[j] / 255)); break;
      case 'glitter': this.sparkStep(45, 1, 22); this.each((l, j) => mix(hsv(l.u + l.star * 0.5 - t * 0.1), 0xFFFFFF, spk[j] / 255)); break;
      case 'candle':
        this.each(l => scale(mix(0xFF4000, 0xFF9A30, noise(t * 1.3 + l.rnd * 20)), 0.45 + 0.55 * noise(t * 2.5 + l.rnd * 50)));
        break;
      case 'xmas': { const sh = t * 0.8 | 0; this.each(l => PC(l.sideIdx + sh)); break; }
      case 'candy': this.each(l => (F(l.u * 14 + t * 1.5) & 1) ? 0xFF0000 : 0xFFFFFF); break;
      case 'chase': { const off = t * 4 | 0; this.each(l => (l.idx + off) % 3 === 0 ? P(F((l.idx + off) / 3)) : scale(P(1), 0.08)); break; }
      case 'wipe': { const p = t * 0.3, k = F(p), edge = frac(p); this.each(l => l.u < edge ? PC(k + 1) : PC(k)); break; }
      case 'fade2': { const p = t * 0.15, k = F(p); this.fill(mix(PC(k), PC(k + 1), smooth(frac(p)))); break; }
      case 'confetti': this.fade(240); if (rint(100) < 60) out[rint(n)] = P(rint(np)); break;
      case 'snow': this.sparkStep(30, 1, 5); this.each((l, j) => mix(0x000A20, 0xD8ECFF, spk[j] / 255)); break;
      case 'heart': {
        const q = t * 0.45, p = frac(q), v = Math.max(bump(p - 0.1, 0.08), 0.7 * bump(p - 0.3, 0.08));
        this.fill(scale(P(F(q)), 0.06 + 0.94 * v)); break;
      }
      case 'pastel': this.each(l => hsv(l.rnd + t * 0.03 + 0.15 * Math.sin(t * 0.4 + l.u * 6), 0.45, 1)); break;
      case 'palette': this.each(l => palAt(l.u + l.star * 0.5 - t * 0.1)); break;
      case 'fairy': this.each(l => scale(P(l.idx), 0.25 + 0.75 * noise(t * 1.6 + l.rnd * 60) ** 1.6)); break;
      case 'vintage': {
        const C9 = [0xFF2000, 0x00A020, 0x0040FF, 0xFF9000, 0xFFD8A0];
        this.each(l => scale(C9[l.idx % 5], 0.8 + 0.2 * noise(t * 3 + l.rnd * 80))); break;
      }
      case 'meteor':
        this.fade(205);
        for (let s = 0; s < 2; s++) {
          const len = STAR_LAST[s] - STAR_FIRST[s] + 1, m = s ? 1 : 3;
          for (let k = 0; k < m; k++) {
            const p = frac(t * (s ? -0.3 : 0.2) + k / m);
            this.setIdx(STAR_FIRST[s] + Math.min(len - 1, p * len | 0), P(k + s));
          }
        }
        if (rint(100) < 30) { const j = rint(n); if (out[j]) out[j] = lighter(out[j], 0x606060); }
        break;
      case 'flash': {
        const q = t * 0.5, f = frac(q), v = f < 0.05 ? f / 0.05 : (1 - (f - 0.05) / 0.95) ** 2.2;
        this.fill(scale(PC(F(q)), v)); break;
      }
      case 'lava':
        this.each(l => { const nn = fbm2(l.x * 1.6 + t * 0.05, l.y * 1.6 - t * 0.08); return scale(palAt(nn * 1.6 + t * 0.02), 0.35 + 0.65 * smooth(clamp01(nn * 1.8 - 0.3))); });
        break;
      case 'plasma':
        this.each(l => {
          const v = Math.sin(l.x * 3 + t * 0.7) + Math.sin(l.y * 3.5 - t * 0.5) + Math.sin((l.x + l.y) * 2.5 + t * 0.3) + Math.sin(Math.hypot(l.x, l.y) * 5 - t * 0.8);
          return palAt(v * 0.125 + 0.5 + t * 0.02);
        });
        break;
      case 'shimmer': this.each(l => scale(palAt(l.u * 0.5 + l.star * 0.5 + t * 0.03), 0.25 + 0.75 * noise(t * 4 + l.rnd * 90) ** 2)); break;
      case 'popcorn':
        this.fade(215);
        if (rint(100) < 45) out[rint(n)] = P(rint(np));
        if (rint(100) < 8) out[rint(n)] = 0xFFFFFF;
        break;
      case 'rain': {
        this.fade(185);
        const dt = this.stepTime(t);
        for (let k = 0; k < 8; k++) {
          const o = k * 4;
          if (FS[o + 2] === 0 || FS[o + 1] > 1.15) {
            FS[o] = (Math.random() - 0.5) * 1.5; FS[o + 1] = -1.1 - Math.random();
            FS[o + 2] = 0.5 + Math.random() * 0.6; FS[o + 3] = rint(np);
          }
          FS[o + 1] += FS[o + 2] * dt;
          for (let j = 0; j < n; j++) {
            const v = bump(L[j].x - FS[o], 0.12) * bump(L[j].y - FS[o + 1], 0.1);
            if (v > 0.05) out[j] = lighter(out[j], scale(P(FS[o + 3]), v));
          }
        }
        break;
      }
      case 'bounce':
        this.fade(170);
        for (let k = 0; k < 3; k++) {
          const yb = 1 - 0.9 * Math.abs(Math.sin(t * (0.55 + k * 0.17) + k * 1.3));
          for (let j = 0; j < n; j++) { const v = bump(L[j].yb - yb, 0.06); if (v > 0.05) out[j] = lighter(out[j], scale(P(k), v)); }
        }
        break;
      case 'marquee': { const off = t * 3 | 0; this.each(l => (l.idx + off) % 4 === 3 ? 0 : P(F((l.idx + off) / 4))); break; }
      case 'blocks': { const step = F(t * 0.8); this.each(l => P(F((l.idx - STAR_FIRST[l.star]) / 6) + step + l.star)); break; }
      case 'dissolve':
        this.each(l => { const q = t * 0.15 + l.rnd, k = F(q), f = frac(q); return f > 0.9 ? mix(PC(k), PC(k + 1), (f - 0.9) / 0.1) : PC(k); });
        break;
      case 'lightning': {
        const slot = F(t * 1.2), f = frac(t * 1.2), strike = hash(slot) > 0.6 && f < 0.3;
        const flick = strike ? (hash(F(t * 40)) > 0.35 ? 1 : 0.15) : 0, cx = (hash(slot * 7 + 3) - 0.5) * 1.4;
        this.each(l => mix(0x000A1E, 0xE8EEFF, flick * (0.35 + 0.65 * bump(l.x - cx, 0.9)))); break;
      }
      case 'embers': this.each(l => heatColor(0.3 + 0.45 * noise(t * 0.9 + l.rnd * 60) ** 2 + 0.08 * noise(t * 5 + l.rnd * 20))); break;

      // ---------------- star shapes
      case 'comet':
        this.fade(200);
        for (let s = 0; s < 2; s++) {
          const len = STAR_LAST[s] - STAR_FIRST[s] + 1, q = s === 0 ? t * 0.22 : t * 0.33, p = s === 0 ? frac(q) : 1 - frac(q);
          this.setIdx(STAR_FIRST[s] + Math.min(len - 1, p * len | 0), P(F(q) * 2 + s));
        }
        break;
      case 'orbit':
        this.fade(215);
        for (let s = 0; s < 2; s++) {
          const len = STAR_LAST[s] - STAR_FIRST[s] + 1;
          for (let h = 0; h < 2; h++) {
            const p = frac((s === 1 ? -t : t) * 0.18 + h * 0.5);
            this.setIdx(STAR_FIRST[s] + Math.min(len - 1, p * len | 0), P(h + 2 * s));
          }
        }
        break;
      case 'radar': { const a = frac(t * 0.12), c = palAt(t * 0.04); this.each(l => { const d = frac(a - l.ang); return scale(c, 0.04 + 0.96 * (d < 0.3 ? (1 - d / 0.3) ** 2 : 0)); }); break; }
      case 'pinwheel': this.each(l => hsv(l.ang + t * 0.08)); break;
      case 'ripple':
        this.each(l => { const r = l.rad * 2.5 - t * 0.6; return scale(P(F(r)), 0.08 + 0.92 * Math.max(0, Math.sin(r * TWO_PI)) ** 2); });
        break;
      case 'pulse': {
        const p = frac(t * 0.35), vi = bump(p - 0.15, 0.15), vo = bump(p - 0.45, 0.2);
        this.each(l => l.star === 1 ? scale(P(1), 0.05 + 0.95 * vi) : scale(P(0), 0.05 + 0.95 * vo)); break;
      }
      case 'points': {
        const q = t * 0.6, act = (q | 0) % 5, prev = (act + 4) % 5, k = frac(q);
        this.each(l => mix(scale(P(l.point), 0.06), P(l.point), l.point === act ? Math.min(1, k * 4) : l.point === prev ? Math.max(0, 1 - k * 4) : 0));
        break;
      }
      case 'tips': { const br = wave(t * 0.2); this.each(l => scale(P(l.point + l.star), 0.08 + 0.92 * l.tip ** 2.5 * (0.35 + 0.65 * br))); break; }
      case 'rays':
        this.each(l => { const q = t * 0.6 - l.tip * 0.8, d = frac(q); return scale(P(F(q)), 0.03 + 0.97 * (d < 0.25 ? 1 - d / 0.25 : 0)); });
        break;
      case 'fire': this.fireField(t, false, P, palAt); break;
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
      case 'inout': { const a = palAt(t * 0.06), b = palAt(t * 0.06 + 0.5); this.each(l => l.star === 1 ? b : a); break; }
      case 'spiral': this.each(l => hsv(l.ang + l.rad * 1.2 - t * 0.1)); break;
      case 'draw': { const q = t * 0.12, p = frac(q) * 2, k = F(q); this.each(l => (p < 1 ? l.u < p : l.u >= p - 1) ? P(k * 2 + l.star) : 0); break; }
      case 'sides': {
        this.fade(225); const act = t * 1.5 | 0;
        L.forEach((l, j) => { if (l.sideIdx === act % 10) out[j] = P(act + l.star); }); break;
      }
      case 'kaleido': this.each(l => scale(palAt(l.tip * 0.6 + t * 0.07 + l.star * 0.3), 0.3 + 0.7 * wave(l.tip - t * 0.3))); break;
      case 'scanner': {
        this.fade(215); const pos = Math.sin(t * 0.7) * 0.75, c = P(F(t * 0.7 / Math.PI + 0.5));
        L.forEach((l, j) => { const v = bump(l.x - pos, 0.18); if (v > 0.02) out[j] = lighter(out[j], scale(c, v)); }); break;
      }
      case 'glow': { const br = wave(t * 0.1); this.each(l => palAt(l.rad / (0.45 + 0.55 * br) * 0.6 + t * 0.02)); break; }
      case 'colorfire': this.fireField(t, true, P, palAt); break;
      case 'burst': {
        const q = t * 0.4, front = frac(q) * 1.5, k = F(q);
        this.each(l => { const d = front - l.rad, v = d < 0 ? 0 : d < 0.08 ? 1 : Math.exp(-(d - 0.08) * 4); return mix(scale(PC(k + 1), v), 0xFFFFFF, bump(d, 0.05) * 0.5); });
        break;
      }
      case 'twirl': this.each(l => l.star ? palAt(1 - l.ang + t * 0.12) : palAt(l.ang + t * 0.08)); break;
      case 'layers': { const a = wave(t * 0.15), b = wave(t * 0.15 + 0.5); this.each(l => l.star ? scale(P(1), 0.06 + 0.94 * b * b) : scale(P(0), 0.06 + 0.94 * a * a)); break; }
      case 'tipsparkle':
        for (let j = 0; j < n; j++) spk[j] = Math.max(0, spk[j] - 22);
        for (let k = 0; k < 3; k++) { const j = rint(n); if (L[j].tip > 0.6 && rint(100) < 60) spk[j] = 255; }
        this.each((l, j) => mix(scale(palAt(l.point * 0.2 + t * 0.02), 0.35), 0xFFFFFF, spk[j] / 255));
        break;
      case 'fountain': {
        this.sparkStep(35, 1, 18);
        const q = t * 0.35, p = frac(q), k = F(q), head = p * 1.6;
        this.each((l, j) => { const h = 1 - l.yb, v = bump(h - head, 0.16) + (h < head ? 0.3 * (1 - (head - h) / 1.6) : 0); return mix(scale(PC(k), v), 0xFFFFFF, spk[j] / 255 * (h < head ? 1 : 0)); });
        break;
      }
      case 'icicles':
        this.each(l => { const drip = frac(t * 0.25 + hash(l.sideIdx + l.star * 10) * 3); return mix(mix(0x001030, 0x2060A0, l.yb * l.yb), 0xE0F4FF, bump(l.yb - drip * 1.2 + 0.1, 0.07)); });
        break;
      case 'mirror': this.each(l => { const ax = Math.abs(l.x); return scale(palAt(ax * 1.2 - t * 0.1), 0.2 + 0.8 * wave(ax * 2 - t * 0.3) ** 2); }); break;
      case 'pingpong': this.each(l => scale(P(l.point), 0.04 + 0.96 * bump(l.tip - (0.5 - 0.5 * Math.cos(t * 1.2 + l.point * 0.6 + l.star * 1.5)), 0.2))); break;
      case 'halo': { const inn = palAt(t * 0.05); this.each(l => l.star ? inn : scale(palAt(l.ang + t * 0.05 + 0.5), 0.15 + 0.85 * wave(l.ang * 2 - t * 0.2) ** 3)); break; }
      case 'vortex': this.each(l => scale(palAt(l.ang * 2 + (1 - l.rad) * 1.5 - t * 0.15), 0.4 + 0.6 * wave(l.ang * 2 + l.rad - t * 0.3))); break;
      case 'searchlight': {
        const a = frac(t * 0.1);
        this.each(l => lighter(lighter(scale(P(2), 0.05), scale(P(0), bump(cdist(l.ang, a), 0.12))), scale(P(1), bump(cdist(l.ang, a + 0.5), 0.12))));
        break;
      }
      case 'shoot': {
        this.sparkStep(20, 1, 12);
        const q = t * 0.3, head = frac(q), k = F(q);
        this.each((l, j) => {
          if (l.star) return scale(P(k + 1), 0.08 + 0.6 * spk[j] / 255);
          const d = frac(head - l.u), v = d < 0.35 ? (1 - d / 0.35) ** 2 : 0;
          return mix(scale(PC(k), v), 0xFFFFFF, d < 0.02 ? 0.7 : 0);
        });
        break;
      }
      case 'bloom': { const q = t * 0.25, front = frac(q) * 1.3, k = F(q); this.each(l => mix(l.rad < front ? PC(k + 1) : PC(k), 0xFFFFFF, bump(l.rad - front, 0.06) * 0.6)); break; }
      case 'curtain': { const q = t * 0.2, edge = frac(q) * 1.1, k = F(q); this.each(l => ((k & 1) ? 1 - l.yb : l.yb) < edge ? PC(k + 1) : PC(k)); break; }
      case 'sweep': { const q = t * 0.2, edge = frac(q) * 1.1, k = F(q); this.each(l => { let x = (l.x + 0.8) / 1.6; if (k & 1) x = 1 - x; return x < edge ? PC(k + 1) : PC(k); }); break; }
      case 'petals': this.each(l => scale(P(l.point + l.star), 0.05 + 0.95 * wave(l.tip * 1.2 - t * 0.4 + l.point * 0.2) ** 2)); break;
      default: this.fill(P(0));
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

// st: { fx, spd, bri, on, pal: [colours] }
function drawView(view, t, st) {
  if (!view.sized) sizeView(view);
  const { ctx, canvas, pos, dot, glow, outline } = view, leds = StarMap.leds;
  const colors = view.renderer.render(st.fx, t * st.spd / 25, st.pal);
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
