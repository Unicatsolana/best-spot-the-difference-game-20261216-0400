// Scene 1 — Alpine Lake Dawn. `alt` is the set of difference ids
// present in this panel (empty for the original, full for the copy).

import { W, H, rng, vgrad, rgrad, circ, ell, rr, poly, line, curve, shadow, speckle, ripples, pine, flower, finish } from './kit.js';

export function paintAlpine(ctx, alt) {
  const rand = rng(20261216);

  // Dawn sky, warming toward the horizon.
  vgrad(ctx, 0, 0, W, 280, [[0, '#7fb2e0'], [0.45, '#bcd9ef'], [0.8, '#f6d9a8'], [1, '#f9c784']]);

  // Sun with a halo — or, in the copy, a pale crescent moon.
  if (alt.has('sun')) {
    circ(ctx, 492, 74, 30, '#eef2f8');
    circ(ctx, 506, 64, 26, '#93bde2');
    circ(ctx, 478, 86, 4, 'rgba(160,175,200,0.5)');
    circ(ctx, 486, 58, 3, 'rgba(160,175,200,0.5)');
  } else {
    ctx.fillStyle = rgrad(ctx, 492, 74, 8, 86, [[0, 'rgba(255,236,170,0.85)'], [0.4, 'rgba(255,214,120,0.35)'], [1, 'rgba(255,214,120,0)']]);
    ctx.fillRect(392, 0, 200, 180);
    circ(ctx, 492, 74, 30, '#ffe9a8');
    circ(ctx, 492, 74, 25, '#ffd968');
  }

  // Drifting clouds with shaded bellies.
  const cloud = (x, y, s, tint) => {
    for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 7, 20], [-8, -11, 20], [16, -8, 16]]) {
      ell(ctx, x + dx * s, y + dy * s, r * s, r * 0.62 * s, tint);
    }
    ell(ctx, x, y + 10 * s, 44 * s, 10 * s, 'rgba(190,200,225,0.35)');
  };
  cloud(120, 62, 1, 'rgba(255,252,246,0.92)');
  cloud(322, 44, 0.75, 'rgba(255,250,240,0.85)');
  cloud(560, 140, 0.6, 'rgba(255,246,232,0.8)');
  cloud(210, 118, 0.55, 'rgba(255,248,238,0.75)');

  // Far mountain range, hazed blue, with faceted shading.
  poly(ctx, [[-10, 262], [90, 150], [170, 222], [252, 128], [330, 74], [412, 190], [486, 138], [610, 252], [610, 280], [-10, 280]], '#8aa8c8');
  poly(ctx, [[330, 74], [412, 190], [356, 196], [330, 150]], '#7593b8');
  poly(ctx, [[252, 128], [330, 74], [330, 150], [288, 190]], '#9db8d4');
  poly(ctx, [[90, 150], [170, 222], [120, 230]], '#7593b8');

  // Snowcaps. The big peak's cap shrinks in the copy.
  const cap = (x, y, w, h) => poly(ctx, [[x - w, y + h], [x - w * 0.45, y + h * 0.55], [x - w * 0.15, y + h * 0.8], [x + w * 0.2, y + h * 0.5], [x + w * 0.55, y + h * 0.78], [x + w, y + h], [x, y]], '#f4f8fc');
  cap(252, 128, 30, 30);
  cap(486, 138, 26, 26);
  if (alt.has('snowcap')) cap(330, 74, 20, 20); else cap(330, 74, 42, 44);
  cap(90, 150, 22, 22);

  // Nearer forested ridge.
  poly(ctx, [[-10, 280], [70, 218], [190, 252], [300, 216], [430, 254], [540, 224], [610, 262], [610, 292], [-10, 292]], '#4d7a63');
  poly(ctx, [[300, 216], [430, 254], [360, 262]], '#40684f');
  for (let i = 0; i < 46; i++) {
    const x = rand() * W;
    const y = 238 + rand() * 34;
    pine(ctx, x, y + 14, 0.32 + rand() * 0.3, '#2c4f3a', '#38634a', '#4d8262');
  }

  // The lake: dawn gradient, sun glitter path, ripple strokes.
  vgrad(ctx, 0, 282, W, H - 282, [[0, '#f2c98d'], [0.18, '#a8c8dc'], [0.55, '#6f9fc4'], [1, '#4a7ca8']]);
  ctx.fillStyle = rgrad(ctx, 492, 300, 4, 130, [[0, 'rgba(255,226,150,0.55)'], [1, 'rgba(255,226,150,0)']]);
  ctx.fillRect(360, 282, 240, 168);
  // Mountain reflections, wobbled silhouettes under the surface.
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.translate(0, 564);
  ctx.scale(1, -1);
  poly(ctx, [[252, 128], [330, 74], [412, 190], [330, 210]], '#3d5a78');
  poly(ctx, [[486, 138], [560, 220], [430, 220]], '#3d5a78');
  ctx.restore();
  ripples(ctx, rand, 0, 292, W, 140, 90, 'rgba(255,255,255,0.35)');
  ripples(ctx, rand, 0, 300, W, 130, 50, 'rgba(40,80,120,0.25)');

  // Shoreline meadow, left and right, with grass texture and flowers.
  poly(ctx, [[-10, 450], [-10, 300], [90, 282], [210, 300], [250, 340], [190, 450]], '#5d8f5a');
  poly(ctx, [[610, 450], [610, 292], [520, 282], [470, 312], [500, 380], [540, 450]], '#598a56');
  speckle(ctx, rand, 0, 300, 230, 150, 260, ['rgba(255,255,255,0.10)', 'rgba(30,70,40,0.18)', 'rgba(160,210,140,0.25)']);
  speckle(ctx, rand, 480, 296, 120, 154, 140, ['rgba(255,255,255,0.10)', 'rgba(30,70,40,0.18)']);
  for (let i = 0; i < 26; i++) {
    const x = 8 + rand() * 210;
    const y = 372 + rand() * 68;
    flower(ctx, x, y, 3.4 + rand() * 2.4, ['#f6e27a', '#f2a7c3', '#ffffff', '#c3a6e8'][(rand() * 4) | 0], '#e8912d');
  }

  // Rocks along the waterline.
  const rock = (x, y, s) => {
    poly(ctx, [[x - 18 * s, y], [x - 10 * s, y - 12 * s], [x + 4 * s, y - 16 * s], [x + 18 * s, y - 4 * s], [x + 14 * s, y]], '#8b93a0');
    poly(ctx, [[x - 10 * s, y - 12 * s], [x + 4 * s, y - 16 * s], [x + 2 * s, y]], '#a7aeb8');
  };
  rock(238, 348, 1); rock(486, 330, 0.8); rock(96, 316, 0.7); rock(566, 372, 1.1);

  // Pines framing the shore. One on the right is missing in the copy.
  pine(ctx, 36, 322, 1.15, '#24402e', '#2f5a3e', '#47805a');
  pine(ctx, 228, 310, 0.85, '#24402e', '#2f5a3e', '#47805a');
  pine(ctx, 492, 306, 0.95, '#24402e', '#2f5a3e', '#47805a');
  if (!alt.has('pine')) pine(ctx, 548, 300, 1.25, '#1f3829', '#2a5138', '#417354');
  pine(ctx, 586, 318, 0.9, '#24402e', '#2f5a3e', '#47805a');

  // The cabin: log walls, shingled roof, stone chimney, lit window.
  shadow(ctx, 140, 300, 86, 12, 0.25);
  rr(ctx, 76, 222, 128, 74, 3, '#8a5a38');
  for (let i = 0; i < 6; i++) line(ctx, 76, 234 + i * 12, 204, 234 + i * 12, 'rgba(70,40,20,0.45)', 2);
  for (let i = 0; i < 6; i++) line(ctx, 76, 236 + i * 12, 204, 236 + i * 12, 'rgba(255,210,160,0.18)', 1.4);
  poly(ctx, [[62, 226], [140, 178], [218, 226], [204, 226], [140, 192], [76, 226]], '#6e3f2a');
  poly(ctx, [[140, 178], [218, 226], [204, 226], [140, 192]], '#5c3322');
  for (let i = 0; i < 5; i++) {
    line(ctx, 84 + i * 6, 218 - i * 8, 196 - i * 6, 218 - i * 8, 'rgba(40,20,12,0.35)', 1.6);
  }
  // Chimney and its curling smoke.
  rr(ctx, 168, 168, 20, 34, 2, '#7d828c');
  speckle(ctx, rand, 168, 168, 20, 34, 26, ['rgba(255,255,255,0.20)', 'rgba(40,44,54,0.25)'], 2.4);
  rr(ctx, 164, 162, 28, 9, 2, '#5f646e');
  if (!alt.has('smoke')) {
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      circ(ctx, 178 - t * 34 + Math.sin(t * 5) * 5, 156 - t * 44, 6 + t * 11,
        `rgba(214,224,238,${0.92 - t * 0.5})`);
      circ(ctx, 176 - t * 34 + Math.sin(t * 5) * 5, 158 - t * 44, 4 + t * 7,
        `rgba(168,184,205,${0.55 - t * 0.3})`);
    }
  }
  // Window: warm lamplight, or dark glass in the copy.
  rr(ctx, 108, 220, 40, 36, 3, '#5c3a22');
  if (alt.has('window')) {
    vgrad(ctx, 112, 224, 32, 28, [[0, '#3d4c5e'], [1, '#232f3e']]);
    line(ctx, 116, 248, 132, 226, 'rgba(200,220,240,0.35)', 3);
  } else {
    ctx.fillStyle = rgrad(ctx, 128, 238, 2, 52, [[0, 'rgba(255,196,92,0.55)'], [1, 'rgba(255,196,92,0)']]);
    ctx.fillRect(76, 186, 104, 104);
    vgrad(ctx, 112, 224, 32, 28, [[0, '#ffd98a'], [1, '#f0a84e']]);
    circ(ctx, 128, 240, 5, '#fff3c4');
  }
  line(ctx, 128, 224, 128, 252, '#5c3a22', 3);
  line(ctx, 112, 238, 144, 238, '#5c3a22', 3);
  // Door, step, firewood stack, barrel.
  rr(ctx, 164, 240, 30, 56, 3, '#6e4526');
  circ(ctx, 188, 270, 3, '#d9b36a');
  rr(ctx, 158, 294, 42, 7, 2, '#7d828c');
  for (let rI = 0; rI < 3; rI++) for (let cI = 0; cI < 4 - (rI === 2 ? 1 : 0); cI++) {
    circ(ctx, 218 + cI * 13, 290 - rI * 12, 6, '#a4713f');
    circ(ctx, 218 + cI * 13, 290 - rI * 12, 3.4, '#c99a5e');
  }
  rr(ctx, 48, 268, 24, 30, 5, '#7a4e2c');
  line(ctx, 48, 278, 72, 278, '#4c4f57', 3);
  line(ctx, 48, 290, 72, 290, '#4c4f57', 3);

  // Wooden dock reaching into the lake, lantern post at its end.
  poly(ctx, [[206, 330], [318, 318], [322, 330], [210, 344]], '#9a6b40');
  for (let i = 0; i < 7; i++) line(ctx, 222 + i * 15, 328 - i * 1.6, 226 + i * 15, 341 - i * 1.6, 'rgba(70,42,20,0.5)', 2);
  line(ctx, 214, 344, 214, 362, '#6e4526', 5);
  line(ctx, 312, 330, 312, 350, '#6e4526', 5);
  ell(ctx, 214, 364, 16, 3.4, 'rgba(255,255,255,0.35)');
  ell(ctx, 312, 352, 16, 3.4, 'rgba(255,255,255,0.35)');
  line(ctx, 300, 322, 300, 292, '#4c3a28', 4);
  if (alt.has('lantern')) {
    rr(ctx, 290, 292, 20, 24, 3, '#3c4149');
    rr(ctx, 294, 296, 12, 16, 2, '#59626e');
  } else {
    ctx.fillStyle = rgrad(ctx, 300, 304, 2, 46, [[0, 'rgba(255,205,110,0.65)'], [1, 'rgba(255,205,110,0)']]);
    ctx.fillRect(254, 258, 92, 92);
    rr(ctx, 290, 292, 20, 24, 3, '#3c4149');
    vgrad(ctx, 294, 296, 12, 16, [[0, '#ffe6a8'], [1, '#f5b74e']]);
    ell(ctx, 300, 344, 20, 4, 'rgba(255,205,110,0.4)');
  }
  poly(ctx, [[287, 293], [300, 283], [313, 293]], '#2e333b');

  // Rowboat with a little mast flag, bobbing at anchor.
  shadow(ctx, 404, 362, 52, 7, 0.18);
  line(ctx, 402, 340, 402, 284, '#6e4526', 3.4);
  poly(ctx, [[402, 284], [402, 302], alt.has('flag') ? [428, 293] : [428, 293]],
    alt.has('flag') ? '#3a6fd8' : '#d84a3a');
  poly(ctx, [[402, 302], [402, 336], [430, 336]], 'rgba(250,246,236,0.92)');
  poly(ctx, [[402, 308], [402, 336], [380, 336]], 'rgba(240,232,214,0.9)');
  poly(ctx, [[356, 338], [452, 338], [438, 360], [372, 360]], '#8a4a34');
  poly(ctx, [[356, 338], [452, 338], [448, 346], [360, 346]], '#a85f42');
  line(ctx, 364, 352, 444, 352, 'rgba(60,28,16,0.45)', 2);
  ell(ctx, 404, 364, 54, 4.4, 'rgba(255,255,255,0.30)');

  // Three ducks paddling in a loose line. One is gone in the copy.
  const duck = (x, y, s, flip) => {
    ell(ctx, x, y + 8 * s, 20 * s, 3.2 * s, 'rgba(255,255,255,0.4)');
    ell(ctx, x, y, 15 * s, 8.4 * s, '#f2ede2');
    ell(ctx, x - 2 * s * flip, y - 1.6 * s, 10 * s, 5.6 * s, '#ddd3bd');
    circ(ctx, x + 13 * s * flip, y - 8 * s, 6.4 * s, '#3e7a5a');
    poly(ctx, [[x + 18 * s * flip, y - 8 * s], [x + 26 * s * flip, y - 6 * s], [x + 18 * s * flip, y - 4.6 * s]], '#f0a832');
    circ(ctx, x + 14.6 * s * flip, y - 9.6 * s, 1.5 * s, '#1c2430');
    poly(ctx, [[x - 14 * s * flip, y - 2 * s], [x - 21 * s * flip, y - 8 * s], [x - 12 * s * flip, y + 2 * s]], '#cfc3a8');
  };
  duck(292, 378, 0.9, 1);
  if (!alt.has('duck')) duck(340, 398, 1, 1);
  duck(398, 416, 0.8, 1);

  // Foreground grass blades and a couple of bold flowers.
  for (let i = 0; i < 70; i++) {
    const x = rand() * 240;
    const y = 408 + rand() * 42;
    curve(ctx, x, y, x + 3, y - 12, x + (rand() * 10 - 5), y - 16 - rand() * 10,
      rand() < 0.5 ? 'rgba(46,96,52,0.8)' : 'rgba(110,168,96,0.8)', 1.8);
  }
  flower(ctx, 52, 420, 9, '#f2a7c3', '#e8912d');
  flower(ctx, 168, 432, 8, '#f6e27a', '#c96a1e');

  finish(ctx);
}
