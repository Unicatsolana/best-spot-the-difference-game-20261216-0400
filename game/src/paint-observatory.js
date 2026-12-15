// Scene 3 — Night Observatory: milky way, a comet, an owl, and a
// dome that may or may not be open.

import { W, H, rng, vgrad, rgrad, circ, ell, rr, poly, line, curve, shadow, speckle, pine, finish } from './kit.js';

export function paintObservatory(ctx, alt) {
  const rand = rng(424242);

  // Deep night sky.
  vgrad(ctx, 0, 0, W, H, [[0, '#0b1026'], [0.45, '#16204a'], [0.75, '#24356b'], [1, '#2e4478']]);

  // Milky way: a soft diagonal band of dust and dense stars.
  ctx.save();
  ctx.translate(300, 120);
  ctx.rotate(-0.42);
  const mw = ctx.createLinearGradient(0, -70, 0, 70);
  mw.addColorStop(0, 'rgba(180,200,255,0)');
  mw.addColorStop(0.5, 'rgba(190,210,255,0.20)');
  mw.addColorStop(1, 'rgba(180,200,255,0)');
  ctx.fillStyle = mw;
  ctx.fillRect(-380, -70, 760, 140);
  for (let i = 0; i < 260; i++) {
    const x = -370 + rand() * 740;
    const y = (rand() + rand() - 1) * 52;
    circ(ctx, x, y, 0.5 + rand() * 1.1, `rgba(230,238,255,${0.25 + rand() * 0.6})`);
  }
  ctx.restore();

  // Field stars, a few with cross sparkles.
  for (let i = 0; i < 170; i++) {
    const x = rand() * W;
    const y = rand() * 300;
    const r = 0.6 + rand() * 1.5;
    circ(ctx, x, y, r, `rgba(240,246,255,${0.4 + rand() * 0.6})`);
    if (rand() < 0.07) {
      line(ctx, x - r * 4, y, x + r * 4, y, 'rgba(220,232,255,0.55)', 1);
      line(ctx, x, y - r * 4, x, y + r * 4, 'rgba(220,232,255,0.55)', 1);
    }
  }

  // The bright star, gold — or icy blue in the copy.
  const starTone = alt.has('bigstar') ? '#a8d8ff' : '#ffd98a';
  ctx.fillStyle = rgrad(ctx, 522, 148, 1, 30, [[0, alt.has('bigstar') ? 'rgba(150,200,255,0.7)' : 'rgba(255,217,138,0.7)'], [1, 'rgba(255,217,138,0)']]);
  ctx.fillRect(492, 118, 60, 60);
  poly(ctx, [[522, 132], [526, 144], [538, 148], [526, 152], [522, 164], [518, 152], [506, 148], [518, 144]], starTone);
  circ(ctx, 522, 148, 3.4, '#ffffff');

  // Constellation with connecting lines. One star is out in the copy.
  const cons = [[252, 118], [282, 92], [300, 92], [326, 116], [348, 88]];
  ctx.beginPath();
  cons.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.strokeStyle = 'rgba(170,200,255,0.4)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  cons.forEach(([x, y], i) => {
    if (i === 2 && alt.has('constellation')) return;
    ctx.fillStyle = rgrad(ctx, x, y, 0.5, 12, [[0, 'rgba(210,228,255,0.85)'], [1, 'rgba(210,228,255,0)']]);
    ctx.fillRect(x - 12, y - 12, 24, 24);
    circ(ctx, x, y, 3, '#eef4ff');
  });

  // Comet with a twin tail. Gone in the copy.
  if (!alt.has('comet')) {
    const tail = ctx.createLinearGradient(430, 70, 540, 26);
    tail.addColorStop(0, 'rgba(190,230,255,0.75)');
    tail.addColorStop(1, 'rgba(190,230,255,0)');
    poly(ctx, [[430, 62], [548, 18], [436, 80]], tail);
    poly(ctx, [[432, 76], [528, 52], [438, 84]], 'rgba(255,220,170,0.35)');
    ctx.fillStyle = rgrad(ctx, 430, 70, 1, 26, [[0, 'rgba(220,242,255,0.95)'], [1, 'rgba(220,242,255,0)']]);
    ctx.fillRect(404, 44, 52, 52);
    circ(ctx, 430, 70, 7, '#f2faff');
    circ(ctx, 428, 68, 3.4, '#bfe0f4');
  }

  // Moon with craters and a halo. A bite is taken out in the copy.
  ctx.fillStyle = rgrad(ctx, 96, 78, 20, 92, [[0, 'rgba(240,244,220,0.4)'], [1, 'rgba(240,244,220,0)']]);
  ctx.fillRect(4, 0, 184, 170);
  circ(ctx, 96, 78, 34, '#f2ecd8');
  circ(ctx, 96, 78, 34, 'rgba(0,0,0,0)');
  for (const [x, y, r] of [[82, 64, 7], [108, 92, 5.4], [90, 96, 4], [112, 62, 3.6], [76, 86, 3]]) {
    circ(ctx, x, y, r, 'rgba(198,190,165,0.65)');
    circ(ctx, x - 1, y - 1, r * 0.7, 'rgba(226,218,192,0.8)');
  }
  if (alt.has('moon')) circ(ctx, 122, 62, 28, '#101736');
  ell(ctx, 96, 78, 34, 34, 'rgba(120,110,90,0.10)');

  // Far hills and a pine forest silhouette.
  poly(ctx, [[-10, 330], [110, 272], [250, 312], [390, 268], [520, 308], [610, 282], [610, 450], [-10, 450]], '#1a2a4a');
  for (let i = 0; i < 30; i++) {
    const x = rand() * W;
    if (x > 215 && x < 395) continue;
    pine(ctx, x, 316 + rand() * 26, 0.5 + rand() * 0.5, '#101d33', '#16263f', '#1e3352');
  }

  // Ground: moonlit grass with a winding path to the door.
  vgrad(ctx, 0, 330, W, 120, [[0, '#22355a'], [1, '#16263f']]);
  speckle(ctx, rand, 0, 336, W, 114, 240, ['rgba(190,215,255,0.10)', 'rgba(8,14,28,0.25)', 'rgba(120,170,140,0.14)']);
  poly(ctx, [[288, 450], [296, 356], [316, 356], [352, 450]], '#8a7a5e');
  poly(ctx, [[296, 356], [316, 356], [330, 450], [306, 450]], '#9c8a6a');
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    ell(ctx, 306 + t * 22, 366 + t * 78, 9 + t * 8, 3 + t * 2, 'rgba(70,58,40,0.4)');
  }

  // The observatory: stone drum, rotating dome, telescope.
  shadow(ctx, 305, 360, 96, 13, 0.4);
  rr(ctx, 232, 252, 146, 104, 6, '#5a6478');
  vgrad(ctx, 232, 252, 146, 104, [[0, 'rgba(255,255,255,0.10)'], [1, 'rgba(0,0,0,0.28)']]);
  for (let rI = 0; rI < 6; rI++) {
    line(ctx, 232, 270 + rI * 16, 378, 270 + rI * 16, 'rgba(20,26,40,0.4)', 2);
    for (let cI = 0; cI < 4; cI++) {
      const x = 252 + cI * 34 + (rI % 2) * 16;
      line(ctx, x, 254 + rI * 16, x, 270 + rI * 16, 'rgba(20,26,40,0.35)', 2);
    }
  }
  rr(ctx, 224, 244, 162, 14, 5, '#454f63');
  // Dome.
  ctx.beginPath();
  ctx.arc(305, 246, 72, Math.PI, 0);
  ctx.closePath();
  const domeGrad = ctx.createLinearGradient(233, 174, 377, 246);
  domeGrad.addColorStop(0, '#c8d2e0');
  domeGrad.addColorStop(0.5, '#93a2b8');
  domeGrad.addColorStop(1, '#5f6d84');
  ctx.fillStyle = domeGrad;
  ctx.fill();
  for (let i = 1; i < 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    curve(ctx, 305, 246, 305 + Math.cos(a) * 52, 246 + Math.sin(a) * 58, 305 + Math.cos(a) * 72, 246 + Math.sin(a) * 72,
      'rgba(60,72,92,0.45)', 1.8);
  }
  circ(ctx, 305, 176, 5, '#454f63');
  // Telescope poking through the slit, angled at the sky — or swung
  // low in the copy. The slit itself closes in the copy.
  const scopeAngle = alt.has('telescope') ? -0.28 : -0.72;
  ctx.save();
  ctx.translate(318, 218);
  ctx.rotate(scopeAngle);
  rr(ctx, -6, -66, 15, 74, 6, '#d8dee8');
  rr(ctx, -6, -66, 15, 16, 6, '#8a94a8');
  circ(ctx, 1.5, -58, 5.4, '#7fc4e8');
  rr(ctx, -3, 6, 9, 16, 3, '#454f63');
  ctx.restore();
  if (alt.has('dome')) {
    poly(ctx, [[288, 246], [292, 182], [306, 176], [318, 246]], '#7d8aa0');
    line(ctx, 303, 178, 305, 246, 'rgba(50,60,78,0.7)', 2.6);
  } else {
    poly(ctx, [[288, 246], [294, 184], [306, 178], [300, 246]], '#2a3852');
    poly(ctx, [[318, 246], [314, 186], [324, 196], [330, 246]], '#39496a');
  }
  // Window and door.
  rr(ctx, 250, 278, 32, 32, 14, '#39435a');
  if (alt.has('window')) {
    vgrad(ctx, 254, 282, 24, 24, [[0, '#2c3a56'], [1, '#1a2438']]);
  } else {
    ctx.fillStyle = rgrad(ctx, 266, 294, 2, 48, [[0, 'rgba(255,205,110,0.55)'], [1, 'rgba(255,205,110,0)']]);
    ctx.fillRect(218, 246, 96, 96);
    vgrad(ctx, 254, 282, 24, 24, [[0, '#ffe0a0'], [1, '#f0a84e']]);
  }
  line(ctx, 266, 282, 266, 306, '#39435a', 3);
  rr(ctx, 296, 300, 30, 56, 12, '#3a2e22');
  circ(ctx, 320, 330, 3, '#d9b36a');
  ell(ctx, 311, 358, 26, 5, '#454f63');
  // Small round window up high, always lit.
  circ(ctx, 344, 282, 10, '#39435a');
  circ(ctx, 344, 282, 7, '#ffd98a');

  // Path lanterns. The right one is missing in the copy.
  const lantern = (x, y) => {
    line(ctx, x, y, x, y - 34, '#2c2418', 4);
    ctx.fillStyle = rgrad(ctx, x, y - 42, 2, 40, [[0, 'rgba(255,210,120,0.65)'], [1, 'rgba(255,210,120,0)']]);
    ctx.fillRect(x - 40, y - 82, 80, 80);
    rr(ctx, x - 9, y - 54, 18, 22, 3, '#2e333b');
    vgrad(ctx, x - 6, y - 51, 12, 16, [[0, '#ffe6a8'], [1, '#f5b74e']]);
    poly(ctx, [[x - 12, y - 54], [x, y - 64], [x + 12, y - 54]], '#22262e');
    ell(ctx, x, y + 3, 22, 4.4, 'rgba(255,210,120,0.30)');
  };
  lantern(196, 414);
  if (!alt.has('lantern')) lantern(420, 424);

  // Owl on a bare branch, left. Eyes open, or shut in the copy.
  curve(ctx, -6, 268, 60, 252, 138, 244, '#2c2118', 9);
  curve(ctx, 70, 254, 96, 236, 128, 228, '#2c2118', 5);
  curve(ctx, 34, 260, 44, 242, 62, 234, '#2c2118', 4);
  ell(ctx, 92, 224, 19, 24, '#7a5a3a');
  ell(ctx, 92, 232, 13, 16, '#c9a876');
  for (let i = 0; i < 4; i++) curve(ctx, 84, 222 + i * 7, 92, 226 + i * 7, 100, 222 + i * 7, 'rgba(110,78,44,0.7)', 2);
  circ(ctx, 92, 204, 16, '#8a683f');
  poly(ctx, [[79, 194], [80, 182], [88, 190]], '#7a5a3a');
  poly(ctx, [[105, 194], [104, 182], [96, 190]], '#7a5a3a');
  ell(ctx, 85, 204, 7.4, 8.4, '#e8dcc2');
  ell(ctx, 99, 204, 7.4, 8.4, '#e8dcc2');
  if (alt.has('owl')) {
    curve(ctx, 79, 204, 85, 208, 91, 204, '#4a3418', 2.4);
    curve(ctx, 93, 204, 99, 208, 105, 204, '#4a3418', 2.4);
  } else {
    circ(ctx, 85, 204, 3.6, '#1c1408');
    circ(ctx, 99, 204, 3.6, '#1c1408');
    circ(ctx, 86.4, 202.6, 1.2, '#ffffff');
    circ(ctx, 100.4, 202.6, 1.2, '#ffffff');
  }
  poly(ctx, [[88, 211], [96, 211], [92, 217]], '#e8912d');
  ell(ctx, 74, 226, 7, 16, '#6b4e30', 0.35);
  ell(ctx, 110, 226, 7, 16, '#6b4e30', -0.35);
  line(ctx, 86, 248, 86, 254, '#e8912d', 3);
  line(ctx, 98, 248, 98, 254, '#e8912d', 3);

  // Signpost. The arrow flips direction in the copy.
  line(ctx, 492, 392, 492, 322, '#4a3826', 7);
  const dir = alt.has('signpost') ? -1 : 1;
  poly(ctx, [[492 - 26 * dir, 330], [492 + 22 * dir, 330], [492 + 34 * dir, 340], [492 + 22 * dir, 350], [492 - 26 * dir, 350]], '#8a6a44');
  poly(ctx, [[492 - 20 * dir, 356], [492 + 16 * dir, 356], [492 + 26 * dir, 364], [492 + 16 * dir, 372], [492 - 20 * dir, 372]], '#7a5c38');
  circ(ctx, 492, 340, 3, '#d9b36a');
  circ(ctx, 492, 364, 3, '#d9b36a');
  shadow(ctx, 492, 394, 26, 5, 0.35);

  // Fireflies drifting by the pines. Scattered (gone) in the copy.
  if (!alt.has('fireflies')) {
    for (let i = 0; i < 14; i++) {
      const x = 438 + rand() * 70;
      const y = 236 + rand() * 64;
      ctx.fillStyle = rgrad(ctx, x, y, 0.4, 7, [[0, 'rgba(220,255,160,0.55)'], [1, 'rgba(220,255,160,0)']]);
      ctx.fillRect(x - 7, y - 7, 14, 14);
      circ(ctx, x, y, 1.6, '#eefcae');
    }
  }

  // Foreground pines framing the scene. The right one is missing.
  pine(ctx, 30, 402, 1.7, '#0c1626', '#122036', '#1a2c48');
  pine(ctx, 566, 408, 1.5, '#0c1626', '#122036', '#1a2c48');
  if (!alt.has('pine')) pine(ctx, 548, 356, 1.35, '#0e1a2c', '#14243c', '#1e3352');

  // Fence along the left path.
  for (let i = 0; i < 5; i++) {
    const x = 96 + i * 30;
    const y = 392 - i * 6;
    rr(ctx, x, y - 26, 6, 28, 2, '#4a3826');
  }
  line(ctx, 96, 374, 220, 352, '#5c4630', 4);
  line(ctx, 96, 386, 220, 364, '#5c4630', 4);

  finish(ctx, 'rgba(160,190,255,0.06)');
}
