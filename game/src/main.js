// Boot and frame loop for Second Glance. Wires the game state, the
// renderer, input, sound and the overlay cards together.

import { Game } from './state.js';
import { SCENES } from './scenes.js';
import { Renderer } from './render.js';
import { attachInput } from './input.js';
import * as sfx from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  canvases: [$('panel-left'), $('panel-right')],
  score: $('score'),
  sceneName: $('scene-name'),
  tagline: $('tagline'),
  timer: $('timer'),
  timerBar: $('timer-bar'),
  remaining: $('remaining'),
  foundCount: $('found-count'),
  combo: $('combo'),
  hintBtn: $('hint-btn'),
  dots: $('dots'),
  chips: $('chips'),
  toast: $('toast'),
  overlay: $('overlay'),
  overlayCard: $('overlay-card'),
};

const game = new Game();
const renderer = new Renderer(game, els);
let paused = false;
let toastTimer = 0;

function toast(text, kind = '') {
  els.toast.textContent = text;
  els.toast.className = 'toast show ' + kind;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { els.toast.className = 'toast'; }, 2600);
}

function starRow(n) {
  return `<div class="stars">${'★'.repeat(n)}<span class="dim">${'☆'.repeat(3 - n)}</span></div>`;
}

function showOverlay(html) {
  els.overlayCard.innerHTML = html;
  els.overlay.classList.add('show');
  const btn = els.overlayCard.querySelector('button');
  if (btn) btn.focus();
}

function hideOverlay() {
  els.overlay.classList.remove('show');
}

function onPhaseChange() {
  if (game.phase === 'cleared') {
    sfx.soundClear();
    showOverlay(`
      <h2>Scene cleared</h2>
      ${starRow(game.earnedStars)}
      <p>Every lie in <b>${game.scene.name}</b> is exposed.<br>
      Time bonus <b>+${game.timeBonus}</b> · best combo ×${Math.max(1, game.bestCombo)} ·
      ${game.mistakes} wrong click${game.mistakes === 1 ? '' : 's'}</p>
      <button id="ov-next">Next scene →</button>
      <button id="ov-replay" class="ghost">Replay</button>`);
    $('ov-next').onclick = () => { hideOverlay(); game.nextScene(); renderer.paintScene(); };
    $('ov-replay').onclick = () => { hideOverlay(); game.retry(); renderer.paintScene(); };
  } else if (game.phase === 'won') {
    sfx.soundClear();
    showOverlay(`
      <h2>All four pictures, honest at last</h2>
      ${starRow(game.earnedStars)}
      <p>Final score <b>${game.score.toLocaleString('en-US')}</b> ·
      ${game.totalStars()} of ${SCENES.length * 3} stars.<br>
      The copy has nothing left to hide.</p>
      <button id="ov-again">Play again</button>`);
    $('ov-again').onclick = () => {
      hideOverlay();
      game.score = 0;
      game.stars = SCENES.map(() => 0);
      game.unlocked = 1;
      game.loadScene(0);
      renderer.paintScene();
    };
  } else if (game.phase === 'failed') {
    sfx.soundFail();
    showOverlay(`
      <h2>Time's up</h2>
      <p><b>${game.remaining}</b> difference${game.remaining === 1 ? '' : 's'} still hiding in
      <b>${game.scene.name}</b>. The copy keeps its secrets — this time.</p>
      <button id="ov-retry">Try again</button>`);
    $('ov-retry').onclick = () => { hideOverlay(); game.retry(); renderer.paintScene(); };
  }
}

const actions = {
  mark(x, y) {
    if (paused) return;
    const before = game.phase;
    const ev = game.mark(x, y);
    if (ev.type === 'found') {
      renderer.onFound(ev.diff, ev.points);
      sfx.soundFound(ev.combo);
      toast(`Found — ${ev.diff.label}. ${game.remaining} still hiding.`, 'good');
    } else if (ev.type === 'wrong') {
      renderer.onWrong(x, y);
      sfx.soundWrong();
      toast(`Nothing there. −${ev.penalty} seconds.`, 'bad');
    } else if (ev.type === 'already') {
      toast('Already found that one.');
    }
    if (game.phase !== before) setTimeout(onPhaseChange, ev.cleared ? 650 : 250);
  },
  hint() {
    if (paused) return;
    const pick = game.hint();
    if (pick) {
      sfx.soundHint();
      toast('The amber rings know something…');
    }
  },
  restart() {
    hideOverlay();
    paused = false;
    game.retry();
    renderer.paintScene();
    toast(`${game.scene.name} — fresh eyes.`);
  },
  next() {
    if (game.phase === 'cleared') {
      hideOverlay();
      game.nextScene();
      renderer.paintScene();
    }
  },
  confirm() {
    if (game.phase === 'cleared') actions.next();
    else if (game.phase === 'failed') actions.restart();
  },
  pause() {
    if (game.phase !== 'playing') return;
    paused = !paused;
    $('pause-btn').textContent = paused ? 'Resume' : 'Pause';
    if (paused) {
      showOverlay(`<h2>Paused</h2><p>The pictures are holding still. Probably.</p>
        <button id="ov-resume">Resume</button>`);
      $('ov-resume').onclick = actions.pause;
    } else hideOverlay();
  },
  mute() {
    sfx.setMuted(!sfx.isMuted());
    $('mute-btn').textContent = sfx.isMuted() ? 'Sound off' : 'Sound on';
  },
};

attachInput(game, renderer, els, actions);
els.hintBtn.onclick = actions.hint;
$('restart-btn').onclick = actions.restart;
$('pause-btn').onclick = actions.pause;
$('mute-btn').onclick = actions.mute;

// Scene chips.
els.chips.innerHTML = SCENES.map((s, i) =>
  `<button class="chip" data-i="${i}"><span class="chip-name">${i + 1}. ${s.name}</span>` +
  `<span class="chip-stars"></span></button>`).join('');
els.chips.querySelectorAll('.chip').forEach((chip) => {
  chip.onclick = () => {
    const i = Number(chip.dataset.i);
    if (i >= game.unlocked) {
      toast('Clear the earlier scenes to unlock this one.');
      return;
    }
    hideOverlay();
    paused = false;
    game.loadScene(i);
    renderer.paintScene();
    sfx.soundClick();
  };
});

// Screenshot staging: ?scene=2&found=4&time=63&score=1450&hint=1
// puts the game mid-hunt so the maker can photograph real play.
const params = new URLSearchParams(location.search);
if (params.has('scene')) {
  const idx = Math.min(SCENES.length - 1, Math.max(0, Number(params.get('scene')) || 0));
  game.unlocked = SCENES.length;
  game.loadScene(idx);
  const foundN = Math.min(game.scene.diffs.length - 1, Number(params.get('found')) || 0);
  for (let i = 0; i < foundN; i++) game.found.add(game.scene.diffs[i].id);
  if (params.has('time')) game.timeLeft = Number(params.get('time'));
  if (params.has('score')) game.score = Number(params.get('score'));
  if (params.has('combo')) game.combo = Number(params.get('combo'));
  renderer.paintScene();
  const now = performance.now();
  for (const id of game.found) renderer.foundAt.set(id, now - 900);
  if (params.get('hint') === '1') {
    const hiding = game.scene.diffs.find((d) => !game.found.has(d.id));
    if (hiding) {
      game.hintId = hiding.id;
      game.hintUntil = 1e9;
      game.elapsed = 0;
      game.hintReadyAt = 9;
    }
  }
  if (params.has('toast')) toast(params.get('toast'), 'good');
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!paused) {
    const before = game.phase;
    game.tick(dt);
    if (game.phase !== before && game.phase === 'failed') onPhaseChange();
  }
  renderer.draw(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
