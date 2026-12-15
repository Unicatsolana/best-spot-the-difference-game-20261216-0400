// Shared painting kit: seeded randomness (so both panels paint the
// identical picture), gradients, soft shadows, texture speckle and
// the small shape vocabulary every scene painter is built from.

export const W = 600;
export const H = 450;

// Deterministic PRNG. Each painter reseeds at the top, so the left
// and right panels consume the exact same random stream and differ
// only where a difference id says they do.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function vgrad(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [o, c] of stops) g.addColorStop(o, c);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  return g;
}

export function rgrad(ctx, x, y, r0, r1, stops) {
  const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
}

export function circ(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rr(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

// Soft elliptical contact shadow under an object.
export function shadow(ctx, x, y, rx, ry, alpha = 0.22) {
  ell(ctx, x, y, rx, ry, `rgba(10,14,24,${alpha})`);
}

// Seeded speckle texture clipped to the current path region rect.
export function speckle(ctx, rand, x, y, w, h, n, colors, rMax = 1.8) {
  for (let i = 0; i < n; i++) {
    const px = x + rand() * w;
    const py = y + rand() * h;
    circ(ctx, px, py, 0.5 + rand() * rMax, colors[(rand() * colors.length) | 0]);
  }
}

// Horizontal ripple strokes, used on water and glass.
export function ripples(ctx, rand, x, y, w, h, n, color, maxLen = 34) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const px = x + rand() * w;
    const py = y + rand() * h;
    const len = 6 + rand() * maxLen;
    ctx.lineWidth = 1 + rand() * 1.6;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + len, py);
    ctx.stroke();
  }
}

// A pine tree with layered, shaded boughs.
export function pine(ctx, x, y, s, dark, mid, light) {
  ctx.fillStyle = '#4a3421';
  ctx.fillRect(x - 2.2 * s, y - 10 * s, 4.4 * s, 10 * s);
  const tiers = [[26, 34], [20, 30], [14, 26], [8, 20]];
  let ty = y - 8 * s;
  for (const [halfW, hgt] of tiers) {
    poly(ctx, [[x - halfW * s, ty], [x, ty - hgt * s], [x + halfW * s, ty]], mid);
    poly(ctx, [[x, ty - hgt * s], [x + halfW * s, ty], [x, ty]], dark);
    poly(ctx, [[x - halfW * s, ty], [x - halfW * 0.35 * s, ty - hgt * 0.55 * s], [x, ty]], light);
    ty -= hgt * 0.52 * s;
  }
}

// A round leafy tree / bush blob cluster with highlight side.
export function blobTree(ctx, x, y, r, dark, mid, light, rand) {
  ctx.fillStyle = '#503a26';
  ctx.fillRect(x - r * 0.07, y - r * 0.5, r * 0.14, r * 0.55);
  const blobs = [[0, -0.95, 0.62], [-0.5, -0.62, 0.46], [0.5, -0.62, 0.46], [-0.25, -1.25, 0.42], [0.28, -1.22, 0.4]];
  for (const [dx, dy, dr] of blobs) circ(ctx, x + dx * r, y + dy * r, dr * r, mid);
  for (const [dx, dy, dr] of blobs) circ(ctx, x + (dx + 0.16) * r, y + (dy + 0.14) * r, dr * r * 0.82, dark);
  for (let i = 0; i < 26; i++) {
    const a = rand() * Math.PI * 2;
    const d = rand() * r * 0.85;
    circ(ctx, x + Math.cos(a) * d - r * 0.12, y - r * 0.92 + Math.sin(a) * d * 0.7,
      1.5 + rand() * 3, rand() < 0.5 ? light : mid);
  }
}

// Five-petal flower with a contrasting centre.
export function flower(ctx, x, y, r, petal, centre) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.42, petal, a);
  }
  circ(ctx, x, y, r * 0.42, centre);
}

// Vignette + warm top light, painted last on every scene so the four
// pictures share one finished, photographic feel.
export function finish(ctx, warm = 'rgba(255,214,150,0.10)') {
  const g = rgrad(ctx, W / 2, H * 0.42, H * 0.35, H * 0.95,
    [[0, 'rgba(0,0,0,0)'], [0.75, 'rgba(0,0,0,0)'], [1, 'rgba(8,10,20,0.30)']]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  vgrad(ctx, 0, 0, W, H * 0.5, [[0, warm], [1, 'rgba(0,0,0,0)']]);
}
