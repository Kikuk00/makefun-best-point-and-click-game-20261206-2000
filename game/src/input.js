// The Last Lamp of Gull Rock — input: mouse, touch and keyboard, turned into game actions.
// One clear job: listen, translate screen pixels into the 1280x720 world, and act.
import { HOTSPOTS, INVENTORY_Y, VIEW_H, VIEW_W } from './config.js';
import { hush, openingLine } from './dialogue.js';
import { selectItem } from './inventory.js';
import { maybeWarn, clickHotspot, useItemOn } from './world.js';

/** Map a pointer event's client position into logical view coordinates. */
export function toViewCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
  const offsetX = (rect.width - VIEW_W * scale) / 2;
  const offsetY = (rect.height - VIEW_H * scale) / 2;
  return {
    x: (clientX - rect.left - offsetX) / scale,
    y: (clientY - rect.top - offsetY) / scale,
  };
}

/** Which hotspot, if any, holds this point in the current room. */
export function hotspotAt(world, x, y) {
  for (const spot of HOTSPOTS[world.room]) {
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot.id;
  }
  return null;
}

/** Which inventory slot, if any, holds this point (0-based), or -1. */
export function slotAt(world, x, y) {
  if (y < INVENTORY_Y + 14 || y > INVENTORY_Y + 14 + 72) return -1;
  const startX = 200;
  const slotSize = 72;
  const gap = 14;
  for (let i = 0; i < 4; i += 1) {
    const sx = startX + i * (slotSize + gap);
    if (x >= sx && x <= sx + slotSize) return i;
  }
  return -1;
}

/**
 * Handle a click at logical coordinates. Returns nothing; the world changes in place.
 * Dialogue eats the first click; the win screen restarts; otherwise a selected item is used,
 * an inventory slot is armed, or a hotspot is clicked.
 */
export function handleClick(world, x, y, restart) {
  if (!world.started) {
    world.started = true;
    openingLine(world);
    return;
  }
  if (world.won) {
    restart();
    return;
  }
  if (world.dialogue) {
    hush(world);
    return;
  }
  const slot = slotAt(world, x, y);
  if (slot >= 0) {
    const itemId = world.inventory[slot];
    if (itemId) selectItem(world, itemId);
    return;
  }
  const spotId = hotspotAt(world, x, y);
  if (spotId) {
    if (world.selected) useItemOn(world, world.selected, spotId);
    else clickHotspot(world, spotId);
    maybeWarn(world);
  }
}

/**
 * Wire the canvas and the keyboard to a world. `hooks` supplies restart() and a way to read
 * and write the shared ui state ({ hoverId, hoverSlot, mouse }).
 */
export function bindInput(canvas, world, hooks) {
  const ui = hooks.ui;
  canvas.addEventListener('mousemove', (event) => {
    const p = toViewCoords(canvas, event.clientX, event.clientY);
    ui.mouse = p;
    ui.hoverSlot = slotAt(world, p.x, p.y);
    ui.hoverId = ui.hoverSlot >= 0 ? null : hotspotAt(world, p.x, p.y);
    canvas.style.cursor = ui.hoverId || (ui.hoverSlot >= 0 && world.inventory[ui.hoverSlot]) ? 'pointer' : 'default';
  });
  canvas.addEventListener('mouseleave', () => {
    ui.mouse = null;
    ui.hoverId = null;
    ui.hoverSlot = -1;
    canvas.style.cursor = 'default';
  });
  canvas.addEventListener('click', (event) => {
    const p = toViewCoords(canvas, event.clientX, event.clientY);
    handleClick(world, p.x, p.y, hooks.restart);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (world.dialogue) hush(world);
      else if (world.selected) world.selected = null;
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      const spots = HOTSPOTS[world.room];
      const at = spots.findIndex((s) => s.id === ui.hoverId);
      const next = spots[(at + 1) % spots.length];
      ui.hoverId = next.id;
      ui.mouse = { x: next.x + next.w / 2, y: next.y + next.h / 2 };
      canvas.style.cursor = 'pointer';
    }
  });
}
