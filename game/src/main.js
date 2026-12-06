// The game loop and input: clicks, hover, walking, keys, and the ?shot=
// staging. One job only: running the game. All painting lives in scene.js,
// all story in dialogue.js and hotspots.js.
import { MARA_MAX_X, MARA_MIN_X, MARA_WALK_SPEED } from './config.js';
import { applyShot, resetGame, state } from './state.js';
import { drawDialogue, dismissDialogue } from './dialogue.js';
import { activate, hitTest, hoverLabel } from './hotspots.js';
import { drawScene } from './scene.js';
import { ensureAudio, playClick, setRainMuted, startRain } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let hover = null; // { id, x, y } in canvas coordinates, or null
let lastTime = 0;
let nextLightning = 6 + Math.random() * 4;

// Stage a screenshot state, or start at the title screen.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  applyShot(shot);
} else {
  resetGame();
}

function toCanvasCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

canvas.addEventListener('mousemove', (event) => {
  const p = toCanvasCoords(event);
  const h = state.started && !state.won ? hitTest(p.x, p.y) : null;
  hover = h ? { id: h.id, x: p.x, y: p.y } : null;
  canvas.style.cursor = h ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  ensureAudio();
  startRain();
  const p = toCanvasCoords(event);
  if (!state.started) {
    state.started = true;
    playClick();
    return;
  }
  if (state.won) {
    resetGame();
    state.started = true;
    playClick();
    return;
  }
  if (state.dialogue) {
    dismissDialogue();
    return;
  }
  // Mara strolls toward whatever was clicked, and the click answers at once.
  state.maraTargetX = Math.max(MARA_MIN_X, Math.min(MARA_MAX_X, p.x));
  const h = hitTest(p.x, p.y);
  if (h) activate(h.id);
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'm' || event.key === 'M') {
    state.muted = !state.muted;
    setRainMuted(state.muted);
  }
  if (event.key === 'r' || event.key === 'R') {
    resetGame();
    state.started = true;
  }
});

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000 || 0);
  lastTime = now;
  const t = now / 1000;

  // Lightning: a rare, brief flash over the storm window.
  if (!shot) {
    nextLightning -= dt;
    if (nextLightning <= 0) {
      state.flash = 1;
      nextLightning = 6 + Math.random() * 5;
    }
  }
  if (state.flash > 0) state.flash = Math.max(0, state.flash - dt * 2.2);

  // Mara walks toward her target, then stands and breathes.
  const dx = state.maraTargetX - state.maraX;
  if (Math.abs(dx) > 4) {
    state.maraWalking = true;
    state.maraX += Math.sign(dx) * Math.min(Math.abs(dx), MARA_WALK_SPEED * dt);
  } else {
    state.maraWalking = false;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawScene(ctx, t, hover);
  drawDialogue(ctx);
  // Hover label for the tooltip is drawn by scene; the status line keeps the
  // scene readable without a mouse.
  const label = hover ? hoverLabel(hover.x, hover.y) : null;
  const status = document.getElementById('status');
  if (status && label) status.textContent = label;
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
