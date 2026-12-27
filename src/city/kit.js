import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const C = {
  white: '#ffffff', ink: '#1b2590', blue: '#6db4ff', sky: '#a9d3ff', pink: '#ff9db6', rose: '#ffc4d2',
  canary: '#ffdc5e', cream: '#fff3cf', green: '#79cf74', leaf: '#4fae62', coral: '#ff6846', slate: '#5f6fc4',
  pale: '#dfe9fb', brown: '#b9794a', steel: '#9fb0dd', night: '#111a63',
};
export const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
export const glow = new THREE.MeshBasicMaterial({ vertexColors: true });

// Acumula piezas de colores y las funde en una sola malla.
export class Kit {
  constructor() { this.parts = []; this.group = new THREE.Group(); this.ticks = []; }
  geo(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    g = g.index ? g.toNonIndexed() : g;
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(a, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    this.parts.push(g);
    return this;
  }
  // Las cajas y cilindros se apoyan en la altura y.
  box(w, h, d, color, x = 0, y = 0, z = 0, ry = 0) { return this.geo(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, 0, ry); }
  cyl(rt, rb, h, color, x = 0, y = 0, z = 0, seg = 28) { return this.geo(new THREE.CylinderGeometry(rt, rb, h, seg), color, x, y + h / 2, z); }
  ball(r, color, x, y, z, sy = 1) { const g = new THREE.SphereGeometry(r, 24, 16); g.scale(1, sy, 1); return this.geo(g, color, x, y, z); }
  dome(r, color, x, y, z) { return this.geo(new THREE.SphereGeometry(r, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), color, x, y, z); }
  ring(r, t, color, x, y, z, rx = 0, ry = 0) { return this.geo(new THREE.TorusGeometry(r, t, 10, 40), color, x, y, z, rx, ry); }
  roof(w, h, d, color, x, y, z, ry = 0) {
    const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2);
    return this.geo(g, color, x, y, z, 0, ry);
  }
  shape(pts, depth, color, x, y, z, ry = 0) {
    const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false });
    return this.geo(g, color, x, y, z, 0, ry);
  }
  // Ventanas en las dos caras visibles de un bloque w x h x d centrado en x, z.
  windows(w, h, d, x, y, z, cols, rows, color = C.ink, sides = 'zx') {
    for (const s of sides) {
      const L = s === 'z' ? w : d, cw = L / cols, rh = h / rows;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const a = -L / 2 + cw * (i + 0.5), b = y + rh * (j + 0.5) - rh * 0.28;
        s === 'z' ? this.box(cw * 0.56, rh * 0.56, 0.1, color, x + a, b, z + d / 2) : this.box(0.1, rh * 0.56, cw * 0.56, color, x + w / 2, b, z + a);
      }
    }
    return this;
  }
  sub(x, y, z, build, tick) {
    const k = new Kit(); build(k); k.finish(); k.group.position.set(x, y, z);
    this.group.add(k.group); this.ticks.push(...k.ticks);
    if (tick) this.ticks.push((t, dt) => tick(k.group, t, dt));
    return k.group;
  }
  sign(text, { w = 7, h = 1.6, x = 0, y = 0, z = 0, side = 'z', bg = C.ink, fg = '#ffffff', depth = 0.3 } = {}) {
    const cv = document.createElement('canvas'), k = 512 / w; cv.width = 512; cv.height = Math.round(h * k);
    const g = cv.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
    const lines = text.split('\n'); let size = (cv.height / lines.length) * 0.86;
    const font = () => (g.font = `800 ${size}px "Anek Latin"`);
    font(); const max = Math.max(...lines.map((l) => g.measureText(l).width)); if (max > 460) size *= 460 / max; font();
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    lines.forEach((l, i) => g.fillText(l, 256, (cv.height / 2) + (i - (lines.length - 1) / 2) * size * 0.95 + size * 0.07));
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
    if (side === 'z') { this.box(w + 0.3, h + 0.3, depth, bg, x, y - 0.15, z); m.position.set(x, y + h / 2, z + depth / 2 + 0.03); }
    else { this.box(depth, h + 0.3, w + 0.3, bg, x, y - 0.15, z); m.rotation.y = Math.PI / 2; m.position.set(x + depth / 2 + 0.03, y + h / 2, z); }
    this.group.add(m); return this;
  }
  finish() {
    if (this.parts.length) {
      const m = new THREE.Mesh(mergeGeometries(this.parts), mat); m.castShadow = m.receiveShadow = true; this.group.add(m); this.parts = [];
    }
    return this;
  }
}
