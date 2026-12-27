// From github.com/aam9063/mi-2026, with buildings that settle without a bounce.
import * as THREE from 'three';
import { C, Kit, mat } from './kit.js';
import { buildings, plots, parks } from './buildings.js';

const PITCH = 14, HALF = 2 * PITCH + 7, STRIP = 7.6, SEA = 7, CENTER = new THREE.Vector3(6, 0, 6);
const at = (id) => { const [i, j] = plots[id]; return [(i - 2) * PITCH, (j - 2) * PITCH]; };
const rise = (x) => 1 - (1 - x) ** 3; // slows down as it reaches full height

export function createCity(canvas, projects, { still = false, onHover, onPick, onFrame }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400);
  scene.add(new THREE.HemisphereLight('#ffffff', '#a9b8f0', 2.1));
  const sun = new THREE.DirectionalLight('#fff3d6', 2.3); sun.position.set(24, 62, 46); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06;
  Object.assign(sun.shadow.camera, { left: -66, right: 66, top: 66, bottom: -66, near: 1, far: 170 }); scene.add(sun);

  const loops = [];
  const world = new Kit();
  // Suelo, calles, paseo y mar
  // Base cuadrada: paseo y vías miden lo mismo, y el mar rodea por igual los dos frentes.
  world.box(HALF * 2 + STRIP, 3, HALF * 2, C.green, STRIP / 2, -3, 0).box(HALF * 2 + STRIP, 3.25, STRIP, C.cream, STRIP / 2, -3, HALF + STRIP / 2);
  for (let i = -1.5; i <= 1.5; i++) {
    world.box(4, 0.08, HALF * 2, C.slate, i * PITCH, 0, 0).box(HALF * 2, 0.085, 4, C.slate, 0, 0, i * PITCH);
    for (let s = -5; s <= 5; s++) if (Math.abs(((s * 6.4) / PITCH + 1.5) % 1) > 0.17 && Math.abs(((s * 6.4) / PITCH + 1.5) % 1) < 0.83) world.box(0.18, 0.1, 1.8, C.white, i * PITCH, 0, s * 6.4).box(1.8, 0.1, 0.18, C.white, s * 6.4, 0, i * PITCH);
  }
  world.box(4, 0.08, HALF * 2, C.steel, HALF + 3, 0, 0);
  for (let s = 0; s < 44; s++) world.box(2.6, 0.14, 0.5, C.brown, HALF + 3, 0, -HALF + 0.9 + s * 1.6);
  for (const x of [-0.8, 0.8]) world.box(0.18, 0.3, HALF * 2, C.ink, HALF + 3 + x, 0, 0);
  // Las olas del paseo, como guiño a la Explanada
  const L = HALF * 2 + STRIP;
  for (let r = 0; r < 4; r++) {
    const top = [], bot = [];
    for (let i = 0; i <= 150; i++) { const x = -L / 2 + (i / 150) * L, y = Math.sin((x / 5) * Math.PI) * 0.55; top.push([x, y + 0.42]); bot.unshift([x, y - 0.42]); }
    const s = new THREE.Shape([...top, ...bot].map(([a, b]) => new THREE.Vector2(a, b)));
    world.geo(new THREE.ShapeGeometry(s), [C.ink, C.pink, C.ink, C.coral][r], STRIP / 2, 0.3, HALF + 1.15 + r * 1.55, -Math.PI / 2);
  }
  for (let i = 0; i < 9; i++) {
    const x = -HALF + 3 + i * 8.4, z = HALF + 6.7;
    world.cyl(0.18, 0.28, 4.4, C.brown, x, 0.2, z, 8);
    for (let a = 0; a < 7; a++) { const g = new THREE.ConeGeometry(0.42, 2.7, 5); g.scale(1, 1, 0.3); g.rotateZ(-1.9); g.translate(1.2, 0, 0); g.rotateY((a * Math.PI * 2) / 7); world.geo(g, C.leaf, x, 4.6, z); }
  }
  for (let i = 0; i < 26; i++) { const e = i % 2 ? -HALF + 0.6 : -HALF - 0.1 + 0.9; const u = -HALF + 2 + i * 2.7; if (i % 5 !== 2) (i % 2 ? world.cyl(0.14, 0.18, 1, C.brown, e, 0, u, 6).ball(0.9, C.leaf, e, 1.6, u, 1.2) : world.cyl(0.14, 0.18, 1, C.brown, u, 0, e, 6).ball(0.9, C.leaf, u, 1.6, e, 1.2)); }
  for (let i = 0; i < 8; i++) world.cyl(0.14, 0.18, 1, C.brown, HALF + 6.5, 0, -HALF + 4 + i * 8.8, 6).ball(0.9, C.leaf, HALF + 6.5, 1.6, -HALF + 4 + i * 8.8, 1.2);
  world.finish(); world.group.children[0].castShadow = true; scene.add(world.group);
  const seaMat = new THREE.MeshLambertMaterial({ color: '#4c9ff2' });
  const side = HALF * 2 + STRIP + SEA;
  const sea = new THREE.Mesh(new THREE.BoxGeometry(side, 1.4, side), seaMat); sea.position.set((STRIP + SEA) / 2, -1.9, (STRIP + SEA) / 2); sea.receiveShadow = true; scene.add(sea);

  const extra = (x, y, z, build, tick) => { const k = new Kit(); build(k); k.finish(); k.group.position.set(x, y, z); scene.add(k.group); if (tick) loops.push((t) => tick(k.group, t)); loops.push(...k.ticks); return k.group; };
  for (const [x, z, c, p] of [[-22, HALF + 11.4, C.coral, 0], [16, HALF + 11.6, C.canary, 2], [HALF + 11.4, -20, C.pink, 4], [HALF + 11.6, 14, C.white, 1]])
    extra(x, -1.2, z, (k) => k.shape([[-2.2, 1], [2.6, 1], [1.8, 0], [-1.8, 0]], 1.5, C.white, 0, 0, -0.75).cyl(0.08, 0.08, 4.6, C.ink, 0, 1, 0, 6).shape([[0.2, 0], [2, 0], [0.2, 3.6]], 0.08, c, 0, 1.5, 0).shape([[-0.2, 0], [-1.6, 0], [-0.2, 2.8]], 0.08, C.white, 0, 1.5, 0), (g, t) => { g.position.y = -1.2 + Math.sin(t * 1.3 + p) * 0.18; g.rotation.z = Math.sin(t + p) * 0.06; if (z > HALF) g.position.x = x + Math.sin(t * 0.12 + p) * 4; else g.position.z = z + Math.sin(t * 0.12 + p) * 4; });
  const colors = [C.coral, C.white, C.canary, C.pink, C.blue, C.white, C.coral, C.green];
  colors.forEach((c, i) => {
    const lane = [-1.5, -0.5, 0.5, 1.5][i % 4] * PITCH, dir = i < 4 ? 1 : -1, alongX = i % 2 === 0;
    extra(0, 0.1, 0, (k) => k.box(2.2, 0.6, 1.1, c, 0, 0.25, 0).box(1.2, 0.5, 0.95, C.night, -0.1, 0.85, 0).box(1, 0.1, 0.9, c, -0.1, 1.33, 0).box(0.4, 0.4, 1.2, C.night, 0.7, 0.05, 0).box(0.4, 0.4, 1.2, C.night, -0.7, 0.05, 0), (g, t) => {
      const u = ((t * (3.4 + (i % 3)) + i * 23) % (HALF * 2)) - HALF, p = u * dir;
      if (alongX) { g.position.set(p, 0.1, lane + dir); g.rotation.y = dir > 0 ? 0 : Math.PI; } else { g.position.set(lane - dir, 0.1, p); g.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2; }
    });
  });
  const train = extra(HALF + 3, 0.3, 0, (k) => { for (let i = 0; i < 4; i++) k.box(2, 2, 5.6, C.white, 0, 0.3, i * 6 - 9).box(2.06, 0.6, 4.8, C.ink, 0, 1.3, i * 6 - 9).box(2.06, 0.3, 5.6, C.pink, 0, 0.6, i * 6 - 9); }, (g, t) => {
    const u = (t * 0.075) % 1, m = HALF - 12.2; const e = u < 0.4 ? 1 - (1 - u / 0.4) ** 2 : u > 0.6 ? 1 + ((u - 0.6) / 0.4) ** 2 : 1; g.position.z = -m + e * m; g.visible = true;
    const edge = Math.min(u, 1 - u) * 14; g.scale.setScalar(Math.max(0.001, Math.min(1, edge)));
  });
  extra(-12, 24, -20, (k) => { k.ball(3.4, C.coral, 0, 0, 0, 1.12); for (let i = 0; i < 6; i++) k.geo(new THREE.TorusGeometry(3.42, 0.16, 6, 40), C.canary, 0, 0, 0, 0, (i * Math.PI) / 6); k.cyl(1.4, 0.7, 1.2, C.canary, 0, -4.5, 0).box(1.5, 1.1, 1.5, C.brown, 0, -6.6, 0); for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) k.box(0.07, 1.4, 0.07, C.ink, a * 0.65, -5.6, b * 0.65); }, (g, t) => { g.position.set(-14 + Math.sin(t * 0.09) * 9, 25 + Math.sin(t * 0.5) * 0.8, -24 + Math.cos(t * 0.07) * 5); });

  for (const [build, [i, j]] of parks) extra((i - 2) * PITCH, 0, (j - 2) * PITCH, build);
  const items = projects.map((p) => {
    const [x, z] = at(p.id), k = new Kit();
    k.box(10, 0.3, 10, C.pale); buildings[p.id](k); k.finish(); k.group.position.set(x, 0, z); scene.add(k.group);
    const b = new THREE.Box3().setFromObject(k.group);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(10, b.max.y, 10)); hit.position.set(x, b.max.y / 2, z); hit.updateMatrixWorld(); hit.userData.id = p.id;
    return { ...p, k, hit, x, z, top: b.max.y, grown: 0, lift: 0 };
  });
  const byId = Object.fromEntries(items.map((i) => [i.id, i]));

  // Cámara
  const target = CENTER.clone(), goal = CENTER.clone(); let zoom = 1, zoomGoal = 1, az = Math.PI / 4, azGoal = Math.PI / 4;
  let W = 1, H = 1, view = 100, shiftX = 0, shiftY = 0, sX = 0, sY = 0;
  const right = () => new THREE.Vector3(Math.cos(az), 0, -Math.sin(az)), fwd = () => new THREE.Vector3(-Math.sin(az), 0, -Math.cos(az));
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
    const a = W / H; view = innerWidth < 760 ? Math.max(86, 104 / a) : Math.max(99, (a < 1 ? 104 : 138) / a); if (selected) frameOn(byId[selected]); dirty = true;
  }
  const frameOn = (i) => { goal.set(i.x, i.top * 0.42, i.z); zoomGoal = view / Math.max(W / H < 1.3 ? 25 : 22, i.top * 1.9 + 8); };
  function place() {
    const v = view / zoom, d = new THREE.Vector3(Math.sin(az), 0.78, Math.cos(az)).normalize().multiplyScalar(160);
    cam.left = (-v * W) / H / 2; cam.right = -cam.left; cam.top = v / 2; cam.bottom = -v / 2;
    cam.left -= (sX * v) / H; cam.right -= (sX * v) / H; cam.top -= (sY * v) / H; cam.bottom -= (sY * v) / H;
    cam.position.copy(target).add(d); cam.lookAt(target); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  function pick(e) {
    const r = canvas.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(v2, cam); return ray.intersectObjects(items.filter((i) => i.grown > 0.6).map((i) => i.hit))[0]?.object.userData.id ?? null;
  }
  let hover = null, down = null; const pts = new Map(); let pinch = 0;
  const setHover = (id) => { if (id === hover) return; hover = id; canvas.style.cursor = id ? 'pointer' : 'grab'; onHover?.(id && byId[id]); dirty = true; };
  canvas.addEventListener('pointerdown', (e) => { pts.set(e.pointerId, e); down = { x: e.clientX, y: e.clientY, moved: false }; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); down.moved = true; } });
  canvas.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return setHover(pick(e));
    const last = pts.get(e.pointerId); pts.set(e.pointerId, e);
    if (pts.size === 2) { const [a, b] = [...pts.values()], n = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); api.zoom(n / (pinch || n)); pinch = n; return; }
    if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) return;
    down.moved = true; canvas.setPointerCapture(e.pointerId); setHover(null);
    const s = view / zoom / H; goal.addScaledVector(right(), -(e.clientX - last.clientX) * s).addScaledVector(fwd(), (e.clientY - last.clientY) * s * 1.6);
    goal.x = THREE.MathUtils.clamp(goal.x, -40, 40); goal.z = THREE.MathUtils.clamp(goal.z, -40, 44); target.copy(goal); dirty = true;
  });
  const up = (e) => { const click = pts.has(e.pointerId) && down && !down.moved && e.type === 'pointerup'; pts.delete(e.pointerId); if (click) { const id = pick(e); if (id) onPick(id); else onPick(null); } };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => { setHover(null); });
  canvas.addEventListener('wheel', (e) => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); api.zoom(Math.exp(-e.deltaY * 0.01)); } }, { passive: false });

  let dirty = true, selected = null, day = 0, last = 0, clock = 0, seen = true;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; dirty = true; }).observe(canvas);
  const damp = (a, b, k, dt) => a + (b - a) * (still ? 1 : 1 - Math.exp(-k * dt));
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!seen) return;
    onFrame?.(dt); if (still && !dirty) return; if (!still) clock += dt;
    const t = still ? 2.2 : clock;
    for (const l of loops) l(t);
    for (const i of items) {
      const want = day >= i.at ? 1 : 0; i.grown = still ? want : want ? Math.min(1, i.grown + dt / 0.85) : Math.max(0, i.grown - dt / 0.3);
      const g = i.k.group; g.visible = i.grown > 0; if (!g.visible) continue;
      const e = i.grown < 1 ? Math.max(0.001, rise(i.grown)) : 1; i.lift = damp(i.lift, hover === i.id || selected === i.id ? 1 : 0, 12, dt);
      const w = Math.min(1, i.grown * 2.4); g.scale.set(w * (1 + i.lift * 0.04), e * (1 + i.lift * 0.04), w * (1 + i.lift * 0.04)); g.position.y = i.lift * 0.5;
      for (const f of i.k.ticks) f(t, dt);
    }
    target.x = damp(target.x, goal.x, 5, dt); target.z = damp(target.z, goal.z, 5, dt); target.y = damp(target.y, goal.y, 5, dt);
    zoom = damp(zoom, zoomGoal, 5, dt); az = damp(az, azGoal, 2.2, dt); sX = damp(sX, shiftX, 5, dt); sY = damp(sY, shiftY, 5, dt);
    place(); renderer.render(scene, cam); dirty = false;
  }
  const api = {
    setDay(d) { day = d; dirty = true; },
    zoom(f) { zoomGoal = THREE.MathUtils.clamp(zoomGoal * f, 0.8, 5); dirty = true; },
    offset(x, y) { shiftX = x; shiftY = y; dirty = true; },
    swing(a) { az = Math.PI / 4 + a; dirty = true; },
    focus(id) { selected = id; const i = byId[id]; if (i) frameOn(i); dirty = true; },
    home() { selected = null; goal.copy(CENTER); zoomGoal = 1; dirty = true; },
    project(i) { const v = new THREE.Vector3(i.x, i.top + 1.2, i.z).project(cam); return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H]; },
    info: () => renderer.info.render,
  };
  new ResizeObserver(resize).observe(canvas); resize(); place(); requestAnimationFrame(frame);
  return api;
}
