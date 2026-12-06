// The story in words: what Mara and Old Tomas say, and the dialogue panel
// that shows it. One job only: lines and the box that carries them.
import { DIALOGUE, PALETTE } from './config.js';
import { state } from './state.js';

export function say(speaker, text) {
  state.dialogue = { speaker, text };
  const status = document.getElementById('status');
  if (status) status.textContent = `${speaker}: ${text}`;
}

export function dismissDialogue() {
  state.dialogue = null;
}

// Tomas remembers what Mara has done: his line changes with her progress,
// and he never repeats the first line once she has moved on.
export function tomasLine() {
  if (state.hasOil && !state.talkedAfterOil) {
    state.talkedAfterOil = true;
    return 'Oil in hand! Now climb, child — light the lamp before the storm swallows the rocks.';
  }
  if (state.hasKey && !state.talkedAfterKey) {
    state.talkedAfterKey = true;
    return 'Ah — the brass key. Good hands, child. The oil sleeps in the desk drawer; the key you hold wakes it.';
  }
  if (state.metTomas) {
    if (state.hasOil) return 'The lamp waits, child. Pour the oil and strike the match.';
    if (state.hasKey) return 'The drawer, child. The key you hold opens it.';
    return 'The key hangs by the door, where it has hung for forty years.';
  }
  state.metTomas = true;
  return 'Mara? Is that you, child? The lamp is dark, and the storm is coming. The key hangs by the door.';
}

export function drawDialogue(ctx) {
  if (!state.dialogue) return;
  const d = DIALOGUE;
  ctx.save();
  ctx.fillStyle = 'rgba(10,8,6,0.45)';
  ctx.fillRect(0, 0, 1280, 720);
  // Parchment panel.
  ctx.fillStyle = PALETTE.parchment;
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.lineWidth = 3;
  roundRect(ctx, d.x, d.y, d.w, d.h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(state.dialogue.speaker, d.x + 28, d.y + 40);
  ctx.font = '22px Georgia, serif';
  wrapText(ctx, state.dialogue.text, d.x + 28, d.y + 76, d.w - 56, 32);
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillStyle = '#6b5636';
  ctx.textAlign = 'right';
  ctx.fillText('click to continue ▼', d.x + d.w - 24, d.y + d.h - 16);
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}
