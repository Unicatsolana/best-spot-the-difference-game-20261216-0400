// Scene 4 — Coral Reef: god rays, a turtle, a treasure chest and
// fourteen things quietly not where they should be.

import { W, H, rng, vgrad, rgrad, circ, ell, rr, poly, line, curve, shadow, speckle, flower, finish } from './kit.js';

export function paintReef(ctx, alt) {
  const rand = rng(1357911);

  // Water column, sunlit above, deep below.
  vgrad(ctx, 0, 0, W, H, [[0, '#7fd4e8'], [0.35, '#3fa8c8'], [0.72, '#22749e'], [1, '#155a82']]);

  // God rays slanting from the surface.
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 104 + rand() * 30;
    const wTop = 26 + rand() * 30;
    const g = ctx.createLinearGradient(x, 0, x + 90, 360);
    g.addColorStop(0, 'rgba(255,252,214,0.34)');
    g.addColorStop(1, 'rgba(255,252,214,0)');
    poly(ctx, [[x, -6], [x + wTop, -6], [x + wTop + 120, 370], [x + 96, 370]], g);
  }
  // Surface shimmer.
  for (let i = 0; i < 46; i++) {
    const x = rand() * W;
    const y = rand() * 26;
    ell(ctx, x, y, 12 + rand() * 26, 2.6 + rand() * 2, 'rgba(255,255,255,0.35)');
  }
  // Plankton motes.
  speckle(ctx, rand, 0, 30, W, 340, 150, ['rgba(255,255,255,0.28)', 'rgba(200,240,255,0.2)'], 1.3);

  // Distant reef silhouettes.
  poly(ctx, [[-10, 450], [-10, 330], [70, 296], [150, 340], [230, 312], [330, 352], [440, 316], [540, 348], [610, 322], [610, 450]], 'rgba(24,90,120,0.55)');
  poly(ctx, [[-10, 450], [-10, 382], [120, 348], [260, 386], [400, 356], [610, 392], [610, 450]], 'rgba(18,74,104,0.6)');

  // Sandy floor with ripple ridges and shells.
  vgrad(ctx, 0, 392, W, 58, [[0, '#e8d8a8'], [1, '#c9ae76']]);
  for (let i = 0; i < 9; i++) {
    const y = 400 + i * 6.4;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 24) {
      const yy = y + Math.sin(x / 46 + i) * 2.2;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.strokeStyle = 'rgba(160,128,78,0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  speckle(ctx, rand, 0, 396, W, 54, 220, ['rgba(255,248,220,0.5)', 'rgba(150,118,70,0.35)'], 1.5);

  // Seaweed forest on the left. The tall blade is shorter in the copy.
  const weed = (x, baseY, hgt, tone, phase) => {
    ctx.beginPath();
    ctx.moveTo(x - 6, baseY);
    for (let i = 1; i <= 8; i++) {
      const t = i / 8;
      ctx.lineTo(x - 6 + Math.sin(phase + t * 4.4) * 9 * t, baseY - hgt * t);
    }
    for (let i = 8; i >= 0; i--) {
      const t = i / 8;
      ctx.lineTo(x + 6 + Math.sin(phase + t * 4.4) * 9 * t, baseY - hgt * t);
    }
    ctx.closePath();
    ctx.fillStyle = tone;
    ctx.fill();
  };
  weed(26, 430, 150, '#2e7a52', 0.4);
  weed(52, 434, alt.has('seaweed') ? 96 : 168, '#3a9a64', 1.6);
  weed(80, 428, 118, '#2e7a52', 2.8);
  weed(566, 432, 132, '#2e7a52', 1.1);
  weed(590, 428, 96, '#3a9a64', 3.4);

  // Coral formations: brain coral, fans, tubes, staghorn.
  const brain = (x, y, r, tone, groove) => {
    ell(ctx, x, y, r, r * 0.72, tone);
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.arc(x, y, r * (0.25 + i * 0.11), rand() * 2, rand() * 2 + 2.6);
      ctx.strokeStyle = groove;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  };
  brain(150, 392, 34, '#d8845a', 'rgba(150,80,44,0.65)');
  brain(508, 402, 26, '#c95a7a', 'rgba(140,52,80,0.6)');
  // Sea fan.
  ctx.save();
  ctx.translate(452, 340);
  for (let i = 0; i < 13; i++) {
    const a = -Math.PI / 2 + (i - 6) * 0.17;
    line(ctx, 0, 0, Math.cos(a) * 58, Math.sin(a) * 58, 'rgba(190,90,160,0.65)', 2);
  }
  for (const r of [20, 34, 48]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI * 1.22, Math.PI * 1.78);
    ctx.strokeStyle = 'rgba(210,120,185,0.55)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  ctx.restore();
  // Tube sponges.
  for (const [x, y, hgt, tone] of [[196, 404, 44, '#e8b13c'], [216, 408, 32, '#d8845a'], [392, 410, 38, '#9e6fc4']]) {
    poly(ctx, [[x - 9, y], [x - 7, y - hgt], [x + 7, y - hgt], [x + 9, y]], tone);
    ell(ctx, x, y - hgt, 7, 3, 'rgba(60,40,20,0.55)');
    ell(ctx, x, y - hgt, 4.6, 1.9, 'rgba(30,20,14,0.7)');
  }
  // Staghorn coral, right. Orange — or violet in the copy.
  const stagTone = alt.has('coral') ? '#8a5fd0' : '#e8843c';
  const stagDark = alt.has('coral') ? '#6b44b0' : '#c96a28';
  const branch = (x, y, len, ang, wdt, depth) => {
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    line(ctx, x, y, x2, y2, depth % 2 ? stagTone : stagDark, wdt);
    circ(ctx, x2, y2, wdt * 0.42, '#f6e8d8');
    if (depth <= 0) return;
    branch(x2, y2, len * 0.72, ang - 0.42, wdt * 0.72, depth - 1);
    branch(x2, y2, len * 0.78, ang + 0.34, wdt * 0.72, depth - 1);
  };
  branch(540, 292, 34, -Math.PI / 2, 9, 3);
  branch(516, 296, 26, -Math.PI / 2 - 0.3, 7, 2);
  // Anemone with waving tentacles, bottom left, clownfish inside.
  ell(ctx, 96, 392, 40, 16, '#c95a9e');
  for (let i = 0; i < 30; i++) {
    const x = 62 + rand() * 68;
    const sway = Math.sin(i * 1.7) * 7;
    curve(ctx, x, 388, x + sway, 362, x + sway * 1.6, 344 - rand() * 14,
      rand() < 0.5 ? 'rgba(242,150,200,0.9)' : 'rgba(220,110,175,0.9)', 3.4);
    circ(ctx, x + sway * 1.6, 344 - rand() * 10, 2.6, '#fcd8ec');
  }

  // Fish painter: body, tail, fin, eye, optional stripes.
  const fish = (x, y, s, tone, belly, dir = 1, stripes = 0, stripeTone = '#ffffff') => {
    poly(ctx, [[x - 16 * s * dir, y], [x - 28 * s * dir, y - 11 * s], [x - 28 * s * dir, y + 11 * s]], tone);
    ell(ctx, x, y, 19 * s, 11.4 * s, tone);
    ell(ctx, x + 2 * s * dir, y + 4.4 * s, 14 * s, 6.6 * s, belly);
    poly(ctx, [[x - 2 * s * dir, y - 10 * s], [x + 6 * s * dir, y - 17 * s], [x + 9 * s * dir, y - 8 * s]], tone);
    for (let i = 0; i < stripes; i++) {
      const sx = x + (8 - i * 9) * s * dir;
      ell(ctx, sx, y, 3.4 * s, 10.6 * s, stripeTone);
    }
    circ(ctx, x + 12 * s * dir, y - 2.6 * s, 2.6 * s, '#14202c');
    circ(ctx, x + 13 * s * dir, y - 3.6 * s, 0.95 * s, '#ffffff');
  };

  // Clownfish in the anemone. Three stripes — or two in the copy.
  fish(96, 356, 0.95, '#f07a28', '#f6a24e', 1, alt.has('clown') ? 2 : 3);
  fish(128, 374, 0.62, '#f07a28', '#f6a24e', -1, 3);

  // School of blue tangs mid-water. One is missing in the copy.
  const school = [[262, 196], [296, 178], [338, 168], [372, 192], [306, 214], [348, 222], [272, 232]];
  school.forEach(([x, y], i) => {
    if (i === 2 && alt.has('schoolfish')) return;
    fish(x, y, 0.78 + (i % 3) * 0.1, '#2a6fd8', '#5a9ae8', 1, 0);
    ell(ctx, x - 2, y - 1, 12, 4.6, 'rgba(16,40,90,0.55)', -0.24);
  });
  // Little yellow fish near the turtle. Gone in the copy.
  if (!alt.has('rayfish')) fish(120, 212, 0.85, '#f6c53c', '#fbe08a', 1, 0);
  fish(178, 238, 0.7, '#f6c53c', '#fbe08a', 1, 0);
  fish(452, 196, 0.8, '#c95a9e', '#e89ac4', -1, 0);

  // Sea turtle gliding top-left. One shell spot is gone in the copy.
  ell(ctx, 108, 142, 20, 8, '#4a8a6b', 0.7);
  ell(ctx, 196, 142, 20, 8, '#4a8a6b', -0.7);
  ell(ctx, 118, 100, 16, 7, '#57a07a', -0.8);
  ell(ctx, 150, 120, 46, 32, '#5da06b');
  ell(ctx, 150, 120, 38, 25, '#6fb57e');
  const spots = [[128, 106, 9], [152, 100, 10], [174, 110, 8.4], [138, 130, 9.4], [166, 132, 8.6], [150, 118, 7]];
  spots.forEach(([x, y, r], i) => {
    if (i === 5 && alt.has('turtle')) return;
    ell(ctx, x, y, r, r * 0.8, 'rgba(46,110,66,0.75)');
    ell(ctx, x, y, r * 0.55, r * 0.44, 'rgba(140,200,150,0.8)');
  });
  circ(ctx, 202, 112, 12, '#6fb57e');
  circ(ctx, 206, 108, 2.6, '#14202c');
  curve(ctx, 208, 118, 212, 120, 216, 117, 'rgba(30,70,44,0.8)', 1.8);
  ell(ctx, 150, 146, 34, 8, 'rgba(240,240,210,0.5)');

  // Jellyfish drifting right. Pink — or teal in the copy.
  const jellyTone = alt.has('jelly') ? 'rgba(90,220,210,0.75)' : 'rgba(242,150,200,0.75)';
  const jellyDark = alt.has('jelly') ? 'rgba(50,170,165,0.8)' : 'rgba(214,100,168,0.8)';
  ctx.beginPath();
  ctx.arc(480, 104, 30, Math.PI, 0);
  ctx.quadraticCurveTo(480, 122, 450, 104);
  ctx.closePath();
  ctx.fillStyle = jellyTone;
  ctx.fill();
  ell(ctx, 468, 90, 12, 8, 'rgba(255,255,255,0.45)', -0.5);
  for (let i = 0; i < 7; i++) {
    const x = 456 + i * 8;
    curve(ctx, x, 112, x + Math.sin(i * 2.1) * 8, 140, x + Math.sin(i * 2.1 + 1) * 10, 168 + (i % 3) * 12, jellyDark, 3);
  }
  circ(ctx, 470, 98, 4.4, 'rgba(255,255,255,0.5)');
  circ(ctx, 490, 92, 3.4, 'rgba(255,255,255,0.45)');

  // Seahorse curled around a stem. Gold — or green in the copy.
  const horseTone = alt.has('seahorse') ? '#4aa86b' : '#e8b13c';
  const horseDark = alt.has('seahorse') ? '#357a4e' : '#c98f24';
  curve(ctx, 210, 214, 196, 236, 204, 258, horseTone, 11);
  curve(ctx, 204, 258, 210, 280, 228, 278, horseTone, 9);
  curve(ctx, 228, 278, 238, 270, 230, 260, horseTone, 6.4);
  ell(ctx, 214, 208, 11, 9, horseTone, -0.4);
  poly(ctx, [[222, 202], [240, 206], [223, 212]], horseTone);
  circ(ctx, 216, 204, 2.4, '#14202c');
  poly(ctx, [[202, 198], [196, 184], [208, 194]], horseDark);
  ell(ctx, 196, 232, 10, 6, 'rgba(255,240,200,0.65)', -0.7);
  for (let i = 0; i < 5; i++) line(ctx, 200 + i * 2, 222 + i * 9, 214 + i * 2, 224 + i * 9, horseDark, 2.2);
  ell(ctx, 210, 246, 8, 13, 'rgba(255,248,220,0.45)');

  // Bubble column rising from the rocks. Stopped in the copy.
  if (!alt.has('bubbles')) {
    for (let i = 0; i < 12; i++) {
      const t = i / 11;
      const x = 392 + Math.sin(i * 1.9) * 9;
      const y = 330 - t * 150;
      const r = 2.6 + t * 4.6;
      circ(ctx, x, y, r, 'rgba(220,245,255,0.30)');
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(240,252,255,0.75)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      circ(ctx, x - r * 0.34, y - r * 0.34, r * 0.3, 'rgba(255,255,255,0.9)');
    }
  }
  // A few stray bubbles elsewhere, same in both.
  for (const [x, y, r] of [[120, 300, 4], [132, 272, 3], [520, 160, 4.4], [536, 128, 3.2], [300, 120, 3.6]]) {
    circ(ctx, x, y, r, 'rgba(220,245,255,0.28)');
    circ(ctx, x - 1.2, y - 1.2, 1.2, 'rgba(255,255,255,0.9)');
  }

  // Giant clam with its pearl. The pearl is gone in the copy.
  shadow(ctx, 250, 420, 44, 8, 0.2);
  poly(ctx, [[206, 412], [216, 384], [250, 396], [284, 384], [294, 412], [250, 424]], '#8a6fc4');
  for (let i = 0; i < 6; i++) line(ctx, 250, 418, 214 + i * 15, 392 + Math.abs(i - 2.5) * 4, 'rgba(70,48,120,0.55)', 2.6);
  poly(ctx, [[212, 392], [228, 362], [250, 372], [272, 362], [288, 392], [250, 402]], '#a88ad8');
  ell(ctx, 250, 398, 30, 9, '#e8c8dc');
  if (!alt.has('pearl')) {
    ctx.fillStyle = rgrad(ctx, 250, 392, 1, 22, [[0, 'rgba(255,240,250,0.85)'], [1, 'rgba(255,240,250,0)']]);
    ctx.fillRect(228, 370, 44, 44);
    circ(ctx, 250, 392, 9, '#f6eef6');
    circ(ctx, 246, 388, 3.4, '#ffffff');
    circ(ctx, 254, 396, 4.6, 'rgba(200,180,220,0.55)');
  }

  // Treasure chest, lid open on gold — or slammed shut in the copy.
  shadow(ctx, 430, 420, 52, 9, 0.22);
  if (!alt.has('chest')) {
    ctx.save();
    ctx.translate(392, 382);
    ctx.rotate(-0.85);
    rr(ctx, 0, -26, 76, 28, 9, '#7a4e2c');
    rr(ctx, 0, -26, 76, 10, 5, '#8f5f36');
    line(ctx, 14, -26, 14, 2, '#4c4f57', 5);
    line(ctx, 62, -26, 62, 2, '#4c4f57', 5);
    ctx.restore();
    ell(ctx, 430, 384, 36, 11, '#f6c53c');
    for (let i = 0; i < 16; i++) {
      circ(ctx, 402 + rand() * 56, 376 + rand() * 12, 3.4 + rand() * 2.6, rand() < 0.5 ? '#ffd968' : '#e8a832');
    }
    circ(ctx, 418, 374, 4.4, '#c94f6d');
    circ(ctx, 444, 378, 4, '#4a9ec4');
    ctx.fillStyle = rgrad(ctx, 430, 378, 2, 52, [[0, 'rgba(255,220,130,0.5)'], [1, 'rgba(255,220,130,0)']]);
    ctx.fillRect(378, 326, 104, 80);
  } else {
    rr(ctx, 392, 356, 76, 30, 12, '#7a4e2c');
    rr(ctx, 392, 356, 76, 11, 6, '#8f5f36');
    line(ctx, 406, 356, 406, 386, '#4c4f57', 5);
    line(ctx, 454, 356, 454, 386, '#4c4f57', 5);
  }
  rr(ctx, 392, 384, 76, 34, 5, '#6e4526');
  for (let i = 0; i < 3; i++) line(ctx, 392, 394 + i * 9, 468, 394 + i * 9, 'rgba(40,22,10,0.5)', 2.2);
  line(ctx, 406, 384, 406, 418, '#4c4f57', 5);
  line(ctx, 454, 384, 454, 418, '#4c4f57', 5);
  rr(ctx, 422, 378, 16, 20, 3, '#d9b36a');
  circ(ctx, 430, 386, 3.4, '#6e5518');

  // Old anchor, upright — or tilted over in the copy.
  ctx.save();
  ctx.translate(528, 352);
  if (alt.has('anchor')) ctx.rotate(0.5);
  line(ctx, 0, -52, 0, 34, '#4a4f5a', 8);
  circ(ctx, 0, -60, 10, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(0, -60, 10, 0, Math.PI * 2);
  ctx.strokeStyle = '#4a4f5a';
  ctx.lineWidth = 6;
  ctx.stroke();
  line(ctx, -24, -38, 24, -38, '#4a4f5a', 7);
  ctx.beginPath();
  ctx.arc(0, 6, 34, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = '#4a4f5a';
  ctx.lineWidth = 8;
  ctx.stroke();
  poly(ctx, [[-38, 16], [-22, 2], [-16, 22]], '#4a4f5a');
  poly(ctx, [[38, 16], [22, 2], [16, 22]], '#4a4f5a');
  speckle(ctx, rand, -30, -56, 60, 92, 30, ['rgba(200,120,70,0.5)', 'rgba(120,200,180,0.4)'], 2.2);
  ctx.restore();
  // Rope trailing from the anchor ring.
  curve(ctx, 528, 292, 556, 258, 584, 262, 'rgba(190,160,110,0.8)', 4);

  // Starfish on the sand. Orange — or purple in the copy.
  const starTone = alt.has('starfish') ? '#9e5fd0' : '#f07a3c';
  ctx.save();
  ctx.translate(160, 414);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(ctx, Math.cos(a) * 13, Math.sin(a) * 10, 12, 6, starTone, a);
  }
  circ(ctx, 0, 0, 9, starTone);
  for (let i = 0; i < 12; i++) circ(ctx, (rand() - 0.5) * 30, (rand() - 0.5) * 22, 1.7, 'rgba(255,240,220,0.8)');
  ctx.restore();

  // Crab sidestepping by the clam. Gone in the copy.
  if (!alt.has('crab')) {
    for (let i = 0; i < 3; i++) {
      line(ctx, 324, 424 + i * 4, 310, 430 + i * 5, '#c94f3a', 3.4);
      line(ctx, 356, 424 + i * 4, 370, 430 + i * 5, '#c94f3a', 3.4);
    }
    ell(ctx, 340, 420, 19, 12, '#e85a3c');
    ell(ctx, 340, 416, 14, 8, '#f07a54');
    circ(ctx, 316, 406, 9, '#e85a3c');
    circ(ctx, 364, 406, 9, '#e85a3c');
    poly(ctx, [[310, 400], [320, 396], [318, 408]], '#f6e8d8');
    poly(ctx, [[370, 400], [360, 396], [362, 408]], '#f6e8d8');
    line(ctx, 334, 410, 332, 400, '#c94f3a', 3);
    line(ctx, 346, 410, 348, 400, '#c94f3a', 3);
    circ(ctx, 332, 398, 3.4, '#14202c');
    circ(ctx, 348, 398, 3.4, '#14202c');
  }

  // Scattered shells and a spare flower-coral accent.
  for (const [x, y, s, tone] of [[84, 428, 1, '#f2d8c8'], [486, 432, 0.85, '#e8c8dc'], [306, 436, 0.9, '#f6e8d8']]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    poly(ctx, [[-13, 6], [-8, -8], [0, -12], [8, -8], [13, 6]], tone);
    for (let i = -2; i <= 2; i++) line(ctx, 0, 6, i * 6, -9 + Math.abs(i) * 2, 'rgba(160,120,100,0.55)', 1.8);
    ctx.restore();
  }
  flower(ctx, 368, 356, 8, '#f2a7c3', '#f6e27a');

  finish(ctx, 'rgba(190,240,255,0.08)');
}
