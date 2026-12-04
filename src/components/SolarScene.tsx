'use client';

import { useEffect, useRef } from 'react';
import type * as THREE_NS from 'three';

type SolarSceneProps = {
  /** Number of panels to show (0–12). Panels animate in and out as this changes. */
  panels: number;
  className?: string;
};

const COLS = 4;
const ROWS = 3;
const PANEL_W = 1.6;
const PANEL_D = 1.0;
const GAP = 0.08;
const TILT = 0.5; // radians, ~29°

/** Draws the cell pattern of a photovoltaic module onto a canvas texture. */
function makeCellTexture(THREE: typeof THREE_NS) {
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

function makeGlowTexture(THREE: typeof THREE_NS) {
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

export default function SolarScene({ panels, className = '' }: SolarSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef(panels);

  useEffect(() => {
    panelsRef.current = panels;
  }, [panels]);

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
          renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
        } catch {
          return; // WebGL unavailable: the card's background still looks fine.
        }

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.touchAction = 'pan-y';
        renderer.domElement.style.cursor = 'grab';
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = envTex;
        scene.environmentIntensity = 0.35;

        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
        camera.position.set(0, 6.2, 12.5);
        camera.lookAt(0, 0.5, 0);

        // Lights
        scene.add(new THREE.HemisphereLight(0xdff3e8, 0x0f3325, 0.8));
        const sunLight = new THREE.DirectionalLight(0xffe2a8, 2.6);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.set(1024, 1024);
        sunLight.shadow.camera.left = -6;
        sunLight.shadow.camera.right = 6;
        sunLight.shadow.camera.top = 6;
        sunLight.shadow.camera.bottom = -6;
        sunLight.shadow.radius = 4;
        sunLight.shadow.bias = -0.0005;
        scene.add(sunLight);

        // Sun
        const sun = new THREE.Group();
        const sunCore = new THREE.Mesh(
          new THREE.SphereGeometry(0.42, 32, 32),
          new THREE.MeshBasicMaterial({ color: 0xffc04a })
        );
        const glowTex = makeGlowTexture(THREE);
        const glow = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })
        );
        glow.scale.set(3.4, 3.4, 1);
        sun.add(sunCore, glow);
        scene.add(sun);

        // Rotating rig: everything on the ground
        const rig = new THREE.Group();
        scene.add(rig);

        const ground = new THREE.Mesh(
          new THREE.CircleGeometry(5.2, 96),
          new THREE.MeshStandardMaterial({ color: 0x1b4d39, roughness: 0.95 })
        );
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        rig.add(ground);

        const ring = new THREE.Mesh(
          new THREE.RingGeometry(5.2, 5.26, 96),
          new THREE.MeshBasicMaterial({ color: 0x3cb57f, transparent: true, opacity: 0.5 })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.002;
        rig.add(ring);

        // Mounting structure
        const width = COLS * PANEL_W + (COLS - 1) * GAP;
        const depth = ROWS * PANEL_D + (ROWS - 1) * GAP;
        const y0 = 1.05;
        const half = depth / 2;
        const frontY = y0 - half * Math.sin(TILT);
        const backY = y0 + half * Math.sin(TILT);
        const frontZ = half * Math.cos(TILT);
        const metal = new THREE.MeshStandardMaterial({ color: 0xaab4b1, metalness: 0.85, roughness: 0.35 });
        const legGeo = new THREE.CylinderGeometry(0.045, 0.045, 1, 12);
        for (const x of [-width / 2 + 0.3, 0, width / 2 - 0.3]) {
          for (const [h, z] of [
            [frontY, frontZ],
            [backY, -frontZ],
          ] as const) {
            const leg = new THREE.Mesh(legGeo, metal);
            leg.scale.y = h;
            leg.position.set(x, h / 2, z);
            leg.castShadow = true;
            rig.add(leg);
          }
        }

        // Panel array
        const array = new THREE.Group();
        array.position.y = y0;
        array.rotation.x = TILT;
        rig.add(array);

        const railGeo = new THREE.BoxGeometry(width + 0.2, 0.06, 0.08);
        for (const z of [-half + 0.25, half - 0.25]) {
          const rail = new THREE.Mesh(railGeo, metal);
          rail.position.set(0, -0.07, z);
          rail.castShadow = true;
          array.add(rail);
        }

        const cellTex = makeCellTexture(THREE);
        const frameGeo = new THREE.BoxGeometry(PANEL_W, 0.05, PANEL_D);
        const frameMat = new THREE.MeshStandardMaterial({ color: 0xd3d9d7, metalness: 0.9, roughness: 0.3 });
        const glassGeo = new THREE.PlaneGeometry(PANEL_W - 0.06, PANEL_D - 0.06);
        const glassMat = new THREE.MeshPhysicalMaterial({
          map: cellTex,
          metalness: 0.2,
          roughness: 0.18,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
        });

        // Front row first, centre outwards, so a small system looks balanced.
        const order: { r: number; c: number }[] = [];
        for (let r = ROWS - 1; r >= 0; r--) for (const c of [1, 2, 0, 3]) order.push({ r, c });

        const panelMeshes = order.map(({ r, c }) => {
          const p = new THREE.Group();
          const frame = new THREE.Mesh(frameGeo, frameMat);
          frame.castShadow = true;
          frame.receiveShadow = true;
          const glass = new THREE.Mesh(glassGeo, glassMat);
          glass.rotation.x = -Math.PI / 2;
          glass.position.y = 0.0265;
          p.add(frame, glass);
          p.position.set(-width / 2 + PANEL_W / 2 + c * (PANEL_W + GAP), 0, -half + PANEL_D / 2 + r * (PANEL_D + GAP));
          p.userData.s = 0;
          p.scale.setScalar(0.0001);
          p.visible = false;
          array.add(p);
          return p;
        });

        // Pointer interaction: drag to rotate, gentle parallax on hover.
        let targetYaw = -0.35;
        let yaw = targetYaw;
        let dragging = false;
        let lastX = 0;
        let tiltTarget = 0;
        let tilt = 0;
        let lastInteraction = -Infinity;
        const canvas = renderer.domElement;

        const onDown = (e: PointerEvent) => {
          dragging = true;
          lastX = e.clientX;
          canvas.setPointerCapture(e.pointerId);
          canvas.style.cursor = 'grabbing';
        };
        const onMove = (e: PointerEvent) => {
          const rect = canvas.getBoundingClientRect();
          tiltTarget = ((e.clientY - rect.top) / rect.height - 0.5) * 0.12;
          if (!dragging) return;
          targetYaw += (e.clientX - lastX) * 0.008;
          lastX = e.clientX;
          lastInteraction = performance.now();
        };
        const onUp = (e: PointerEvent) => {
          dragging = false;
          canvas.style.cursor = 'grab';
          if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
        };
        const onLeave = () => (tiltTarget = 0);
        canvas.addEventListener('pointerdown', onDown);
        canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerup', onUp);
        canvas.addEventListener('pointercancel', onUp);
        canvas.addEventListener('pointerleave', onLeave);

        // Sizing
        const resize = () => {
          const w = mount.clientWidth;
          const h = mount.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          // Pull the camera back on narrow screens so the whole array fits.
          const dist = w / h < 1.2 ? 15.5 : 14.5;
          camera.position.set(0, dist * 0.48, dist);
          camera.lookAt(0, 0.2, 0);
          camera.updateProjectionMatrix();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(mount);
        resize();

        // Render loop, paused while off-screen.
        let raf = 0;
        let visible = false;
        let last = performance.now();
        let elapsed = 0;

        const tick = () => {
          raf = requestAnimationFrame(tick);
          const now = performance.now();
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;
          if (!reduceMotion) elapsed += dt;

          // Sun arcs slowly across the sky.
          const a = reduceMotion ? 0.6 : 0.6 + Math.sin(elapsed * 0.22) * 0.9;
          sun.position.set(Math.sin(a) * 6.2, 5.2 + Math.cos(a) * 0.9, 2.4 - Math.cos(a) * 1.2);
          sunLight.position.copy(sun.position);
          glow.material.opacity = 0.85 + Math.sin(elapsed * 2) * 0.08;

          // Idle sway after the user stops dragging.
          if (!dragging && !reduceMotion && performance.now() - lastInteraction > 2500) {
            targetYaw += dt * 0.12;
          }
          yaw += (targetYaw - yaw) * 0.08;
          tilt += (tiltTarget - tilt) * 0.06;
          rig.rotation.y = yaw;
          rig.rotation.x = tilt;

          // Panels pop in/out to match the requested count.
          const count = Math.max(0, Math.min(panelMeshes.length, Math.round(panelsRef.current)));
          panelMeshes.forEach((p, i) => {
            const target = i < count ? 1 : 0;
            const s = reduceMotion ? target : p.userData.s + (target - p.userData.s) * 0.14;
            p.userData.s = s;
            p.visible = s > 0.01;
            p.scale.setScalar(Math.max(s, 0.0001));
            p.position.y = (1 - s) * 0.9;
          });

          renderer.render(scene, camera);
        };

        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          cancelAnimationFrame(raf);
          if (visible) {
            last = performance.now();
            tick();
          }
        });
        io.observe(mount);

        cleanup = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          ro.disconnect();
          canvas.removeEventListener('pointerdown', onDown);
          canvas.removeEventListener('pointermove', onMove);
          canvas.removeEventListener('pointerup', onUp);
          canvas.removeEventListener('pointercancel', onUp);
          canvas.removeEventListener('pointerleave', onLeave);
          scene.traverse((obj) => {
            const mesh = obj as THREE_NS.Mesh;
            mesh.geometry?.dispose();
            const mat = mesh.material as THREE_NS.Material | THREE_NS.Material[] | undefined;
            if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
            else mat?.dispose();
          });
          cellTex.dispose();
          glowTex.dispose();
          envTex.dispose();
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
