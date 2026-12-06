// The Last Lamp of Gull Rock — world state: one fresh world, its flags, inventory and clock.
// One clear job: what is true about the game right now, and nothing about drawing or input.
import { SHIP_HOLD, SHIP_RATE } from './config.js';

/** A brand-new night on Gull Rock: lamp dark, ship coming, gull unimpressed. */
export function createWorld() {
  return {
    started: false, // title screen until the first click
    room: 'cottage', // 'cottage' | 'lampRoom'
    won: false,
    ship: 0, // 0..1, how close the ship is to the rocks
    shipWarned: false,
    inventory: [], // item ids, in the order they were picked up
    selected: null, // id of the inventory item armed for use, or null
    dialogue: null, // { speaker, text } or null
    flags: {
      oilTaken: false,
      flintTaken: false,
      rugMoved: false,
      keyTaken: false,
      doorUnlocked: false,
      lampOiled: false,
      lampLit: false,
      gullMet: false,
      stoveLit: false,
    },
    // Small animation clock, advanced by step() only — deterministic for screenshots.
    time: 0,
    rainSeed: 7,
  };
}

/** Advance the world clock and the ship. Called with fixed steps, never with wall time. */
export function advanceWorld(world, dt) {
  world.time += dt;
  if (!world.won && world.started) {
    world.ship = Math.min(SHIP_HOLD, world.ship + dt * SHIP_RATE);
  }
}

/** The ship is close enough that the gull starts worrying out loud. */
export function shipIsClose(world) {
  return world.ship >= 0.75;
}
