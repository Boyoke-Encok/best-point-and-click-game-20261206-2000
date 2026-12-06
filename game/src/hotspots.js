// The four hotspots: what each one does when Mara uses it. The puzzles are
// solved from the story, not by combining everything with everything: the
// key opens the drawer, the drawer holds the oil, the oil lights the lamp,
// and Tomas tells you so if you ask him. One job only: hotspot actions.
import { HOTSPOTS } from './config.js';
import { state } from './state.js';
import { say, tomasLine } from './dialogue.js';
import { playClick, playGhost, playLight, playLocked, playPickup, playUnlock, playWin } from './audio.js';

export function hitTest(x, y) {
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function hoverLabel(x, y) {
  const h = hitTest(x, y);
  return h ? h.label : null;
}

export function activate(id) {
  if (state.won) return;
  if (id === 'key') {
    if (state.hasKey) {
      playClick();
      say('Mara', 'The hook is empty now. The key is safe in my pocket.');
    } else {
      state.hasKey = true;
      playPickup();
      say('Mara', 'The brass key — cold as the sea. This opens the desk drawer.');
    }
    return;
  }
  if (id === 'drawer') {
    if (state.drawerOpen) {
      playClick();
      say('Mara', 'Empty now but for dust — and the smell of lamp oil.');
      return;
    }
    if (!state.hasKey) {
      playLocked();
      say('Mara', 'Locked tight. The brass key must be somewhere in this room.');
      return;
    }
    state.drawerOpen = true;
    state.hasOil = true;
    playUnlock();
    say('Mara', 'Inside: a flask of lamp oil, still full. Tomas kept everything in its place.');
    return;
  }
  if (id === 'portrait') {
    playGhost();
    say('Old Tomas', tomasLine());
    return;
  }
  if (id === 'lantern') {
    if (state.lampLit) {
      playClick();
      say('Mara', 'The lamp burns bright. The beam is out over the sea.');
      return;
    }
    if (!state.hasOil) {
      playLocked();
      say('Mara', 'The lamp is dry. It needs oil before it will burn.');
      return;
    }
    state.lampLit = true;
    state.won = true;
    playLight();
    setTimeout(() => playWin(), 500);
    return;
  }
}
