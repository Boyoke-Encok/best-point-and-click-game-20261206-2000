// Painting the keeper's cottage: wall, storm window, portrait, Mara, desk,
// lantern, rug, inventory strip, title and win screens. One job only: what
// the player sees. Everything is drawn with plain canvas shapes — no images.
import { HOTSPOTS, INVENTORY, MARA_FLOOR_Y, PALETTE, SLOT, SLOT_X, W } from './config.js';
import { state } from './state.js';

export function drawScene(ctx, t, hover) {
  drawWall(ctx);
  drawWindow(ctx, t);
  drawPortrait(ctx, t);
  drawRug(ctx);
  drawDesk(ctx, t);
  drawCoatHook(ctx);
  drawMara(ctx, t);
  drawLanternGlow(ctx);
  drawInventory(ctx);
  if (hover) drawHover(ctx, hover, t);
  if (!state.started) drawTitle(ctx);
  if (state.won) drawWin(ctx, t);
}

function drawWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, PALETTE.wallTop);
  g.addColorStop(1, PALETTE.wallBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 560);
  // Wainscot rail.
  ctx.fillStyle = PALETTE.wainscot;
  ctx.fillRect(0, 520, W, 40);
  ctx.fillStyle = '#2c3850';
  ctx.fillRect(0, 518, W, 3);
  // Floor planks.
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, 560, W, 160);
  ctx.strokeStyle = PALETTE.floorLine;
  ctx.lineWidth = 2;
  for (let y = 580; y < 720; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // Vignette.
  const v = ctx.createRadialGradient(640, 340, 260, 640, 340, 780);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, 720);
}

function drawWindow(ctx, t) {
  const x = 80, y = 60, w = 340, h = 310;
  // Storm sky outside.
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, PALETTE.windowSkyTop);
  sky.addColorStop(1, PALETTE.windowSkyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Clouds.
  ctx.fillStyle = 'rgba(8,12,22,0.85)';
  for (const [cx, cy, r] of [[150, 110, 70], [260, 95, 85], [360, 130, 60]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Sea.
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(x, y + 230, w, 80);
  ctx.strokeStyle = PALETTE.seaFoam;
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const wy = y + 248 + i * 16;
    ctx.beginPath();
    for (let px = x; px <= x + w; px += 12) {
      const yy = wy + Math.sin(px * 0.05 + t * 2 + i * 2) * 3;
      if (px === x) ctx.moveTo(px, yy);
      else ctx.lineTo(px, yy);
    }
    ctx.stroke();
  }
  // Distant lighthouse with a slow sweeping beam.
  ctx.fillStyle = '#0a0f1c';
  ctx.fillRect(300, y + 150, 26, 82);
  ctx.beginPath();
  ctx.moveTo(296, y + 150);
  ctx.lineTo(330, y + 150);
  ctx.lineTo(322, y + 132);
  ctx.lineTo(304, y + 132);
  ctx.closePath();
  ctx.fill();
  const beamAngle = -0.5 + Math.sin(t * 0.35) * 0.45;
  ctx.save();
  ctx.translate(313, y + 141);
  ctx.rotate(beamAngle);
  const beam = ctx.createLinearGradient(0, 0, 130, 0);
  beam.addColorStop(0, 'rgba(255,230,160,0.5)');
  beam.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(130, -16);
  ctx.lineTo(130, 16);
  ctx.lineTo(0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Rain streaks.
  ctx.strokeStyle = PALETTE.rain;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 46; i++) {
    const rx = x + ((i * 53 + t * 160) % w);
    const ry = y + ((i * 97 + t * 420) % h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 16);
    ctx.stroke();
  }
  // Lightning flash.
  if (state.flash > 0) {
    ctx.fillStyle = `rgba(220,230,255,${state.flash * 0.22})`;
    ctx.fillRect(x, y, w, h);
  }
  // Frame and crossbars.
  ctx.strokeStyle = '#17110a';
  ctx.lineWidth = 12;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function drawPortrait(ctx, t) {
  const x = 500, y = 80, w = 150, h = 210;
  // Gilded frame.
  ctx.fillStyle = PALETTE.frameGold;
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  ctx.fillStyle = PALETTE.frameDark;
  ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
  // The painting: Old Tomas, pale against the dark.
  ctx.fillStyle = PALETTE.portraitBg;
  ctx.fillRect(x, y, w, h);
  if (state.metTomas) {
    const glow = ctx.createRadialGradient(x + w / 2, y + 100, 10, x + w / 2, y + 100, 130);
    glow.addColorStop(0, 'rgba(216,205,180,0.28)');
    glow.addColorStop(1, 'rgba(216,205,180,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x, y, w, h);
  }
  // Face.
  ctx.fillStyle = PALETTE.ghostSkin;
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + 95, 34, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  // White beard.
  ctx.fillStyle = '#e8e2d0';
  ctx.beginPath();
  ctx.moveTo(x + w / 2 - 30, y + 110);
  ctx.quadraticCurveTo(x + w / 2, y + 200, x + w / 2 + 30, y + 110);
  ctx.quadraticCurveTo(x + w / 2, y + 138, x + w / 2 - 30, y + 110);
  ctx.fill();
  // Shoulders / coat.
  ctx.fillStyle = '#1d2b45';
  ctx.beginPath();
  ctx.moveTo(x + 18, y + h);
  ctx.quadraticCurveTo(x + w / 2, y + 150, x + w - 18, y + h);
  ctx.closePath();
  ctx.fill();
  // Eyes: kind, and brighter once he has spoken.
  ctx.fillStyle = state.metTomas ? '#ffe9a8' : '#3a2c1c';
  ctx.beginPath();
  ctx.arc(x + w / 2 - 13, y + 88, 3.5, 0, Math.PI * 2);
  ctx.arc(x + w / 2 + 13, y + 88, 3.5, 0, Math.PI * 2);
  ctx.fill();
  // Name plate.
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x + 28, y + h - 2, w - 56, 16);
  ctx.fillStyle = '#241a08';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('OLD TOMAS', x + w / 2, y + h + 10);
}

function drawRug(ctx) {
  ctx.fillStyle = PALETTE.rugOuter;
  ctx.beginPath();
  ctx.ellipse(640, 622, 270, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.rugInner;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 622, 230, 20, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(640, 622, 120, 11, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawDesk(ctx, t) {
  // Top and body.
  ctx.fillStyle = PALETTE.deskWood;
  ctx.fillRect(900, 430, 320, 170);
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(890, 420, 340, 16);
  // Wood grain.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 1.5;
  for (const gy of [470, 510, 560]) {
    ctx.beginPath();
    ctx.moveTo(900, gy);
    ctx.lineTo(1220, gy);
    ctx.stroke();
  }
  // Drawer: shut, or slid open with the oil gone.
  const dx = 930, dy = 470, dw = 140, dh = 75;
  if (state.drawerOpen) {
    ctx.fillStyle = '#14100a';
    ctx.fillRect(dx, dy, dw, dh);
    ctx.fillStyle = PALETTE.drawerWood;
    ctx.fillRect(dx, dy + dh + 8, dw, dh);
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(dx + dw / 2, dy + dh + 8 + dh / 2, 8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = PALETTE.drawerWood;
    ctx.fillRect(dx, dy, dw, dh);
    ctx.strokeStyle = '#3a2818';
    ctx.lineWidth = 2;
    ctx.strokeRect(dx, dy, dw, dh);
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(dx + dw / 2, dy + dh / 2, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  // Papers and inkwell.
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(1000, 445);
  ctx.rotate(-0.06);
  ctx.fillRect(0, 0, 74, 52);
  ctx.restore();
  ctx.fillStyle = '#20242e';
  ctx.fillRect(1085, 438, 18, 22);
  // Candle with a flickering flame.
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(1150, 398, 10, 32);
  const flick = Math.sin(t * 11) * 2 + Math.sin(t * 23) * 1;
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.ellipse(1155, 388 + flick * 0.4, 5, 10 + flick * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.ellipse(1155, 391, 2.5, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCoatHook(ctx) {
  // A brass hook on the wall beneath the window.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(130, 402, 12, Math.PI * 0.15, Math.PI * 1.1);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(130, 392, 5, 0, Math.PI * 2);
  ctx.fill();
  if (!state.hasKey) drawKeyIcon(ctx, 130, 428, 1.35);
}

export function drawKeyIcon(ctx, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = PALETTE.brass;
  ctx.fillStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -8, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 20);
  ctx.moveTo(0, 14);
  ctx.lineTo(8, 14);
  ctx.moveTo(0, 20);
  ctx.lineTo(8, 20);
  ctx.stroke();
  ctx.restore();
}

function drawMara(ctx, t) {
  const x = state.maraX;
  const bob = state.maraWalking ? Math.abs(Math.sin(t * 10)) * 4 : Math.sin(t * 1.4) * 2;
  const feetY = MARA_FLOOR_Y;
  // Tall enough that head, shoulders and arms read above the dialogue panel.
  const topY = feetY - 400 + bob;
  ctx.save();
  // Soft shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, feetY + 6, 56, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Dress.
  ctx.fillStyle = PALETTE.maraDress;
  ctx.beginPath();
  ctx.moveTo(x - 38, feetY);
  ctx.quadraticCurveTo(x - 44, topY + 190, x - 24, topY + 108);
  ctx.lineTo(x + 24, topY + 108);
  ctx.quadraticCurveTo(x + 44, topY + 190, x + 38, feetY);
  ctx.closePath();
  ctx.fill();
  // Shawl over the shoulders.
  ctx.fillStyle = PALETTE.maraShawl;
  ctx.beginPath();
  ctx.moveTo(x - 32, topY + 112);
  ctx.quadraticCurveTo(x, topY + 78, x + 32, topY + 112);
  ctx.quadraticCurveTo(x + 20, topY + 148, x, topY + 152);
  ctx.quadraticCurveTo(x - 20, topY + 148, x - 32, topY + 112);
  ctx.fill();
  // Arms: one resting, one slightly out toward the room.
  ctx.strokeStyle = PALETTE.maraDress;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 24, topY + 112);
  ctx.quadraticCurveTo(x - 44, topY + 170, x - 34, topY + 225);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 24, topY + 112);
  ctx.quadraticCurveTo(x + 46, topY + 160, x + 36, topY + 215);
  ctx.stroke();
  // Head and hair.
  ctx.fillStyle = PALETTE.maraSkin;
  ctx.beginPath();
  ctx.arc(x, topY + 42, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.maraHair;
  ctx.beginPath();
  ctx.arc(x, topY + 34, 27, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 5, topY + 6, 13, 0, Math.PI * 2);
  ctx.fill();
  // Face: eyes and a small, determined smile.
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.arc(x - 9, topY + 40, 2.8, 0, Math.PI * 2);
  ctx.arc(x + 9, topY + 40, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a3b2e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, topY + 56, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

function drawLanternGlow(ctx) {
  if (!state.lampLit) return;
  const cx = 1140, cy = 378;
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 340);
  g.addColorStop(0, 'rgba(255,196,90,0.5)');
  g.addColorStop(0.5, 'rgba(255,180,80,0.16)');
  g.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 720);
  ctx.restore();
  // The beam, out over the sea through the window is a story beat; here the
  // room itself glows warm.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgba(255,210,120,0.10)';
  ctx.fillRect(0, 0, W, 720);
  ctx.restore();
}

// The lantern itself is drawn on the desk, after Mara, so it stays readable.
function drawLantern(ctx) {
  const x = 1092, y = 322, w = 96, h = 112;
  // Handle.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 6, 16, Math.PI, 0);
  ctx.stroke();
  // Cap and base.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 26);
  ctx.lineTo(x + w - 18, y + 26);
  ctx.lineTo(x + w - 26, y + 12);
  ctx.lineTo(x + 26, y + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x + 8, y + h - 14, w - 16, 14);
  // Glass chamber.
  ctx.fillStyle = state.lampLit ? PALETTE.lanternGlassLit : PALETTE.lanternGlassDark;
  ctx.fillRect(x + 14, y + 26, w - 28, h - 40);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 14, y + 26, w - 28, h - 40);
  // Flame when lit.
  if (state.lampLit) {
    ctx.fillStyle = '#ffb347';
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + 62, 9, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + 66, 4.5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawInventory(ctx) {
  const bar = INVENTORY;
  ctx.fillStyle = PALETTE.inventoryBar;
  ctx.fillRect(bar.x, bar.y, bar.w, bar.h);
  ctx.fillStyle = '#8a6f3f';
  ctx.fillRect(bar.x, bar.y, bar.w, 2);
  ctx.fillStyle = '#d8c49a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 36, bar.y + 44);
  // Two slots: brass key, lamp oil.
  const items = [
    state.hasKey ? 'key' : null,
    state.hasOil ? 'oil' : null,
  ];
  const labels = ['Brass key', 'Lamp oil'];
  SLOT_X.forEach((sx, i) => {
    ctx.fillStyle = PALETTE.slotEmpty;
    ctx.strokeStyle = PALETTE.slotEdge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(sx, SLOT.y, SLOT.w, SLOT.h, 8);
    ctx.fill();
    ctx.stroke();
    if (items[i] === 'key') {
      drawKeyIcon(ctx, sx + SLOT.w / 2, SLOT.y + 20, 1.0);
    } else if (items[i] === 'oil') {
      drawOilIcon(ctx, sx + SLOT.w / 2, SLOT.y + 20);
    } else {
      ctx.fillStyle = '#5a4a30';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('—', sx + SLOT.w / 2, SLOT.y + 30);
    }
    ctx.fillStyle = '#c9b48a';
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], sx + SLOT.w / 2, SLOT.y + SLOT.h - 5);
  });
  // Objective, right side of the bar.
  ctx.fillStyle = state.won ? '#ffe9a8' : '#d8c49a';
  ctx.font = 'italic 19px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(
    state.won ? 'The light is back on!' : state.hasOil ? 'Light the lantern.' : state.hasKey ? 'Find the lamp oil.' : 'Light the lamp before the storm.',
    W - 36,
    bar.y + 44,
  );
  // The lantern sits on the desk: draw it after the bar so it is never hidden.
  drawLantern(ctx);
}

function drawOilIcon(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  // Little flask: neck, shoulders, amber body.
  ctx.fillStyle = '#8a5a1d';
  ctx.fillRect(-4, -20, 8, 8);
  ctx.fillStyle = '#c98a2e';
  ctx.beginPath();
  ctx.moveTo(-11, -12);
  ctx.quadraticCurveTo(-13, 12, 0, 14);
  ctx.quadraticCurveTo(13, 12, 11, -12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,233,168,0.75)';
  ctx.fillRect(-7, -6, 14, 14);
  ctx.restore();
}

function drawHover(ctx, hover, t) {
  const h = HOTSPOTS.find((s) => s.id === hover.id);
  if (!h) return;
  const pulse = 0.45 + Math.sin(t * 5) * 0.2;
  ctx.save();
  ctx.strokeStyle = `rgba(255,220,130,${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(h.x - 6, h.y - 6, h.w + 12, h.h + 12);
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(20,14,8,0.85)';
  ctx.font = 'bold 17px Georgia, serif';
  const label = h.label;
  const tw = ctx.measureText(label).width;
  const lx = Math.max(8, Math.min(hover.x - tw / 2, W - tw - 16));
  const ly = Math.max(8, hover.y - 34);
  ctx.fillRect(lx - 8, ly - 20, tw + 16, 28);
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.fillText(label, lx, ly + 1);
  ctx.restore();
}

function drawTitle(ctx) {
  ctx.fillStyle = PALETTE.titleShade;
  ctx.fillRect(0, 0, W, 720);
  ctx.fillStyle = '#f2e3c0';
  ctx.textAlign = 'center';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText("The Keeper's Last Light", 640, 270);
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillStyle = '#d8c49a';
  ctx.fillText('A point and click adventure in one stormy room', 640, 320);
  ctx.font = '21px Georgia, serif';
  ctx.fillStyle = '#f2e3c0';
  ctx.fillText('The lamp is dark. Find the brass key and the lamp oil,', 640, 420);
  ctx.fillText('ask Old Tomas what he remembers — and light the lamp.', 640, 452);
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('— click to begin —', 640, 540);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#9fb0cc';
  ctx.fillText('Click a hotspot to use it · M mutes the rain · R starts over', 640, 590);
}

function drawWin(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, 'rgba(60,32,8,0.25)');
  g.addColorStop(1, 'rgba(20,10,4,0.62)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 720);
  // The beam sweeping out to sea.
  ctx.save();
  ctx.translate(1140, 378);
  ctx.rotate(-0.35 + Math.sin(t * 0.6) * 0.1);
  const beam = ctx.createLinearGradient(0, 0, -420, 0);
  beam.addColorStop(0, 'rgba(255,230,160,0.55)');
  beam.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(-420, -46);
  ctx.lineTo(-420, 46);
  ctx.lineTo(0, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.fillText('The light is back on.', 640, 300);
  ctx.font = 'italic 25px Georgia, serif';
  ctx.fillStyle = '#f2e3c0';
  ctx.fillText('The beam sweeps out over the rocks. The storm can come —', 640, 350);
  ctx.fillText('Mara is ready, and Tomas is smiling in his frame.', 640, 384);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('— click to play again —', 640, 470);
}
