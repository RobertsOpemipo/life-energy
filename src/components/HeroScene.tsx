'use client';

import { useEffect, useRef } from 'react';
import type * as THREE_NS from 'three';
import { makeCellTexture, makeGlowTexture } from '@/components/three/textures';

/**
 * The hero's 3D backdrop: sunrise over a solar farm.
 * - The sun rises from behind the horizon while rows of panels build up from the front.
 * - A glint sweeps across the panels every few seconds; warm dust drifts in the light.
 * - The camera follows the pointer slightly and pushes forward as the hero scrolls away.
 * three.js is loaded lazily, rendering pauses off-screen, and reduced motion gets a still frame.
 */

const HORIZON = '#4b7256';
const ZENITH = '#0b1712';
const PANEL_W = 1.5;
const PANEL_D = 0.95;
const TILT = 0.5;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

function makeSkyTexture(THREE: typeof THREE_NS) {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 512;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, ZENITH);
  grad.addColorStop(0.5, '#143528');
  grad.addColorStop(0.78, '#2d5440');
  grad.addColorStop(0.875, HORIZON); // the horizon line sits here on the backdrop plane
  grad.addColorStop(1, HORIZON);
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStreakTexture(THREE: typeof THREE_NS) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 16;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, 'rgba(255,190,90,0)');
  grad.addColorStop(0.5, 'rgba(255,220,150,0.9)');
  grad.addColorStop(1, 'rgba(255,190,90,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 16);
  const v = g.createLinearGradient(0, 0, 0, 16);
  v.addColorStop(0, 'rgba(0,0,0,1)');
  v.addColorStop(0.5, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = v;
  g.fillRect(0, 0, 256, 16);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function HeroScene({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    Promise.all([import('three'), import('three/examples/jsm/environments/RoomEnvironment.js')])
      .then(([THREE, { RoomEnvironment }]) => {
        if (disposed) return;

        let renderer: THREE_NS.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        } catch {
          return; // No WebGL: the CSS sunrise behind the canvas stays visible.
        }

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const small = window.innerWidth < 768;

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.0;
        renderer.setClearColor(HORIZON);
        const canvas = renderer.domElement;
        canvas.style.cssText = 'width:100%;height:100%;display:block;opacity:0;transition:opacity 1.2s ease';
        mount.appendChild(canvas);

        const scene = new THREE.Scene();
        const fogColor = new THREE.Color(HORIZON);
        scene.fog = new THREE.Fog(fogColor.clone(), 16, 82);
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTex;
        scene.environmentIntensity = 0.5;

        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
        const lookTarget = new THREE.Vector3(0, 6.5, -30);

        // Sky backdrop: its horizon colour matches the fog, so the far ground melts into it.
        const skyTex = makeSkyTexture(THREE);
        const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, fog: false, depthWrite: false });
        const sky = new THREE.Mesh(new THREE.PlaneGeometry(420, 160), skyMat);
        sky.position.set(0, 60, -96); // bottom at y = -20 → horizon band (12.5% up) at y = 0
        scene.add(sky);

        const ground = new THREE.Mesh(
          new THREE.PlaneGeometry(420, 110),
          new THREE.MeshStandardMaterial({ color: 0x123526, roughness: 1 })
        );
        ground.rotation.x = -Math.PI / 2;
        ground.position.z = -45;
        scene.add(ground);

        // Lights
        const hemi = new THREE.HemisphereLight(0xcfe9dc, 0x0f3325, 0.6);
        scene.add(hemi);
        const fill = new THREE.DirectionalLight(0xfff1dc, 1.1); // from the viewer, lights the panel faces
        fill.position.set(-6, 10, 20);
        scene.add(fill);
        const sunLight = new THREE.DirectionalLight(0xffc874, 0);
        scene.add(sunLight);

        // Sun: core, glow and a horizontal lens streak.
        const sun = new THREE.Group();
        const glowTex = makeGlowTexture(THREE);
        const streakTex = makeStreakTexture(THREE);
        const core = new THREE.Mesh(
          new THREE.SphereGeometry(2.4, 32, 32),
          // Transparent + late render order so it draws on top of the haze sprites.
          new THREE.MeshBasicMaterial({ color: 0xfff4d6, fog: false, toneMapped: false, transparent: true })
        );
        core.renderOrder = 2;
        const glow = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: glowTex, color: 0xffb04a, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true })
        );
        glow.scale.set(34, 34, 1);
        const halo = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: glowTex, color: 0xff8a3d, depthWrite: false, fog: false, transparent: true, opacity: 0.55 })
        );
        halo.scale.set(120, 60, 1);
        const streak = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: streakTex, color: 0xffc27a, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true, opacity: 0.6 })
        );
        streak.scale.set(120, 2.2, 1);
        sun.add(halo, glow, core, streak);
        sun.position.set(18, -8, -90);
        scene.add(sun);

        // Solar farm: instanced panels, frames and posts.
        const rows = small ? 12 : 16;
        const cols = small ? 22 : 38;
        const spacingX = PANEL_W + 0.25;
        const items: { x: number; z: number; h: number; delay: number }[] = [];
        for (let r = 0; r < rows; r++) {
          const z = -1 - r * 2.7;
          const rowOffset = (r % 2) * 0.4;
          for (let c = 0; c < cols; c++) {
            const x = (c - (cols - 1) / 2) * spacingX + rowOffset;
            // Build from the front centre outwards.
            const delay = 0.35 + r * 0.09 + Math.abs(x) * 0.018;
            items.push({ x, z, h: 0.85, delay });
          }
        }
        const count = items.length;
        const cellTex = makeCellTexture(THREE);
        const glass = new THREE.InstancedMesh(
          new THREE.PlaneGeometry(PANEL_W - 0.05, PANEL_D - 0.05),
          new THREE.MeshStandardMaterial({ map: cellTex, metalness: 0.35, roughness: 0.22 }),
          count
        );
        const frames = new THREE.InstancedMesh(
          new THREE.BoxGeometry(PANEL_W, PANEL_D, 0.04),
          new THREE.MeshStandardMaterial({ color: 0xc9d2cf, metalness: 0.8, roughness: 0.35 }),
          count
        );
        const posts = new THREE.InstancedMesh(
          new THREE.BoxGeometry(0.06, 1, 0.06),
          new THREE.MeshStandardMaterial({ color: 0x8d9894, metalness: 0.7, roughness: 0.5 }),
          count
        );
        scene.add(posts, frames, glass);

        const m = new THREE.Matrix4();
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + TILT, 0, 0));
        const qIdentity = new THREE.Quaternion();
        const pos = new THREE.Vector3();
        const scl = new THREE.Vector3();
        const offset = new THREE.Vector3(0, 0, -0.025).applyQuaternion(q); // frame sits just behind the glass
        const color = new THREE.Color();

        const placePanels = (t: number) => {
          let done = true;
          for (let i = 0; i < count; i++) {
            const it = items[i];
            const k = clamp01((t - it.delay) / 0.8);
            if (k < 1) done = false;
            const s = Math.max(easeOutBack(k), 0.0001);
            const lift = (1 - easeOutCubic(k)) * -1.6;
            pos.set(it.x, it.h + lift, it.z);
            scl.setScalar(s);
            m.compose(pos, q, scl);
            glass.setMatrixAt(i, m);
            pos.add(offset);
            m.compose(pos, q, scl);
            frames.setMatrixAt(i, m);
            pos.set(it.x, (it.h + lift) / 2, it.z);
            scl.set(s, Math.max(it.h + lift, 0.0001), s);
            m.compose(pos, qIdentity, scl);
            posts.setMatrixAt(i, m);
          }
          glass.instanceMatrix.needsUpdate = frames.instanceMatrix.needsUpdate = posts.instanceMatrix.needsUpdate = true;
          return done;
        };

        // Glint: a warm band that sweeps diagonally across the field.
        const paintGlint = (t: number, light: number) => {
          const sweep = ((t * 9) % 140) - 60;
          for (let i = 0; i < count; i++) {
            const it = items[i];
            const d = it.x * 0.8 - it.z * 0.6 - sweep;
            const g = Math.exp(-(d * d) / 22) * light;
            color.setRGB(0.55 + 0.45 * light + g * 1.6, 0.55 + 0.45 * light + g * 1.25, 0.6 + 0.4 * light + g * 0.7);
            glass.setColorAt(i, color);
          }
          if (glass.instanceColor) glass.instanceColor.needsUpdate = true;
        };

        // Drifting dust motes catching the light.
        const dustCount = small ? 90 : 180;
        const dustPos = new Float32Array(dustCount * 3);
        const dustSpeed = new Float32Array(dustCount);
        for (let i = 0; i < dustCount; i++) {
          dustPos[i * 3] = (Math.random() - 0.5) * 34;
          dustPos[i * 3 + 1] = Math.random() * 9 + 0.5;
          dustPos[i * 3 + 2] = -Math.random() * 30 - 1;
          dustSpeed[i] = 0.15 + Math.random() * 0.35;
        }
        const dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
        const dustMat = new THREE.PointsMaterial({
          map: glowTex,
          color: 0xffd89a,
          size: 0.22,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const dust = new THREE.Points(dustGeo, dustMat);
        scene.add(dust);

        // Pointer parallax and scroll push-in.
        let px = 0;
        let py = 0;
        let tx = 0;
        let ty = 0;
        const onPointer = (e: PointerEvent) => {
          tx = (e.clientX / window.innerWidth - 0.5) * 2;
          ty = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener('pointermove', onPointer, { passive: true });
        const scrollProgress = () => {
          const rect = mount.getBoundingClientRect();
          return clamp01(-rect.top / Math.max(rect.height, 1));
        };

        let portrait = false;
        /*
         * On wide screens the headline sits left and an aside (pitch + buttons) right. Put the sun in the
         * open sky between them, wherever the text ends, so it never rises behind the buttons.
         * Returns the world x for the sun, or null when the two are stacked (phones, tablets).
         */
        const sunXBetweenTitleAndAside = () => {
          const root = mount.parentElement;
          const title = root?.querySelector<HTMLElement>('[data-hero-title]');
          const aside = root?.querySelector<HTMLElement>('[data-hero-aside]');
          if (!title || !aside) return null;
          const range = document.createRange();
          range.selectNodeContents(title);
          const textRight = Math.max(...Array.from(range.getClientRects(), (r) => r.right));
          const asideLeft = aside.getBoundingClientRect().left;
          if (!(asideLeft > textRight)) return null;
          const mr = mount.getBoundingClientRect();
          const targetNdc = (((textRight + asideLeft) / 2 - mr.left) / mr.width) * 2 - 1;
          // With the camera only pitching (no yaw), screen x is linear in world x at a fixed depth.
          camera.position.set(0, 3, 10);
          camera.lookAt(lookTarget);
          camera.updateMatrixWorld();
          const p = new THREE.Vector3();
          const ndcAt = (x: number) => p.set(x, 9, sun.position.z).project(camera).x;
          const n0 = ndcAt(0);
          const slope = ndcAt(10) - n0;
          return slope ? THREE.MathUtils.clamp(((targetNdc - n0) / slope) * 10, 0, 40) : null;
        };
        const resize = () => {
          const w = mount.clientWidth;
          const h = mount.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          portrait = w / h < 1;
          camera.fov = portrait ? 55 : 42; // wider lens on portrait screens
          camera.updateProjectionMatrix();
          // On phones the hero marks a clear band for the horizon ([data-hero-horizon]); aim the camera so
          // the horizon lands inside it, however tall the text above has wrapped. Otherwise use fixed framing.
          const anchor = mount.parentElement?.querySelector<HTMLElement>('[data-hero-horizon]');
          if (anchor && anchor.offsetHeight > 0) {
            const mr = mount.getBoundingClientRect();
            const ar = anchor.getBoundingClientRect();
            const frac = (ar.top - mr.top + ar.height * 0.62) / mr.height; // horizon position, 0 = top
            const half = THREE.MathUtils.degToRad(camera.fov / 2);
            lookTarget.y = 3 + 40 * (2 * frac - 1) * Math.tan(half);
          } else {
            lookTarget.y = portrait ? 11 : 6.5;
          }
          sun.position.x = portrait ? 7 : sunXBetweenTitleAndAside() ?? 18;
          if (reduceMotion) render(10);
        };

        const sunAt = (rise: number) => {
          sun.position.y = -8 + rise * 17;
          sunLight.position.copy(sun.position);
          sunLight.intensity = rise * 2.2;
          hemi.intensity = 0.35 + rise * 0.45;
          skyMat.color.setScalar(0.55 + rise * 0.45);
          (scene.fog as THREE_NS.Fog).color.copy(fogColor).multiplyScalar(0.55 + rise * 0.45);
          renderer.setClearColor((scene.fog as THREE_NS.Fog).color);
          (glow.material as THREE_NS.SpriteMaterial).opacity = 0.4 + rise * 0.6;
          (halo.material as THREE_NS.SpriteMaterial).opacity = rise * 0.55;
          dustMat.opacity = rise * 0.7;
        };

        let introDone = false;
        const render = (t: number, dt = 0) => {
          const rise = easeOutCubic(clamp01((t - 0.1) / 2.8));
          sunAt(rise);
          if (!introDone) introDone = placePanels(t);
          paintGlint(t, rise);

          if (dt) {
            for (let i = 0; i < dustCount; i++) {
              dustPos[i * 3 + 1] += dustSpeed[i] * dt * 0.35;
              dustPos[i * 3] += Math.sin(t * 0.3 + i) * dt * 0.08;
              if (dustPos[i * 3 + 1] > 9.5) dustPos[i * 3 + 1] = 0.5;
            }
            dustGeo.attributes.position.needsUpdate = true;
          }

          px += (tx - px) * 0.04;
          py += (ty - py) * 0.04;
          const sp = scrollProgress();
          camera.position.set(px * 0.9, 3 - py * 0.35 + sp * 1.2, 10 - sp * 5);
          camera.lookAt(lookTarget.x + px * 1.5, lookTarget.y - sp * 2, lookTarget.z);
          streak.material.opacity = 0.35 + 0.25 * Math.sin(t * 0.8) ** 2;
          renderer.render(scene, camera);
        };

        const ro = new ResizeObserver(resize);
        ro.observe(mount);
        resize();
        document.fonts?.ready.then(() => !disposed && resize()); // text reflow after web fonts load

        let raf = 0;
        let start = performance.now();
        let last = start;
        let elapsedBeforePause = 0;
        const tick = () => {
          raf = requestAnimationFrame(tick);
          const now = performance.now();
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;
          render(elapsedBeforePause + (now - start) / 1000, dt);
        };

        const reveal = () => requestAnimationFrame(() => (canvas.style.opacity = '1'));
        let io: IntersectionObserver | null = null;
        if (reduceMotion) {
          introDone = placePanels(100);
          render(10);
          reveal();
        } else {
          io = new IntersectionObserver(([entry]) => {
            const now = performance.now();
            if (entry.isIntersecting) {
              start = last = now;
              cancelAnimationFrame(raf);
              tick();
            } else if (raf) {
              elapsedBeforePause += (now - start) / 1000;
              start = now;
              cancelAnimationFrame(raf);
              raf = 0;
            }
          });
          io.observe(mount);
          render(0);
          reveal();
        }

        cleanup = () => {
          cancelAnimationFrame(raf);
          io?.disconnect();
          ro.disconnect();
          window.removeEventListener('pointermove', onPointer);
          scene.traverse((obj) => {
            const mesh = obj as THREE_NS.Mesh;
            mesh.geometry?.dispose();
            const mat = mesh.material as THREE_NS.Material | THREE_NS.Material[] | undefined;
            if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
            else mat?.dispose();
          });
          [skyTex, glowTex, streakTex, cellTex, envTex].forEach((t) => t.dispose());
          pmrem.dispose();
          renderer.dispose();
          canvas.remove();
        };
      })
      .catch(() => {});

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden />;
}
