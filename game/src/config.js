// Canvas size and the painted palette of the keeper's cottage at dusk.
// One job only: constants every other module shares.
export const W = 1280;
export const H = 720;

export const PALETTE = {
  wallTop: '#33405e',
  wallBottom: '#232c40',
  wainscot: '#1c2434',
  floor: '#4a3423',
  floorLine: '#3a2818',
  rugOuter: '#7a2e2e',
  rugInner: '#c9a227',
  windowSkyTop: '#1a2436',
  windowSkyBottom: '#0d1524',
  sea: '#14273d',
  seaFoam: '#9fb6d8',
  rain: 'rgba(159,182,216,0.55)',
  frameGold: '#b08d3e',
  frameDark: '#7a5f22',
  portraitBg: '#241a12',
  ghostSkin: '#d8cdb4',
  maraShawl: '#2f6f6a',
  maraDress: '#3d4a6b',
  maraHair: '#4a2f1d',
  maraSkin: '#e8b98a',
  deskWood: '#5a3d24',
  drawerWood: '#6b4a2c',
  brass: '#c9a227',
  lanternGlassDark: '#2a2f3a',
  lanternGlassLit: '#ffe9a8',
  lampGlow: 'rgba(255,196,90,0.55)',
  parchment: '#f2e3c0',
  parchmentEdge: '#a8854a',
  ink: '#2b2118',
  inventoryBar: 'rgba(16,12,8,0.88)',
  slotEmpty: '#241c14',
  slotEdge: '#6b5636',
  titleShade: 'rgba(8,10,18,0.72)',
};

// Hotspots the player can click, in canvas coordinates. Each one looks usable:
// a brass key on its hook, a drawer with a brass knob, a gilded portrait, a
// brass lantern. The lantern is the goal; the others feed the story.
export const HOTSPOTS = [
  { id: 'key', label: 'Brass key', x: 82, y: 382, w: 96, h: 78 },
  { id: 'portrait', label: 'Portrait of Old Tomas', x: 500, y: 80, w: 150, h: 210 },
  { id: 'drawer', label: 'Desk drawer', x: 930, y: 470, w: 140, h: 75 },
  { id: 'lantern', label: 'Brass lantern', x: 1092, y: 322, w: 96, h: 112 },
];

// Where Mara stands and how far she may stroll.
export const MARA_HOME_X = 730;
export const MARA_MIN_X = 250;
export const MARA_MAX_X = 880;
export const MARA_FLOOR_Y = 600;
export const MARA_WALK_SPEED = 300;

// Inventory strip geometry (bottom bar).
export const INVENTORY = { x: 0, y: 644, w: W, h: 76 };
export const SLOT = { y: 654, w: 84, h: 54 };
export const SLOT_X = [536, 636];

// Dialogue panel geometry: narrow enough that the desk, drawer and lantern
// stay visible on the right while someone is talking.
export const DIALOGUE = { x: 40, y: 452, w: 840, h: 180 };
