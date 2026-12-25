import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Globe } from 'lucide-react';

interface DeveloperScene3DProps {
  theme: 'dark' | 'light';
}

function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function createCodeScreenTexture(): {
  texture: THREE.CanvasTexture;
  draw: (time: number, dreamBoost: boolean) => void;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const lines = [
    { indent: 0, width: 150, color: '#22d3ee' },
    { indent: 18, width: 230, color: '#818cf8' },
    { indent: 18, width: 190, color: '#34d399' },
    { indent: 36, width: 260, color: '#f8fafc' },
    { indent: 36, width: 170, color: '#fbbf24' },
    { indent: 18, width: 130, color: '#22d3ee' },
    { indent: 0, width: 95, color: '#94a3b8' },
    { indent: 0, width: 210, color: '#818cf8' },
    { indent: 18, width: 245, color: '#34d399' },
    { indent: 36, width: 195, color: '#22d3ee' },
    { indent: 18, width: 145, color: '#fb7185' }
  ];

  const draw = (time: number, dreamBoost: boolean) => {
    ctx.fillStyle = '#090d18';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, canvas.width, 28);
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(16 + idx * 16, 14, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#64748b';
    ctx.font = '12px monospace';
    ctx.fillText('world-impact.ts — suman.build()', 76, 18);

    const scrollOffset = (time * 18) % 24;
    lines.forEach((line, idx) => {
      const y = 48 + idx * 19 - scrollOffset * 0.4;
      if (y < 34 || y > 235) return;
      const pulse = 0.78 + Math.sin(time * 3 + idx) * 0.22;
      ctx.globalAlpha = pulse;
      ctx.fillStyle = line.color;
      ctx.beginPath();
      ctx.roundRect(22 + line.indent, y, line.width, 8, 4);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    ctx.fillStyle = 'rgba(34, 211, 238, 0.08)';
    ctx.strokeStyle = dreamBoost ? 'rgba(251, 191, 36, 0.65)' : 'rgba(34, 211, 238, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(332, 44, 160, 175, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = dreamBoost ? '#fbbf24' : '#22d3ee';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(dreamBoost ? 'GLOBAL IMPACT: ON' : 'SYSTEM TELEMETRY', 344, 66);

    ctx.strokeStyle = dreamBoost ? '#fbbf24' : '#34d399';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x <= 134; x += 4) {
      const waveY =
        130 +
        Math.sin(x * 0.08 + time * 4) * 18 +
        Math.cos(x * 0.14 - time * 2.5) * 8;
      if (x === 0) ctx.moveTo(345 + x, waveY);
      else ctx.lineTo(345 + x, waveY);
    }
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 240, canvas.width, 48);
    ctx.fillStyle = '#34d399';
    ctx.font = '12px monospace';
    ctx.fillText('> building software to change the world...', 18, 268);

    texture.needsUpdate = true;
  };

  draw(0, false);
  return { texture, draw };
}

export function DeveloperScene3D({ theme }: DeveloperScene3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [dreamMode, setDreamMode] = useState(true);
  const [phaseLabel, setPhaseLabel] = useState<'namaste' | 'returning' | 'coding'>('namaste');
  const [webglError, setWebglError] = useState(false);

  const dreamRef = useRef(dreamMode);
  const greetStartRef = useRef<number>(performance.now());
  const phaseRef = useRef<'namaste' | 'returning' | 'coding'>('namaste');

  useEffect(() => {
    dreamRef.current = dreamMode;
  }, [dreamMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 450;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Front-3/4 Studio Camera framing Suman's face, Namaste hands, code screen & holographic Earth
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(2.95, 1.92, -0.45);
    camera.lookAt(0, 1.02, 0.02);

    // Rich Studio Three-Point + Bright Rim Lighting so 3D character is crisp in dark & light themes
    const ambient = new THREE.AmbientLight(0xf8fafc, 1.45);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0x7dd3fc, 0x312e81, 1.25);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
    keyLight.position.set(3.2, 5.5, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const frontFillLight = new THREE.DirectionalLight(0xfef3c7, 0.95);
    frontFillLight.position.set(3.5, 2.2, -1.2);
    scene.add(frontFillLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.05);
    rimLight.position.set(-3.5, 3.0, -2.5);
    scene.add(rimLight);

    const screenGlow = new THREE.PointLight(0x22d3ee, 2.3, 5);
    screenGlow.position.set(0, 1.25, -0.35);
    scene.add(screenGlow);

    const globeGlow = new THREE.PointLight(0x818cf8, 2.4, 6);
    globeGlow.position.set(0.18, 2.3, -0.82);
    scene.add(globeGlow);

    const stage = new THREE.Group();
    scene.add(stage);

    // Sleek Floating Studio Pedestal
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.45, 0.12, 56),
      new THREE.MeshStandardMaterial({
        color: theme === 'dark' ? 0x0f172a : 0xe2e8f0,
        roughness: 0.45,
        metalness: 0.35
      })
    );
    base.position.y = -0.06;
    base.receiveShadow = true;
    stage.add(base);

    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.018, 16, 72),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.01;
    stage.add(baseRing);

    // Desk
    const deskGroup = new THREE.Group();
    stage.add(deskGroup);

    const deskTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.09, 1.12),
      new THREE.MeshStandardMaterial({
        color: theme === 'dark' ? 0x171e2e : 0x334155,
        roughness: 0.38,
        metalness: 0.22
      })
    );
    deskTop.position.set(0, 0.74, -0.44);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    deskGroup.add(deskTop);

    const legGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.74, 16);
    const legMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6 });
    [
      [-1.18, 0.37, -0.88],
      [1.18, 0.37, -0.88],
      [-1.18, 0.37, 0.02],
      [1.18, 0.37, 0.02]
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(lx, ly, lz);
      leg.castShadow = true;
      deskGroup.add(leg);
    });

    // Dual-feel Ultrawide Monitor angled cleanly toward both Suman and the viewer
    const { texture: screenTexture, draw: drawScreen } = createCodeScreenTexture();
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(-0.22, 1.22, -0.72);
    monitorGroup.rotation.y = 0.35;
    deskGroup.add(monitorGroup);

    const monitorBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.62, 0.8, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.5 })
    );
    monitorBody.castShadow = true;
    monitorGroup.add(monitorBody);

    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.52, 0.71),
      new THREE.MeshBasicMaterial({ map: screenTexture })
    );
    screenMesh.position.z = 0.028;
    monitorGroup.add(screenMesh);

    const standNeck = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.48, 0.07),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 })
    );
    standNeck.position.set(0, -0.28, -0.05);
    monitorGroup.add(standNeck);

    // Mechanical Keyboard + Mouse + Coffee Mug
    const keyboard = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.03, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
    );
    keyboard.position.set(0, 0.8, -0.15);
    keyboard.castShadow = true;
    deskGroup.add(keyboard);

    const keyGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.015, 0.2),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    keyGlow.position.set(0, 0.816, -0.15);
    deskGroup.add(keyGlow);

    const mouse = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.035, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    mouse.position.set(0.48, 0.805, -0.13);
    deskGroup.add(mouse);

    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.062, 0.056, 0.13, 20),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 })
    );
    mug.position.set(-0.74, 0.85, -0.16);
    mug.castShadow = true;
    deskGroup.add(mug);

    const steamParticles: THREE.Mesh[] = [];
    const steamGeo = new THREE.SphereGeometry(0.024, 10, 10);
    const steamMat = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.45
    });
    for (let i = 0; i < 4; i++) {
      const p = new THREE.Mesh(steamGeo, steamMat.clone());
      p.position.set(-0.74, 0.96 + i * 0.08, -0.16);
      deskGroup.add(p);
      steamParticles.push(p);
    }

    // Swiveling Ergonomic Chair + Character Seated Pivot
    // Placing chair seat/back inside swivelGroup so chair + Suman smoothly swivel together!
    const seatSwivelGroup = new THREE.Group();
    seatSwivelGroup.position.set(0, 0, 0.56);
    stage.add(seatSwivelGroup);

    const chairPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.45, 16),
      legMat
    );
    chairPole.position.set(0, 0.28, 0.56);
    stage.add(chairPole);

    const chairBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.05, 5),
      legMat
    );
    chairBase.position.set(0, 0.04, 0.56);
    stage.add(chairBase);

    const chairSeat = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.09, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    chairSeat.position.set(0, 0.52, 0);
    chairSeat.castShadow = true;
    seatSwivelGroup.add(chairSeat);

    const chairBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.78, 0.09),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 })
    );
    chairBack.position.set(0, 0.94, 0.27);
    chairBack.rotation.x = 0.08;
    chairBack.castShadow = true;
    seatSwivelGroup.add(chairBack);

    // =========================================================================
    // Suman Das Character Rig (Real Photo Likeness + Expressive Face + Namaste Rig)
    // =========================================================================
    const devGroup = new THREE.Group();
    devGroup.position.set(0, 0.56, -0.02);
    seatSwivelGroup.add(devGroup);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xc98f6d, roughness: 0.56 });
    const overshirtMat = new THREE.MeshStandardMaterial({ color: 0x1c2c5b, roughness: 0.62 });
    const pocketMat = new THREE.MeshStandardMaterial({ color: 0x16244c, roughness: 0.65 });
    const zipperMat = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      metalness: 0.88,
      roughness: 0.2
    });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.76 });
    const beardMat = new THREE.MeshStandardMaterial({ color: 0x17171c, roughness: 0.82 });
    const creamPantsMat = new THREE.MeshStandardMaterial({ color: 0xd8d3c4, roughness: 0.72 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.9,
      roughness: 0.18
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.18
    });

    // Cream Trousers
    [-0.145, 0.145].forEach((lx) => {
      const thigh = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.088, 0.32, 8, 12),
        creamPantsMat
      );
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(lx, 0.06, -0.2);
      devGroup.add(thigh);

      const shin = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.078, 0.36, 8, 12),
        creamPantsMat
      );
      shin.position.set(lx, -0.22, -0.4);
      devGroup.add(shin);
    });

    // Breathing Torso Group
    const torsoGroup = new THREE.Group();
    devGroup.add(torsoGroup);

    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.245, 0.34, 14, 22),
      overshirtMat
    );
    torso.scale.set(1.1, 1, 0.86);
    torso.position.set(0, 0.34, -0.02);
    torso.rotation.x = -0.08;
    torso.castShadow = true;
    torsoGroup.add(torso);

    [-0.1, 0.1].forEach((cx) => {
      const collar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.08), pocketMat);
      collar.position.set(cx, 0.57, -0.14);
      collar.rotation.z = cx < 0 ? 0.32 : -0.32;
      collar.rotation.y = cx < 0 ? -0.35 : 0.35;
      torsoGroup.add(collar);
    });

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.09, 0.14, 16), skinMat);
    neck.position.set(0, 0.59, -0.07);
    torsoGroup.add(neck);

    const neckChain = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.008, 10, 28), silverMat);
    neckChain.rotation.x = Math.PI / 2.2;
    neckChain.position.set(0, 0.55, -0.1);
    torsoGroup.add(neckChain);

    const zipper = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.42, 0.02), zipperMat);
    zipper.position.set(0, 0.33, -0.225);
    zipper.rotation.x = -0.08;
    torsoGroup.add(zipper);

    [-0.125, 0.125].forEach((px) => {
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.12, 0.025), pocketMat);
      pocket.position.set(px, 0.39, -0.215);
      pocket.rotation.x = -0.08;
      torsoGroup.add(pocket);
    });

    // Expressive Head Rig
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.77, -0.075);
    torsoGroup.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.205, 32, 32), skinMat);
    head.scale.set(0.95, 1.04, 0.96);
    head.castShadow = true;
    headGroup.add(head);

    [-0.19, 0.19].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), skinMat);
      ear.scale.set(0.55, 1.15, 0.75);
      ear.position.set(ex, 0.0, 0.01);
      headGroup.add(ear);
    });

    // Animated Eyes (with natural blinking eyelids & catchlights) + Eyebrows + Cheeks
    const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
    const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const eyeGroups: THREE.Group[] = [];
    const browMeshes: THREE.Mesh[] = [];
    const cheekMeshes: THREE.Mesh[] = [];

    [-0.068, 0.068].forEach((ex, idx) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(ex, 0.032, -0.184);

      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.025, 14, 14), eyeWhiteMat);
      sclera.scale.set(1.22, 0.88, 0.58);
      eyeGroup.add(sclera);

      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.0145, 12, 12), pupilMat);
      pupil.position.set(0, 0, -0.013);
      eyeGroup.add(pupil);

      const catchlight = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 8, 8), catchlightMat);
      catchlight.position.set(0.005, 0.006, -0.024);
      eyeGroup.add(catchlight);

      headGroup.add(eyeGroup);
      eyeGroups.push(eyeGroup);

      // Expressive Eyebrows
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.015, 0.02), hairMat);
      brow.position.set(ex, 0.077, -0.184);
      brow.rotation.z = idx === 0 ? 0.08 : -0.08;
      headGroup.add(brow);
      browMeshes.push(brow);

      // Subtle animated smile cheeks
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), skinMat);
      cheek.scale.set(1.25, 0.65, 0.7);
      cheek.position.set(ex * 1.15, -0.01, -0.182);
      headGroup.add(cheek);
      cheekMeshes.push(cheek);
    });

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.055, 10), skinMat);
    nose.rotation.x = -Math.PI / 2.4;
    nose.position.set(0, -0.005, -0.205);
    headGroup.add(nose);

    const jawBeard = new THREE.Mesh(
      new THREE.SphereGeometry(0.207, 24, 24, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.42),
      beardMat
    );
    jawBeard.scale.set(0.95, 1.04, 0.98);
    jawBeard.position.set(0, -0.012, -0.008);
    headGroup.add(jawBeard);

    const mustache = new THREE.Mesh(
      new THREE.TorusGeometry(0.048, 0.013, 8, 16, Math.PI),
      beardMat
    );
    mustache.position.set(0, -0.052, -0.186);
    mustache.rotation.z = Math.PI;
    headGroup.add(mustache);

    // Animated Faint Natural Closed-Lip Smile (scales slightly wider & lifts on greeting!)
    const smileGroup = new THREE.Group();
    smileGroup.position.set(0, -0.07, -0.191);
    headGroup.add(smileGroup);

    const faintSmile = new THREE.Mesh(
      new THREE.TorusGeometry(0.033, 0.0048, 8, 18, Math.PI * 0.72),
      new THREE.MeshBasicMaterial({ color: 0x6b3a2e })
    );
    faintSmile.rotation.z = Math.PI * 1.14;
    smileGroup.add(faintSmile);

    // Wavy Dark Hair + Curly Fringe
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.214, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.53),
      hairMat
    );
    hairCap.scale.set(0.96, 1.02, 0.98);
    hairCap.position.set(0, 0.024, 0.015);
    hairCap.rotation.x = -0.16;
    headGroup.add(hairCap);

    [
      { x: -0.09, y: 0.145, z: -0.145, r: 0.052 },
      { x: -0.02, y: 0.158, z: -0.16, r: 0.058 },
      { x: 0.055, y: 0.15, z: -0.155, r: 0.05 },
      { x: 0.11, y: 0.13, z: -0.125, r: 0.046 },
      { x: -0.04, y: 0.195, z: -0.06, r: 0.064 },
      { x: 0.05, y: 0.19, z: -0.05, r: 0.06 }
    ].forEach((curl) => {
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(curl.r, 14, 14), hairMat);
      tuft.scale.set(1.15, 0.85, 1.05);
      tuft.position.set(curl.x, curl.y, curl.z);
      headGroup.add(tuft);
    });

    // Multi-Joint Articulated Arms (Shoulder -> Elbow -> Forearm -> Wrist -> Palm)
    interface ArmRig {
      shoulder: THREE.Group;
      elbow: THREE.Group;
      wrist: THREE.Group;
    }

    const createArticulatedArm = (side: -1 | 1): ArmRig => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.275, 0.49, -0.04);
      torsoGroup.add(shoulder);

      const upperSleeve = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.068, 0.22, 8, 14),
        overshirtMat
      );
      upperSleeve.position.set(0, -0.12, 0);
      upperSleeve.castShadow = true;
      shoulder.add(upperSleeve);

      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.018, 10, 20), pocketMat);
      cuff.position.set(0, -0.23, 0);
      cuff.rotation.x = Math.PI / 2;
      shoulder.add(cuff);

      const elbow = new THREE.Group();
      elbow.position.set(0, -0.24, 0);
      shoulder.add(elbow);

      const forearm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.048, 0.22, 8, 14),
        skinMat
      );
      forearm.position.set(0, -0.12, 0);
      forearm.castShadow = true;
      elbow.add(forearm);

      // Accessories: side -1 (right arm) silver bracelet, side +1 (left arm) gold watch
      if (side === -1) {
        const bracelet = new THREE.Mesh(
          new THREE.TorusGeometry(0.05, 0.008, 10, 22),
          silverMat
        );
        bracelet.position.set(0, -0.21, 0);
        bracelet.rotation.x = Math.PI / 2;
        elbow.add(bracelet);
      } else {
        const watchBand = new THREE.Mesh(
          new THREE.TorusGeometry(0.051, 0.011, 10, 22),
          goldMat
        );
        watchBand.position.set(0, -0.21, 0);
        watchBand.rotation.x = Math.PI / 2;
        elbow.add(watchBand);

        const watchDial = new THREE.Mesh(
          new THREE.CylinderGeometry(0.027, 0.027, 0.015, 16),
          goldMat
        );
        watchDial.position.set(0, -0.21, -0.045);
        watchDial.rotation.x = Math.PI / 2;
        elbow.add(watchDial);
      }

      const wrist = new THREE.Group();
      wrist.position.set(0, -0.25, 0);
      elbow.add(wrist);

      // Flat articulated palm + fingers so both palms press cleanly together in Namaste!
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.115, 0.072), skinMat);
      palm.position.set(0, -0.05, 0);
      palm.castShadow = true;
      wrist.add(palm);

      return { shoulder, elbow, wrist };
    };

    const leftArm = createArticulatedArm(-1);
    const rightArm = createArticulatedArm(1);

    // Holographic Earth Globe ("Dream of Changing the World")
    const dreamGlobeGroup = new THREE.Group();
    dreamGlobeGroup.position.set(0.08, 2.24, -0.82);
    stage.add(dreamGlobeGroup);

    const earthCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 32, 32),
      new THREE.MeshStandardMaterial({
        color: 0x0ea5e9,
        emissive: 0x0369a1,
        emissiveIntensity: 0.55,
        transparent: true,
        opacity: 0.52,
        roughness: 0.25
      })
    );
    dreamGlobeGroup.add(earthCore);

    const earthWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.445, 2),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.45
      })
    );
    dreamGlobeGroup.add(earthWire);

    const nodeGeo = new THREE.SphereGeometry(0.024, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    [
      [0.32, 0.22, 0.16],
      [-0.25, 0.28, 0.22],
      [0.14, -0.18, 0.36],
      [-0.36, -0.08, -0.22],
      [0.24, 0.12, -0.33],
      [-0.1, 0.39, -0.15]
    ].forEach(([cx, cy, cz]) => {
      const dot = new THREE.Mesh(nodeGeo, nodeMat);
      dot.position.set(cx, cy, cz);
      earthWire.add(dot);
    });

    const orbit1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.012, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.72 })
    );
    orbit1.rotation.x = Math.PI / 2.6;
    orbit1.rotation.y = 0.4;
    dreamGlobeGroup.add(orbit1);

    const orbit2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.74, 0.01, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.58 })
    );
    orbit2.rotation.x = -Math.PI / 3;
    orbit2.rotation.y = -0.5;
    dreamGlobeGroup.add(orbit2);

    // Revolving Circular Tech Symbol Orbs (Azure, .NET, Angular, React, Node, PostgreSQL) tightly around the globe
    const techOrbitGroup = new THREE.Group();
    dreamGlobeGroup.add(techOrbitGroup);

    const orbitTechItems = [
      { symbol: 'A', color: '#38bdf8', sub: 'AZ' },
      { symbol: '.NET', color: '#a78bfa', sub: '' },
      { symbol: 'Ng', color: '#fb7185', sub: '' },
      { symbol: '⚛', color: '#22d3ee', sub: '' },
      { symbol: 'JS', color: '#34d399', sub: '' },
      { symbol: 'DB', color: '#60a5fa', sub: '' }
    ];

    orbitTechItems.forEach((item, idx) => {
      const c = document.createElement('canvas');
      c.width = 96;
      c.height = 96;
      const cx = c.getContext('2d')!;
      cx.fillStyle = 'rgba(9, 13, 24, 0.92)';
      cx.strokeStyle = item.color;
      cx.lineWidth = 5;
      cx.beginPath();
      cx.arc(48, 48, 38, 0, Math.PI * 2);
      cx.fill();
      cx.stroke();
      cx.fillStyle = item.color;
      cx.font = item.symbol.length > 2 ? 'bold 24px monospace' : 'bold 34px sans-serif';
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      cx.fillText(item.symbol, 48, 50);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false })
      );
      const a = (idx * Math.PI * 2) / orbitTechItems.length;
      sprite.position.set(Math.cos(a) * 0.64, Math.sin(a) * 0.64, 0);
      sprite.scale.set(0.22, 0.22, 1);
      techOrbitGroup.add(sprite);
    });

    const sparkCount = 28;
    const sparks: { mesh: THREE.Mesh; speed: number; angle: number; radius: number }[] = [];
    const sparkGeo = new THREE.OctahedronGeometry(0.026, 0);
    for (let i = 0; i < sparkCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xfbbf24 : i % 2 === 0 ? 0x22d3ee : 0x818cf8,
        transparent: true,
        opacity: 0.85
      });
      const mesh = new THREE.Mesh(sparkGeo, mat);
      const radius = 0.28 + Math.random() * 1.1;
      const angle = Math.random() * Math.PI * 2;
      mesh.position.set(
        Math.cos(angle) * radius,
        0.9 + Math.random() * 1.8,
        -0.6 + Math.sin(angle) * 0.45
      );
      stage.add(mesh);
      sparks.push({ mesh, speed: 0.25 + Math.random() * 0.45, angle, radius });
    }

    // Drag + Mouse Parallax
    let targetRotY = 0.0;
    let targetRotX = 0.02;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      domEl.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.28, Math.min(0.32, targetRotX + dy * 0.004));
        prevX = e.clientX;
        prevY = e.clientY;
      } else {
        const rect = domEl.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        targetRotY = nx * 0.22;
        targetRotX = 0.02 + ny * 0.06;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      domEl.style.cursor = 'grab';
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(260, entry.contentRect.width);
        const h = Math.max(300, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let lastDraw = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const boost = dreamRef.current;

      // Timeline since page load or Replay Namaste:
      // 0.0s - 0.8s : smoothly swivel toward viewer & bring palms together
      // 0.8s - 3.3s : hold warm Namaste greeting with gentle bow & faint smile
      // 3.3s - 4.7s : smoothly swivel back to desk & place hands onto keyboard
      // 4.7s+       : active coding, typing, blinking & gazing up at holographic Earth
      const gSec = (performance.now() - greetStartRef.current) / 1000;
      let greetBlend = 0;
      let bowFactor = 0;
      let nextPhase: 'namaste' | 'returning' | 'coding' = 'coding';

      if (gSec < 0.85) {
        greetBlend = easeInOutCubic(gSec / 0.85);
        bowFactor = easeInOutCubic(Math.max(0, (gSec - 0.35) / 0.5));
        nextPhase = 'namaste';
      } else if (gSec < 3.3) {
        greetBlend = 1;
        bowFactor = 1 - Math.sin(((gSec - 0.85) / 2.45) * Math.PI) * 0.15;
        nextPhase = 'namaste';
      } else if (gSec < 4.7) {
        const backT = (gSec - 3.3) / 1.4;
        greetBlend = 1 - easeInOutCubic(backT);
        bowFactor = greetBlend;
        nextPhase = 'returning';
      } else {
        greetBlend = 0;
        bowFactor = 0;
        nextPhase = 'coding';
      }

      if (phaseRef.current !== nextPhase) {
        phaseRef.current = nextPhase;
        setPhaseLabel(nextPhase);
      }

      stage.rotation.y += (targetRotY - stage.rotation.y) * 0.06;
      stage.rotation.x += (targetRotX - stage.rotation.x) * 0.06;

      // Smoothly swivel chair + character to face camera (-1.05 rad) then back to desk (0 rad)
      const targetSwivel = greetBlend * -1.05;
      seatSwivelGroup.rotation.y += (targetSwivel - seatSwivelGroup.rotation.y) * 0.1;

      // Subtle living chest breathing
      torsoGroup.scale.y = 1 + Math.sin(elapsed * 2.2) * 0.012;

      // Multi-joint arm animation: Coding Pose vs. Namaste Palms Together
      const typeLeft = Math.sin(elapsed * 13) * 0.08;
      const typeRight = Math.cos(elapsed * 13 + 1.2) * 0.08;

      // Left arm (-1): negative shoulderZ pushes elbow outward, positive elbowZ folds forearm inward to chest center
      const lShoulderX = THREE.MathUtils.lerp(0.58 + typeLeft * 0.3, 0.32, greetBlend);
      const lShoulderZ = THREE.MathUtils.lerp(-0.1, -0.22, greetBlend);
      const lElbowX = THREE.MathUtils.lerp(0.98 + typeLeft, 1.72, greetBlend);
      const lElbowZ = THREE.MathUtils.lerp(0.22, 0.72, greetBlend);
      const lWristZ = THREE.MathUtils.lerp(1.4, -0.1, greetBlend);

      leftArm.shoulder.rotation.set(lShoulderX, 0, lShoulderZ);
      leftArm.elbow.rotation.set(lElbowX, 0, lElbowZ);
      leftArm.wrist.rotation.set(0.12 * greetBlend, 0, lWristZ);

      // Right arm (+1): positive shoulderZ pushes elbow outward, negative elbowZ folds forearm inward to chest center
      const rShoulderX = THREE.MathUtils.lerp(0.58 + typeRight * 0.3, 0.32, greetBlend);
      const rShoulderZ = THREE.MathUtils.lerp(0.1, 0.22, greetBlend);
      const rElbowX = THREE.MathUtils.lerp(0.98 + typeRight, 1.72, greetBlend);
      const rElbowZ = THREE.MathUtils.lerp(-0.22, -0.72, greetBlend);
      const rWristZ = THREE.MathUtils.lerp(-1.4, 0.1, greetBlend);

      rightArm.shoulder.rotation.set(rShoulderX, 0, rShoulderZ);
      rightArm.elbow.rotation.set(rElbowX, 0, rElbowZ);
      rightArm.wrist.rotation.set(0.12 * greetBlend, 0, rWristZ);

      // Head: warm respectful bow + eye contact on Namaste -> look at screen & Earth while coding
      const earthGlance = Math.max(0, Math.sin(elapsed * 0.58));
      const codingHeadX = boost ? 0.04 + earthGlance * 0.26 : -0.1;
      const namasteHeadX = -0.11 * bowFactor;

      headGroup.rotation.x = THREE.MathUtils.lerp(codingHeadX, namasteHeadX, greetBlend);
      headGroup.rotation.y = THREE.MathUtils.lerp(
        Math.sin(elapsed * 0.9) * 0.08,
        0.04,
        greetBlend
      );

      // Natural blinking (~every 3.6 seconds)
      const blinkCycle = elapsed % 3.6;
      const blinkScale =
        blinkCycle > 3.44 ? Math.max(0.12, Math.abs(Math.sin((blinkCycle - 3.44) * 20))) : 1;
      eyeGroups.forEach((eg) => {
        eg.scale.y = blinkScale;
      });

      // Faint natural smile lifts gently during Namaste & whenever glancing at Earth dream
      const smileEnergy = Math.max(greetBlend, boost ? earthGlance * 0.65 : 0);
      smileGroup.scale.set(1 + smileEnergy * 0.16, 1 + smileEnergy * 0.22, 1);
      smileGroup.position.y = -0.071 + smileEnergy * 0.004;

      browMeshes.forEach((brow, idx) => {
        brow.position.y = 0.077 + smileEnergy * 0.006;
        brow.rotation.z = (idx === 0 ? 0.08 : -0.08) + smileEnergy * (idx === 0 ? 0.04 : -0.04);
      });

      cheekMeshes.forEach((cheek) => {
        cheek.position.y = -0.012 + smileEnergy * 0.008;
      });

      // Holographic Earth & Orbits
      const spinSpeed = boost ? 0.72 : 0.28;
      earthWire.rotation.y = elapsed * spinSpeed;
      earthCore.rotation.y = elapsed * spinSpeed * 0.6;
      dreamGlobeGroup.position.y = 2.24 + Math.sin(elapsed * 1.6) * 0.07;

      orbit1.rotation.z = elapsed * (boost ? 1.1 : 0.45);
      orbit2.rotation.z = -elapsed * (boost ? 0.85 : 0.35);
      techOrbitGroup.rotation.z = elapsed * (boost ? 0.55 : 0.3);

      globeGlow.intensity = boost ? 2.8 + Math.sin(elapsed * 3) * 0.5 : 1.4;
      screenGlow.intensity = 2.3 + Math.sin(elapsed * 4) * 0.3;

      steamParticles.forEach((p, idx) => {
        const cycle = (elapsed * 0.45 + idx * 0.25) % 1;
        p.position.y = 0.94 + cycle * 0.34;
        p.position.x = -0.74 + Math.sin(elapsed * 2 + idx) * 0.025;
        (p.material as THREE.MeshBasicMaterial).opacity = (1 - cycle) * 0.42;
      });

      sparks.forEach((s, idx) => {
        const mult = boost ? 1.6 : 0.75;
        s.mesh.position.y += s.speed * mult * 0.012;
        s.mesh.rotation.y += 0.03;
        s.mesh.rotation.x += 0.02;
        if (s.mesh.position.y > 2.95) {
          s.mesh.position.y = 0.85;
          s.mesh.position.x = Math.cos(s.angle + elapsed) * s.radius;
        }
        (s.mesh.material as THREE.MeshBasicMaterial).opacity = boost
          ? 0.55 + Math.sin(elapsed * 3 + idx) * 0.35
          : 0.3;
      });

      if (elapsed - lastDraw > 0.05) {
        drawScreen(elapsed, boost);
        lastDraw = elapsed;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      screenTexture.dispose();
      renderer.dispose();
    };
  }, [theme]);

  if (webglError) {
    return (
      <div className="scene3d-fallback">
        <Globe size={44} color="var(--accent-cyan)" />
        <span>Interactive 3D Developer Workspace</span>
      </div>
    );
  }

  return (
    <div className="scene3d-shell">
      <div className="scene3d-hud-top" style={{ justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="icon-btn"
          style={{
            height: '30px',
            fontSize: '0.73rem',
            borderColor: dreamMode ? 'var(--accent-amber)' : undefined
          }}
          onClick={() => setDreamMode((prev) => !prev)}
        >
          <Globe size={13} color={dreamMode ? 'var(--accent-amber)' : 'var(--accent-cyan)'} />
          <span>{dreamMode ? 'Dream: ON' : 'Coding'}</span>
        </button>
      </div>

      <div ref={mountRef} className="scene3d-canvas" />

      <div className="scene3d-caption">
        {phaseLabel === 'namaste'
          ? 'Namaste! Welcome to my workspace.'
          : 'Building with code, dreaming of global impact.'}
      </div>
    </div>
  );
}
