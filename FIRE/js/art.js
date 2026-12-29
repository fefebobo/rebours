// 2D Cartoon Canvas Art & Particle System for "Agnès fout le zbeul"

export class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  clear() {
    this.particles = [];
  }

  spawnSnow(width) {
    if (Math.random() < 0.35) {
      this.particles.push({
        kind: 'snow',
        x: Math.random() * width,
        y: -10,
        vx: (Math.random() - 0.5) * 20,
        vy: 30 + Math.random() * 40,
        r: 2 + Math.random() * 3,
        life: 12,
        maxLife: 12,
      });
    }
  }

  spawnPaperStrips(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        kind: 'paper',
        x: x + (Math.random() - 0.5) * 34,
        y: y + (Math.random() - 0.5) * 12,
        vx: (Math.random() - 0.5) * 140,
        vy: -90 - Math.random() * 110,
        w: 4 + Math.random() * 5,
        h: 10 + Math.random() * 10,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 10,
        color: Math.random() > 0.2 ? '#fffdf2' : '#ffe8a3',
        life: 1.4 + Math.random() * 0.6,
        maxLife: 2.0,
      });
    }
  }

  spawnSmoke(x, y, stinkLevel = 0.5, count = 2) {
    for (let i = 0; i < count; i++) {
      const isGreen = Math.random() < stinkLevel;
      this.particles.push({
        kind: 'smoke',
        x: x + (Math.random() - 0.5) * 26,
        y: y,
        vx: (Math.random() - 0.5) * 36,
        vy: -45 - Math.random() * 45,
        r: 10 + Math.random() * 14,
        color: isGreen ? 'rgba(138, 179, 85, 0.55)' : 'rgba(160, 168, 185, 0.5)',
        life: 2.2 + Math.random() * 1.1,
        maxLife: 3.3,
      });
    }
  }

  spawnFlame(x, y, count = 3) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        kind: 'flame',
        x: x + (Math.random() - 0.5) * 34,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 40,
        vy: -70 - Math.random() * 80,
        r: 8 + Math.random() * 12,
        color: Math.random() > 0.4 ? '#ff6b2b' : '#ffd13b',
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9,
      });
    }
  }

  update(dt, height) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0 || (p.kind === 'snow' && p.y > height + 10)) {
        this.particles.splice(i, 1);
        continue;
      }
      if (p.kind === 'paper') {
        p.vy += 280 * dt;
        p.rot += p.vrot * dt;
      } else if (p.kind === 'smoke') {
        p.r += 14 * dt;
        p.vx += Math.sin(p.life * 4) * 12 * dt;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  draw(ctx) {
    for (const p of this.particles) {
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.save();
      if (p.kind === 'snow') {
        ctx.fillStyle = `rgba(255,255,255,${alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'paper') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 1;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
      } else if (p.kind === 'smoke') {
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'flame') {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * alpha, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

export function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke = '#0b0e17', lw = 3) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lw > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

export function drawOfficeBackground(ctx, w, h, t, opts = {}) {
  const { smokeOverlay = 0, fireGlow = 0, darkLights = false } = opts;

  // Wall
  const wallGrad = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  wallGrad.addColorStop(0, darkLights ? '#1c2233' : '#d8e0ef');
  wallGrad.addColorStop(1, darkLights ? '#283148' : '#c0cbe0');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, h * 0.72);

  // Floor
  ctx.fillStyle = darkLights ? '#232738' : '#8d96ab';
  ctx.fillRect(0, h * 0.72, w, h * 0.28);
  ctx.strokeStyle = '#0b0e17';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.lineTo(w, h * 0.72);
  ctx.stroke();

  // Floor tiles perspective lines
  ctx.strokeStyle = 'rgba(11,14,23,0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 10; i++) {
    const bx = (w / 10) * i;
    ctx.beginPath();
    ctx.moveTo(bx, h * 0.72);
    ctx.lineTo(bx + (bx - w / 2) * 0.45, h);
    ctx.stroke();
  }

  // Big winter window
  drawRoundedRect(ctx, 70, 55, 250, 175, 10, '#1c2c4c', '#0b0e17', 4);
  // Snow outside window
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(74, 59, 242, 167, 8);
  ctx.clip();
  ctx.fillStyle = '#20345c';
  ctx.fillRect(74, 59, 242, 167);
  ctx.fillStyle = '#dce8ff';
  ctx.beginPath();
  ctx.arc(130, 235, 70, Math.PI, 0);
  ctx.arc(250, 240, 85, Math.PI, 0);
  ctx.fill();
  // Falling window snowflakes
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 16; i++) {
    const sx = 82 + ((i * 37 + t * 18) % 230);
    const sy = 64 + ((i * 53 + t * 34) % 155);
    ctx.beginPath();
    ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Window crossbars
  ctx.strokeStyle = '#0b0e17';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(195, 55);
  ctx.lineTo(195, 230);
  ctx.moveTo(70, 142);
  ctx.lineTo(320, 142);
  ctx.stroke();

  // Sad Christmas garland across top
  ctx.strokeStyle = '#1b5e3a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 40) {
    const y = 26 + Math.sin(x * 0.03) * 10;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  const bulbColors = ['#ff3b5c', '#ffd13b', '#3ddc84', '#4dabf7'];
  for (let i = 1; i < 23; i++) {
    const bx = i * 42;
    const by = 28 + Math.sin(bx * 0.03) * 10;
    const on = Math.floor(t * 2 + i) % 2 === 0;
    ctx.fillStyle = on ? bulbColors[i % bulbColors.length] : '#4a5268';
    ctx.beginPath();
    ctx.arc(bx, by + 4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0b0e17';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Wall Calendar ("29 DÉC")
  drawRoundedRect(ctx, 370, 72, 92, 98, 8, '#fffdf5', '#0b0e17', 3);
  drawRoundedRect(ctx, 370, 72, 92, 26, 8, '#e63946', '#0b0e17', 3);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 13px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DÉCEMBRE', 416, 90);
  ctx.fillStyle = '#141824';
  ctx.font = 'bold 34px Bangers, cursive';
  ctx.fillText('29', 416, 134);
  ctx.font = '600 11px Fredoka, sans-serif';
  ctx.fillStyle = '#666';
  ctx.fillText('Personne ici', 416, 155);

  // Sad Christmas Tree in corner
  ctx.fillStyle = '#2d6a4f';
  ctx.strokeStyle = '#0b0e17';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(870, 210);
  ctx.lineTo(820, 395);
  ctx.lineTo(920, 395);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  drawRoundedRect(ctx, 858, 395, 24, 30, 3, '#6c4627');
  // Star
  ctx.fillStyle = '#ffd13b';
  ctx.beginPath();
  ctx.arc(870, 205, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Office Desk
  drawRoundedRect(ctx, 210, 330, 330, 24, 6, '#b07d4f');
  drawRoundedRect(ctx, 226, 354, 18, 90, 4, '#6d4c30');
  drawRoundedRect(ctx, 506, 354, 18, 90, 4, '#6d4c30');

  // Old Beige Computer Monitor on desk
  drawRoundedRect(ctx, 315, 250, 105, 72, 8, '#e9e4d4');
  drawRoundedRect(ctx, 325, 260, 85, 52, 4, '#1b3b4b');
  drawRoundedRect(ctx, 356, 322, 24, 10, 2, '#cfc8b4');

  // Fire/overheat glow
  if (fireGlow > 0) {
    const grad = ctx.createRadialGradient(640, 360, 20, 640, 360, 340);
    grad.addColorStop(0, `rgba(255, 100, 30, ${fireGlow * 0.45})`);
    grad.addColorStop(1, 'rgba(255, 40, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  // Stinky smoke overlay
  if (smokeOverlay > 0) {
    ctx.fillStyle = `rgba(115, 140, 82, ${Math.min(0.55, smokeOverlay)})`;
    ctx.fillRect(0, 0, w, h);
  }
}

export function drawShredder(ctx, x, y, t, state = 'idle', overheat = 0) {
  ctx.save();
  let shakeX = 0;
  let shakeY = 0;
  if (state === 'shredding' || state === 'smoking' || state === 'burning') {
    const intensity = state === 'burning' ? 5 : state === 'smoking' ? 3 : 2;
    shakeX = Math.sin(t * 55) * intensity;
    shakeY = Math.cos(t * 48) * (intensity * 0.5);
  }
  ctx.translate(x + shakeX, y + shakeY);

  // Body
  const bodyColor = overheat > 0.75 ? '#e06d6d' : '#4a5568';
  drawRoundedRect(ctx, -45, -75, 90, 120, 10, bodyColor);
  // Bin window
  drawRoundedRect(ctx, -32, -20, 64, 52, 6, '#232936');
  // Shredded paper inside bin
  ctx.fillStyle = '#fffdf2';
  for (let i = 0; i < 7; i++) {
    ctx.fillRect(-26 + i * 8, 8 - (i % 3) * 6, 5, 20);
  }

  // Top head
  drawRoundedRect(ctx, -48, -88, 96, 28, 8, '#2d3748');
  // Paper slot
  drawRoundedRect(ctx, -34, -82, 68, 8, 3, '#0b0e17', '#0b0e17', 0);

  // Status LED
  const ledColor =
    state === 'burning' || overheat > 0.8
      ? Math.sin(t * 15) > 0
        ? '#ff2e54'
        : '#ffd13b'
      : state === 'shredding'
        ? '#ff9f1c'
        : '#3ddc84';
  ctx.fillStyle = ledColor;
  ctx.beginPath();
  ctx.arc(32, -74, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#0b0e17';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Power cord & plug
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(45, 25);
  ctx.quadraticCurveTo(75, 35, 82, 10);
  ctx.stroke();

  ctx.restore();
}

export function drawAgnes(ctx, x, y, t, mood = 'normal', facing = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);

  const bob = Math.sin(t * 4) * 2.5;

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 62, 28, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.strokeStyle = '#0b0e17';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, -14, 24, 11, 34, 4, '#2b3a67');
  drawRoundedRect(ctx, 3, 24, 11, 34, 4, '#2b3a67');

  // Cardigan / Torso
  drawRoundedRect(ctx, -24, -28 + bob, 48, 56, 12, '#9b3b64');
  // Floral / retro buttons
  ctx.fillStyle = '#ffd13b';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, -10 + i * 13 + bob, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head
  ctx.fillStyle = '#f7cbb2';
  ctx.strokeStyle = '#0b0e17';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -52 + bob, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Silver-grey bob hair
  ctx.fillStyle = '#cbd2e1';
  ctx.beginPath();
  ctx.arc(0, -58 + bob, 26, Math.PI * 0.95, Math.PI * 2.05);
  ctx.lineTo(25, -42 + bob);
  ctx.lineTo(18, -46 + bob);
  ctx.lineTo(-18, -46 + bob);
  ctx.lineTo(-25, -42 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Big round glasses
  ctx.strokeStyle = '#1b1f2e';
  ctx.lineWidth = 3;
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.arc(-9, -50 + bob, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(9, -50 + bob, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(-8, -50 + bob, 2.3, 0, Math.PI * 2);
  ctx.arc(10, -50 + bob, 2.3, 0, Math.PI * 2);
  ctx.fill();

  // Mouth based on mood
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (mood === 'panic') {
    ctx.ellipse(0, -37 + bob, 5, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#7f1d1d';
    ctx.fill();
    ctx.stroke();
  } else if (mood === 'smug') {
    ctx.arc(1, -40 + bob, 7, 0.15, Math.PI - 0.15);
    ctx.stroke();
  } else {
    ctx.moveTo(-5, -38 + bob);
    ctx.lineTo(6, -38 + bob);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawChantal(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  const bob = Math.sin(t * 5) * 2;

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 62, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Coat
  drawRoundedRect(ctx, -22, -26 + bob, 44, 58, 12, '#2a9d8f');
  // Scarf
  drawRoundedRect(ctx, -20, -32 + bob, 40, 14, 6, '#e76f51');

  // Head
  ctx.fillStyle = '#f4c2a4';
  ctx.strokeStyle = '#0b0e17';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -52 + bob, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Hair
  ctx.fillStyle = '#6d4c3d';
  ctx.beginPath();
  ctx.arc(0, -58 + bob, 23, Math.PI, 0);
  ctx.fill();
  ctx.stroke();

  // Smile
  ctx.beginPath();
  ctx.arc(0, -47 + bob, 7, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Suitcase
  drawRoundedRect(ctx, 26, 12, 32, 46, 6, '#e9c46a');
  ctx.strokeStyle = '#0b0e17';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(36, 12);
  ctx.lineTo(36, -4);
  ctx.lineTo(48, -4);
  ctx.lineTo(48, 12);
  ctx.stroke();

  ctx.restore();
}
