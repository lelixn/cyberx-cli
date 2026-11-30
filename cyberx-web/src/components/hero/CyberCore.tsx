"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface CyberCoreProps {
  className?: string;
}

export default function CyberCore({ className = "" }: CyberCoreProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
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

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a08, 0.045);

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 550;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Root groups
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const coreGroup = new THREE.Group();
    rootGroup.add(coreGroup);

    // Color definitions matching CyberX identity
    const COLOR_LIME = 0xc6ff45;
    const COLOR_YELLOW = 0xf0b900;
    const COLOR_MUTED = 0x364028;
    const COLOR_DARK_GREEN = 0x182412;

    // 1. Central Inner Security Kernel (wireframe icosahedron + inner glow core)
    const innerGeom = new THREE.IcosahedronGeometry(1.6, 1);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: COLOR_LIME,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerWireMat);
    coreGroup.add(innerMesh);

    // Octahedron core at the very center
    const centerGeom = new THREE.OctahedronGeometry(0.8, 0);
    const centerMat = new THREE.MeshBasicMaterial({
      color: COLOR_YELLOW,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const centerMesh = new THREE.Mesh(centerGeom, centerMat);
    coreGroup.add(centerMesh);

    // 2. Node Constellation (Cyber network nodes distributed on a sphere)
    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 38 : 64;
    const sphereRadius = 3.2;
    const nodePositions: THREE.Vector3[] = [];

    const nodesGeom = new THREE.BufferGeometry();
    const positionsArray = new Float32Array(nodeCount * 3);
    const colorsArray = new Float32Array(nodeCount * 3);

    const colorLimeObj = new THREE.Color(COLOR_LIME);
    const colorYellowObj = new THREE.Color(COLOR_YELLOW);

    for (let i = 0; i < nodeCount; i++) {
      // Golden spiral distribution on sphere for uniform network look
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const r = sphereRadius + (Math.random() - 0.5) * 0.4;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      const pos = new THREE.Vector3(x, y, z);
      nodePositions.push(pos);

      positionsArray[i * 3] = x;
      positionsArray[i * 3 + 1] = y;
      positionsArray[i * 3 + 2] = z;

      const c = i % 5 === 0 ? colorYellowObj : colorLimeObj;
      colorsArray[i * 3] = c.r;
      colorsArray[i * 3 + 1] = c.g;
      colorsArray[i * 3 + 2] = c.b;
    }

    nodesGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(positionsArray, 3)
    );
    nodesGeom.setAttribute("color", new THREE.BufferAttribute(colorsArray, 3));

    // Create small circular sprite for nodes
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.3, "rgba(198, 255, 69, 0.9)");
      gradient.addColorStop(0.7, "rgba(198, 255, 69, 0.2)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 32, 32);
    }
    const nodeTexture = new THREE.CanvasTexture(canvas);

    const nodesMat = new THREE.PointsMaterial({
      size: 0.35,
      map: nodeTexture,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodesMesh = new THREE.Points(nodesGeom, nodesMat);
    coreGroup.add(nodesMesh);

    // 3. Network Connections (Lines connecting nearby nodes)
    const lineIndices: number[] = [];
    const maxDistance = isMobile ? 1.8 : 2.1;

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < maxDistance) {
          lineIndices.push(i, j);
        }
      }
    }

    const linesGeom = new THREE.BufferGeometry();
    linesGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(positionsArray, 3)
    );
    linesGeom.setIndex(lineIndices);

    const linesMat = new THREE.LineBasicMaterial({
      color: COLOR_MUTED,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    const linesMesh = new THREE.LineSegments(linesGeom, linesMat);
    coreGroup.add(linesMesh);

    // 4. Orbital Defense & Telemetry Rings
    const createOrbitalRing = (
      radius: number,
      segments: number,
      tiltX: number,
      tiltY: number,
      color: number,
      opacity: number
    ) => {
      const ringGeom = new THREE.BufferGeometry();
      const ringPoints: THREE.Vector3[] = [];
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        ringPoints.push(
          new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius)
        );
      }
      ringGeom.setFromPoints(ringPoints);
      const ringMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
      });
      const ringLine = new THREE.Line(ringGeom, ringMat);
      ringLine.rotation.x = tiltX;
      ringLine.rotation.y = tiltY;
      return ringLine;
    };

    const ring1 = createOrbitalRing(
      4.2,
      72,
      Math.PI / 4,
      Math.PI / 6,
      COLOR_LIME,
      0.28
    );
    const ring2 = createOrbitalRing(
      4.8,
      84,
      -Math.PI / 3,
      Math.PI / 5,
      COLOR_YELLOW,
      0.18
    );
    const ring3 = createOrbitalRing(
      3.8,
      60,
      Math.PI / 8,
      -Math.PI / 3,
      COLOR_LIME,
      0.22
    );
    rootGroup.add(ring1, ring2, ring3);

    // 5. Small Orbiting Satellites (Data Packets)
    const satelliteCount = 5;
    const satellites: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      angle: number;
      tiltX: number;
      tiltZ: number;
    }[] = [];

    const satGeom = new THREE.BoxGeometry(0.12, 0.12, 0.12);
    const satMat = new THREE.MeshBasicMaterial({
      color: COLOR_LIME,
      wireframe: true,
    });

    for (let i = 0; i < satelliteCount; i++) {
      const satMesh = new THREE.Mesh(satGeom, satMat);
      rootGroup.add(satMesh);
      satellites.push({
        mesh: satMesh,
        radius: 4.2 + (i % 2) * 0.6,
        speed: 0.6 + i * 0.25,
        angle: (i / satelliteCount) * Math.PI * 2,
        tiltX: (Math.PI / 4) * ((i % 3) - 1),
        tiltZ: (Math.PI / 6) * (i % 2 === 0 ? 1 : -1),
      });
    }

    // 6. Security Scanning Arc (Radar Sweep Plane)
    const arcSegments = 32;
    const sweepGeom = new THREE.BufferGeometry();
    const sweepPositions = new Float32Array((arcSegments + 2) * 3);
    const sweepColors = new Float32Array((arcSegments + 2) * 3);

    sweepPositions[0] = 0;
    sweepPositions[1] = 0;
    sweepPositions[2] = 0;
    sweepColors[0] = 0.77;
    sweepColors[1] = 1.0;
    sweepColors[2] = 0.27;

    const arcAngle = Math.PI / 3; // 60-degree radar fan
    const sweepRadius = 4.0;

    for (let i = 0; i <= arcSegments; i++) {
      const a = (i / arcSegments) * arcAngle;
      const x = Math.cos(a) * sweepRadius;
      const z = Math.sin(a) * sweepRadius;

      sweepPositions[(i + 1) * 3] = x;
      sweepPositions[(i + 1) * 3 + 1] = 0;
      sweepPositions[(i + 1) * 3 + 2] = z;

      // Fade out edge of fan
      const alpha = 1 - i / arcSegments;
      sweepColors[(i + 1) * 3] = 0.77 * alpha;
      sweepColors[(i + 1) * 3 + 1] = 1.0 * alpha;
      sweepColors[(i + 1) * 3 + 2] = 0.27 * alpha;
    }

    const sweepIndices: number[] = [];
    for (let i = 1; i <= arcSegments; i++) {
      sweepIndices.push(0, i, i + 1);
    }

    sweepGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(sweepPositions, 3)
    );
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
    coreGroup.add(sweepMesh);

    // 7. Ambient Floating Cyber Dust / Particles
    const dustCount = isMobile ? 40 : 90;
    const dustGeom = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);

    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 12;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }

    dustGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(dustPositions, 3)
    );

    const dustMat = new THREE.PointsMaterial({
      size: 0.12,
      color: COLOR_LIME,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    const dustParticles = new THREE.Points(dustGeom, dustMat);
    scene.add(dustParticles);

    // Mouse Interaction Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      targetMouseX = x * 0.8;
      targetMouseY = y * 0.8;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Visibility Observer to pause loop off-screen
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Smooth mouse damping
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      if (!prefersReducedMotion) {
        // Slow rotation of central core
        coreGroup.rotation.y += delta * 0.28;
        coreGroup.rotation.x = Math.sin(time * 0.3) * 0.12 + mouseY * 0.5;
        coreGroup.rotation.z = Math.cos(time * 0.25) * 0.08 + mouseX * 0.5;

        // Inner kernel counter-rotation
        innerMesh.rotation.y -= delta * 0.35;
        innerMesh.rotation.x += delta * 0.2;
        centerMesh.rotation.y += delta * 0.7;

        // Pulse inner core scale subtly
        const pulse = 1 + Math.sin(time * 2.2) * 0.04;
        innerMesh.scale.set(pulse, pulse, pulse);

        // Orbital rings slow differential rotation
        ring1.rotation.z += delta * 0.15;
        ring2.rotation.z -= delta * 0.18;
        ring3.rotation.y += delta * 0.12;

        // Scanning arc rotation
        sweepMesh.rotation.y += delta * 1.6;

        // Satellites orbiting
        satellites.forEach((sat) => {
          sat.angle += delta * sat.speed;
          const x = Math.cos(sat.angle) * sat.radius;
          const z = Math.sin(sat.angle) * sat.radius;
          sat.mesh.position.set(x, Math.sin(sat.angle * 2) * 0.6, z);
          sat.mesh.rotation.x += delta * 2;
          sat.mesh.rotation.y += delta * 1.5;
        });

        // Slow dust drift
        dustParticles.rotation.y += delta * 0.04;
        dustParticles.rotation.x += delta * 0.02;
      }

      // Root group subtle mouse parallax tilt
      rootGroup.position.x = mouseX * 0.8;
      rootGroup.position.y = -mouseY * 0.8;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newWidth = entry.contentRect.width;
        const newHeight = entry.contentRect.height;
        if (newWidth > 0 && newHeight > 0) {
          camera.aspect = newWidth / newHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, newHeight);
        }
      }
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();

      // Dispose Three.js resources
      innerGeom.dispose();
      innerWireMat.dispose();
      centerGeom.dispose();
      centerMat.dispose();
      nodesGeom.dispose();
      nodesMat.dispose();
      nodeTexture.dispose();
      linesGeom.dispose();
      linesMat.dispose();
      ring1.geometry.dispose();
      (ring1.material as THREE.Material).dispose();
      ring2.geometry.dispose();
      (ring2.material as THREE.Material).dispose();
      ring3.geometry.dispose();
      (ring3.material as THREE.Material).dispose();
      satGeom.dispose();
      satMat.dispose();
      sweepGeom.dispose();
      sweepMat.dispose();
      dustGeom.dispose();
      dustMat.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglSupported) {
    return (
      <div
        className={`cx-cybercore-fallback ${className}`}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            border: "1px dashed rgba(198, 255, 69, 0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(198,255,69,0.1) 0%, transparent 70%)",
              border: "1px solid rgba(198, 255, 69, 0.2)",
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`cx-cybercore-container ${className}`}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
      aria-hidden="true"
    />
  );
}
