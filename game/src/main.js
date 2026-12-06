// The Last Lamp of Gull Rock — bootstrap: canvas, loop, and the ?shot= staging hook.
// One clear job: start the game, keep it drawing, and hand the world to input and render.
import { VIEW_H, VIEW_W } from './config.js';
import { createWorld, advanceWorld } from './state.js';
import { drawGame } from './render.js';
import { bindInput } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');

// A staged screenshot world, or a fresh night waiting for its first click.
let world = shotName ? stageShot(shotName) : createWorld();
const ui = { hoverId: null, hoverSlot: -1, mouse: null };

function resizeCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.width = Math.round(VIEW_W * scale);
  canvas.height = Math.round(VIEW_H * scale);
  canvas.style.width = `${canvas.width}px`;
  canvas.style.height = `${canvas.height}px`;
  canvas.style.left = `${Math.round((window.innerWidth - canvas.width) / 2)}px`;
  canvas.style.top = `${Math.round((window.innerHeight - canvas.height) / 2)}px`;
}

function restartGame() {
  const fresh = createWorld();
  Object.assign(world, fresh);
  ui.hoverId = null;
  ui.hoverSlot = -1;
  ui.mouse = null;
}

function renderFrame() {
  ctx.setTransform(canvas.width / VIEW_W, 0, 0, canvas.height / VIEW_H, 0, 0);
  drawGame(ctx, world, ui);
  if (world.dialogue) status.textContent = `${world.dialogue.speaker}: ${world.dialogue.text}`;
  else if (world.won) status.textContent = 'The light is back. The ship is safe.';
  else status.textContent = 'The Last Lamp of Gull Rock. Click things to explore.';
}

resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  renderFrame(); // Resizing resets the canvas backing store, so redraw at once.
});
bindInput(canvas, world, { ui, restart: restartGame });

if (shotName) {
  // Staged screenshots are a single frozen frame: the same seed always gives the same frame.
  renderFrame();
  document.title = `Gull Rock — shot ${shotName}`;
} else {
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    advanceWorld(world, dt);
    renderFrame();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// Exposed for play-testing only: the live world, so a test can click through the real rules.
window.__gullrock = { get world() { return world; }, restartGame };
