// Rules of Second Glance: marking, scoring, combos, hints, the
// clock, stars and scene progression. Pure logic, no DOM — the
// renderer and input layers read and drive this state.

import { SCENES } from './scenes.js';

export const WRONG_PENALTY_SECONDS = 5;
export const HINT_COST = 50;
export const HINT_COOLDOWN_SECONDS = 12;

export class Game {
  constructor() {
    this.score = 0;
    this.unlocked = 1;
    this.stars = SCENES.map(() => 0);
    this.sceneIndex = 0;
    this.phase = 'playing'; // playing | cleared | failed | won
    this.loadScene(0);
  }

  get scene() {
    return SCENES[this.sceneIndex];
  }

  get remaining() {
    return this.scene.diffs.length - this.found.size;
  }

  loadScene(index) {
    this.sceneIndex = index;
    this.found = new Set();
    this.combo = 0;
    this.bestCombo = 0;
    this.mistakes = 0;
    this.hintsUsed = 0;
    this.timeLeft = this.scene.seconds;
    this.hintId = null;
    this.hintUntil = 0;
    this.hintReadyAt = 0;
    this.elapsed = 0;
    this.phase = 'playing';
    this.lastLabel = null;
  }

  // Mark a point in picture coordinates. Returns an event object the
  // renderer turns into rings, shakes and sounds.
  mark(x, y) {
    if (this.phase !== 'playing') return { type: 'ignored' };
    let best = null;
    let bestDist = Infinity;
    for (const d of this.scene.diffs) {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r && dist < bestDist) {
        best = d;
        bestDist = dist;
      }
    }
    if (!best) {
      this.mistakes += 1;
      this.combo = 0;
      this.timeLeft = Math.max(0, this.timeLeft - WRONG_PENALTY_SECONDS);
      if (this.timeLeft <= 0) this.phase = 'failed';
      return { type: 'wrong', x, y, penalty: WRONG_PENALTY_SECONDS };
    }
    if (this.found.has(best.id)) return { type: 'already', diff: best };
    this.found.add(best.id);
    this.combo += 1;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    const points = 100 + (this.combo - 1) * 25;
    this.score += points;
    this.lastLabel = best.label;
    if (this.hintId === best.id) this.hintId = null;
    let cleared = false;
    if (this.remaining === 0) {
      cleared = true;
      this.clearScene();
    }
    return { type: 'found', diff: best, points, combo: this.combo, cleared };
  }

  clearScene() {
    this.timeBonus = Math.round(this.timeLeft) * 5;
    this.score += this.timeBonus;
    let stars = 1;
    if (this.mistakes <= 3 && this.hintsUsed <= 2) stars = 2;
    if (this.mistakes === 0 && this.hintsUsed === 0) stars = 3;
    this.earnedStars = stars;
    this.stars[this.sceneIndex] = Math.max(this.stars[this.sceneIndex], stars);
    this.unlocked = Math.max(this.unlocked, Math.min(SCENES.length, this.sceneIndex + 2));
    this.phase = this.sceneIndex === SCENES.length - 1 ? 'won' : 'cleared';
  }

  // Pulse rings around one hiding difference, for a price.
  hint() {
    if (this.phase !== 'playing') return null;
    if (this.elapsed < this.hintReadyAt) return null;
    const hiding = this.scene.diffs.filter((d) => !this.found.has(d.id));
    if (hiding.length === 0) return null;
    const pick = hiding[(Math.random() * hiding.length) | 0];
    this.hintId = pick.id;
    this.hintUntil = this.elapsed + 2.6;
    this.hintReadyAt = this.elapsed + HINT_COOLDOWN_SECONDS;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - HINT_COST);
    return pick;
  }

  get hintCooldownLeft() {
    return Math.max(0, this.hintReadyAt - this.elapsed);
  }

  tick(dt) {
    if (this.phase !== 'playing') return;
    this.elapsed += dt;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    if (this.hintId && this.elapsed > this.hintUntil) this.hintId = null;
    if (this.timeLeft <= 0 && this.remaining > 0) this.phase = 'failed';
  }

  nextScene() {
    if (this.sceneIndex < SCENES.length - 1) this.loadScene(this.sceneIndex + 1);
  }

  retry() {
    this.loadScene(this.sceneIndex);
  }

  totalStars() {
    return this.stars.reduce((a, b) => a + b, 0);
  }
}
