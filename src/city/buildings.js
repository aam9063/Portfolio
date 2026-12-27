// Un edificio por proyecto. Cada uno cuenta de qué va: parcela de 10 x 10, cámara mirando a las caras +x y +z.
import * as THREE from 'three';
import { C } from './kit.js';

const tree = (k, x, z, s = 1) => k.cyl(0.16 * s, 0.2 * s, 1 * s, C.brown, x, 0.3, z, 8).ball(0.95 * s, C.leaf, x, 0.3 + 1.7 * s, z, 1.15);
const spin = (axis, v) => (g, t) => { g.rotation[axis] = t * v; };

export const plots = {
  'energy-ops-hub': [0, 0], 'radar-de-pliegos': [1, 0], 'nan-auto': [2, 0], 'sonda': [3, 0], 'challenge-banana-candidate': [4, 0],
  'consultor-lcsp': [0, 1], 'factory-kit': [1, 1], 'trafico-cli': [2, 1], 'lector-de-encuestas': [3, 1],
  'ai-coach': [0, 2], 'cycloai': [1, 2], 'claude-wrapped': [2, 2], 'firstshift': [3, 2],
  'abliterated-whatsapp-bot': [0, 3], 'factu-scan': [1, 3], 'shift-rescue': [2, 3], 'hipoteca-cli': [3, 3],
  'dorsal': [0, 4], 'training-track': [1, 4], 'alicante-cli': [2, 4], 'pinza': [3, 4], 'nan-usage': [4, 4],
};

export const buildings = {
  'training-track'(k) {
    const oval = (r, h, color, y) => { k.box(3.4, h, r * 2, color, 0, y, 0); k.cyl(r, r, h, color, -1.7, y, 0, 36).cyl(r, r, h, color, 1.7, y, 0, 36); };
    oval(3.2, 0.5, C.coral, 0.3); oval(2.75, 0.52, C.rose, 0.3); oval(2.6, 0.54, C.coral, 0.3); oval(1.75, 0.58, C.green, 0.3);
    for (let i = 0; i < 4; i++) k.box(8, 0.8 + i * 0.8, 0.6, i % 2 ? C.blue : C.white, 0, 0.3, -3.3 - i * 0.42);
    k.box(0.3, 5, 0.3, C.ink, -4, 0.3, -4.4).box(0.3, 5, 0.3, C.ink, 4, 0.3, -4.4);
    k.sign('TrainingTrack', { w: 8, h: 1.5, y: 4.6, z: -4.4 });
    for (const [o, col] of [[0, C.canary], [2.2, C.white]]) k.sub(0, 0.9, 0, (s) => s.cyl(0.22, 0.28, 0.8, col, 0, 0, 0, 10).ball(0.26, C.brown, 0, 1.05, 0), (g, t) => {
      const u = ((t * 0.09 + o / 6) % 1) * 4, q = Math.floor(u), f = u - q, R = 2.2;
      if (q === 0) g.position.set(-1.7 + 3.4 * f, g.position.y, R); else if (q === 2) g.position.set(1.7 - 3.4 * f, g.position.y, -R);
      else { const a = (q === 1 ? 0 : Math.PI) + f * Math.PI; g.position.set((q === 1 ? 1.7 : -1.7) + Math.sin(a) * R, g.position.y, Math.cos(a) * R); }
    });
  },
  'factu-scan'(k) {
    k.box(7.6, 5, 5.4, C.white, 0, 0.3, -1).windows(7.6, 4, 5.4, 0, 0.8, -1, 5, 2, C.blue);
    k.box(8, 0.5, 5.8, C.coral, 0, 5.3, -1).box(2, 0.6, 0.12, C.coral, 2.2, 6.6, -1).box(0.6, 2, 0.12, C.coral, 2.2, 5.9, -1);
    k.sign('FactuScan', { w: 5, h: 1.1, y: 4.1, z: 1.9, bg: C.coral });
    k.box(4.4, 0.3, 3, C.ink, 0, 0.3, 3.2).box(3.4, 0.16, 2.2, C.white, 0, 0.6, 3.2);
    for (let i = 0; i < 3; i++) k.box(2.4 - i * 0.5, 0.08, 0.2, C.steel, -0.2, 0.75, 2.6 + i * 0.55);
    k.sub(0, 0.95, 3.2, (s) => s.box(0.22, 0.2, 2.8, C.green, 0, 0, 0), (g, t) => { g.position.x = Math.sin(t * 1.6) * 1.9; });
  },
  'cycloai'(k) {
    k.box(8, 3.2, 6, C.green, 0, 0.3, -0.5).windows(8, 2.6, 6, 0, 0.7, -0.5, 5, 1, C.white).box(8.4, 0.4, 6.4, C.ink, 0, 3.5, -0.5);
    k.sign('CycloAI', { w: 5.4, h: 1.4, y: 1.6, z: 2.7 });
    k.box(0.4, 3.4, 0.4, C.ink, 0, 3.9, -1.2).box(0.4, 3.4, 0.4, C.ink, 0, 3.9, 0.2);
    k.sub(0, 7.3, -0.5, (s) => {
      s.ring(3, 0.3, C.ink, 0, 0, 0).ring(2.65, 0.1, C.white, 0, 0, 0).geo(new THREE.CylinderGeometry(0.42, 0.42, 0.7, 20), C.coral, 0, 0, 0, Math.PI / 2);
      for (let i = 0; i < 8; i++) s.geo(new THREE.BoxGeometry(5.4, 0.08, 0.08), C.white, 0, 0, 0, 0, 0, (i * Math.PI) / 8);
    }, spin('z', -1.1));
  },
  'shift-rescue'(k) {
    k.box(8, 3.6, 6, C.cream, 0, 0.3, -1).box(8.4, 0.5, 6.4, C.leaf, 0, 3.9, -1).windows(8, 2.6, 6, 0, 0.3, -1, 4, 1, C.ink);
    for (let i = 0; i < 8; i++) k.box(1, 0.25, 1.6, i % 2 ? C.white : C.leaf, -3.5 + i, 2.9, 2.6);
    for (const x of [-2.6, 0.2, 3]) k.cyl(0.8, 0.8, 0.15, C.white, x, 1.1, 3.9, 20).cyl(0.1, 0.1, 0.9, C.ink, x, 0.3, 3.9, 8);
    k.sub(0, 5.2, -1, (s) => {
      s.box(7, 3.4, 0.9, C.leaf, 0, 0.6, 0).shape([[-2.6, 0], [-0.8, 0], [-2.8, -1.2]], 0.9, C.leaf, 0, 0.7, -0.45);
      s.sign('Shift\nRescue', { w: 5.6, h: 2.6, y: 1, z: 0.5, bg: C.leaf, depth: 0.1 });
    }, (g, t) => { g.position.y = 5.2 + Math.sin(t * 1.8) * 0.18; });
  },
  'challenge-banana-candidate'(k) {
    for (let i = 0; i < 3; i++) k.box(9 - i * 0.6, 0.3, 8 - i * 0.6, C.pale, 0, 0.3 + i * 0.3, 0);
    k.box(6.4, 4, 5, C.white, 0, 1.2, -0.4);
    for (let i = 0; i < 5; i++) k.cyl(0.36, 0.4, 4, C.white, -3 + i * 1.5, 1.2, 2.9, 14);
    for (let i = 0; i < 3; i++) k.cyl(0.36, 0.4, 4, C.white, 3.6, 1.2, 1.2 - i * 1.7, 14);
    k.box(8, 1.3, 7, C.pale, 0, 5.2, 0).sign('Banana Bank', { w: 6.4, h: 1, y: 5.35, z: 3.45 });
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-2.7, 2.2, 0), new THREE.Vector3(0, -1.9, 0), new THREE.Vector3(2.7, 2.2, 0));
    k.sub(0, 7.6, 0, (s) => s.geo(new THREE.TubeGeometry(curve, 24, 0.72, 10), C.canary).ball(0.7, C.canary, -2.7, 2.2, 0).ball(0.7, C.canary, 2.7, 2.2, 0).geo(new THREE.CylinderGeometry(0.2, 0.3, 0.9, 8), C.brown, 3, 2.9, 0, 0, 0, -0.5), (g, t) => { g.rotation.y = t * 0.7; });
  },
  'ai-coach'(k) {
    k.box(8.6, 0.5, 4.2, C.white, 0, 0.3, 2.2).box(7.8, 0.53, 3.4, C.blue, 0, 0.3, 2.2);
    for (let i = 0; i < 2; i++) k.box(7.8, 0.56, 0.1, C.white, 0, 0.3, 1.7 + i * 1.1);
    k.box(4, 7.5, 3.6, C.blue, -1.6, 0.3, -2.4).windows(4, 3, 3.6, -1.6, 0.8, -2.4, 3, 2, C.white).box(4, 2.4, 3.6, C.white, 2.4, 0.3, -2.4);
    k.geo(new THREE.CylinderGeometry(1.7, 1.7, 0.4, 32), C.white, -1.6, 6, -0.5, Math.PI / 2).ring(1.7, 0.2, C.ink, -1.6, 6, -0.3).cyl(0.3, 0.3, 0.8, C.ink, -1.6, 7.8, -2.4, 12).cyl(0.7, 0.7, 0.4, C.coral, -1.6, 8.6, -2.4, 20);
    k.sub(-1.6, 6, -0.15, (s) => s.box(0.16, 1.4, 0.12, C.coral, 0, 0, 0), spin('z', -1.4));
    k.sign('Tri Coach', { w: 4, h: 1.1, x: 2.4, y: 2.8, z: -0.6 });
    k.sub(0, 0.95, 2.2, (s) => s.ball(0.28, C.brown, 0, 0, 0).box(0.9, 0.15, 0.4, C.canary, -0.6, -0.12, 0), (g, t) => { const u = (t * 0.25) % 2; g.position.x = (u < 1 ? u : 2 - u) * 6 - 3; g.rotation.y = u < 1 ? 0 : Math.PI; });
  },
  'firstshift'(k) {
    k.box(7.4, 3.2, 6.4, C.coral, 0, 0.3, -0.4).windows(7.4, 2.6, 6.4, 0, 0.4, -0.4, 4, 1, C.cream).box(7.9, 0.5, 6.9, C.canary, 0, 3.5, -0.4);
    k.sign('FirstShift', { w: 5.6, h: 1.2, y: 2.3, z: 3.1, bg: C.canary, fg: C.ink });
    k.cyl(2.7, 2.5, 0.8, C.brown, 0, 4.2, -0.4).cyl(2.9, 2.9, 0.35, C.green, 0, 5, -0.4).cyl(2.75, 2.75, 0.7, '#7a3b2a', 0, 5.35, -0.4).box(4.5, 0.25, 4.5, C.canary, 0, 6.05, -0.4, 0.5).cyl(2.7, 2.7, 0.35, C.coral, 0, 6.3, -0.4).dome(2.75, '#e39a4f', 0, 6.65, -0.4);
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.5 + (i % 4) * 0.5; k.ball(0.13, C.cream, Math.cos(a) * r, 6.65 + Math.sqrt(7.6 - r * r), -0.4 + Math.sin(a) * r); }
  },
  'hipoteca-cli'(k) {
    k.box(9, 0.2, 9, C.green, 0, 0.3, 0).box(5.6, 3.4, 5, C.white, 0, 0.4, -0.6).windows(5.6, 2.4, 5, 0, 0.9, -0.6, 3, 1, C.blue).roof(6.8, 3, 5.8, C.coral, 0, 3.8, -0.6);
    k.box(0.8, 2, 0.8, C.coral, 1.8, 4.6, -2).box(1.2, 2, 0.15, C.ink, 0, 0.4, 1.95);
    k.sign('hipoteca-cli', { w: 5.4, h: 1.1, y: 0.9, z: 4.4, bg: C.canary, fg: C.ink });
    k.sub(0, 8.7, -0.6, (s) => {
      s.geo(new THREE.CylinderGeometry(1.6, 1.6, 0.4, 36), C.canary, 0, 0, 0, Math.PI / 2);
      for (const z of [0.24, -0.24]) s.ring(1.35, 0.1, C.brown, 0, 0, z).geo(new THREE.TorusGeometry(0.62, 0.13, 8, 24, Math.PI * 1.4), C.brown, 0.1, 0, z, 0, 0, Math.PI * 0.3).box(0.9, 0.14, 0.1, C.brown, -0.35, 0.1, z).box(0.9, 0.14, 0.1, C.brown, -0.35, -0.25, z);
    }, spin('y', 1.2));
    tree(k, -3.8, 2.4, 0.9); tree(k, 3.9, 1.6, 0.8);
  },
  'trafico-cli'(k) {
    k.box(6, 2.4, 6, C.slate, 0, 0.3, 0).windows(6, 1.8, 6, 0, 0.6, 0, 4, 1, C.canary).box(1.8, 6, 1.8, C.steel, 0, 2.7, -0.6);
    k.box(3.6, 8.2, 2.8, C.ink, 0, 6.2, -0.6).box(4, 0.4, 3.2, C.ink, 0, 14.2, -0.6);
    const cols = [C.green, C.canary, C.coral];
    cols.forEach((c, i) => {
      k.geo(new THREE.CylinderGeometry(1.05, 1.05, 0.3, 28), C.night, 0, 7.6 + i * 2.6, 0.85, Math.PI / 2);
      k.geo(new THREE.CylinderGeometry(1.05, 1.05, 0.3, 28), C.night, 1.85, 7.6 + i * 2.6, -0.6, 0, 0, Math.PI / 2);
      k.sub(0, 7.6 + i * 2.6, 0, (s) => s.geo(new THREE.CylinderGeometry(0.9, 0.9, 0.3, 28), c, 0, 0, 0.95, Math.PI / 2).geo(new THREE.CylinderGeometry(0.9, 0.9, 0.3, 28), c, 1.95, 0, -0.6, 0, 0, Math.PI / 2),
        (g, t) => { const p = t % 8; g.visible = [p < 3.6, p >= 3.6 && p < 4.6, p >= 4.6][i]; });
    });
    k.sign('trafico-cli', { w: 5.8, h: 1.3, y: 2.9, z: 2.6 });
  },
  'energy-ops-hub'(k) {
    k.box(6.4, 5, 5, C.canary, 0.8, 0.3, 0.8).windows(6.4, 3.4, 5, 0.8, 0.5, 0.8, 4, 2, C.ink);
    for (let i = 0; i < 3; i++) k.geo(new THREE.BoxGeometry(1.7, 0.15, 3), C.ink, -1 + i * 2, 6, 0.8, 0.5);
    k.sign('Energy Ops Hub', { w: 6, h: 1.1, x: 0.8, y: 4, z: 3.4 });
    k.cyl(0.22, 0.42, 13, C.white, -3.2, 0.3, -3, 14).box(0.8, 0.8, 1.6, C.white, -3.2, 13, -2.8);
    k.sub(-3.2, 13.4, -1.8, (s) => { s.ball(0.5, C.coral, 0, 0, 0); for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3; s.geo(new THREE.BoxGeometry(0.55, 5, 0.12), C.white, -Math.sin(a) * 2.6, Math.cos(a) * 2.6, 0, 0, 0, a); } }, spin('z', -1.5));
  },
  'radar-de-pliegos'(k) {
    k.box(7, 6.4, 6, C.ink, 0, 0.3, 0).windows(7, 5, 6, 0, 0.8, 0, 5, 4, C.sky).box(7.4, 0.4, 6.4, C.white, 0, 6.7, 0).cyl(0.8, 1.4, 2, C.steel, 0, 7.1, 0);
    k.sign('Radar de Pliegos', { w: 6.6, h: 1.2, y: 5.2, z: 3.2, bg: C.coral });
    k.sub(0, 9, 0, (s) => {
      const d = new THREE.SphereGeometry(3.6, 32, 10, 0, Math.PI * 2, 0, 0.95); d.translate(0, -3.6, 0); d.rotateX(Math.PI);
      const inner = d.clone(); inner.scale(0.98, 0.98, 0.98); const idx = inner.index.array; for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; inner.computeVertexNormals();
      s.geo(d, C.white, 0, 0.9, 0, 0.95).geo(inner, C.pale, 0, 1, 0, 0.95).geo(new THREE.CylinderGeometry(0.08, 0.08, 3, 8), C.coral, 0, 1.9, 1.3, 0.95).ball(0.35, C.coral, 0, 2.8, 2.5);
    }, spin('y', 0.6));
  },
  'consultor-lcsp'(k) {
    [[8, C.coral], [7.2, C.ink], [7.7, C.canary], [6.6, C.blue]].forEach(([w, c], i) => {
      const y = 0.3 + i * 1.9, r = [0, 0.08, -0.07, 0.05][i];
      k.box(w, 0.25, 6, c, 0, y, 0, r).box(w, 0.25, 6, c, 0, y + 1.6, 0, r).box(w - 0.5, 1.4, 5.5, C.cream, 0, y + 0.22, 0, r).box(0.3, 1.8, 6, c, -w / 2, y, 0, r);
    });
    k.box(1.3, 1.9, 0.3, C.ink, 0, 0.3, 3); k.sign('Consultor LCSP', { w: 6.4, h: 1.1, y: 2.45, z: 3.25 });
    k.cyl(0.14, 0.14, 3.4, C.ink, 0, 7.9, 0, 10);
    k.sub(0, 11.2, 0, (s) => { s.box(5, 0.2, 0.2, C.ink, 0, 0, 0); for (const x of [-2.4, 2.4]) s.box(0.06, 1.5, 0.06, C.ink, x, -1.5, 0).cyl(0.9, 0.5, 0.35, C.canary, x, -1.8, 0); }, (g, t) => { g.rotation.z = Math.sin(t * 1.1) * 0.13; });
  },
  'nan-auto'(k) {
    k.cyl(3.8, 4.1, 1.4, C.white, 0, 0.3, 0, 40).cyl(1.6, 1.9, 9, C.leaf, 0, 1.7, 0, 32).cyl(3.2, 2, 1.4, C.white, 0, 10.7, 0, 40).cyl(3.2, 3.2, 1, C.ink, 0, 12.1, 0, 40).cyl(3.4, 3.4, 0.4, C.white, 0, 13.1, 0, 40);
    [C.coral, C.canary, C.blue, C.pink, C.ink].forEach((c, i) => { const a = 0.1 + (i - 1) * 0.72; k.box(1.5, 1.5, 1.5, c, Math.sin(a) * 4, 0.3, Math.cos(a) * 4, a); });
    k.sign('NaN Auto', { w: 5, h: 1.5, y: 7.2, z: 2, bg: C.white, fg: '#16663a' });
    k.sub(0, 13.5, 0, (s) => s.box(0.6, 1, 0.6, C.ink, 0, 0, 0).shape([[-2.4, -0.35], [1, -0.35], [1, -1], [2.8, 0], [1, 1], [1, 0.35], [-2.4, 0.35]], 0.4, C.coral, 0, 1.7, -0.2), (g, t) => {
      const n = Math.floor(t / 1.6), f = Math.min(1, (t / 1.6 - n) * 2.5), p = (i) => i * 2.1; g.rotation.y = p(n) + (p(n + 1) - p(n)) * (1 - (1 - f) ** 3);
    });
  },
  'lector-de-encuestas'(k) {
    [[3.6, C.pink], [8.6, C.coral], [6, C.canary], [11, C.ink]].forEach(([h, c], i) => k.box(1.9, h, 4.4, c, -3.15 + i * 2.1, 0.3, -0.9).windows(1.9, h - 0.6, 4.4, -3.15 + i * 2.1, 0.6, -0.9, 2, Math.round(h / 1.2), i === 3 ? C.sky : C.white));
    k.box(9, 1.6, 2.4, C.white, 0, 0.3, 2.9).sign('Ficha Técnica', { w: 7, h: 1.2, y: 0.55, z: 4.2, bg: C.white, fg: C.ink });
    k.sub(-3.15, 5.4, -0.9, (s) => s.geo(new THREE.TorusGeometry(1.3, 0.2, 10, 32), C.ink).geo(new THREE.CylinderGeometry(1.2, 1.2, 0.08, 28), C.sky, 0, 0, 0, Math.PI / 2).geo(new THREE.CylinderGeometry(0.2, 0.2, 1.8, 10), C.ink, 1.5, -1.5, 0, 0, 0, 0.78), (g, t) => { const h = [5.4, 10.6, 8, 13]; const u = (t * 0.45) % 4, i = Math.floor(u), f = Math.min(1, (u - i) * 2), e = f * f * (3 - 2 * f), j = (i + 1) % 4; g.position.x = -3.15 + 2.1 * (i + (j - i) * e); g.position.y = h[i] + (h[j] - h[i]) * e; });
  },
  'nan-usage'(k) {
    k.box(7.4, 2.6, 5.4, C.white, 0, 0.3, 0).windows(7.4, 2, 5.4, 0, 0.6, 0, 5, 1, C.blue);
    const arc = (a, b, c) => k.geo(new THREE.RingGeometry(2.2, 3.5, 24, 1, a, b), c, 0, 3.4, 0.62);
    k.geo(new THREE.CylinderGeometry(3.8, 3.8, 1.2, 40, 1, false, Math.PI / 2, Math.PI), C.ink, 0, 3.4, 0, Math.PI / 2).box(7.6, 0.6, 1.2, C.ink, 0, 2.9, 0);
    arc(0, 1.05, C.coral); arc(1.05, 1.05, C.canary); arc(2.1, 1.05, C.green);
    k.sub(0, 3.5, 0.8, (s) => s.box(0.24, 3, 0.15, C.white, 0, 0, 0).ball(0.4, C.white, 0, 0, 0), (g, t) => { g.rotation.z = 0.2 + Math.sin(t * 0.8) * 0.9 + Math.sin(t * 5) * 0.03; });
    k.sign('NaN Usage', { w: 5.6, h: 1.2, y: 1, z: 2.9 });
  },
  'pinza'(k) {
    k.box(9, 0.2, 9, C.sky, 0, 0.3, 0).box(0.5, 9, 0.5, C.white, -4.2, 0.3, 0).box(0.5, 9, 0.5, C.white, 4.2, 0.3, 0).geo(new THREE.CylinderGeometry(0.08, 0.08, 8.4, 8), C.ink, 0, 8.6, 0, 0, 0, Math.PI / 2);
    [[-2.7, C.coral, C.rose], [0, C.ink, C.sky], [2.7, C.leaf, C.cream]].forEach(([x, c, b], i) => k.sub(x, 8.6, 0, (s) => s.box(0.35, 1, 0.5, C.brown, 0, -0.6, 0).box(2.3, 3, 0.15, C.white, 0, -3.5, 0).box(2, 1.5, 0.2, b, 0, -2.3, 0).box(1, 0.7, 0.25, c, 0.2, -2.3, 0).box(1.6, 0.2, 0.2, c, -0.2, -2.8, 0), (g, t) => { g.rotation.x = Math.sin(t * 1.7 + i) * 0.16; }));
    k.sign('Pinza', { w: 4.6, h: 1.5, y: 0.8, z: 3.6, bg: '#2350c9' });
  },
  'dorsal'(k) {
    k.box(7, 7.4, 3.4, C.ink, 0, 0.3, -2).windows(7, 6.6, 3.4, 0, 0.6, -2, 5, 4, C.canary, 'x');
    k.box(6, 6, 0.2, C.white, 0, 1.2, -0.1); k.sign('26', { w: 4.6, h: 2.9, y: 1.9, z: 0.05, bg: '#ffffff', fg: C.ink, depth: 0.1 });
    k.sign('Dorsal', { w: 5.6, h: 1.4, y: 5.5, z: 0.05, bg: C.coral, depth: 0.1 });
    for (const [x, y] of [[-2.7, 1.5], [2.7, 1.5], [-2.7, 5], [2.7, 5]]) k.ball(0.18, C.coral, x, y, 0.1);
    k.box(0.5, 4.2, 0.5, C.coral, -3.6, 0.3, 3).box(0.5, 4.2, 0.5, C.coral, 3.6, 0.3, 3).box(7.7, 1.1, 0.6, C.coral, 0, 4.2, 3);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) k.box(0.5, 0.42, 0.1, (i + j) % 2 ? C.white : C.ink, -3.25 + i * 0.5, 4.3 + j * 0.42, 3.3);
  },
  'abliterated-whatsapp-bot'(k) {
    k.box(7, 4, 6, C.slate, 0, 0.3, -0.4).windows(7, 2.6, 6, 0, 0.6, -0.4, 4, 1, C.canary).box(7.4, 0.4, 6.4, C.green, 0, 4.3, -0.4);
    k.sign('colega-bot', { w: 5.6, h: 1.2, y: 2.8, z: 2.75, bg: C.green, fg: C.ink });
    k.sub(0, 4.7, -0.4, (s) => { s.cyl(0.8, 0.9, 0.7, C.steel, 0, 0, 0).box(4.4, 3.4, 3.4, C.white, 0, 0.7, 0).box(3.6, 2, 0.15, C.night, 0, 1.5, 1.7).ball(0.35, C.green, -0.9, 2.6, 1.75).ball(0.35, C.green, 0.9, 2.6, 1.75).box(1.4, 0.2, 0.1, C.green, 0, 1.75, 1.8).box(0.5, 1.4, 1.4, C.green, 2.4, 1.7, 0).box(0.5, 1.4, 1.4, C.green, -2.4, 1.7, 0).cyl(0.08, 0.08, 1.2, C.ink, 0, 4.1, 0, 8).ball(0.35, C.coral, 0, 5.4, 0); }, (g, t) => { g.rotation.y = 0.35 + Math.sin(t * 0.9) * 0.55; });
  },
  'claude-wrapped'(k) {
    k.box(7, 6, 7, C.coral, 0, 0.3, 0).box(7.6, 1.6, 7.6, '#ff8463', 0, 6.3, 0).box(1.4, 6.1, 7.2, C.canary, 0, 0.3, 0).box(7.2, 6.1, 1.4, C.canary, 0, 0.3, 0).box(1.4, 1.7, 7.8, C.canary, 0, 6.3, 0).box(7.8, 1.7, 1.4, C.canary, 0, 6.3, 0);
    k.sub(0, 8, 0, (s) => { for (const a of [0.6, -0.6]) s.geo(new THREE.TorusGeometry(1.2, 0.38, 10, 28), C.canary, Math.sign(a) * -1.25, 1, 0, 0, 0, a); s.ball(0.6, C.canary, 0, 0.5, 0); }, (g, t) => { g.rotation.y = 0.78 + Math.sin(t) * 0.3; });
    k.sign('Claude Wrapped', { w: 6.6, h: 1.4, y: 2.6, z: 3.75 }); k.sign('2026', { w: 4.6, h: 1.8, x: 3.75, y: 2.4, side: 'x' });
  },
  'sonda'(k) {
    k.cyl(4, 4.2, 0.8, C.white, 0, 0.3, 0, 44).cyl(2.8, 3.2, 4.6, C.blue, 0, 1.1, 0, 36).cyl(3.1, 3.1, 0.5, C.white, 0, 5.7, 0, 36).cyl(0.6, 1.3, 6, C.white, 0, 6.2, 0, 24).ball(1.3, C.ink, 0, 12.7, 0);
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.78; k.geo(new THREE.CylinderGeometry(0.06, 0.06, 4, 6), C.ink, Math.cos(a) * 1.5, 14.3, Math.sin(a) * 1.5, Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8); }
    k.sign('Sonda', { w: 5, h: 1.8, y: 2.4, z: 3.3 });
    for (let i = 0; i < 3; i++) k.sub(0, 12.7, 0, (s) => s.ring(1, 0.07, C.coral, 0, 0, 0, Math.PI / 2), (g, t) => { const u = (t * 0.4 + i / 3) % 1; g.scale.set(1.4 + u * 3.6, Math.max(0.01, 1.6 * (1 - u)), 1.4 + u * 3.6); g.scale.z = 1.4 + u * 3.6; });
  },
  'alicante-cli'(k) {
    k.box(9, 4.6, 4, C.cream, 0, 0.3, -1.4).windows(5, 3.8, 4, 0, 0.7, -1.4, 5, 2, C.ink, 'z').box(9.2, 0.35, 4.3, C.brown, 0, 4.9, -1.4);
    for (const x of [-3.7, 3.7]) k.box(2.4, 8, 2.6, C.cream, x, 0.3, -0.6).windows(2.4, 7, 2.6, x, 0.7, -0.6, 1, 4, C.ink).box(2.7, 0.4, 2.9, C.brown, x, 8.3, -0.6).cyl(1, 1.1, 1.2, C.cream, x, 8.7, -0.6, 8).dome(1.2, '#2c62c9', x, 9.9, -0.6).cyl(0.06, 0.06, 1.2, C.ink, x, 11, -0.6, 6);
    k.box(2, 2.6, 0.3, C.brown, 0, 0.3, 0.7).sign('alicante-cli', { w: 4.7, h: 1.2, y: 5.4, z: 0.5, bg: '#2c62c9' });
    for (let i = 0; i < 4; i++) k.box(9, 0.12, 0.45, i % 2 ? C.pink : C.ink, 0, 0.3, 1.8 + i * 0.8);
  },
  'factory-kit'(k) {
    k.box(8.4, 3.8, 6.4, C.pink, 0, 0.3, 0.6).windows(8.4, 2.6, 6.4, 0, 0.5, 0.6, 5, 1, C.ink);
    for (let i = 0; i < 3; i++) k.shape([[0, 0], [2.8, 0], [0, 1.9]], 6.4, i % 2 ? C.white : C.pale, -4.2 + i * 2.8, 4.1, -2.6);
    k.sign('factory-kit', { w: 6.4, h: 1.3, y: 2.7, z: 3.95 });
    [-2.8, 0, 2.8].forEach((x, i) => {
      k.cyl(0.6, 0.85, 8.6, C.coral, x, 0.3, -3.5, 20).cyl(0.68, 0.72, 0.9, C.white, x, 7.2, -3.5, 20);
      for (let j = 0; j < 3; j++) k.sub(x, 9, -3.5, (s) => s.ball(0.8, C.white, 0, 0, 0), (g, t) => { const u = (t * 0.22 + j / 3 + i * 0.13) % 1; g.position.set(x + u * 1.6, 9 + u * 5, -3.5); g.scale.setScalar(Math.sin(u * Math.PI) * 1.15 + 0.01); });
    });
  },
};

// Las tres parcelas libres, junto a las vías, son un parque: ninguna es un proyecto.
const base = (k) => k.box(10, 0.3, 10, C.pale).box(9, 0.1, 9, C.green, 0, 0.3, 0);
function plaza(k) {
  base(k).box(9, 0.12, 1.5, C.cream, 0, 0.3, 0).box(1.5, 0.13, 9, C.cream, 0, 0.3, 0);
  k.cyl(2.5, 2.6, 0.8, C.white, 0, 0.3, 0, 40).cyl(2.1, 2.1, 0.06, C.blue, 0, 1.1, 0, 40).cyl(0.3, 0.4, 1.9, C.white, 0, 1.1, 0, 16).cyl(1.1, 0.5, 0.4, C.white, 0, 2.7, 0, 28).cyl(0.9, 0.9, 0.06, C.blue, 0, 3.1, 0, 28);
  for (const [x, z] of [[-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]]) tree(k, x, z, 1.15);
  for (const [x, z] of [[-3.4, 1.4], [3.4, -1.4]]) k.box(1.8, 0.2, 0.6, C.brown, x, 0.8, z).box(0.2, 0.4, 0.5, C.ink, x - 0.6, 0.4, z).box(0.2, 0.4, 0.5, C.ink, x + 0.6, 0.4, z);
  for (let i = 0; i < 8; i++) k.sub(0, 3.2, 0, (s) => s.ball(0.17, C.sky, 0, 0, 0), (g, t) => { const u = (t * 0.7 + i / 8) % 1, a = i * 2.4; g.position.set(Math.cos(a) * u * 1.7, 3.2 + 3.4 * u - 5 * u * u, Math.sin(a) * u * 1.7); });
}
function cancha(k) {
  base(k).box(6, 0.12, 8, C.coral, 0, 0.3, 0);
  const line = (w, d, x, z) => k.box(w, 0.15, d, C.white, x, 0.3, z);
  line(5.4, 0.14, 0, -3.7); line(5.4, 0.14, 0, 3.7); line(0.14, 7.5, -2.7, 0); line(0.14, 7.5, 2.7, 0); line(5.4, 0.14, 0, 0);
  for (const e of [-1, 1]) {
    line(2.2, 0.14, 0, e * 2); line(0.14, 1.7, -1.1, e * 2.85); line(0.14, 1.7, 1.1, e * 2.85);
    k.cyl(0.12, 0.12, 3, C.ink, 0, 0.3, e * 4.1, 8).box(1.7, 1.1, 0.12, C.white, 0, 2.7, e * 3.9).geo(new THREE.TorusGeometry(0.34, 0.06, 6, 20), C.canary, 0, 2.9, e * 3.45, Math.PI / 2);
  }
  tree(k, -3.9, -3.6); tree(k, 3.9, 3.4, 1.1); tree(k, 3.9, -1, 0.9); tree(k, -3.9, 1.8, 0.9);
  k.sub(0, 0.75, 0, (s) => s.ball(0.32, C.canary, 0, 0, 0), (g, t) => { const u = (t * 0.32) % 2, v = u < 1 ? u : 2 - u; g.position.set(Math.sin(t * 0.6) * 1.2, 0.75 + Math.abs(Math.sin(u * Math.PI * 3)) * 1.3, -2.6 + v * 5.2); });
}
function jardin(k) {
  base(k).box(1.4, 0.12, 9, C.cream, -1.6, 0.3, 0);
  k.cyl(2, 2.1, 0.14, C.white, 1.9, 0.3, 1.7, 36).cyl(1.75, 1.75, 0.17, C.blue, 1.9, 0.3, 1.7, 36);
  for (const [x, z, e] of [[-3.7, -3.4, 1.3], [-3.6, 0, 1], [-3.7, 3.3, 1.2], [0.6, -3.7, 1], [3.7, -3.5, 1.3], [3.8, -0.7, 0.9]]) tree(k, x, z, e);
  k.cyl(0.9, 0.9, 0.12, C.white, 1.7, 1.1, -2, 24).cyl(0.1, 0.1, 2.6, C.ink, 1.7, 0.4, -2, 8).geo(new THREE.ConeGeometry(1.6, 0.9, 8), C.coral, 1.7, 3.2, -2);
  for (const x of [0.5, 2.9]) k.cyl(0.3, 0.3, 0.5, C.ink, x, 0.4, -2, 12);
  k.sub(1.9, 0.62, 1.7, (s) => s.ball(0.3, C.white, 0, 0, 0, 0.7).ball(0.16, C.white, 0.28, 0.3, 0).box(0.16, 0.07, 0.09, C.coral, 0.46, 0.28, 0), (g, t) => { const a = t * 0.35; g.position.set(1.9 + Math.cos(a), 0.6, 1.7 + Math.sin(a)); g.rotation.y = -a - Math.PI / 2; });
}
export const parks = [[cancha, [4, 1]], [plaza, [4, 2]], [jardin, [4, 3]]];
