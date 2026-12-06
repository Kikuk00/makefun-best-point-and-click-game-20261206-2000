// The Last Lamp of Gull Rock — screenshot staging: ?shot=start|play|puzzle|win&seed=1.
// One clear job: replay fixed action sequences from a fresh world, using the same rules a
// player’s clicks call, so each screenshot is a real render of the game’s own code.
import { createWorld, advanceWorld } from './state.js';
import { clickHotspot, useItemOn } from './world.js';
import { selectItem } from './inventory.js';
import { openingLine } from './dialogue.js';

/** Run the ship forward a fixed number of seconds, in fixed steps. */
function sail(world, seconds) {
  for (let t = 0; t < seconds; t += 0.5) advanceWorld(world, 0.5);
}

/** Fresh world, night begun, opening line on screen. */
function freshNight() {
  const world = createWorld();
  world.started = true;
  openingLine(world);
  return world;
}

/** Take the oil and the flint, then hear the gull out. */
function takeOilAndFlint(world) {
  clickHotspot(world, 'shelf');
  clickHotspot(world, 'drawer');
  clickHotspot(world, 'gull');
}

/** Lift the rug and pocket the brass key. */
function takeKey(world) {
  clickHotspot(world, 'rug');
  clickHotspot(world, 'rug');
  clickHotspot(world, 'gull');
}

/** Unlock the lamp-room door, climb up, and oil the great lamp. */
function oilTheLamp(world) {
  selectItem(world, 'key');
  useItemOn(world, 'key', 'door');
  clickHotspot(world, 'door');
  selectItem(world, 'oil');
  useItemOn(world, 'oil', 'lamp');
  selectItem(world, 'flint');
}

/**
 * Set a fresh world to the named scene and return it.
 * start: oil + flint in the pocket, Pip talking. play: the key too, Pip remembering.
 * puzzle: door open, lamp oiled, flint armed. win: the lamp lit, the ship turning away.
 */
export function stageShot(name) {
  const world = freshNight();
  if (name === 'play') {
    takeOilAndFlint(world);
    takeKey(world);
    sail(world, 55);
    return world;
  }
  if (name === 'puzzle') {
    takeOilAndFlint(world);
    takeKey(world);
    oilTheLamp(world);
    sail(world, 75);
    return world;
  }
  if (name === 'win') {
    takeOilAndFlint(world);
    takeKey(world);
    oilTheLamp(world);
    sail(world, 85);
    useItemOn(world, 'flint', 'lamp');
    return world;
  }
  // start (and any other name): the opening moves.
  takeOilAndFlint(world);
  sail(world, 18);
  return world;
}
