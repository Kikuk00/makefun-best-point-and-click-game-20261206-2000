// The Last Lamp of Gull Rock — the painting: every pixel is drawn here in canvas code.
// One clear job: draw the world. Cottage, lamp room, Mara, Pip, hotspots, dialogue, inventory.
import { DIALOGUE_H, DIALOGUE_Y, HOTSPOTS, INVENTORY_H, INVENTORY_Y, ITEMS, PALETTE, VIEW_H, VIEW_W } from './config.js';

/** Deterministic 0..1 hash — rain and glints must replay the same for screenshots. */
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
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

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function text(ctx, str, x, y, size, color, align = 'left', bold = false) {
  ctx.fillStyle = color;
  ctx.font = `${bold ? 'bold ' : ''}${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function wrapText(ctx, str, maxWidth) {
  const words = str.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

// ---- the cottage -----------------------------------------------------------

function drawWall(ctx) {
  ctx.fillStyle = PALETTE.wall;
  ctx.fillRect(0, 0, VIEW_W, 470);
  // Planks.
  ctx.strokeStyle = PALETTE.wallDark;
  ctx.lineWidth = 2;
  for (let y = 0; y <= 470; y += 58) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_W, y);
    ctx.stroke();
  }
  // Grain.
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 40; i += 1) {
    const y = hash(i) * 470;
    const x = hash(i + 100) * VIEW_W;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 40 + hash(i + 200) * 80, y + (hash(i + 300) - 0.5) * 6);
    ctx.stroke();
  }
  // Beams.
  ctx.fillStyle = PALETTE.beam;
  ctx.fillRect(0, 0, VIEW_W, 26);
  ctx.fillRect(0, 0, 26, 470);
  ctx.fillRect(430, 0, 24, 470);
  ctx.fillRect(1030, 0, 24, 470);
  // Floor.
  ctx.fillStyle = PALETTE.floor;
  ctx.fillRect(0, 470, VIEW_W, 150);
  ctx.strokeStyle = PALETTE.floorDark;
  ctx.lineWidth = 2;
  for (let y = 486; y < 620; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_W, y);
    ctx.stroke();
  }
}

function drawWindow(ctx, world) {
  const x = 500;
  const y = 80;
  const w = 260;
  const h = 210;
  // Night sky and sea through the glass.
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#1c2c42');
  sky.addColorStop(1, PALETTE.stormSky);
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Moon, half-hidden by cloud.
  ctx.fillStyle = '#e8e0c0';
  ellipse(ctx, x + 52, y + 42, 20, 20);
  ctx.fillStyle = 'rgba(39,57,79,0.85)';
  ellipse(ctx, x + 60, y + 36, 18, 18);
  // Sea.
  ctx.fillStyle = PALETTE.stormSea;
  ctx.fillRect(x, y + 130, w, h - 130);
  ctx.strokeStyle = 'rgba(157,184,204,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const wy = y + 142 + i * 13;
    ctx.beginPath();
    ctx.moveTo(x + hash(i + 50) * 60, wy);
    ctx.quadraticCurveTo(x + w / 2, wy + 4, x + w - hash(i + 60) * 40, wy);
    ctx.stroke();
  }
  // The lighthouse on its rock, dark lamp — the whole reason for the night.
  ctx.fillStyle = '#101c2b';
  ctx.beginPath();
  ctx.moveTo(x + 196, y + 130);
  ctx.lineTo(x + 206, y + 52);
  ctx.lineTo(x + 224, y + 52);
  ctx.lineTo(x + 234, y + 130);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x + 202, y + 38, 26, 16);
  ctx.fillStyle = world.won ? PALETTE.lampHot : '#0a121d';
  ctx.fillRect(x + 206, y + 42, 18, 8);
  // The ship, creeping toward the rocks as the night goes on.
  const shipX = x + w - 40 - world.ship * (w - 90);
  const shipY = y + 158 + Math.sin(world.time * 1.4) * 2;
  ctx.fillStyle = '#0b1522';
  ctx.beginPath();
  ctx.moveTo(shipX - 26, shipY);
  ctx.lineTo(shipX + 26, shipY);
  ctx.lineTo(shipX + 18, shipY + 12);
  ctx.lineTo(shipX - 18, shipY + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(shipX - 2, shipY - 26, 3, 26);
  ctx.fillStyle = '#ffd27a';
  ellipse(ctx, shipX + 14, shipY - 6, 3, 3);
  // Rain on the glass.
  ctx.strokeStyle = 'rgba(157,184,204,0.55)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 42; i += 1) {
    const rx = x + hash(i) * w;
    const ry = y + ((hash(i + 7) * h + world.time * 260) % h);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 3, ry + 12);
    ctx.stroke();
  }
  ctx.restore();
  // Frame and sill.
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 10;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x - 12, y + h, w + 24, 14);
}

function drawGull(ctx, world) {
  const x = 700;
  const y = 252;
  const bob = Math.sin(world.time * 2) * 2;
  ctx.save();
  ctx.translate(x, y + bob);
  // Tail, body, wing, head, beak.
  ctx.fillStyle = PALETTE.gullGrey;
  ctx.beginPath();
  ctx.moveTo(-26, 8);
  ctx.lineTo(-40, 16);
  ctx.lineTo(-24, 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.gullWhite;
  ellipse(ctx, 0, 0, 26, 20);
  ctx.fillStyle = PALETTE.gullGrey;
  ellipse(ctx, -2, -4, 20, 10);
  ellipse(ctx, 22, -16, 11, 10);
  ctx.fillStyle = '#e8862e';
  ctx.beginPath();
  ctx.moveTo(30, -18);
  ctx.lineTo(42, -14);
  ctx.lineTo(30, -11);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ellipse(ctx, 24, -19, 2, 2.5);
  // Thin legs on the sill.
  ctx.strokeStyle = '#e8862e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, 18);
  ctx.lineTo(-6, 26);
  ctx.moveTo(6, 18);
  ctx.lineTo(6, 26);
  ctx.stroke();
  ctx.restore();
}

function drawMara(ctx, world) {
  const x = 385;
  const feet = 540;
  const sway = Math.sin(world.time * 1.1) * 1.5;
  ctx.save();
  ctx.translate(x + sway, 0);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ellipse(ctx, 0, feet + 4, 46, 8);
  // Coat: a long readable silhouette.
  ctx.fillStyle = PALETTE.maraCoat;
  ctx.beginPath();
  ctx.moveTo(-26, feet);
  ctx.lineTo(-20, 380);
  ctx.quadraticCurveTo(0, 368, 20, 380);
  ctx.lineTo(26, feet);
  ctx.closePath();
  ctx.fill();
  // Arms, one holding a small lantern that is unlit.
  ctx.strokeStyle = PALETTE.maraCoat;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-16, 396);
  ctx.lineTo(-30, 440);
  ctx.moveTo(16, 396);
  ctx.lineTo(30, 428);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 428, 16, 20);
  // Head, hair bun, and the red scarf — Mara reads by silhouette.
  ctx.fillStyle = '#e8b98d';
  ellipse(ctx, 0, 352, 15, 17);
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.arc(0, 346, 15, Math.PI, 0);
  ctx.fill();
  ellipse(ctx, 0, 330, 7, 7);
  ctx.fillStyle = PALETTE.scarf;
  ctx.beginPath();
  ctx.moveTo(-15, 366);
  ctx.quadraticCurveTo(0, 358, 15, 366);
  ctx.lineTo(12, 378);
  ctx.quadraticCurveTo(0, 372, -12, 378);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8, 374);
  ctx.lineTo(20, 402);
  ctx.lineTo(12, 404);
  ctx.lineTo(2, 378);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawShelfAndOil(ctx, world) {
  // Shelf.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(150, 226, 170, 12);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(158, 238, 10, 18);
  ctx.fillRect(302, 238, 10, 18);
  // A jar and a book, for a lived-in shelf.
  ctx.fillStyle = '#7a8b6f';
  ctx.fillRect(272, 196, 26, 30);
  ctx.fillStyle = '#5c3a28';
  ctx.fillRect(232, 204, 8, 22);
  ctx.fillStyle = '#8e2f26';
  ctx.fillRect(240, 204, 8, 22);
  if (!world.flags.oilTaken) {
    // The oil can: brass, with a spout and a handle.
    ctx.fillStyle = PALETTE.brass;
    roundRect(ctx, 168, 186, 46, 40, 6);
    ctx.fill();
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(168, 186, 46, 8);
    ctx.beginPath();
    ctx.moveTo(214, 196);
    ctx.lineTo(232, 188);
    ctx.lineTo(232, 198);
    ctx.lineTo(214, 206);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(176, 196, 10, Math.PI * 0.6, Math.PI * 1.6);
    ctx.stroke();
  }
}

function drawRug(ctx, world) {
  const x = 520;
  const y = 478;
  const w = 260;
  const h = 86;
  ctx.save();
  if (world.flags.rugMoved && !world.flags.keyTaken) {
    // Lifted corner, key winking underneath.
    ctx.fillStyle = PALETTE.rug;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + 60, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.rugDark;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 60, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.brass;
    ellipse(ctx, x + 34, y + h - 16, 12, 6);
    ctx.fillStyle = PALETTE.brassDark;
    ellipse(ctx, x + 34, y + h - 16, 5, 3);
  } else {
    ctx.fillStyle = PALETTE.rug;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = PALETTE.rugGold;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 10, y + 10, w - 20, h - 20);
    ctx.fillStyle = PALETTE.rugGold;
    for (let i = 0; i < 5; i += 1) {
      const dx = x + 40 + i * 45;
      ctx.save();
      ctx.translate(dx, y + h / 2);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-7, -7, 14, 14);
      ctx.restore();
    }
    ctx.strokeStyle = PALETTE.rugDark;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y + h / 2);
    ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawStoveAndDrawer(ctx, world) {
  // Stove with kettle.
  ctx.fillStyle = '#1f1a18';
  roundRect(ctx, 880, 400, 150, 130, 8);
  ctx.fill();
  ctx.fillStyle = world.flags.stoveLit ? '#ff9a3c' : '#3a2e28';
  roundRect(ctx, 920, 440, 70, 60, 6);
  ctx.fill();
  if (world.flags.stoveLit) {
    ctx.fillStyle = 'rgba(255,180,80,0.5)';
    ellipse(ctx, 955, 430, 8, 14 + Math.sin(world.time * 3) * 3);
  }
  ctx.fillStyle = '#6f6f74';
  ellipse(ctx, 955, 392, 34, 12);
  ctx.fillRect(922, 372, 66, 22);
  ctx.beginPath();
  ctx.moveTo(988, 380);
  ctx.quadraticCurveTo(1004, 372, 1000, 356);
  ctx.strokeStyle = '#6f6f74';
  ctx.lineWidth = 5;
  ctx.stroke();
  // Drawer in the dresser.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(1040, 400, 150, 150);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(1050, 430, 130, 90);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(1115, 475, 8, 0, Math.PI * 2);
  ctx.stroke();
  if (!world.flags.flintTaken) {
    // Flint peeking out of the half-open drawer.
    ctx.fillStyle = '#8d9299';
    ctx.beginPath();
    ctx.moveTo(1085, 448);
    ctx.lineTo(1105, 438);
    ctx.lineTo(1122, 452);
    ctx.lineTo(1102, 462);
    ctx.closePath();
    ctx.fill();
  }
}

function drawDoor(ctx, world) {
  const x = 1120;
  const y = 150;
  const w = 130;
  const h = 410;
  ctx.fillStyle = world.flags.doorUnlocked ? '#4a2f18' : PALETTE.woodDark;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x, y + i * (h / 4));
    ctx.lineTo(x + w, y + i * (h / 4));
    ctx.stroke();
  }
  ctx.strokeStyle = PALETTE.wood;
  ctx.lineWidth = 8;
  ctx.strokeRect(x, y, w, h);
  // Sign above the door.
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillRect(x + 6, y - 34, w - 12, 24);
  text(ctx, 'LAMP ROOM', x + w / 2, y - 21, 12, PALETTE.ink, 'center', true);
  // Brass knob and keyhole.
  ctx.fillStyle = PALETTE.brass;
  ellipse(ctx, x + 18, y + 220, 7, 7);
  if (world.flags.doorUnlocked) {
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(x + w / 2 - 14, y + 200, 28, 44);
    ctx.fillStyle = 'rgba(255,180,80,0.35)';
    ctx.fillRect(x + w / 2 - 14, y + 200, 28, 44);
  } else {
    ctx.fillStyle = '#14100c';
    ellipse(ctx, x + w / 2, y + 210, 5, 7);
    ctx.fillRect(x + w / 2 - 2, y + 214, 4, 12);
  }
}

// ---- the lamp room ---------------------------------------------------------

function drawLampRoom(ctx, world) {
  // Stone walls, cold and dark until the lamp wakes.
  ctx.fillStyle = '#3d3a38';
  ctx.fillRect(0, 0, VIEW_W, 470);
  ctx.strokeStyle = '#2c2927';
  ctx.lineWidth = 2;
  for (let y = 0; y <= 470; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_W, y);
    ctx.stroke();
  }
  for (let i = 0; i < 12; i += 1) {
    const x = hash(i + 400) * VIEW_W;
    ctx.beginPath();
    ctx.moveTo(x, Math.floor(hash(i + 500) * 7) * 64);
    ctx.lineTo(x, Math.floor(hash(i + 500) * 7) * 64 + 64);
    ctx.stroke();
  }
  ctx.fillStyle = '#2e2a28';
  ctx.fillRect(0, 470, VIEW_W, 150);
  // Arched windows with the storm outside.
  for (const wx of [120, 980]) {
    ctx.fillStyle = PALETTE.stormSky;
    ctx.beginPath();
    ctx.moveTo(wx, 300);
    ctx.lineTo(wx, 140);
    ctx.quadraticCurveTo(wx + 60, 80, wx + 120, 140);
    ctx.lineTo(wx + 120, 300);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.stormSea;
    ctx.fillRect(wx, 240, 120, 60);
    ctx.strokeStyle = '#6f6f74';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(wx, 300);
    ctx.lineTo(wx, 140);
    ctx.quadraticCurveTo(wx + 60, 80, wx + 120, 140);
    ctx.lineTo(wx + 120, 300);
    ctx.closePath();
    ctx.stroke();
  }
  // Stairs down on the left.
  ctx.fillStyle = '#241d18';
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(90 + i * 8, 470 + i * 22, 220 - i * 16, 20);
  }
  // Back door on the right.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(1080, 200, 130, 320);
  ctx.strokeStyle = PALETTE.wood;
  ctx.lineWidth = 6;
  ctx.strokeRect(1080, 200, 130, 320);
  ctx.fillStyle = PALETTE.brass;
  ellipse(ctx, 1098, 360, 7, 7);
  text(ctx, 'COTTAGE', 1145, 180, 13, PALETTE.parchment, 'center', true);

  // The great lamp on its brass pedestal.
  const cx = 640;
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(cx - 70, 440, 140, 30);
  ctx.fillRect(cx - 90, 470, 180, 20);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(cx - 60, 420, 120, 24);
  // Glass housing.
  ctx.fillStyle = world.flags.lampLit ? 'rgba(255,233,168,0.95)' : 'rgba(120,140,160,0.35)';
  ctx.fillRect(cx - 80, 200, 160, 220);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 6;
  ctx.strokeRect(cx - 80, 200, 160, 220);
  // Fresnel lens rings.
  ctx.strokeStyle = world.flags.lampLit ? '#fff3c4' : 'rgba(200,220,240,0.5)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.arc(cx, 310, 26 + i * 18, 0, Math.PI * 2);
    ctx.stroke();
  }
  // The flame.
  if (world.flags.lampLit) {
    const flick = Math.sin(world.time * 6) * 4;
    const glow = ctx.createRadialGradient(cx, 310, 10, cx, 310, 260);
    glow.addColorStop(0, 'rgba(255,200,90,0.85)');
    glow.addColorStop(0.5, 'rgba(255,160,60,0.25)');
    glow.addColorStop(1, 'rgba(255,160,60,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 260, 50, 520, 520);
    ctx.fillStyle = PALETTE.lampHot;
    ctx.beginPath();
    ctx.moveTo(cx, 282 - flick);
    ctx.quadraticCurveTo(cx + 16, 310, cx, 336);
    ctx.quadraticCurveTo(cx - 16, 310, cx, 282 - flick);
    ctx.fill();
    ctx.fillStyle = '#ff8c2e';
    ctx.beginPath();
    ctx.moveTo(cx, 296 - flick);
    ctx.quadraticCurveTo(cx + 9, 314, cx, 330);
    ctx.quadraticCurveTo(cx - 9, 314, cx, 296 - flick);
    ctx.fill();
  } else if (world.flags.lampOiled) {
    text(ctx, 'oiled — ready for a spark', cx, 470, 14, PALETTE.parchment, 'center');
  }
  // Lamp-room beams when lit: two golden shafts out the windows.
  if (world.flags.lampLit) {
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(cx, 310);
    ctx.lineTo(120, 120);
    ctx.lineTo(120, 300);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx, 310);
    ctx.lineTo(1100, 120);
    ctx.lineTo(1100, 300);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  text(ctx, 'THE GREAT LAMP', cx, 150, 16, PALETTE.parchment, 'center', true);
}

// ---- hotspot glints, dialogue, inventory, meter ----------------------------

function drawHotspotGlints(ctx, world, hoverId) {
  const spots = HOTSPOTS[world.room];
  const pulse = 0.55 + 0.45 * Math.sin(world.time * 2.4);
  for (const spot of spots) {
    // Do not glint at things already taken.
    if (spot.id === 'shelf' && world.flags.oilTaken) continue;
    if (spot.id === 'drawer' && world.flags.flintTaken) continue;
    if (spot.id === 'rug' && world.flags.keyTaken) continue;
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + 14;
    ctx.save();
    ctx.globalAlpha = spot.id === hoverId ? 1 : 0.45 + 0.3 * pulse;
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 8);
    ctx.quadraticCurveTo(cx + 2, cy - 2, cx + 8, cy);
    ctx.quadraticCurveTo(cx + 2, cy + 2, cx, cy + 8);
    ctx.quadraticCurveTo(cx - 2, cy + 2, cx - 8, cy);
    ctx.quadraticCurveTo(cx - 2, cy - 2, cx, cy - 8);
    ctx.fill();
    ctx.restore();
  }
  if (hoverId) {
    const spot = spots.find((s) => s.id === hoverId);
    if (spot) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,217,122,0.9)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      roundRect(ctx, spot.x - 4, spot.y - 4, spot.w + 8, spot.h + 8, 10);
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawDialogue(ctx, world) {
  if (!world.dialogue) return;
  const x = 90;
  const y = DIALOGUE_Y;
  const w = VIEW_W - 180;
  ctx.fillStyle = 'rgba(20,14,10,0.82)';
  roundRect(ctx, x - 8, y - 8, w + 16, DIALOGUE_H + 16, 12);
  ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  roundRect(ctx, x, y, w, DIALOGUE_H, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, DIALOGUE_H, 10);
  ctx.stroke();
  text(ctx, world.dialogue.speaker, x + 18, y + 18, 15, '#8e2f26', 'left', true);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = PALETTE.ink;
  const lines = wrapText(ctx, world.dialogue.text, w - 36);
  lines.slice(0, 3).forEach((line, i) => {
    ctx.fillText(line, x + 18, y + 44 + i * 20);
  });
  text(ctx, 'click to continue', x + w - 14, y + DIALOGUE_H - 14, 11, '#7a6a55', 'right');
}

function drawInventory(ctx, world, hoverSlot) {
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, INVENTORY_Y, VIEW_W, INVENTORY_H);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, INVENTORY_Y, VIEW_W, 6);
  text(ctx, 'MARA’S POCKET', 24, INVENTORY_Y + 50, 14, PALETTE.parchment, 'left', true);
  const slots = 4;
  const slotSize = 72;
  const gap = 14;
  const startX = 200;
  for (let i = 0; i < slots; i += 1) {
    const sx = startX + i * (slotSize + gap);
    const sy = INVENTORY_Y + 14;
    const itemId = world.inventory[i];
    const isSelected = itemId && world.selected === itemId;
    const isHover = hoverSlot === i;
    ctx.fillStyle = isSelected ? '#5a3d1e' : '#3a2c1e';
    roundRect(ctx, sx, sy, slotSize, slotSize, 8);
    ctx.fill();
    ctx.strokeStyle = isSelected ? '#ffd97a' : isHover ? '#c9a227' : '#6b543a';
    ctx.lineWidth = isSelected ? 3 : 2;
    roundRect(ctx, sx, sy, slotSize, slotSize, 8);
    ctx.stroke();
    if (itemId) drawItemIcon(ctx, itemId, sx + slotSize / 2, sy + slotSize / 2 - 8);
    if (itemId) text(ctx, ITEMS[itemId].name, sx + slotSize / 2, sy + slotSize - 10, 11, PALETTE.parchment, 'center');
  }
  // Hint line on the right.
  const hint = world.selected
    ? `Holding the ${ITEMS[world.selected].name} — click something to use it.`
    : world.won
      ? 'The light is back. Gull Rock is safe.'
      : 'Click things to look. Click an item, then a place, to use it.';
  text(ctx, hint, VIEW_W - 24, INVENTORY_Y + 50, 14, '#cbb98f', 'right');
}

function drawItemIcon(ctx, itemId, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (itemId === 'oil') {
    ctx.fillStyle = PALETTE.brass;
    roundRect(ctx, -16, -12, 32, 26, 5);
    ctx.fill();
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(-16, -12, 32, 6);
    ctx.beginPath();
    ctx.moveTo(16, -4);
    ctx.lineTo(26, -8);
    ctx.lineTo(26, -1);
    ctx.lineTo(16, 3);
    ctx.closePath();
    ctx.fill();
  } else if (itemId === 'flint') {
    ctx.fillStyle = '#8d9299';
    ctx.beginPath();
    ctx.moveTo(-14, 4);
    ctx.lineTo(-4, -12);
    ctx.lineTo(14, -4);
    ctx.lineTo(4, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath();
    ctx.moveTo(10, -14);
    ctx.lineTo(14, -6);
    ctx.lineTo(6, -8);
    ctx.closePath();
    ctx.fill();
  } else if (itemId === 'key') {
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-8, 0, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1, 0);
    ctx.lineTo(16, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.lineTo(10, 7);
    ctx.moveTo(16, 0);
    ctx.lineTo(16, 7);
    ctx.stroke();
  }
  ctx.restore();
}

function drawShipMeter(ctx, world) {
  const x = VIEW_W - 320;
  const y = 18;
  const w = 296;
  ctx.fillStyle = 'rgba(20,14,10,0.8)';
  roundRect(ctx, x - 10, y - 8, w + 20, 46, 10);
  ctx.fill();
  text(ctx, 'THE SHIP APPROACHES', x, y + 8, 12, '#e8d9b0', 'left', true);
  ctx.fillStyle = '#3a2c1e';
  roundRect(ctx, x, y + 18, w, 10, 5);
  ctx.fill();
  ctx.fillStyle = world.ship >= 0.9 ? '#c0392b' : '#d9a441';
  const fw = Math.max(8, w * world.ship);
  roundRect(ctx, x, y + 18, fw, 10, 5);
  ctx.fill();
  // Tiny ship on the bar.
  ctx.fillStyle = '#0b1522';
  const sx = x + w * world.ship;
  ctx.beginPath();
  ctx.moveTo(sx - 10, y + 16);
  ctx.lineTo(sx + 10, y + 16);
  ctx.lineTo(sx + 6, y + 24);
  ctx.lineTo(sx - 6, y + 24);
  ctx.closePath();
  ctx.fill();
}

function drawTooltip(ctx, label, mx, my) {
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(label).width + 20;
  let x = mx + 16;
  let y = my + 14;
  if (x + w > VIEW_W - 8) x = mx - w - 12;
  if (y + 30 > VIEW_H - 8) y = my - 34;
  ctx.fillStyle = 'rgba(20,14,10,0.9)';
  roundRect(ctx, x, y, w, 28, 6);
  ctx.fill();
  text(ctx, label, x + 10, y + 15, 14, '#ffe9a8', 'left', true);
}

// ---- title and win ---------------------------------------------------------

function drawTitle(ctx, world) {
  ctx.fillStyle = 'rgba(10,16,28,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  text(ctx, 'THE LAST LAMP', VIEW_W / 2, 250, 64, '#ffe9a8', 'center', true);
  text(ctx, 'OF GULL ROCK', VIEW_W / 2, 318, 64, '#ffe9a8', 'center', true);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(VIEW_W / 2 - 220, 360);
  ctx.lineTo(VIEW_W / 2 + 220, 360);
  ctx.stroke();
  text(ctx, 'A point-and-click night on a stormy island', VIEW_W / 2, 396, 20, '#e8d9b0', 'center');
  text(ctx, 'The lamp is out. A ship is coming for the rocks.', VIEW_W / 2, 426, 18, '#cbb98f', 'center');
  const pulse = 0.6 + 0.4 * Math.sin(world.time * 3);
  ctx.globalAlpha = pulse;
  text(ctx, '— click to begin —', VIEW_W / 2, 500, 22, '#ffd97a', 'center', true);
  ctx.globalAlpha = 1;
  text(ctx, 'Click things to look. Click an item, then a place, to use it. Esc closes a line.', VIEW_W / 2, 560, 14, '#9db8cc', 'center');
}

function drawWin(ctx, world) {
  const glow = ctx.createRadialGradient(VIEW_W / 2, 300, 40, VIEW_W / 2, 300, 700);
  glow.addColorStop(0, 'rgba(255,200,90,0.55)');
  glow.addColorStop(1, 'rgba(20,14,10,0.25)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = 'rgba(20,14,10,0.5)';
  ctx.fillRect(0, 190, VIEW_W, 240);
  // The lit lamp shines through the ending band.
  const lampGlow = ctx.createRadialGradient(VIEW_W / 2, 310, 20, VIEW_W / 2, 310, 320);
  lampGlow.addColorStop(0, 'rgba(255,220,130,0.5)');
  lampGlow.addColorStop(1, 'rgba(255,220,130,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(VIEW_W / 2 - 320, 0, 640, 620);
  text(ctx, 'THE LIGHT IS BACK', VIEW_W / 2, 262, 52, '#ffe9a8', 'center', true);
  text(ctx, 'Out on the water, the ship turns away from the rocks — safe.', VIEW_W / 2, 316, 20, '#f2e3c2', 'center');
  text(ctx, 'Pip the gull salutes with one damp wing. Mara, keeper of Gull Rock,', VIEW_W / 2, 346, 17, '#e8d9b0', 'center');
  text(ctx, 'puts the kettle on at last.', VIEW_W / 2, 372, 17, '#e8d9b0', 'center');
  const pulse = 0.6 + 0.4 * Math.sin(world.time * 3);
  ctx.globalAlpha = pulse;
  text(ctx, '— click to play again —', VIEW_W / 2, 480, 20, '#ffd97a', 'center', true);
  ctx.globalAlpha = 1;
}

/** Draw one frame. `ui` carries the hovered hotspot id, hovered slot and mouse position. */
export function drawGame(ctx, world, ui) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (world.room === 'lampRoom') {
    drawLampRoom(ctx, world);
  } else {
    drawWall(ctx);
    drawWindow(ctx, world);
    drawShelfAndOil(ctx, world);
    drawRug(ctx, world);
    drawStoveAndDrawer(ctx, world);
    drawDoor(ctx, world);
    drawMara(ctx, world);
    drawGull(ctx, world);
  }
  drawHotspotGlints(ctx, world, ui.hoverId);
  drawShipMeter(ctx, world);
  drawDialogue(ctx, world);
  drawInventory(ctx, world, ui.hoverSlot);
  if (ui.hoverId && ui.mouse) {
    const spot = HOTSPOTS[world.room].find((s) => s.id === ui.hoverId);
    if (spot) drawTooltip(ctx, spot.label, ui.mouse.x, ui.mouse.y);
  }
  if (!world.started) drawTitle(ctx, world);
  if (world.won) drawWin(ctx, world);
}
