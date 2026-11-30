"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LIME = 0xc6ff45;
const YELLOW = 0xf0b900;
const MUTED_GREEN = 0x2e3b26;
const DIM_BORDER = 0x182414;
const CRITICAL = 0xff5757;
const HIGH = 0xff8c32;
const INFO = 0x60a5fa;

function createNodeTexture() {
  const nodeCanvas = document.createElement("canvas");
  nodeCanvas.width = 32;
  nodeCanvas.height = 32;
  const nCtx = nodeCanvas.getContext("2d");
  if (nCtx) {
    const grad = nCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.35, "rgba(198,255,69,0.9)");
    grad.addColorStop(0.7, "rgba(198,255,69,0.2)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    nCtx.fillStyle = grad;
    nCtx.fillRect(0, 0, 32, 32);
  }
  return new THREE.CanvasTexture(nodeCanvas);
}

function createRing(
  r: number,
  tiltX: number,
  tiltY: number,
  color: number,
  opacity: number
) {
  const pts: THREE.Vector3[] = [];
  const segs = 64;
  for (let i = 0; i <= segs; i++) {
    const theta = (i / segs) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(theta) * r, 0, Math.sin(theta) * r));
  }
  const geom = new THREE.BufferGeometry().setFromPoints(pts);
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
  });
  const line = new THREE.Line(geom, mat);
  line.rotation.x = tiltX;
  line.rotation.y = tiltY;
  return line;
}

export default function CyberStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a08, 0.032);

    let width = window.innerWidth;
    let height = window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    camera.position.set(0, 0, isMobile ? 18 : 15);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const nodeTex = createNodeTexture();

    const dustCount = isMobile ? 48 : 110;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 28;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    const dustGeom = new THREE.BufferGeometry();
    dustGeom.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.1,
      map: nodeTex,
      color: LIME,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dust = new THREE.Points(dustGeom, dustMat);
    scene.add(dust);

    const heroGroup = new THREE.Group();
    heroGroup.position.set(isMobile ? 0 : 3.4, isMobile ? 0.4 : 0.15, 0);
    rootGroup.add(heroGroup);

    const coreIcosaGeom = new THREE.IcosahedronGeometry(1.65, 1);
    const coreIcosaMat = new THREE.MeshBasicMaterial({
      color: LIME,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const coreIcosa = new THREE.Mesh(coreIcosaGeom, coreIcosaMat);
    heroGroup.add(coreIcosa);

    const coreOctaGeom = new THREE.OctahedronGeometry(0.78, 0);
    const coreOctaMat = new THREE.MeshBasicMaterial({
      color: YELLOW,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const coreOcta = new THREE.Mesh(coreOctaGeom, coreOctaMat);
    heroGroup.add(coreOcta);

    const heroNodeCount = isMobile ? 28 : 52;
    const heroRadius = 3.15;
    const heroNodePositions: THREE.Vector3[] = [];
    const heroPosArray = new Float32Array(heroNodeCount * 3);
    const heroColArray = new Float32Array(heroNodeCount * 3);
    const cLime = new THREE.Color(LIME);
    const cYellow = new THREE.Color(YELLOW);

    for (let i = 0; i < heroNodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / heroNodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = heroRadius + (Math.random() - 0.5) * 0.28;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      heroNodePositions.push(new THREE.Vector3(x, y, z));
      heroPosArray[i * 3] = x;
      heroPosArray[i * 3 + 1] = y;
      heroPosArray[i * 3 + 2] = z;
      const c = i % 4 === 0 ? cYellow : cLime;
      heroColArray[i * 3] = c.r;
      heroColArray[i * 3 + 1] = c.g;
      heroColArray[i * 3 + 2] = c.b;
    }

    const heroNodesGeom = new THREE.BufferGeometry();
    heroNodesGeom.setAttribute("position", new THREE.BufferAttribute(heroPosArray, 3));
    heroNodesGeom.setAttribute("color", new THREE.BufferAttribute(heroColArray, 3));
    const heroNodesMat = new THREE.PointsMaterial({
      size: 0.34,
      map: nodeTex,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    heroGroup.add(new THREE.Points(heroNodesGeom, heroNodesMat));

    const heroLineIndices: number[] = [];
    const maxHeroDist = isMobile ? 1.85 : 2.15;
    for (let i = 0; i < heroNodeCount; i++) {
      for (let j = i + 1; j < heroNodeCount; j++) {
        if (heroNodePositions[i].distanceTo(heroNodePositions[j]) < maxHeroDist) {
          heroLineIndices.push(i, j);
        }
      }
    }
    const heroLinesGeom = new THREE.BufferGeometry();
    heroLinesGeom.setAttribute("position", new THREE.BufferAttribute(heroPosArray, 3));
    heroLinesGeom.setIndex(heroLineIndices);
    const heroLinesMat = new THREE.LineBasicMaterial({
      color: MUTED_GREEN,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    });
    heroGroup.add(new THREE.LineSegments(heroLinesGeom, heroLinesMat));

    const ring1 = createRing(4.25, Math.PI / 4, Math.PI / 6, LIME, 0.32);
    const ring2 = createRing(4.85, -Math.PI / 3, Math.PI / 5, YELLOW, 0.2);
    const ring3 = createRing(3.85, Math.PI / 8, -Math.PI / 3, LIME, 0.22);
    heroGroup.add(ring1, ring2, ring3);

    const sweepSegments = 22;
    const sweepPositions = new Float32Array((sweepSegments + 2) * 3);
    const sweepColors = new Float32Array((sweepSegments + 2) * 3);
    sweepColors[0] = 0.77;
    sweepColors[1] = 1;
    sweepColors[2] = 0.27;
    const sweepAngle = Math.PI / 3;
    const sweepRadius = 4.15;
    for (let i = 0; i <= sweepSegments; i++) {
      const a = (i / sweepSegments) * sweepAngle;
      sweepPositions[(i + 1) * 3] = Math.cos(a) * sweepRadius;
      sweepPositions[(i + 1) * 3 + 2] = Math.sin(a) * sweepRadius;
      const alpha = 1 - i / sweepSegments;
      sweepColors[(i + 1) * 3] = 0.77 * alpha;
      sweepColors[(i + 1) * 3 + 1] = alpha;
      sweepColors[(i + 1) * 3 + 2] = 0.27 * alpha;
    }
    const sweepIndices: number[] = [];
    for (let i = 1; i <= sweepSegments; i++) sweepIndices.push(0, i, i + 1);
    const sweepGeom = new THREE.BufferGeometry();
    sweepGeom.setAttribute("position", new THREE.BufferAttribute(sweepPositions, 3));
    sweepGeom.setAttribute("color", new THREE.BufferAttribute(sweepColors, 3));
    sweepGeom.setIndex(sweepIndices);
    const sweepMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sweepMesh = new THREE.Mesh(sweepGeom, sweepMat);
    heroGroup.add(sweepMesh);

    const capGroup = new THREE.Group();
    capGroup.position.set(isMobile ? 0 : 2.8, 0, 0);
    capGroup.visible = false;
    rootGroup.add(capGroup);
    const capCore = new THREE.Mesh(
      new THREE.TorusGeometry(2.4, 0.035, 8, isMobile ? 48 : 80),
      new THREE.MeshBasicMaterial({
        color: LIME,
        transparent: true,
        opacity: 0.35,
      })
    );
    capCore.rotation.x = Math.PI / 2.4;
    capGroup.add(capCore);
    const capInner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.9, 0),
      new THREE.MeshBasicMaterial({
        color: YELLOW,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      })
    );
    capGroup.add(capInner);
    const capOrbits = [
      createRing(3.2, 0.6, 0.4, LIME, 0.22),
      createRing(3.8, -0.5, 0.8, YELLOW, 0.14),
    ];
    capGroup.add(...capOrbits);

    const modulesGroup = new THREE.Group();
    modulesGroup.visible = false;
    rootGroup.add(modulesGroup);
    const hubGeom = new THREE.DodecahedronGeometry(1.25, 0);
    const hubMat = new THREE.MeshBasicMaterial({
      color: LIME,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const hubMesh = new THREE.Mesh(hubGeom, hubMat);
    modulesGroup.add(hubMesh);

    const moduleNodes: {
      mesh: THREE.Mesh;
      initialPos: THREE.Vector3;
      pulseRate: number;
      mat: THREE.MeshBasicMaterial;
    }[] = [];
    const moduleLinePoints: THREE.Vector3[] = [];
    const modSatelliteGeom = new THREE.BoxGeometry(0.38, 0.38, 0.38);
    const moduleCount = 9;

    for (let i = 0; i < moduleCount; i++) {
      const angle = (i / moduleCount) * Math.PI * 2;
      const elevation = (i % 2 === 0 ? 0.75 : -0.75) * Math.sin(angle * 2);
      const pos = new THREE.Vector3(
        Math.cos(angle) * 4.6,
        elevation,
        Math.sin(angle) * 4.6
      );
      const satMat = new THREE.MeshBasicMaterial({
        color: i === 7 ? YELLOW : LIME,
        wireframe: true,
        transparent: true,
        opacity: 0.82,
      });
      const satMesh = new THREE.Mesh(modSatelliteGeom, satMat);
      satMesh.position.copy(pos);
      modulesGroup.add(satMesh);
      moduleNodes.push({
        mesh: satMesh,
        initialPos: pos.clone(),
        pulseRate: 1.4 + i * 0.18,
        mat: satMat,
      });
      moduleLinePoints.push(new THREE.Vector3(0, 0, 0), pos);
    }

    const modLinesGeom = new THREE.BufferGeometry().setFromPoints(moduleLinePoints);
    const modLinesMat = new THREE.LineBasicMaterial({
      color: MUTED_GREEN,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    });
    modulesGroup.add(new THREE.LineSegments(modLinesGeom, modLinesMat));

    const pulseCount = 9;
    const pulsePositions = new Float32Array(pulseCount * 3);
    const pulseGeom = new THREE.BufferGeometry();
    pulseGeom.setAttribute("position", new THREE.BufferAttribute(pulsePositions, 3));
    const pulseMat = new THREE.PointsMaterial({
      size: 0.4,
      map: nodeTex,
      color: LIME,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulsePoints = new THREE.Points(pulseGeom, pulseMat);
    modulesGroup.add(pulsePoints);

    const terminalGroup = new THREE.Group();
    terminalGroup.visible = false;
    rootGroup.add(terminalGroup);
    const streamCount = isMobile ? 50 : 110;
    const streamPositions = new Float32Array(streamCount * 3);
    const streamSpeeds: number[] = [];
    for (let i = 0; i < streamCount; i++) {
      streamPositions[i * 3] = (Math.random() - 0.5) * 16;
      streamPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      streamPositions[i * 3 + 2] = (Math.random() - 0.5) * 18;
      streamSpeeds.push(2.2 + Math.random() * 4);
    }
    const streamGeom = new THREE.BufferGeometry();
    streamGeom.setAttribute("position", new THREE.BufferAttribute(streamPositions, 3));
    const streamMat = new THREE.PointsMaterial({
      size: 0.22,
      map: nodeTex,
      color: LIME,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    terminalGroup.add(new THREE.Points(streamGeom, streamMat));
    const termWireGeom = new THREE.BoxGeometry(9.2, 5.4, 2.8);
    const termWireMat = new THREE.MeshBasicMaterial({
      color: DIM_BORDER,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const termWireMesh = new THREE.Mesh(termWireGeom, termWireMat);
    terminalGroup.add(termWireMesh);

    const reportsGroup = new THREE.Group();
    reportsGroup.visible = false;
    rootGroup.add(reportsGroup);
    const tierColors = [INFO, LIME, YELLOW, HIGH, CRITICAL];
    const reportPlanes: THREE.LineSegments[] = [];
    for (let i = 0; i < 5; i++) {
      const planeWidth = 6.8 - i * 0.45;
      const planeHeight = 4.3 - i * 0.28;
      const planePts = [
        new THREE.Vector3(-planeWidth / 2, 0, -planeHeight / 2),
        new THREE.Vector3(planeWidth / 2, 0, -planeHeight / 2),
        new THREE.Vector3(planeWidth / 2, 0, -planeHeight / 2),
        new THREE.Vector3(planeWidth / 2, 0, planeHeight / 2),
        new THREE.Vector3(planeWidth / 2, 0, planeHeight / 2),
        new THREE.Vector3(-planeWidth / 2, 0, planeHeight / 2),
        new THREE.Vector3(-planeWidth / 2, 0, planeHeight / 2),
        new THREE.Vector3(-planeWidth / 2, 0, -planeHeight / 2),
      ];
      const pLine = new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(planePts),
        new THREE.LineBasicMaterial({
          color: tierColors[i],
          transparent: true,
          opacity: 0.34 - i * 0.03,
          blending: THREE.AdditiveBlending,
        })
      );
      pLine.position.y = (i - 2) * 0.85;
      pLine.rotation.x = Math.PI / 5;
      pLine.rotation.z = -Math.PI / 10;
      reportsGroup.add(pLine);
      reportPlanes.push(pLine);
    }
    const reportCubes: THREE.Mesh[] = [];
    const rCubeGeom = new THREE.BoxGeometry(0.32, 0.32, 0.32);
    for (let i = 0; i < 8; i++) {
      const cube = new THREE.Mesh(
        rCubeGeom,
        new THREE.MeshBasicMaterial({
          color: tierColors[i % 5],
          wireframe: true,
          transparent: true,
          opacity: 0.68,
        })
      );
      cube.position.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
      reportsGroup.add(cube);
      reportCubes.push(cube);
    }

    const installGroup = new THREE.Group();
    installGroup.visible = false;
    rootGroup.add(installGroup);
    const chevronLine = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-1.2, 1.2, 0),
        new THREE.Vector3(0.6, 0, 0),
        new THREE.Vector3(0.6, 0, 0),
        new THREE.Vector3(-1.2, -1.2, 0),
      ]),
      new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.78 })
    );
    chevronLine.position.set(-2, 0.4, 0);
    installGroup.add(chevronLine);
    const cursorLine = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(1.2, -1.0, 0),
        new THREE.Vector3(2.4, -1.0, 0),
      ]),
      new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.9 })
    );
    cursorLine.position.set(-0.6, 0.4, 0);
    installGroup.add(cursorLine);
    const ringCmd = createRing(4.4, Math.PI / 4, 0, LIME, 0.2);
    const ringCmd2 = createRing(5.1, -Math.PI / 4, Math.PI / 3, YELLOW, 0.14);
    installGroup.add(ringCmd, ringCmd2);

    const footerGroup = new THREE.Group();
    footerGroup.visible = false;
    rootGroup.add(footerGroup);
    const fGridGeom = new THREE.PlaneGeometry(22, 16, 14, 10);
    const fGridMat = new THREE.MeshBasicMaterial({
      color: MUTED_GREEN,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const fGridMesh = new THREE.Mesh(fGridGeom, fGridMat);
    fGridMesh.rotation.x = -Math.PI / 2.5;
    fGridMesh.position.y = -3;
    footerGroup.add(fGridMesh);

    const world = {
      camY: 0,
      camZ: isMobile ? 18 : 15,
      rootX: 0,
      coreScale: 1,
      heroOpacity: 1,
    };

    const setWorldProgress = (value: number) => {
      document.documentElement.style.setProperty("--cx-world-progress", String(value));
    };

    const triggers: ScrollTrigger[] = [];
    const bindScene = (
      id: string,
      group: THREE.Group,
      opts: { camY: number; camZ: number; rootX: number; coreScale?: number; heroOpacity?: number }
    ) => {
      const el = document.getElementById(id);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 65%",
        end: "bottom 35%",
        onToggle: (self) => {
          group.visible = self.isActive || id === "hero";
          if (!self.isActive) return;
          world.camY = opts.camY;
          world.camZ = opts.camZ;
          world.rootX = isMobile ? 0 : opts.rootX;
          if (opts.coreScale !== undefined) world.coreScale = opts.coreScale;
          if (opts.heroOpacity !== undefined) world.heroOpacity = opts.heroOpacity;
        },
      });
      triggers.push(st);
    };

    bindScene("hero", heroGroup, {
      camY: 0,
      camZ: isMobile ? 18 : 15,
      rootX: 0,
      coreScale: 1,
      heroOpacity: 1,
    });
    bindScene("capabilities", capGroup, {
      camY: 0,
      camZ: isMobile ? 17 : 14.2,
      rootX: 1.1,
      coreScale: 0.72,
      heroOpacity: 0.18,
    });
    bindScene("modules", modulesGroup, {
      camY: 0,
      camZ: isMobile ? 17.5 : 14.6,
      rootX: 0.4,
      coreScale: 0.35,
      heroOpacity: 0,
    });
    bindScene("terminal", terminalGroup, {
      camY: 0,
      camZ: isMobile ? 16.5 : 13.8,
      rootX: 0,
      coreScale: 0.2,
      heroOpacity: 0,
    });
    bindScene("reports", reportsGroup, {
      camY: 0,
      camZ: isMobile ? 17 : 14.4,
      rootX: -1.1,
      coreScale: 0.15,
      heroOpacity: 0,
    });
    bindScene("installation", installGroup, {
      camY: 0,
      camZ: isMobile ? 16.8 : 14,
      rootX: 1.4,
      coreScale: 0.12,
      heroOpacity: 0,
    });
    bindScene("opensource", footerGroup, {
      camY: -0.4,
      camZ: isMobile ? 18 : 16,
      rootX: 0,
      coreScale: 0.1,
      heroOpacity: 0,
    });

    const pageTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => setWorldProgress(self.progress),
    });
    triggers.push(pageTrigger);

    let focusedModule = -1;
    const onModuleFocus = (event: Event) => {
      const detail = (event as CustomEvent<{ index: number }>).detail;
      focusedModule = detail?.index ?? -1;
    };
    window.addEventListener("cx-module-focus", onModuleFocus);

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.05;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.05;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let isTabVisible = true;
    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    let animationFrameId = 0;
    const clock = new THREE.Clock();
    const lerp = 0.075;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isTabVisible) return;

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      camera.position.y += (world.camY - camera.position.y) * lerp;
      camera.position.z += (world.camZ - camera.position.z) * lerp;
      rootGroup.position.x += (world.rootX - rootGroup.position.x) * 0.05;
      heroGroup.scale.setScalar(
        heroGroup.scale.x + (world.coreScale - heroGroup.scale.x) * 0.06
      );
      coreIcosaMat.opacity = 0.34 * world.heroOpacity;
      coreOctaMat.opacity = 0.7 * Math.max(world.heroOpacity, 0.15);
      heroGroup.visible = world.heroOpacity > 0.04 || world.coreScale > 0.25;

      mouseX += (targetMouseX - mouseX) * 0.045;
      mouseY += (targetMouseY - mouseY) * 0.045;
      rootGroup.rotation.y = mouseX * 0.22;
      rootGroup.rotation.x = -mouseY * 0.16;

      if (!prefersReducedMotion) {
        dust.rotation.y += delta * 0.025;
        dust.rotation.x += delta * 0.01;

        if (heroGroup.visible) {
          heroGroup.rotation.y += delta * 0.22;
          coreIcosa.rotation.y -= delta * 0.32;
          coreOcta.rotation.y += delta * 0.55;
          ring1.rotation.z += delta * 0.14;
          ring2.rotation.z -= delta * 0.16;
          ring3.rotation.y += delta * 0.11;
          sweepMesh.rotation.y += delta * 1.35;
          const p = 1 + Math.sin(time * 2) * 0.035;
          coreIcosa.scale.set(p, p, p);
        }

        if (capGroup.visible) {
          capInner.rotation.y += delta * 0.4;
          capCore.rotation.z += delta * 0.12;
          capOrbits[0].rotation.z += delta * 0.18;
          capOrbits[1].rotation.y -= delta * 0.14;
        }

        if (modulesGroup.visible) {
          hubMesh.rotation.y += delta * 0.28;
          hubMesh.rotation.x += delta * 0.12;
          const posAttr = pulseGeom.attributes.position as THREE.BufferAttribute;
          const posArr = posAttr.array as Float32Array;
          moduleNodes.forEach((node, i) => {
            const highlight = focusedModule === i;
            node.mat.opacity = highlight ? 1 : 0.82;
            node.mesh.scale.setScalar(highlight ? 1.35 : 1);
            node.mesh.position.y =
              node.initialPos.y + Math.sin(time * node.pulseRate) * 0.22;
            node.mesh.rotation.y += delta * 0.75;
            node.mesh.rotation.x += delta * 0.45;
            const pulseProgress = (time * 0.55 + i * 0.11) % 1;
            posArr[i * 3] = node.initialPos.x * pulseProgress;
            posArr[i * 3 + 1] = node.mesh.position.y * pulseProgress;
            posArr[i * 3 + 2] = node.initialPos.z * pulseProgress;
          });
          posAttr.needsUpdate = true;
        }

        if (terminalGroup.visible) {
          const sPos = streamGeom.attributes.position as THREE.BufferAttribute;
          const sArr = sPos.array as Float32Array;
          for (let i = 0; i < streamCount; i++) {
            sArr[i * 3 + 2] += delta * streamSpeeds[i] * 3.6;
            if (sArr[i * 3 + 2] > 10) sArr[i * 3 + 2] = -12;
          }
          sPos.needsUpdate = true;
          termWireMesh.rotation.y += delta * 0.1;
        }

        if (reportsGroup.visible) {
          reportPlanes.forEach((plane, i) => {
            plane.rotation.y = Math.sin(time * 0.35 + i * 0.5) * 0.07;
          });
          reportCubes.forEach((cube) => {
            cube.rotation.x += delta * 0.5;
            cube.rotation.y += delta * 0.7;
          });
        }

        if (installGroup.visible) {
          ringCmd.rotation.z += delta * 0.18;
          ringCmd2.rotation.y -= delta * 0.22;
          cursorLine.visible = Math.floor(time * 2) % 2 === 0;
        }

        if (footerGroup.visible) {
          fGridMesh.position.y = -3 + Math.sin(time * 0.45) * 0.12;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("cx-module-focus", onModuleFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      triggers.forEach((t) => t.kill());

      [
        coreIcosaGeom, coreOctaGeom, heroNodesGeom, heroLinesGeom, sweepGeom,
        hubGeom, modSatelliteGeom, modLinesGeom, pulseGeom, streamGeom,
        termWireGeom, rCubeGeom, fGridGeom, dustGeom, capCore.geometry, capInner.geometry,
      ].forEach((g) => g.dispose());
      [
        coreIcosaMat, coreOctaMat, heroNodesMat, heroLinesMat, sweepMat,
        hubMat, modLinesMat, pulseMat, streamMat, termWireMat, fGridMat, dustMat,
        capCore.material, capInner.material,
      ].forEach((m) => (m as THREE.Material).dispose());
      nodeTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglSupported) {
    return (
      <div className="cx-webgl-fallback" aria-hidden="true">
        <div className="cx-webgl-fallback-core" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="cx-cyber-stage"
      aria-hidden="true"
    />
  );
}
