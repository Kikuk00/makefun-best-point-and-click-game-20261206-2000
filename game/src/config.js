// The Last Lamp of Gull Rock — shared constants: canvas size, palette and hotspot geometry.
// One clear job: numbers and colours every other module draws from, nothing else.
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const INVENTORY_Y = 620;
export const INVENTORY_H = 100;
export const DIALOGUE_Y = 512;
export const DIALOGUE_H = 96;

// Warm lamp-light palette against a storm-blue night.
export const PALETTE = {
  wall: '#6d4a2e',
  wallDark: '#54371f',
  wallLight: '#7d5736',
  floor: '#43301d',
  floorDark: '#382716',
  beam: '#3a2716',
  wood: '#8a5a33',
  woodDark: '#5f3d20',
  brass: '#c9a227',
  brassDark: '#8f7414',
  rug: '#8e2f26',
  rugDark: '#6e211b',
  rugGold: '#d9a441',
  stormSky: '#27394f',
  stormSea: '#16283c',
  rain: '#9db8cc',
  parchment: '#f2e3c2',
  parchmentDark: '#d9c49a',
  ink: '#2e2118',
  lampGlow: '#ffb347',
  lampHot: '#ffe9a8',
  maraCoat: '#2b2320',
  scarf: '#c0392b',
  gullWhite: '#f4f1e8',
  gullGrey: '#9aa0a8',
};

// Hotspot rectangles are in logical 1280x720 coordinates.
export const HOTSPOTS = {
  cottage: [
    { id: 'shelf', label: 'Oil can', x: 150, y: 128, w: 170, h: 110 },
    { id: 'gull', label: 'Pip the gull', x: 700, y: 238, w: 100, h: 78 },
    { id: 'window', label: 'Window — the ship', x: 500, y: 80, w: 260, h: 210 },
    { id: 'rug', label: 'Rug', x: 520, y: 478, w: 260, h: 86 },
    { id: 'stove', label: 'Stove', x: 880, y: 380, w: 150, h: 150 },
    { id: 'drawer', label: 'Drawer', x: 1040, y: 430, w: 80, h: 90 },
    { id: 'door', label: 'Lamp-room door', x: 1120, y: 150, w: 130, h: 410 },
    { id: 'mara', label: 'Mara, the keeper', x: 330, y: 300, w: 110, h: 240 },
  ],
  lampRoom: [
    { id: 'lamp', label: 'The great lamp', x: 520, y: 110, w: 240, h: 330 },
    { id: 'stairs', label: 'Stairs down', x: 90, y: 470, w: 220, h: 130 },
    { id: 'backdoor', label: 'Back to the cottage', x: 1080, y: 200, w: 130, h: 320 },
  ],
};

export const ITEMS = {
  oil: { id: 'oil', name: 'Oil can', blurb: 'Heavy with lamp oil' },
  flint: { id: 'flint', name: 'Flint', blurb: 'Strikes a brave spark' },
  key: { id: 'key', name: 'Brass key', blurb: 'Warm from under the rug' },
};

// The ship never sinks the run: it creeps in, then holds just off the rocks.
export const SHIP_RATE = 0.011; // progress per second of play
export const SHIP_HOLD = 0.96;
