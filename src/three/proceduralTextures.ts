import * as THREE from 'three';
import { MonitorMode } from '../data/studioCatalog';

// Generates a realistic 2x2 twill carbon fiber canvas texture
export function createCarbonTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0d0f14';
  ctx.fillRect(0, 0, size, size);

  const cell = 16;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const shift = ((x / cell + y / cell) % 2) === 0;
      const grad = ctx.createLinearGradient(x, y, x + cell, y + cell);
      if (shift) {
        grad.addColorStop(0, '#1e222d');
        grad.addColorStop(0.5, '#13161f');
        grad.addColorStop(1, '#0b0d12');
      } else {
        grad.addColorStop(0, '#0a0c10');
        grad.addColorStop(0.5, '#191d28');
        grad.addColorStop(1, '#10131b');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x + 0.5, y + 0.5, cell - 1, cell - 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 8);
  tex.anisotropy = 8;
  return tex;
}

// Generates a smoked dark walnut wood texture
export function createWalnutTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1f1612';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 160; i++) {
    const y = (i / 160) * 256;
    const tone = 22 + Math.floor(Math.sin(i * 0.4) * 10 + (i % 7) * 2);
    ctx.strokeStyle = `rgba(${tone + 14}, ${tone + 2}, ${tone - 5}, 0.45)`;
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + Math.sin(i) * 4, 170, y - Math.cos(i) * 4, 256, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

// Generates dark architectural basalt floor tiles
export function createFloorTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0b0d13';
  ctx.fillRect(0, 0, size, size);

  // Subtle concrete noise speckles
  for (let i = 0; i < 3200; i++) {
    const x = (i * 73) % size;
    const y = (i * 137) % size;
    const alpha = (i % 5) * 0.015;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha * 2})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Tile grout lines
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.75)';
  ctx.lineWidth = 3;
  const step = 256;
  for (let p = 0; p <= size; p += step) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  tex.anisotropy = 8;
  return tex;
}

// Generates framed cyberpunk gaming poster artwork
export function createPosterTexture(variant: 0 | 1 | 2, primary: string, secondary: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#070914');
  bg.addColorStop(0.55, '#111428');
  bg.addColorStop(1, '#05060b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 384, 512);

  if (variant === 0) {
    // Cyber Horizon Sun + Grid
    const sunGrad = ctx.createLinearGradient(192, 95, 192, 290);
    sunGrad.addColorStop(0, primary);
    sunGrad.addColorStop(1, secondary);
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(192, 200, 95, 0, Math.PI * 2);
    ctx.fill();

    // Horizon scanlines
    ctx.fillStyle = '#0d1020';
    for (let y = 185; y < 300; y += 14) {
      ctx.fillRect(85, y, 214, 5);
    }

    // Perspective grid
    ctx.strokeStyle = primary;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 1.5;
    for (let i = -6; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(192 + i * 18, 305);
      ctx.lineTo(192 + i * 70, 512);
      ctx.stroke();
    }
    for (let y = 320; y < 512; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(384, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NEON HORIZON', 192, 468);
  } else if (variant === 1) {
    // Mecha Core Schematic
    ctx.strokeStyle = primary;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(192, 230, 115, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = secondary;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.arc(192, 230, 82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Diamond core
    ctx.fillStyle = primary;
    ctx.beginPath();
    ctx.moveTo(192, 160);
    ctx.lineTo(245, 230);
    ctx.lineTo(192, 300);
    ctx.lineTo(139, 230);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TITAN CORE MK-IX', 192, 425);
    ctx.fillStyle = primary;
    ctx.font = '14px monospace';
    ctx.fillText('QUANTUM OVERCLOCK // 240HZ', 192, 455);
  } else {
    // Geometric Cyber Visor Silhouette
    ctx.fillStyle = secondary;
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.moveTo(72, 100);
    ctx.lineTo(312, 100);
    ctx.lineTo(270, 340);
    ctx.lineTo(114, 340);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.strokeStyle = primary;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(85, 190);
    ctx.lineTo(192, 225);
    ctx.lineTo(299, 190);
    ctx.lineTo(278, 238);
    ctx.lineTo(192, 265);
    ctx.lineTo(106, 238);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = primary;
    ctx.font = 'bold 28px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NEXUS PROTOCOL', 192, 420);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px monospace';
    ctx.fillText('SERIES 04 // STUDIO EDITION', 192, 450);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

// Draws dynamic screen content onto a canvas for the 3 curved monitors
export function drawMonitorCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  screenIndex: 0 | 1 | 2,
  mode: MonitorMode,
  primary: string,
  secondary: string,
  time: number,
  poweredOn: boolean
) {
  if (!poweredOn) {
    ctx.fillStyle = '#040508';
    ctx.fillRect(0, 0, width, height);
    return;
  }

  ctx.fillStyle = mode === 'stealth' ? '#050609' : '#060913';
  ctx.fillRect(0, 0, width, height);

  if (mode === 'stealth') {
    ctx.strokeStyle = primary;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, width - 40, height - 40);
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = primary;
    ctx.font = 'bold 24px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(screenIndex === 1 ? 'NEXUS // STANDBY' : `NODE 0${screenIndex + 1}`, width / 2, height / 2);
    ctx.globalAlpha = 1;
    return;
  }

  if (mode === 'matrix') {
    ctx.fillStyle = primary;
    ctx.font = '14px monospace';
    const cols = 28;
    for (let c = 0; c < cols; c++) {
      const x = (c / cols) * width + 6;
      const yOffset = ((time * 120 + c * 47 + screenIndex * 90) % (height + 80)) - 40;
      for (let r = 0; r < 8; r++) {
        ctx.globalAlpha = Math.max(0.08, 1 - r * 0.13);
        const char = String.fromCharCode(0x30a0 + ((c * 13 + r * 7 + Math.floor(time * 4)) % 64));
        ctx.fillText(char, x, yOffset - r * 18);
      }
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(screenIndex === 1 ? 'MATRIX CORE SYNC' : `STREAM 0${screenIndex + 1}`, width / 2, height / 2);
    return;
  }

  if (mode === 'odyssey') {
    const grad = ctx.createRadialGradient(width * 0.5, height * 0.5, 10, width * 0.5, height * 0.5, width * 0.65);
    grad.addColorStop(0, secondary + '55');
    grad.addColorStop(0.5, primary + '22');
    grad.addColorStop(1, '#04060d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Animated orbital rings
    ctx.strokeStyle = primary;
    ctx.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(time * (0.3 * i) + screenIndex);
      ctx.beginPath();
      ctx.ellipse(0, 0, 55 * i, 24 * i, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(screenIndex === 1 ? 'SPACE ODYSSEY // 240 FPS' : 'ORBITAL TELEMETRY', width / 2, height - 28);
    return;
  }

  // Default: 'telemetry' (Rich futuristic gaming HUD)
  // Top HUD bar
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(14, 14, width - 28, 30);
  ctx.fillStyle = primary;
  ctx.fillRect(14, 14, 6, 30);
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(
    screenIndex === 0
      ? 'SYS // GPU 42°C  CPU 48°C'
      : screenIndex === 1
      ? 'NEXUS OS v4.2 // 240HZ QD-OLED LOCKED'
      : 'NET // 1.8ms PING  8K POLLING',
    28,
    34
  );

  if (screenIndex === 1) {
    // Center monitor: Futuristic game arena radar + waveform
    ctx.strokeStyle = primary;
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 58, width - 40, height - 80);

    // Center reticle
    const cx = width / 2;
    const cy = height / 2 + 8;
    ctx.beginPath();
    ctx.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = secondary;
    ctx.beginPath();
    ctx.arc(cx, cy, 34 + Math.sin(time * 3) * 4, 0, Math.PI * 1.4);
    ctx.stroke();

    // Animated telemetry waveform
    ctx.strokeStyle = primary;
    ctx.beginPath();
    for (let x = 35; x < width - 35; x += 8) {
      const y = height - 48 + Math.sin(x * 0.04 + time * 4) * 10;
      if (x === 35) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NEXUS ARENA', cx, cy + 7);
  } else if (screenIndex === 0) {
    // Left monitor: Audio spectrum bars + system diagnostics
    const bars = 18;
    for (let i = 0; i < bars; i++) {
      const h = 30 + Math.abs(Math.sin(time * 4 + i * 0.6)) * 105;
      ctx.fillStyle = i % 2 === 0 ? primary : secondary;
      ctx.fillRect(26 + i * 25, height - 30 - h, 16, h);
    }
  } else {
    // Right monitor: Neural network / tactical map grid
    ctx.strokeStyle = secondary;
    ctx.globalAlpha = 0.45;
    for (let x = 30; x < width - 20; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 60);
      ctx.lineTo(x, height - 25);
      ctx.stroke();
    }
    for (let y = 60; y < height - 20; y += 35) {
      ctx.beginPath();
      ctx.moveTo(30, y);
      ctx.lineTo(width - 30, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // Moving radar sweep dot
    const px = width / 2 + Math.cos(time * 1.4) * 95;
    const py = height / 2 + Math.sin(time * 2.1) * 45;
    ctx.fillStyle = primary;
    ctx.beginPath();
    ctx.arc(px, py, 8, 0, Math.PI * 2);
    ctx.fill();
  }
}
