import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { gsap } from "../lib/motion";
import { codeTexture, filmTexture, phoneTexture, shadowTexture, websiteTexture } from "./textures";

/*
 * "One Matter, Three Crafts"
 * 80 slabs move between five formations driven by scroll progress:
 * 0 Ribbon (the studio) → 1 Website → 2 Code architecture → 3 Motion reel → 4 Portal
 */
const COUNT = 80;
const TW = 0.6;
const TH = 0.42;
const D = 0.08;

export const STAGE_STOPS = [
  [0.07, 0.21], // ribbon → web
  [0.31, 0.45], // web → code
  [0.55, 0.69], // code → motion
  [0.82, 1.0], // motion → portal
] as const;

const clamp = THREE.MathUtils.clamp;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const rand = (i: number, s = 1) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Pose = { p: THREE.Vector3; q: THREE.Quaternion; s: THREE.Vector3 };
const pose = (): Pose => ({ p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3(1, 1, 1) });

export function createHeroScene(canvas: HTMLCanvasElement, opts: { reduced: boolean }) {
  const small = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x100b0e, 13, 30);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 80);
  camera.position.set(0, 0, 11);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.65;

  const key = new THREE.DirectionalLight(0xffe4cc, 2.2);
  key.position.set(-4, 6, 6);
  const emberLight = new THREE.PointLight(0xff5c2f, 60, 20);
  const patinaLight = new THREE.PointLight(0x86bba8, 34, 18);
  scene.add(key, emberLight, patinaLight);

  const disposables: { dispose(): void }[] = [env, pmrem];
  const own = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);

  const tex = (c: HTMLCanvasElement) => {
    const t = own(new THREE.CanvasTexture(c));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const textures = [tex(websiteTexture()), tex(codeTexture()), tex(filmTexture())];
  const faceMats = textures.map((map) =>
    own(new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })),
  );

  const metal = (color: number, roughness: number, metalness = 1) =>
    own(new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
  const copper = metal(0xe2744a, 0.26);
  const brass = metal(0xd3ac6c, 0.3);
  const patina = metal(0x5f9c88, 0.34, 0.75);
  const ivory = metal(0xefe4d3, 0.22, 0.05);
  const lacquer = metal(0x3a1c2c, 0.14, 0.4);
  const bodyFor = (i: number) => {
    const band = Math.floor(i / 5) % 8;
    return [copper, copper, ivory, copper, lacquer, brass, copper, patina][band];
  };

  const rig = new THREE.Group(); // screen placement
  const spin = new THREE.Group(); // pointer + stage rotation
  rig.add(spin);
  scene.add(rig);

  /* ── slabs ── */
  const bodyGeo = own(new RoundedBoxGeometry(TW * 0.988, TH * 0.982, D, 2, 0.022));
  const facePlane = (u0: number, v0: number, du: number, dv: number) => {
    const g = own(new THREE.PlaneGeometry(TW, TH));
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, u0 + uv.getX(k) * du, v0 + uv.getY(k) * dv);
    return g;
  };
  const tiles = Array.from({ length: COUNT }, (_, i) => {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(bodyGeo, bodyFor(i)));
    const col = i % 10;
    const row = Math.floor(i / 10);
    const geos = [
      facePlane(col / 10, 1 - (row + 1) / 8, 1 / 10, 1 / 8),
      facePlane((i % 9) / 9, 1 - ((Math.floor(i / 9) % 3) + 1) / 3, 1 / 9, 1 / 3),
      facePlane((i % 40) / 40, i < 40 ? 0.5 : 0, 1 / 40, 0.5),
    ];
    const faces = geos.map((geo, k) => {
      const m = new THREE.Mesh(geo, faceMats[k]);
      m.position.z = D / 2 + 0.006;
      m.visible = false;
      group.add(m);
      return m;
    });
    spin.add(group);
    return { group, faces };
  });

  /* ── formations ── */
  const m4 = new THREE.Matrix4();
  const ax = new THREE.Vector3();
  const ay = new THREE.Vector3();
  const az = new THREE.Vector3();
  const e = new THREE.Euler();
  const tilt = new THREE.Quaternion();
  const codeTilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.46, -0.62, 0));
  const flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));

  const formations: ((i: number, t: number, out: Pose) => void)[] = [
    (i, t, o) => {
      const a = (i / COUNT) * Math.PI * 2;
      const twist = a * 1.5 + t * 0.42;
      const R = 2.15;
      ax.set(Math.cos(a) * Math.cos(twist), Math.sin(a) * Math.cos(twist), Math.sin(twist));
      ay.set(-Math.sin(a), Math.cos(a), 0);
      az.crossVectors(ax, ay).normalize();
      o.q.setFromRotationMatrix(m4.makeBasis(ax, ay, az));
      o.p.set(Math.cos(a) * R, Math.sin(a) * R, Math.sin(a * 2 + t * 0.6) * 0.3);
      tilt.setFromEuler(e.set(-0.42, 0.5 + Math.sin(t * 0.23) * 0.22, t * 0.045));
      o.p.applyQuaternion(tilt);
      o.q.premultiply(tilt);
      o.s.set(2.15 + Math.sin(a * 3 + t * 0.7) * 0.35, 0.3, 1.1);
    },
    (i, t, o) => {
      const col = i % 10;
      const row = Math.floor(i / 10);
      // a few components float forward so the page reads as layered interface
      const lift = col >= 5 && row >= 2 && row <= 5 ? 0.07 : row >= 6 ? 0.04 : 0;
      o.p.set((col - 4.5) * TW, (3.5 - row) * TH, lift + Math.sin(t * 0.9 + col * 0.5 + row * 0.3) * 0.018);
      o.q.identity();
      o.s.set(1, 1, 1);
    },
    (i, t, o) => {
      const floor = Math.floor(i / 27);
      const c = i % 9;
      const r = Math.floor(i / 9) % 3;
      const breathe = Math.sin(t * 0.8 + floor * 1.6) * 0.07;
      o.p.set((c - 4) * TW, (1 - floor) * 1.25 + breathe, (r - 1) * TH);
      o.p.applyQuaternion(codeTilt);
      o.q.copy(codeTilt).multiply(flat);
      o.s.set(0.98, 0.98, floor === 1 ? 1.8 : 1);
    },
    (i, t, o) => {
      const top = i < 40;
      const u = (i % 40) / 39;
      const dir = top ? 1 : -1;
      const phase = u * Math.PI * 2 + t * 0.75;
      o.p.set((u - 0.5) * 9.4, dir * 0.78 + Math.sin(phase) * 0.55 * dir, Math.cos(phase) * 0.95 * dir);
      const slope = (Math.cos(phase) * 0.55 * dir * Math.PI * 2) / 9.4;
      const depth = (-Math.sin(phase) * 0.95 * dir * Math.PI * 2) / 9.4;
      o.q.setFromEuler(e.set(0, -Math.atan(depth), Math.atan(slope), "ZYX"));
      o.s.set(0.405 * Math.hypot(1, depth, slope), 2.25, 0.3);
    },
    (i, t, o) => {
      const a = i * 2.39996 + t * 0.12;
      const r = 3.1 + rand(i) * 3.4;
      o.p.set(Math.cos(a) * r, Math.sin(a) * r * 0.75, -7 + rand(i, 2) * 17);
      o.q.setFromEuler(e.set(rand(i, 3) * 6 + t * 0.2, rand(i, 4) * 6, a));
      o.s.set(1.1, 0.5, 1);
    },
  ];

  /* ── craft glyphs: cursor (web), brackets (code), play (motion) ── */
  const extrude = (shape: THREE.Shape, mat: THREE.Material) => {
    const g = own(new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 3 }));
    g.center();
    return new THREE.Mesh(g, mat);
  };
  const poly = (pts: number[][]) => {
    const s = new THREE.Shape();
    pts.forEach(([x, y], k) => (k ? s.lineTo(x, y) : s.moveTo(x, y)));
    return s;
  };
  const cursor = extrude(poly([[0, 0], [0, -0.82], [0.22, -0.62], [0.37, -0.95], [0.52, -0.88], [0.37, -0.56], [0.64, -0.54]]), ivory);
  const play = extrude(poly([[0, 0], [0.68, 0.39], [0, 0.78]]), copper);
  const brackets = new THREE.Group();
  [
    [[0.26, 0.6], [0, 0.3], [0.26, 0], [0.34, 0.08], [0.14, 0.3], [0.34, 0.52]],
    [[0.46, 0], [0.62, 0.62], [0.73, 0.6], [0.57, -0.02]],
    [[0.93, 0.6], [1.19, 0.3], [0.93, 0], [0.85, 0.08], [1.05, 0.3], [0.85, 0.52]],
  ].forEach((pts, k) => {
    const m = extrude(poly(pts), brass);
    m.position.x = (k - 1) * 0.42;
    brackets.add(m);
  });
  const glyphs = [cursor, brackets, play];
  glyphs.forEach((g) => spin.add(g));

  /* ── phone (web stage) ── */
  const phoneMap = tex(phoneTexture());
  const phone = new THREE.Group();
  const phoneBody = new THREE.Mesh(own(new RoundedBoxGeometry(1.14, 2.32, 0.11, 3, 0.05)), lacquer);
  const phoneFace = new THREE.Mesh(
    own(new THREE.PlaneGeometry(1.1, 2.26)),
    own(new THREE.MeshBasicMaterial({ map: phoneMap, transparent: true, toneMapped: false })),
  );
  phoneFace.position.z = 0.058;
  phone.add(phoneBody, phoneFace);
  spin.add(phone);

  /* ── code pillars & data pulses ── */
  const stack = new THREE.Group();
  stack.quaternion.copy(codeTilt);
  const pillarGeo = own(new THREE.CylinderGeometry(0.012, 0.012, 3.1, 8));
  const pulseGeo = own(new THREE.SphereGeometry(0.055, 12, 12));
  const pulseMat = own(new THREE.MeshBasicMaterial({ color: 0xff8a5c, toneMapped: false }));
  const pulses: THREE.Mesh[] = [];
  [[-2.85, -0.7], [2.85, -0.7], [-2.85, 0.7], [2.85, 0.7], [0, -0.72]].forEach(([x, z]) => {
    const pillar = new THREE.Mesh(pillarGeo, brass);
    pillar.position.set(x, 0, z);
    const pulse = new THREE.Mesh(pulseGeo, pulseMat);
    pulse.position.set(x, 0, z);
    pulses.push(pulse);
    stack.add(pillar, pulse);
  });
  spin.add(stack);

  /* ── architecture: receding arches + floor ── */
  const arches = new THREE.Group();
  const archMat = own(new THREE.MeshStandardMaterial({ color: 0x8a6a48, metalness: 0.9, roughness: 0.35 }));
  for (let k = 0; k < 6; k++) {
    const w = 3.7;
    const path = new THREE.CurvePath<THREE.Vector3>();
    const v = (x: number, y: number) => new THREE.Vector3(x, y, 0);
    path.add(new THREE.LineCurve3(v(-w, -3.3), v(-w, 0.5)));
    path.add(new THREE.CubicBezierCurve3(v(-w, 0.5), v(-w, 4.8), v(w, 4.8), v(w, 0.5)));
    path.add(new THREE.LineCurve3(v(w, 0.5), v(w, -3.3)));
    const arch = new THREE.Mesh(own(new THREE.TubeGeometry(path, 90, 0.014, 6)), archMat);
    arch.position.z = -2.5 - k * 2.6;
    arches.add(arch);
  }
  rig.add(arches);

  const grid = new THREE.GridHelper(44, 44, 0x6b3a30, 0x3a222a);
  grid.position.y = -3.3;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.45;
  own(grid.geometry);
  own(grid.material as THREE.Material);
  scene.add(grid);

  const shadow = new THREE.Mesh(
    own(new THREE.PlaneGeometry(8, 3.4)),
    own(new THREE.MeshBasicMaterial({ map: tex(shadowTexture()), transparent: true, depthWrite: false })),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -3.25;
  rig.add(shadow);

  const dustGeo = own(new THREE.BufferGeometry());
  const dustN = small ? 90 : 220;
  const dustPos = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) dustPos.set([(rand(i, 7) - 0.5) * 20, (rand(i, 8) - 0.5) * 11, (rand(i, 9) - 0.6) * 12], i * 3);
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, own(new THREE.PointsMaterial({ color: 0xd9b382, size: 0.022, transparent: true, opacity: 0.7 })));
  scene.add(dust);

  /* ── state ── */
  const state = { target: 0, p: 0, intro: opts.reduced ? 1 : 0, px: 0, py: 0, sx: 0, sy: 0, active: true, t: 0 };
  const A = pose();
  const B = pose();
  let view = { w: 12, h: 7, mobile: false, tablet: false };

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const vh = 2 * 11 * Math.tan(THREE.MathUtils.degToRad(35 / 2));
    view = { w: vh * camera.aspect, h: vh, mobile: w < 768, tablet: w >= 768 && camera.aspect < 1.15 };
    if (opts.reduced) frame(0);
  };

  /** weight of each formation at progress p */
  const stageValue = (p: number) => STAGE_STOPS.reduce((acc, [a, b]) => acc + clamp((p - a) / (b - a), 0, 1), 0);

  function frame(dt: number) {
    state.t += dt;
    const t = opts.reduced ? 2.2 : state.t;
    const k = 1 - Math.pow(0.0015, dt || 1);
    state.p += (state.target - state.p) * k;
    state.sx += (state.px - state.sx) * k * 0.6;
    state.sy += (state.py - state.sy) * k * 0.6;

    const sv = stageValue(state.p);
    const from = Math.min(3, Math.floor(sv));
    const mix = sv - from;
    const weight = (n: number) => clamp(1 - Math.abs(sv - n), 0, 1);
    const intro = state.intro;

    tiles.forEach(({ group, faces }, i) => {
      const delay = (((i % 10) + Math.floor(i / 10)) / 16) * 0.3 + rand(i, 5) * 0.08;
      const local = ease(clamp((mix - delay) / (1 - 0.38), 0, 1));
      formations[from](i, t, A);
      formations[from + 1](i, t, B);
      group.position.lerpVectors(A.p, B.p, local);
      group.quaternion.slerpQuaternions(A.q, B.q, local);
      group.scale.lerpVectors(A.s, B.s, local);
      const arc = Math.sin(local * Math.PI);
      group.position.z += arc * (0.4 + rand(i) * 1.6) * (from === 3 ? 0 : 1);
      group.position.y += arc * (rand(i, 6) - 0.5) * 1.1;
      if (intro < 1) {
        const it = ease(clamp(intro * 1.6 - rand(i, 11) * 0.6, 0, 1));
        group.position.x += (rand(i, 12) - 0.5) * 9 * (1 - it);
        group.position.y += (rand(i, 13) - 0.5) * 7 * (1 - it);
        group.position.z += (rand(i, 14) * 6 - 1) * (1 - it);
        group.scale.multiplyScalar(0.001 + it);
      }
      faces.forEach((f, n) => (f.visible = faceMats[n].opacity > 0.01));
    });

    faceMats.forEach((m, n) => (m.opacity = clamp((weight(n + 1) - 0.45) / 0.45, 0, 1)));

    // glyph choreography: orbit the ribbon, then each takes the lead in its own chapter
    const orbit = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    glyphs.forEach((g, n) => {
      const a = t * 0.22 + (n * Math.PI * 2) / 3 + 0.5;
      orbit[n].set(Math.cos(a) * 2.45, Math.sin(a) * 2.35, Math.sin(a) * 0.9 + 0.4);
      const lead = weight(n + 1);
      const solo = [new THREE.Vector3(1.75, -0.35, 1.25), new THREE.Vector3(2.35, 2.1, 0.8), new THREE.Vector3(0, 0, 1.6)][n];
      g.position.copy(orbit[n]).lerp(solo, ease(lead));
      const others = clamp(sv < 1 ? sv : 1, 0, 1) * (1 - lead);
      g.scale.setScalar(clamp((1 - others) * intro * (1 - weight(4)), 0.001, 1) * (n === 2 ? 1 + lead * 0.5 : 1));
      g.rotation.set(Math.sin(t * 0.5 + n) * 0.25, Math.sin(t * 0.4 + n * 2) * 0.55 * (1 - lead * 0.6), n === 1 ? Math.sin(t * 0.3) * 0.08 : 0);
    });

    const web = ease(weight(1));
    phone.visible = web > 0.01;
    phone.position.set(-3.35 + (1 - web) * -1, -1.35 - (1 - web) * 2.4, 0.95);
    phone.rotation.set(0, 0.34 + (1 - web) * 2.2, -0.04);
    phone.scale.setScalar(Math.max(0.001, web));

    const code = ease(weight(2));
    stack.visible = code > 0.01;
    stack.scale.set(1, Math.max(0.001, code), 1);
    pulses.forEach((pl, n) => (pl.position.y = Math.sin(t * (0.9 + n * 0.17) + n * 2) * 1.5));

    // placement per device
    const portal = ease(weight(4));
    let x: number;
    let y: number;
    let s: number;
    if (view.mobile) {
      s = (view.w / 6.5) * (1 - weight(3) * 0.12);
      x = 0;
      y = view.h * 0.19;
    } else if (view.tablet) {
      s = Math.min(0.9, view.w / 7.4);
      x = 0;
      y = view.h * 0.16;
    } else {
      s = Math.min(0.95, view.w / 13) * (1 - weight(3) * 0.14 - weight(2) * 0.04);
      x = view.w * (0.248 - weight(1) * 0.02 - weight(3) * 0.03);
      y = -0.1;
    }
    rig.position.set(x * (1 - portal), y * (1 - portal), 0);
    rig.scale.setScalar(THREE.MathUtils.lerp(s, 1, portal));

    spin.rotation.y = state.sx * 0.26 + weight(1) * -0.2 + weight(3) * 0.12;
    spin.rotation.x = state.sy * 0.16 + weight(1) * 0.05;
    spin.rotation.z = portal * 0.7;

    camera.position.x = state.sx * 0.35;
    camera.position.y = -state.sy * 0.25 + 0.15;
    camera.position.z = 11 - portal * 5.5;
    camera.lookAt(0, 0, 0);

    arches.children.forEach((a, n) => {
      a.position.z = -2.5 - ((((n * 2.6 - state.p * 14 - t * 0.12) % 15.6) + 15.6) % 15.6);
    });
    arches.scale.setScalar(intro);
    shadow.visible = portal < 0.5;
    grid.position.z = (state.p * 12) % 1;
    dust.rotation.y = t * 0.012 + state.sx * 0.06;
    dust.position.y = state.p * 2;

    emberLight.position.set(Math.cos(t * 0.45) * 5 + 2, Math.sin(t * 0.6) * 2.5 + 1, 3);
    patinaLight.position.set(state.sx * 5 - 1, -state.sy * 4 - 1.5, 3.5);

    renderer.render(scene, camera);
  }

  const tick = (_: number, deltaMs: number) => {
    if (state.active && !document.hidden) frame(Math.min(deltaMs / 1000, 0.05));
  };

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  if (!opts.reduced) gsap.ticker.add(tick);

  return {
    setProgress(p: number) {
      state.target = p;
    },
    setPointer(x: number, y: number) {
      state.px = x;
      state.py = y;
    },
    setActive(a: boolean) {
      state.active = a;
    },
    enter() {
      if (!opts.reduced) gsap.to(state, { intro: 1, duration: 2.4, ease: "power2.out" });
    },
    dispose() {
      gsap.ticker.remove(tick);
      gsap.killTweensOf(state);
      ro.disconnect();
      room.dispose?.();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
