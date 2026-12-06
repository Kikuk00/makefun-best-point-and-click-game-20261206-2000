// The Last Lamp of Gull Rock — every line anybody says.
// One clear job: words. Pip the gull remembers what you did; wrong combinations get a quip.
import { shipIsClose } from './state.js';

/** Show a line in the dialogue box. */
export function say(world, speaker, text) {
  world.dialogue = { speaker, text };
}

/** Clear the dialogue box. */
export function hush(world) {
  world.dialogue = null;
}

/** Mara's opening line when the night begins. */
export function openingLine(world) {
  say(world, 'Mara', 'The lamp is out and a ship is coming for the rocks. Oil, flint, and the key — I hid it all somewhere in this room.');
}

/** Pip the gull, who remembers everything you have done so far. */
export function gullLine(world) {
  const f = world.flags;
  if (world.won) return 'KRAA! The light is back! Even the fish can see it, and they are not even looking.';
  if (f.lampOiled) return 'The lamp smells of oil now. One good spark and the whole sea will know your name, keeper.';
  if (f.doorUnlocked) return 'So the lamp room finally opens. About time. The ship is still out there, mind you — hurry.';
  if (f.keyTaken) return 'A brass key! You found it under the rug. I watched the old keeper hide it there. I watched everything. I am a gull.';
  if (f.oilTaken && f.flintTaken) return 'Oil and flint. You are two-thirds of a lighthouse, Mara. The key is where the floor is softest.';
  if (f.oilTaken) return 'You got the oil. The old keeper would be proud. Or hungry. Gulls cannot tell the difference.';
  if (f.flintTaken) return 'Flint! Good. Now you need oil, or you will just be a keeper making pretty sparks at a dark lamp.';
  if (shipIsClose(world)) return 'KRAA! The ship is nearly on the rocks! Whatever you are doing, do it faster, keeper!';
  return 'KRAA! The lamp is dark, Mara. Even I can see it from here — and I eat fish heads for a living.';
}

/** What Pip says when you talk to him. */
export function talkToGull(world) {
  world.flags.gullMet = true;
  say(world, 'Pip the gull', gullLine(world));
}

/** Witty dead-end-free replies for using the wrong thing on the wrong place. */
export function wrongUseLine(world, itemId, hotspotId) {
  const lines = {
    'flint:door': 'The flint sparks against the lock. The lock is unimpressed. It has seen sparks before.',
    'flint:window': 'You strike the flint at the window. The storm strikes back with rain. The storm wins.',
    'flint:rug': 'A spark lands on the rug. The rug, being wool and damp, declines to catch fire. Wise rug.',
    'flint:stove': 'The stove catches with a soft whoomph. Warmth! Lovely. But the lamp is still dark.',
    'flint:lamp': 'The flint sparks, but the wick is bone dry. It needs oil first — a spark alone is just a wish.',
    'oil:door': 'You oil the hinges. They squeak gratefully. The lock does not. The lock wants a key.',
    'oil:window': 'You smear oil on the glass. The storm smears it right back. The sea is not impressed.',
    'oil:rug': 'You pour oil on the rug. The rug drinks it. Mara, that was the lamp oil. That was a mistake.',
    'oil:stove': 'You tip oil into the stove. The fire roars, the kettle sings, and somewhere a lamp stays dark.',
    'oil:mara': 'You offer Mara the oil can. She is already holding it. She accepts it anyway, out of politeness.',
    'key:lamp': 'The key does not fit the lamp. The lamp does not even have a keyhole. It has standards.',
    'key:window': 'You hold the key up to the window. The ship does not unlock. Ships rarely do.',
    'key:rug': 'You wave the key over the rug. Nothing happens. The rug already gave up its secret.',
    'key:stove': 'You try the key on the stove. The stove is not locked. It is a stove.',
    'key:drawer': 'The drawer is already open. The key rattles inside it, pointlessly, like a small brass drum.',
    'key:gull': 'You show the gull the key. "KRAA," says Pip. "Shiny. Keep it away from my nest."',
    'oil:gull': 'You offer the gull oil. Pip backs away. "I am a bird, Mara. I do not drink lamp fuel."',
    'flint:gull': 'You strike the flint near Pip. He hops back, offended. "My feathers are not kindling!"',
  };
  const key = `${itemId}:${hotspotId}`;
  if (lines[key]) return lines[key];
  return 'That does not work here. The lamp stays dark, the ship keeps coming, and Pip pretends not to watch.';
}

/** One-liners for clicking a hotspot with empty hands. */
export function lookLine(world, hotspotId) {
  const f = world.flags;
  switch (hotspotId) {
    case 'shelf':
      return f.oilTaken
        ? 'The shelf holds a jar of pickled herring and one very smug spider.'
        : 'An oil can on the shelf, full and waiting. The lamp will want it.';
    case 'drawer':
      return f.flintTaken
        ? 'The drawer is empty now, except for a single gull feather. Pip denies everything.'
        : 'The drawer sticks, then gives: a flint, grey and honest. Take it.';
    case 'rug':
      if (f.keyTaken) return 'The rug, lifted and put back, slightly crooked. It did its job.';
      if (f.rugMoved) return 'Under the rug: a brass key, winking in the lamplight that is not there yet.';
      return 'A thick rug, worn soft in the middle. Something under it makes the floor uneven.';
    case 'window':
      return world.ship >= 0.9
        ? 'Through the rain: the ship, close now, its lantern swinging. It needs your light, Mara.'
        : 'Rain hammers the glass. Out past the rocks, a ship’s lantern bobs toward Gull Rock.';
    case 'gull':
      return 'Pip, perched on the sill, damp and dignified. He has opinions. Click him to hear one.';
    case 'stove':
      return f.stoveLit
        ? 'The stove hums, kettle singing. Warmth, at least, is solved.'
        : 'The stove is cold. A kettle waits. There is no time for tea — but the flint could change that.';
    case 'door':
      return f.doorUnlocked
        ? 'The lamp-room door stands open. The stairs wind up into the dark where the great lamp waits.'
        : 'Locked. The old keeper hid the key where the floor is softest — under something in this room.';
    case 'mara':
      return 'Mara, keeper of Gull Rock. Red scarf, steady hands, one dark lamp and a ship to save.';
    case 'lamp':
      return f.lampOiled
        ? 'The great lamp, oiled and ready. One spark and Gull Rock shines again.'
        : 'The great lamp, cold and dry. Its wick thirsts for oil.';
    case 'stairs':
      return 'The stairs wind down to the cottage. The kettle is probably still warm.';
    case 'backdoor':
      return 'Back to the cottage, where the oil and the flint and the gull all live.';
    default:
      return 'Nothing here but rain and lamplight that is not lit yet.';
  }
}
