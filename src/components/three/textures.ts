import type * as THREE_NS from 'three';

/** Draws the cell pattern of a photovoltaic module onto a canvas texture. */
export function makeCellTexture(THREE: typeof THREE_NS) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#dfe6ea';
  g.fillRect(0, 0, c.width, c.height);
  const cols = 10;
  const rows = 6;
  const pad = 6;
  const cw = (c.width - pad * 2) / cols;
  const ch = (c.height - pad * 2) / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const x = pad + k * cw + 1.5;
      const y = pad + r * ch + 1.5;
      const grad = g.createLinearGradient(x, y, x + cw, y + ch);
      grad.addColorStop(0, '#16325c');
      grad.addColorStop(1, '#0b1d3a');
      g.fillStyle = grad;
      g.fillRect(x, y, cw - 3, ch - 3);
      // fine busbars
      g.fillStyle = 'rgba(170, 195, 225, 0.35)';
      g.fillRect(x + (cw - 3) / 3, y, 1, ch - 3);
      g.fillRect(x + ((cw - 3) * 2) / 3, y, 1, ch - 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeGlowTexture(THREE: typeof THREE_NS) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 210, 120, 1)');
  grad.addColorStop(0.25, 'rgba(255, 178, 30, 0.55)');
  grad.addColorStop(1, 'rgba(255, 178, 30, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
