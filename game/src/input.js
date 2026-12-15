// Mouse and keyboard input. Click either panel to mark a difference;
// arrow keys steer a dashed ring on the original and Enter marks it.

import { W, H } from './kit.js';

export function attachInput(game, renderer, els, actions) {
  const toPicture = (canvas, event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * W,
      y: ((event.clientY - rect.top) / rect.height) * H,
    };
  };

  els.canvases.forEach((canvas, panel) => {
    canvas.addEventListener('pointermove', (event) => {
      const p = toPicture(canvas, event);
      renderer.hover = { panel, x: p.x, y: p.y };
    });
    canvas.addEventListener('pointerleave', () => {
      if (renderer.hover && renderer.hover.panel === panel) renderer.hover = null;
    });
    canvas.addEventListener('pointerdown', (event) => {
      const p = toPicture(canvas, event);
      renderer.cursor.visible = false;
      actions.mark(p.x, p.y);
    });
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 34 : 15;
    const cursor = renderer.cursor;
    if (key === 'arrowleft' || key === 'arrowright' || key === 'arrowup' || key === 'arrowdown') {
      event.preventDefault();
      cursor.visible = true;
      if (key === 'arrowleft') cursor.x = Math.max(8, cursor.x - step);
      if (key === 'arrowright') cursor.x = Math.min(W - 8, cursor.x + step);
      if (key === 'arrowup') cursor.y = Math.max(8, cursor.y - step);
      if (key === 'arrowdown') cursor.y = Math.min(H - 8, cursor.y + step);
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      if (game.phase === 'playing' && cursor.visible) actions.mark(cursor.x, cursor.y);
      else actions.confirm();
    } else if (key === 'h') actions.hint();
    else if (key === 'r') actions.restart();
    else if (key === 'n') actions.next();
    else if (key === 'p') actions.pause();
    else if (key === 'm') actions.mute();
  });
}
