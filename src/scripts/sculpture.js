// Hero sculpture: the three pieces of the mark (plan, build, run) slide into alignment once the intro ends.
import {
  Color, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, Scene, Shape, SpotLight, Vector2, WebGLRenderer,
} from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

const DEPTH = 17.6;
const BEVEL = 0.48;
const FRAME = 78;
const FOV = 21;
const TRAVEL_MS = 1250;
const STAGGER_MS = 145;
const DURATION = TRAVEL_MS + 2 * STAGGER_MS;
const MAX_DPR = 2;

function profiles() {
  // SVG coordinates about (32, 32), with Y turned up.
  return [
    new Shape().moveTo(-12, 28).lineTo(-12, -28)
      .quadraticCurveTo(-28, -24, -28, -8).lineTo(-28, 8)
      .quadraticCurveTo(-28, 24, -12, 28),
    new Shape().moveTo(-8, 28).lineTo(8, 4).lineTo(8, -28).lineTo(-8, -4),
    new Shape().moveTo(12, 28).quadraticCurveTo(28, 24, 28, 8)
      .lineTo(28, -8).quadraticCurveTo(28, -24, 12, -28),
  ];
}

function billet(shape, isRun) {
  const core = DEPTH - 2 * BEVEL;
  const geometry = new ExtrudeGeometry(shape, {
    depth: core, steps: 2, curveSegments: 36, bevelSegments: 6,
    bevelThickness: BEVEL, bevelSize: BEVEL, bevelOffset: -BEVEL,
  });
  geometry.translate(0, 0, -core / 2);
  const { position } = geometry.attributes;
  const shoulder = core / 2;
  // Move the intermediate ring next to the back bevel for a narrow rim.
  for (let i = 0; i < position.count; i++) {
    if (Math.abs(position.getZ(i)) < 0.001) position.setZ(i, -shoulder + 0.55);
  }
  toCreasedNormals(geometry, Math.PI / 7);

  // Batch caps, front bevel, dark walls and the outer rear lip separately.
  const batches = [[], [], [], []];
  const capCount = geometry.groups[0].count;
  for (let i = 0; i < position.count; i += 3) {
    const z = (position.getZ(i) + position.getZ(i + 1) + position.getZ(i + 2)) / 3;
    const rim = isRun && z < -shoulder + 0.5 && position.getX(i) > 12.01;
    const batch = i < capCount ? 0 : z > shoulder ? 1 : rim ? 3 : 2;
    batches[batch].push(i, i + 1, i + 2);
  }
  geometry.clearGroups();
  const indices = [];
  batches.forEach((batch, index) => {
    if (batch.length) geometry.addGroup(indices.length, batch.length, index);
    indices.push(...batch);
  });
  geometry.setIndex(indices);
  return geometry;
}

function studio(renderer) {
  const room = new Scene();
  room.background = new Color(0x090b10);
  const plane = new PlaneGeometry();
  function card(x, y, z, width, height, tint, power) {
    const color = new Color(tint).multiplyScalar(power);
    const panel = new Mesh(plane, new MeshBasicMaterial({ color }));
    panel.position.set(x, y, z);
    panel.scale.set(width, height, 1);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  }
  card(-9, 9, 1, 4, 19, 0xfffcf5, 3.6);
  card(0, 10, -3, 24, 3, 0xffffff, 4.5);
  card(10, 1, 1, 2, 21, 0xe7efff, 2.5);
  card(0, -10, -1, 20, 2, 0xdfe8f4, 1.3);
  card(4, -1, -10, 5, 18, 0xffffff, 1.6);

  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(room);
  generator.dispose();
  plane.dispose();
  room.children.forEach(panel => panel.material.dispose());
  return target;
}

function assemble(scene, envMap) {
  const mark = new Group();
  const face = new MeshStandardMaterial({
    envMap, color: 0xede8dc, metalness: 0.12, roughness: 0.55, envMapIntensity: 0.16,
  });
  const cut = new MeshStandardMaterial({
    envMap, color: 0xf4efe4, metalness: 0.9, roughness: 0.28, envMapIntensity: 0.68,
  });
  const wall = new MeshStandardMaterial({
    envMap, color: 0x191c20, metalness: 0.78, roughness: 0.48, envMapIntensity: 0.3,
  });
  const rim = new MeshStandardMaterial({
    envMap, color: 0x7cc4a4, metalness: 0.86, roughness: 0.31, envMapIntensity: 0.9,
    emissive: 0x3f7a62,
  });
  profiles().forEach((shape, index) => {
    const piece = new Mesh(billet(shape, index === 2), [face, cut, wall, rim]);
    piece.castShadow = piece.receiveShadow = true;
    mark.add(piece);
  });

  // Keep the grazing angle across both slots as the mark turns.
  const key = new SpotLight(0xfffaf2, 42000, 0, Math.PI / 6, 0.3, 2);
  key.position.set(-81, 52, 50);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 40;
  key.shadow.camera.far = 190;
  key.shadow.normalBias = 0.035;
  key.shadow.bias = -0.00004;
  key.shadow.radius = 2.2;
  mark.add(key, key.target);
  scene.add(mark);
  return mark;
}

function ease(t) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * u * (10 + u * (6 * u - 15));
}

function pose(mark, elapsed, pointer) {
  const remaining = 1 - ease(elapsed / DURATION);
  mark.rotation.set(
    0.16 + 0.08 * remaining + pointer.y * 0.045,
    -0.26 - 0.15 * remaining + pointer.x * 0.055, 0,
  );
  const [plan, build, run] = mark.children;
  const a = 1 - ease(elapsed / TRAVEL_MS);
  const b = 1 - ease((elapsed - STAGGER_MS) / TRAVEL_MS);
  const c = 1 - ease((elapsed - 2 * STAGGER_MS) / TRAVEL_MS);
  plan.position.set(0, 5 * a, 3 + 8 * a);
  build.position.set(0, -5 * b, -3 * b);
  run.position.set(0, -4 * c, -3 - 8 * c);
}

function frameHost(host, camera, renderer) {
  const width = host.clientWidth;
  const height = host.clientHeight;
  if (!width || !height) return false;
  camera.aspect = width / height;
  const span = FRAME / Math.min(1, camera.aspect);
  camera.position.z = span / (2 * Math.tan(FOV * Math.PI / 360));
  camera.updateProjectionMatrix();
  renderer.setDrawingBufferSize(width, height, Math.min(window.devicePixelRatio, MAX_DPR));
  return true;
}

export async function mountSculpture(host) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const camera = new PerspectiveCamera(FOV, 1, 1, 2000);
  const scene = new Scene();
  const environment = studio(renderer);
  const mark = assemble(scene, environment.texture);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = new Vector2();
  const target = new Vector2();
  let elapsed = motion.matches ? DURATION : 0;
  let started = false;
  let visible = false;
  let sized = false;
  let frame = 0;
  let last = 0;

  function draw() {
    pose(mark, elapsed, pointer);
    renderer.render(scene, camera);
  }

  function schedule() {
    if (!frame && visible && sized && started && !motion.matches &&
        (elapsed < DURATION || !pointer.equals(target))) {
      frame = requestAnimationFrame(tick);
    }
  }

  function tick(now) {
    frame = 0;
    const dt = last ? Math.min(now - last, 64) : 0;
    last = now;
    elapsed = Math.min(DURATION, elapsed + dt);
    pointer.lerp(target, 1 - Math.exp(-dt / 170));
    if (pointer.distanceToSquared(target) < 1e-6) pointer.copy(target);
    draw();
    schedule();
    if (!frame) last = 0;
  }

  function refresh() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    if (motion.matches) {
      elapsed = DURATION;
      pointer.set(0, 0);
      target.set(0, 0);
    }
    if (visible && sized) draw();
    schedule();
  }

  function resize() {
    sized = frameHost(host, camera, renderer);
    if (sized && canvas.parentNode !== host) {
      draw();
      host.replaceChildren(canvas);
    }
    refresh();
  }

  host.addEventListener('pointermove', event => {
    if (!started || motion.matches || event.pointerType === 'touch') return;
    const rect = host.getBoundingClientRect();
    target.set(
      2 * (event.clientX - rect.left) / rect.width - 1,
      2 * (event.clientY - rect.top) / rect.height - 1,
    ).clampScalar(-1, 1);
    schedule();
  });
  host.addEventListener('pointerleave', () => {
    target.set(0, 0);
    schedule();
  });
  motion.addEventListener('change', refresh);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(host);
  new ResizeObserver(resize).observe(host);
  resize();

  return {
    start() {
      started = true;
      schedule();
    },
  };
}

