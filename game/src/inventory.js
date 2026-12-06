// The Last Lamp of Gull Rock — the inventory strip: what Mara carries and what is armed.
// One clear job: the pocket. Add, check, arm, and use items; the strip itself is drawn in render.js.
import { ITEMS } from './config.js';

/** Put an item in Mara's pocket, if it is not there already. Returns true when it was added. */
export function addItem(world, itemId) {
  if (world.inventory.includes(itemId)) return false;
  world.inventory.push(itemId);
  return true;
}

/** True when Mara is carrying this item. */
export function hasItem(world, itemId) {
  return world.inventory.includes(itemId);
}

/** Arm an inventory item for use (click it again to put it away). */
export function selectItem(world, itemId) {
  world.selected = world.selected === itemId ? null : itemId;
}

/** Put the armed item away. */
export function clearSelection(world) {
  world.selected = null;
}

/** The armed item's display name, or null when nothing is armed. */
export function selectedName(world) {
  if (!world.selected) return null;
  return ITEMS[world.selected].name;
}

/** Remove an item from the pocket (it has been spent). */
export function removeItem(world, itemId) {
  const at = world.inventory.indexOf(itemId);
  if (at >= 0) world.inventory.splice(at, 1);
  if (world.selected === itemId) world.selected = null;
}
