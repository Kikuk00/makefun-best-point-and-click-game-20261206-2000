// The Last Lamp of Gull Rock — the rules: what clicking a hotspot does, and the puzzle chain.
// One clear job: cause and effect. Take oil → take flint → find the key under the rug → unlock
// the door → oil the lamp → strike the flint → the light is back. No dead ends, ever.
import { gullLine, lookLine, say, talkToGull, wrongUseLine } from './dialogue.js';
import { addItem, clearSelection, hasItem, removeItem } from './inventory.js';

/** The lamp is lit and the ship turns away. The night is won. */
export function winGame(world) {
  world.won = true;
  world.flags.lampLit = true;
  clearSelection(world);
  say(world, 'Mara', 'The light is back. Out on the water, the ship turns away from the rocks — safe.');
}

/** Try to use the armed inventory item on a hotspot. Returns true when something happened. */
export function useItemOn(world, itemId, hotspotId) {
  const f = world.flags;
  clearSelection(world);
  // The winning strike.
  if (itemId === 'flint' && hotspotId === 'lamp') {
    if (!f.lampOiled) {
      say(world, 'Mara', wrongUseLine(world, 'flint', 'lamp'));
      return true;
    }
    winGame(world);
    return true;
  }
  // Oil the lamp.
  if (itemId === 'oil' && hotspotId === 'lamp') {
    if (f.lampOiled) {
      say(world, 'Mara', 'The lamp is already oiled. It is waiting for a spark now.');
      return true;
    }
    f.lampOiled = true;
    removeItem(world, 'oil');
    say(world, 'Mara', 'You fill the lamp’s reservoir. It smells of kerosene and purpose. Now — a spark.');
    return true;
  }
  // Unlock the lamp-room door.
  if (itemId === 'key' && hotspotId === 'door') {
    if (f.doorUnlocked) {
      say(world, 'Mara', 'The door is already unlocked. The stairs are waiting.');
      return true;
    }
    f.doorUnlocked = true;
    removeItem(world, 'key');
    say(world, 'Mara', 'The brass key turns with a deep, satisfied clunk. The lamp room is open.');
    return true;
  }
  // Light the stove: a small warmth, not part of the chain.
  if (itemId === 'flint' && hotspotId === 'stove') {
    if (f.stoveLit) {
      say(world, 'Mara', 'The stove is already lit. The kettle will sing soon.');
    } else {
      f.stoveLit = true;
      say(world, 'Mara', wrongUseLine(world, 'flint', 'stove'));
    }
    return true;
  }
  // Everything else: a witty refusal, never a dead end.
  say(world, 'Mara', wrongUseLine(world, itemId, hotspotId));
  return true;
}

/** Click a hotspot with empty hands: take, talk, look, or walk. */
export function clickHotspot(world, hotspotId) {
  const f = world.flags;
  switch (hotspotId) {
    case 'shelf':
      if (!f.oilTaken) {
        f.oilTaken = true;
        addItem(world, 'oil');
        say(world, 'Mara', 'The oil can — full, heavy, smelling of storms and kerosene. Taken.');
      } else {
        say(world, 'Mara', lookLine(world, 'shelf'));
      }
      return;
    case 'drawer':
      if (!f.flintTaken) {
        f.flintTaken = true;
        addItem(world, 'flint');
        say(world, 'Mara', 'The flint — grey, honest, and full of sparks. Taken.');
      } else {
        say(world, 'Mara', lookLine(world, 'drawer'));
      }
      return;
    case 'rug':
      if (!f.rugMoved) {
        f.rugMoved = true;
        say(world, 'Mara', 'You lift the corner of the rug. Underneath: a brass key, winking at you.');
      } else if (!f.keyTaken) {
        f.keyTaken = true;
        addItem(world, 'key');
        say(world, 'Mara', 'The brass key! The old keeper hid it where the floor is softest — under the rug.');
      } else {
        say(world, 'Mara', lookLine(world, 'rug'));
      }
      return;
    case 'gull':
      talkToGull(world);
      return;
    case 'door':
      if (f.doorUnlocked) {
        world.room = 'lampRoom';
        say(world, 'Mara', 'Up the winding stairs, into the lamp room. The great lamp waits in the dark.');
      } else {
        say(world, 'Mara', lookLine(world, 'door'));
      }
      return;
    case 'backdoor':
      world.room = 'cottage';
      say(world, 'Mara', 'Back in the cottage. The gull pretends he did not miss you.');
      return;
    case 'stairs':
      world.room = 'cottage';
      say(world, 'Mara', 'Down the stairs, back to the cottage and its warm stove.');
      return;
    case 'window':
      say(world, 'Mara', lookLine(world, 'window'));
      return;
    case 'mara':
      say(world, 'Mara', lookLine(world, 'mara'));
      return;
    case 'lamp':
      say(world, 'Mara', lookLine(world, 'lamp'));
      return;
    case 'stove':
      say(world, 'Mara', lookLine(world, 'stove'));
      return;
    default:
      say(world, 'Mara', lookLine(world, hotspotId));
  }
}

/** The gull pipes up on his own when the ship gets close. */
export function maybeWarn(world) {
  if (!world.flags.shipWarned && world.ship >= 0.75 && !world.won) {
    world.flags.shipWarned = true;
    say(world, 'Pip the gull', gullLine(world));
  }
}
