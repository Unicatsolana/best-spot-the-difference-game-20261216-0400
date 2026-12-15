// Rendering: the two painted panels are rendered once per scene to
// offscreen canvases, then each frame composites rings, hint pulses,
// particles, wrong-click marks, the keyboard cursor and the loupe.

import { W, H } from './kit.js';
import { SCENES } from './scenes.js';

export class Renderer {
  constructor(game, els) {
    this.game = game;
    this.els = els;
    this.ctxs = els.canvases.map((c) => c.getContext('2d'));
    this.bases = [document.createElement('canvas'), document.createElement('canvas')];
    for (const b of this.bases) { b.width = W; b.height = H; }
    this.particles = [];
    this.wrongMarks = [];
    this.floaters = [];
    this.foundAt = new Map();
    this.shakeUntil = 0;
    this.hover = null; // {panel, x, y}
    this.cursor = { x: W / 2, y: H / 2, visible: false };
    this.paintedScene = -1;
  }

  paintScene() {
    const scene = this.game.scene;
    scene.paint(this.bases[0].getContext('2d'), new Set());
    scene.paint(this.bases[1].getContext('2d'), new Set(scene.diffs.map((d) => d.id)));
    this.paintedScene = this.game.sceneIndex;
    this.foundAt.clear();
    this.particles = [];
    this.wrongMarks = [];
    this.floaters = [];
  }

  onFound(diff, points) {
    const now = performance.now();
    this.foundAt.set(diff.id, now);
    for (let panel = 0; panel < 2; panel++) {
      for (let i = 0; i < 22; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 26 + Math.random() * 90;
        this.particles.push({
          panel, x: diff.x, y: diff.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 34,
          born: now, life: 620 + Math.random() * 380,
          r: 1.8 + Math.random() * 3,
          color: ['#7ee787', '#ffd968', '#a5dcee', '#ffffff'][(Math.random() * 4) | 0],
        });
      }
    }
    this.floaters.push({ x: diff.x, y: diff.y - 30, text: `+${points}`, born: now });
  }

  onWrong(x, y) {
    this.wrongMarks.push({ x, y, born: performance.now() });
    this.shakeUntil = performance.now() + 340;
  }

  ring(ctx, x, y, r, now, born) {
    const age = born ? Math.min(1, (now - born) / 320) : 1;
    const ease = 1 - (1 - age) * (1 - age);
    const rr = r * (1.7 - 0.7 * ease);
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.65 * ease;
    ctx.beginPath();
    ctx.arc(x, y, rr, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,60,32,0.85)';
    ctx.lineWidth = 5.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, rr, 0, Math.PI * 2);
    ctx.strokeStyle = '#3ddc68';
    ctx.lineWidth = 3.2;
    ctx.stroke();
    // Tick badge at the ring's top-right.
    const bx = x + rr * 0.72;
    const by = y - rr * 0.72;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#1e9e4a';
    ctx.fill();
    ctx.strokeStyle = '#eaffef';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx - 4.6, by + 0.4);
    ctx.lineTo(bx - 1.4, by + 3.8);
    ctx.lineTo(bx + 5, by - 3.8);
    ctx.stroke();
    ctx.restore();
  }

  draw(now) {
    if (this.paintedScene !== this.game.sceneIndex) this.paintScene();
    const game = this.game;
    const shaking = now < this.shakeUntil;
    const sx = shaking ? Math.sin(now / 16) * 5 : 0;
    const sy = shaking ? Math.cos(now / 13) * 3 : 0;

    for (let panel = 0; panel < 2; panel++) {
      const ctx = this.ctxs[panel];
      ctx.save();
      ctx.clearRect(0, 0, W, H);
      ctx.translate(sx, sy);
      ctx.drawImage(this.bases[panel], 0, 0);

      // Found rings on both panels.
      for (const d of game.scene.diffs) {
        if (game.found.has(d.id)) this.ring(ctx, d.x, d.y, Math.max(24, d.r - 2), now, this.foundAt.get(d.id));
      }

      // Hint pulse: expanding amber rings.
      if (game.hintId) {
        const d = game.scene.diffs.find((v) => v.id === game.hintId);
        if (d) {
          for (let i = 0; i < 3; i++) {
            const t = ((now / 620) + i / 3) % 1;
            ctx.beginPath();
            ctx.arc(d.x, d.y, 14 + t * 44, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255,183,71,${0.9 * (1 - t)})`;
            ctx.lineWidth = 3.4;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(d.x, d.y, 12, 0, Math.PI * 2);
          ctx.strokeStyle = '#ffb747';
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      }

      // Wrong-click X marks, fading.
      this.wrongMarks = this.wrongMarks.filter((m) => now - m.born < 750);
      for (const m of this.wrongMarks) {
        const t = (now - m.born) / 750;
        ctx.save();
        ctx.globalAlpha = 1 - t;
        ctx.strokeStyle = '#ff5a4e';
        ctx.lineWidth = 4.4;
        ctx.lineCap = 'round';
        const s = 11 + t * 5;
        ctx.beginPath();
        ctx.moveTo(m.x - s, m.y - s);
        ctx.lineTo(m.x + s, m.y + s);
        ctx.moveTo(m.x + s, m.y - s);
        ctx.lineTo(m.x - s, m.y + s);
        ctx.stroke();
        ctx.restore();
      }

      // Particles.
      this.particles = this.particles.filter((p) => now - p.born < p.life);
      for (const p of this.particles) {
        if (p.panel !== panel) continue;
        const dt = (now - p.born) / 1000;
        const x = p.x + p.vx * dt;
        const y = p.y + p.vy * dt + 130 * dt * dt;
        ctx.save();
        ctx.globalAlpha = 1 - (now - p.born) / p.life;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      // Score floaters (copy panel only, so they read once).
      if (panel === 1) {
        this.floaters = this.floaters.filter((f) => now - f.born < 1100);
        for (const f of this.floaters) {
          const t = (now - f.born) / 1100;
          ctx.save();
          ctx.globalAlpha = 1 - t * t;
          ctx.font = '800 21px "Segoe UI", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.lineWidth = 4;
          ctx.strokeStyle = 'rgba(16,40,24,0.85)';
          const y = f.y - t * 42;
          ctx.strokeText(f.text, f.x, y);
          ctx.fillStyle = '#b8ffc9';
          ctx.fillText(f.text, f.x, y);
          ctx.restore();
        }
      }

      // Keyboard cursor ring on the original.
      if (panel === 0 && this.cursor.visible && game.phase === 'playing') {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.cursor.x, this.cursor.y, 17 + Math.sin(now / 240) * 2, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6;
        ctx.setLineDash([6, 5]);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(this.cursor.x, this.cursor.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.restore();
      }

      // Loupe: a magnified lens following the mouse.
      if (this.hover && this.hover.panel === panel && game.phase === 'playing') {
        const { x, y } = this.hover;
        const R = 62;
        const zoom = 2.1;
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, R, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(this.bases[panel],
          x - R / zoom, y - R / zoom, (2 * R) / zoom, (2 * R) / zoom,
          x - R, y - R, 2 * R, 2 * R);
        ctx.restore();
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, R, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,217,104,0.95)';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, R + 3.4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(30,26,18,0.65)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,217,104,0.95)';
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    this.updateHud();
  }

  updateHud() {
    const game = this.game;
    const els = this.els;
    els.score.textContent = game.score.toLocaleString('en-US');
    els.sceneName.textContent = `${game.sceneIndex + 1} · ${game.scene.name}`;
    els.tagline.textContent = game.scene.tagline;
    const secs = Math.ceil(game.timeLeft);
    els.timer.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    const frac = game.timeLeft / game.scene.seconds;
    els.timerBar.style.width = `${Math.max(0, frac * 100)}%`;
    els.timerBar.className = frac < 0.16 ? 'bar-fill danger' : frac < 0.38 ? 'bar-fill warn' : 'bar-fill';
    els.timer.className = frac < 0.16 ? 'hud-value danger-text' : 'hud-value';
    els.remaining.textContent = String(game.remaining);
    els.foundCount.textContent = `${game.found.size} / ${game.scene.diffs.length} found`;
    els.combo.textContent = game.combo > 1 ? `Combo ×${game.combo}` : '';
    const cd = game.hintCooldownLeft;
    els.hintBtn.disabled = cd > 0 || game.phase !== 'playing';
    els.hintBtn.textContent = cd > 0 ? `Hint (${Math.ceil(cd)}s)` : 'Hint −50';
    // Progress dots.
    if (els.dots.dataset.scene !== String(game.sceneIndex)) {
      els.dots.dataset.scene = String(game.sceneIndex);
      els.dots.innerHTML = game.scene.diffs.map(() => '<span class="dot"></span>').join('');
    }
    [...els.dots.children].forEach((dot, i) => {
      dot.className = game.found.has(game.scene.diffs[i].id) ? 'dot on' : 'dot';
    });
    // Scene chips.
    [...els.chips.children].forEach((chip, i) => {
      const locked = i >= game.unlocked;
      chip.className = 'chip' + (i === game.sceneIndex ? ' active' : '') + (locked ? ' locked' : '');
      chip.querySelector('.chip-stars').textContent =
        game.stars[i] > 0 ? '★'.repeat(game.stars[i]) + '☆'.repeat(3 - game.stars[i]) : (locked ? 'locked' : SCENES[i].diffs.length + ' to find');
    });
  }
}
