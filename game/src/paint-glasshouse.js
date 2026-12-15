// Scene 2 — The Glasshouse: arched panes, a fountain, shelves of
// jars, a sleeping cat and two butterflies.

import { W, H, rng, vgrad, rgrad, circ, ell, rr, poly, line, curve, shadow, speckle, pine, flower, finish } from './kit.js';

export function paintGlasshouse(ctx, alt) {
  const rand = rng(777001);

  // Sunlit glass: pale green-gold gradient behind everything.
  vgrad(ctx, 0, 0, W, H, [[0, '#dff0d8'], [0.5, '#c4e4c2'], [1, '#9cc79a']]);
  ctx.fillStyle = rgrad(ctx, 300, 90, 10, 340, [[0, 'rgba(255,248,200,0.75)'], [1, 'rgba(255,248,200,0)']]);
  ctx.fillRect(0, 0, W, 360);

  // Distant garden blobs seen through the panes.
  for (let i = 0; i < 22; i++) {
    const x = rand() * W;
    const y = 150 + rand() * 190;
    circ(ctx, x, y, 22 + rand() * 42, rand() < 0.5 ? 'rgba(110,170,110,0.30)' : 'rgba(80,150,95,0.28)');
  }
  pine(ctx, 150, 330, 1.5, 'rgba(70,130,85,0.45)', 'rgba(90,155,100,0.45)', 'rgba(120,180,125,0.45)');
  pine(ctx, 470, 336, 1.7, 'rgba(70,130,85,0.4)', 'rgba(90,155,100,0.4)', 'rgba(120,180,125,0.4)');

  // Arched window frames: three tall arches with mullions.
  const arch = (cx, w, top, bottom) => {
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, bottom);
    ctx.lineTo(cx - w / 2, top + w / 2);
    ctx.arc(cx, top + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(cx + w / 2, bottom);
    ctx.strokeStyle = 'rgba(84,110,92,0.85)';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, top);
    ctx.lineTo(cx, bottom);
    ctx.lineWidth = 3.4;
    ctx.stroke();
    for (let i = 1; i <= 3; i++) {
      const y = top + (bottom - top) * (i / 4);
      line(ctx, cx - w / 2, y, cx + w / 2, y, 'rgba(84,110,92,0.55)', 3);
    }
  };
  arch(104, 168, 26, 356);
  arch(300, 184, 14, 356);
  arch(496, 168, 26, 356);
  // Glass sheen streaks.
  for (const [x, y] of [[70, 90], [250, 70], [452, 96], [330, 190]]) {
    poly(ctx, [[x, y + 90], [x + 26, y], [x + 44, y], [x + 18, y + 90]], 'rgba(255,255,255,0.13)');
  }

  // Terracotta tile floor in perspective, with a medallion.
  vgrad(ctx, 0, 356, W, H - 356, [[0, '#d9a06b'], [1, '#b97c4a']]);
  for (let i = 0; i <= 10; i++) {
    const xTop = i * 60;
    line(ctx, xTop, 356, 300 + (xTop - 300) * 1.55, 450, 'rgba(120,70,38,0.5)', 2.4);
  }
  for (const y of [372, 392, 416, 444]) line(ctx, 0, y, W, y, 'rgba(120,70,38,0.45)', 2.4);
  speckle(ctx, rand, 0, 356, W, 94, 200, ['rgba(255,230,200,0.14)', 'rgba(110,62,32,0.16)']);
  ell(ctx, 300, 422, 58, 15, 'rgba(146,84,44,0.55)');
  ell(ctx, 300, 422, 44, 10.6, 'rgba(217,160,107,0.8)');
  ell(ctx, 300, 422, 26, 6.2, 'rgba(94,140,110,0.75)');

  // String lights sagging across the top. One bulb is out in the copy.
  const bulbAt = (t) => {
    const x = 26 + t * 548;
    const y = 34 + Math.sin(t * Math.PI * 3) * 16 + 22;
    return [x, y];
  };
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const [x, y] = bulbAt(i / 60);
    if (i === 0) ctx.moveTo(x, y - 12); else ctx.lineTo(x, y - 12);
  }
  ctx.strokeStyle = 'rgba(70,64,54,0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const [x, y] = bulbAt(t);
    const isTarget = i === 6; // the middle bulb, near (300, 64)
    line(ctx, x, y - 12, x, y - 4, 'rgba(70,64,54,0.9)', 2.4);
    if (isTarget && alt.has('bulb')) {
      circ(ctx, x, y + 3, 6.4, '#8b93a0');
    } else {
      ctx.fillStyle = rgrad(ctx, x, y + 3, 1, 22, [[0, 'rgba(255,220,140,0.8)'], [1, 'rgba(255,220,140,0)']]);
      ctx.fillRect(x - 22, y - 19, 44, 44);
      circ(ctx, x, y + 3, 6.4, ['#ffd98a', '#ffb3a0', '#b8e0c8', '#ffe9a8'][i % 4]);
      circ(ctx, x - 2, y, 2, 'rgba(255,255,255,0.9)');
    }
  }

  // Hanging planters from chains. The right one's pot changes colour.
  const hanger = (x, y, potColor, leafA, leafB) => {
    line(ctx, x - 20, y - 52, x, y - 6, 'rgba(90,80,66,0.8)', 2);
    line(ctx, x + 20, y - 52, x, y - 6, 'rgba(90,80,66,0.8)', 2);
    line(ctx, x, y - 58, x, y - 6, 'rgba(90,80,66,0.8)', 2);
    poly(ctx, [[x - 26, y], [x + 26, y], [x + 17, y + 30], [x - 17, y + 30]], potColor);
    rr(ctx, x - 29, y - 7, 58, 11, 4, potColor);
    for (let i = 0; i < 16; i++) {
      const a = rand() * Math.PI * 2;
      const d = rand() * 30;
      ell(ctx, x + Math.cos(a) * d, y - 12 + Math.sin(a) * d * 0.45, 8 + rand() * 7, 4.6 + rand() * 3,
        rand() < 0.5 ? leafA : leafB, a);
    }
    for (let i = 0; i < 5; i++) {
      const sx = x - 24 + i * 12;
      curve(ctx, sx, y + 24, sx + 4, y + 52, sx - 3, y + 66 + rand() * 22, leafB, 2.2);
      ell(ctx, sx - 3, y + 70 + rand() * 20, 5.4, 3.2, leafA, 0.7);
    }
  };
  hanger(128, 104, '#b4623a', '#4d8f57', '#67ab6d');
  hanger(420, 96, alt.has('hangpot') ? '#4a7a9e' : '#b4623a', '#3e7a5a', '#5da06b');

  // Big monstera on the left. One high leaf is missing in the copy.
  const monsteraLeaf = (x, y, s, rot, tone) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ell(ctx, 0, -26 * s, 21 * s, 30 * s, tone);
    ctx.fillStyle = 'rgba(196,228,194,0.9)';
    for (const [hx, hy, hr] of [[-9, -38, 3.4], [8, -30, 3], [-6, -18, 2.6], [10, -46, 2.4]]) {
      ell(ctx, hx * s, hy * s, hr * s, hr * 1.7 * s, 'rgba(196,228,194,0.9)', 0.4);
    }
    line(ctx, 0, 2 * s, 0, -54 * s, 'rgba(30,80,44,0.55)', 2 * s);
    ctx.restore();
  };
  shadow(ctx, 84, 402, 52, 9);
  poly(ctx, [[48, 356], [120, 356], [110, 402], [58, 402]], '#a85638');
  rr(ctx, 42, 346, 84, 15, 5, '#bf6a44');
  const stems = [[84, 350, 60, 268], [84, 350, 104, 252], [84, 350, 84, 228], [84, 350, 40, 292], [84, 350, 126, 296]];
  for (const [x1, y1, x2, y2] of stems) curve(ctx, x1, y1, (x1 + x2) / 2, (y1 + y2) / 2 - 14, x2, y2, '#3e7a4a', 3.4);
  monsteraLeaf(60, 272, 1.05, -0.5, '#3f8a52');
  monsteraLeaf(106, 256, 1.15, 0.45, '#357a46');
  monsteraLeaf(42, 298, 0.9, -0.95, '#4d9a5e');
  monsteraLeaf(128, 300, 0.95, 0.9, '#3f8a52');
  if (!alt.has('monstera')) monsteraLeaf(66, 238, 1.2, -0.18, '#2f7040');

  // Shelf of jars and seedlings on the right. One jar is gone.
  shadow(ctx, 492, 402, 66, 9);
  rr(ctx, 428, 196, 132, 9, 3, '#8a5a38');
  rr(ctx, 428, 262, 132, 9, 3, '#8a5a38');
  rr(ctx, 428, 330, 132, 9, 3, '#8a5a38');
  line(ctx, 438, 205, 438, 398, '#6e4526', 6);
  line(ctx, 550, 205, 550, 398, '#6e4526', 6);
  const jar = (x, y, s, liquid, lid) => {
    rr(ctx, x - 13 * s, y - 34 * s, 26 * s, 34 * s, 6 * s, 'rgba(235,246,240,0.75)');
    rr(ctx, x - 10 * s, y - 24 * s, 20 * s, 21 * s, 4 * s, liquid);
    rr(ctx, x - 11 * s, y - 40 * s, 22 * s, 8 * s, 3 * s, lid);
    line(ctx, x - 8 * s, y - 30 * s, x - 8 * s, y - 8 * s, 'rgba(255,255,255,0.75)', 2.6 * s);
  };
  jar(452, 196, 0.95, '#e8a13c', '#8a5a38');
  if (!alt.has('jar')) jar(478, 196, 1.1, '#c94f6d', '#5c7a4a');
  jar(508, 196, 0.9, '#7ab648', '#8a5a38');
  jar(536, 196, 1, '#5a9ec4', '#8a5a38');
  jar(458, 262, 1, '#9e6fc4', '#5c7a4a');
  jar(492, 262, 0.9, '#e86a4a', '#8a5a38');
  jar(528, 262, 1.05, '#e8c53c', '#5c7a4a');
  // Seedling pots on the bottom shelf.
  for (const x of [456, 494, 532]) {
    poly(ctx, [[x - 15, 306], [x + 15, 306], [x + 10, 330], [x - 10, 330]], '#b4623a');
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.42;
      ell(ctx, x + Math.cos(a) * 13, 300 + Math.sin(a) * 13, 8, 4, i % 2 ? '#4d9a5e' : '#67ab6d', a);
    }
  }

  // Central fountain: stone basin, column, two arcs of water.
  shadow(ctx, 300, 398, 92, 12, 0.24);
  ell(ctx, 300, 382, 88, 20, '#9aa3ad');
  ell(ctx, 300, 374, 88, 20, '#b6bec7');
  ell(ctx, 300, 374, 72, 15, '#7fc4d8');
  ell(ctx, 300, 372, 60, 11.4, '#a5dcee');
  speckle(ctx, rand, 216, 362, 168, 26, 40, ['rgba(255,255,255,0.5)', 'rgba(90,150,180,0.35)'], 1.4);
  poly(ctx, [[288, 374], [312, 374], [306, 316], [294, 316]], '#aab3bc');
  ell(ctx, 300, 314, 34, 9, '#b6bec7');
  ell(ctx, 300, 311, 27, 6.6, '#8fd0e4');
  circ(ctx, 300, 296, 8, '#aab3bc');
  const arc = (dir) => {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(300, 292);
      ctx.quadraticCurveTo(300 + dir * (30 + i * 7), 250 + i * 5, 300 + dir * (52 + i * 9), 368);
      ctx.strokeStyle = `rgba(150,215,240,${0.75 - i * 0.18})`;
      ctx.lineWidth = 3.2 - i * 0.7;
      ctx.stroke();
    }
    for (let i = 0; i < 9; i++) {
      circ(ctx, 300 + dir * (48 + rand() * 22), 356 + rand() * 16, 1.4 + rand() * 2.2, 'rgba(220,245,255,0.85)');
    }
  };
  arc(-1);
  if (!alt.has('fountain')) arc(1);
  // Lily pads and a pink lotus in the basin.
  ell(ctx, 252, 378, 15, 5, '#4d9a5e');
  ell(ctx, 348, 380, 12, 4.2, '#5da06b');
  flower(ctx, 262, 370, 7, '#f2a7c3', '#f6e27a');

  // Bench with the cat, bottom left. Asleep curled, or awake sitting.
  shadow(ctx, 110, 398, 66, 9);
  rr(ctx, 44, 366, 132, 12, 4, '#8a5a38');
  line(ctx, 56, 378, 56, 398, '#6e4526', 6);
  line(ctx, 164, 378, 164, 398, '#6e4526', 6);
  rr(ctx, 44, 330, 132, 10, 4, '#9a6b40');
  line(ctx, 52, 340, 52, 366, '#7a4e2c', 5);
  line(ctx, 168, 340, 168, 366, '#7a4e2c', 5);
  if (alt.has('cat')) {
    // Awake: sitting upright, tail up, eyes open.
    ell(ctx, 110, 348, 17, 19, '#e8913c');
    ell(ctx, 110, 354, 10, 13, '#f6c98a');
    circ(ctx, 110, 322, 14, '#e8913c');
    poly(ctx, [[98, 314], [100, 300], [108, 310]], '#e8913c');
    poly(ctx, [[122, 314], [120, 300], [112, 310]], '#e8913c');
    poly(ctx, [[100, 312], [101, 304], [106, 310]], '#f2a7a0');
    poly(ctx, [[120, 312], [119, 304], [114, 310]], '#f2a7a0');
    circ(ctx, 104, 322, 2.4, '#24303c');
    circ(ctx, 116, 322, 2.4, '#24303c');
    poly(ctx, [[107, 328], [113, 328], [110, 331]], '#c94f6d');
    curve(ctx, 126, 360, 146, 348, 142, 318, '#e8913c', 7);
    curve(ctx, 142, 318, 141, 310, 136, 306, '#c96a1e', 7);
    line(ctx, 98, 342, 122, 342, 'rgba(160,90,30,0.6)', 3);
    line(ctx, 98, 352, 122, 352, 'rgba(160,90,30,0.6)', 3);
  } else {
    // Asleep: a curled comma of cat, eyes shut.
    ell(ctx, 110, 354, 30, 14, '#e8913c');
    ell(ctx, 110, 350, 26, 12, '#f0a04e');
    circ(ctx, 86, 348, 13, '#e8913c');
    poly(ctx, [[76, 340], [77, 328], [85, 336]], '#e8913c');
    poly(ctx, [[95, 338], [98, 327], [102, 337]], '#e8913c');
    curve(ctx, 80, 350, 84, 353, 89, 350, '#8a4e16', 2);
    curve(ctx, 136, 360, 148, 352, 140, 340, '#e8913c', 7);
    for (const dx of [-14, -2, 10]) line(ctx, 110 + dx, 342, 110 + dx, 354, 'rgba(160,90,30,0.55)', 3.4);
    ctx.fillStyle = 'rgba(90,110,130,0.75)';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('z', 66, 332);
    ctx.font = 'bold 11px Georgia, serif';
    ctx.fillText('z', 58, 320);
  }

  // Pot of flowers by the fountain. Petals change colour in the copy.
  shadow(ctx, 205, 414, 34, 7);
  poly(ctx, [[182, 392], [228, 392], [220, 414], [190, 414]], '#b4623a');
  rr(ctx, 178, 384, 54, 12, 4, '#bf6a44');
  for (let i = 0; i < 9; i++) {
    const x = 186 + rand() * 38;
    const y = 366 + rand() * 18;
    ell(ctx, x, y + 6, 8, 4.4, '#4d9a5e', rand() * 3);
  }
  const petal = alt.has('flowers') ? '#7a5fd0' : '#e85a7a';
  flower(ctx, 190, 372, 8.4, petal, '#f6e27a');
  flower(ctx, 206, 362, 9.4, petal, '#fff3c4');
  flower(ctx, 222, 374, 8, petal, '#f6e27a');
  flower(ctx, 198, 382, 6.6, petal, '#e8912d');

  // Watering can by the shelf. Green, or red in the copy.
  shadow(ctx, 452, 416, 38, 7);
  const canTone = alt.has('can') ? '#c94f4a' : '#4a8a6b';
  const canDark = alt.has('can') ? '#a03a36' : '#386b52';
  rr(ctx, 428, 380, 48, 34, 7, canTone);
  ell(ctx, 452, 380, 24, 6, canDark);
  poly(ctx, [[428, 392], [402, 374], [398, 382], [428, 404]], canTone);
  circ(ctx, 400, 378, 7, canDark);
  ctx.beginPath();
  ctx.arc(482, 396, 13, -1.2, 1.2);
  ctx.strokeStyle = canDark;
  ctx.lineWidth = 5;
  ctx.stroke();
  curve(ctx, 436, 380, 452, 362, 468, 380, canDark, 4.4);
  line(ctx, 434, 390, 434, 408, 'rgba(255,255,255,0.35)', 3.4);

  // Butterflies. The big one changes colour; the small one leaves.
  const butterfly = (x, y, s, wing, spot) => {
    ell(ctx, x - 13 * s, y - 7 * s, 13 * s, 8.6 * s, wing, -0.6);
    ell(ctx, x + 13 * s, y - 7 * s, 13 * s, 8.6 * s, wing, 0.6);
    ell(ctx, x - 10 * s, y + 7 * s, 9.6 * s, 6.6 * s, wing, 0.5);
    ell(ctx, x + 10 * s, y + 7 * s, 9.6 * s, 6.6 * s, wing, -0.5);
    circ(ctx, x - 15 * s, y - 8 * s, 3.2 * s, spot);
    circ(ctx, x + 15 * s, y - 8 * s, 3.2 * s, spot);
    ell(ctx, x, y, 3.4 * s, 12 * s, '#3a3040');
    curve(ctx, x, y - 11 * s, x - 8 * s, y - 20 * s, x - 13 * s, y - 21 * s, '#3a3040', 1.6 * s);
    curve(ctx, x, y - 11 * s, x + 8 * s, y - 20 * s, x + 13 * s, y - 21 * s, '#3a3040', 1.6 * s);
  };
  if (alt.has('butterfly')) butterfly(210, 140, 1.05, '#5a8ad8', '#dcecfc');
  else butterfly(210, 140, 1.05, '#f0a832', '#7a3a10');
  if (!alt.has('butterfly2')) butterfly(502, 118, 0.8, '#c95a9e', '#fcd8ec');

  // Foreground leaves framing the corners.
  for (const [x, y, rot] of [[16, 440, -0.7], [52, 448, -0.3], [584, 440, 0.7], [548, 448, 0.3]]) {
    ell(ctx, x, y, 34, 13, 'rgba(46,110,62,0.85)', rot);
    ell(ctx, x, y - 4, 26, 9, 'rgba(80,155,90,0.8)', rot);
  }

  finish(ctx, 'rgba(255,240,190,0.12)');
}
