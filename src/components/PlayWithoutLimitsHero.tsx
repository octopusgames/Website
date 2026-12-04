"use client";

import React, { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface FloatingPrism {
  baseX: number;
  baseY: number;
  baseZ: number;
  size: number;
  color: string;
  glow: string;
  speedX: number;
  speedY: number;
  phase: number;
  kind: "octa" | "cube" | "drop";
}

function rotateX(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x, y: v.y * c - v.z * s, z: v.y * s + v.z * c };
}

function rotateY(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
}

function rotateZ(v: Vec3, a: number): Vec3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x * c - v.y * s, y: v.x * s + v.y * c, z: v.z };
}

function project(v: Vec3, fov: number, cx: number, cy: number) {
  const depth = fov + v.z;
  const scale = fov / Math.max(80, depth);
  return {
    x: cx + v.x * scale,
    y: cy + v.y * scale,
    scale,
    z: v.z,
  };
}

const CUBE_VERTS: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_FACES: number[][] = [
  [0, 1, 2, 3],
  [5, 4, 7, 6],
  [4, 0, 3, 7],
  [1, 5, 6, 2],
  [4, 5, 1, 0],
  [3, 2, 6, 7],
];

const OCTA_VERTS: Vec3[] = [
  { x: 0, y: -1.35, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: -1 },
  { x: 0, y: 1.35, z: 0 },
];

const OCTA_FACES: number[][] = [
  [0, 1, 2],
  [0, 2, 3],
  [0, 3, 4],
  [0, 4, 1],
  [5, 2, 1],
  [5, 3, 2],
  [5, 4, 3],
  [5, 1, 4],
];

const PRISMS: FloatingPrism[] = [
  // Center hero crystal octahedron
  {
    baseX: 0,
    baseY: 45,
    baseZ: 0,
    size: 74,
    color: "rgba(0, 229, 255, 0.24)",
    glow: "#00e5ff",
    speedX: 0.45,
    speedY: 0.72,
    phase: 0,
    kind: "octa",
  },
  // Left coral 3D cube
  {
    baseX: -270,
    baseY: 10,
    baseZ: 70,
    size: 46,
    color: "rgba(255, 92, 108, 0.22)",
    glow: "#ff5c6c",
    speedX: 0.65,
    speedY: -0.55,
    phase: 1.4,
    kind: "cube",
  },
  // Right violet crystal
  {
    baseX: 270,
    baseY: -10,
    baseZ: 60,
    size: 50,
    color: "rgba(139, 92, 246, 0.24)",
    glow: "#8b5cf6",
    speedX: -0.5,
    speedY: 0.68,
    phase: 2.8,
    kind: "octa",
  },
  // Far back-left emerald shard
  {
    baseX: -175,
    baseY: -120,
    baseZ: 210,
    size: 32,
    color: "rgba(16, 185, 129, 0.2)",
    glow: "#10b981",
    speedX: 0.8,
    speedY: 0.4,
    phase: 4.1,
    kind: "cube",
  },
  // Far back-right cyan shard
  {
    baseX: 190,
    baseY: 115,
    baseZ: 180,
    size: 34,
    color: "rgba(0, 229, 255, 0.2)",
    glow: "#35ffff",
    speedX: -0.7,
    speedY: -0.6,
    phase: 5.2,
    kind: "octa",
  },
  // Foreground accent prism
  {
    baseX: -125,
    baseY: 130,
    baseZ: -90,
    size: 26,
    color: "rgba(139, 92, 246, 0.26)",
    glow: "#a78bfa",
    speedX: 0.9,
    speedY: -0.75,
    phase: 0.9,
    kind: "cube",
  },
];

export function PlayWithoutLimitsHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let isVisible = true;
    let t = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    function getDpr() {
      const cap = window.innerWidth < 768 ? 1.25 : 2;
      return Math.min(window.devicePixelRatio || 1, cap);
    }

    function resize() {
      if (!canvas) return;
      const dpr = getDpr();
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    }

    resize();
    window.addEventListener("resize", resize);

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetTiltY = nx * 0.28;
      targetTiltX = ny * 0.18;
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    function render() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const dpr = getDpr();
      const cx = w / 2;
      const cy = h * 0.56;
      const fov = Math.min(w, h) * 0.95;

      currentTiltX += (targetTiltX - currentTiltX) * 0.06;
      currentTiltY += (targetTiltY - currentTiltY) * 0.06;

      ctx.clearRect(0, 0, w, h);

      // 1. 3D Perspective Cyber Floor Grid
      ctx.save();
      const gridY = 185 * dpr;
      const gridSpan = 720 * dpr;
      const step = 90 * dpr;

      for (let gx = -gridSpan; gx <= gridSpan; gx += step) {
        const p1 = project(
          rotateX(
            rotateY({ x: gx, y: gridY, z: -80 * dpr }, currentTiltY * 0.35),
            currentTiltX * 0.35
          ),
          fov,
          cx,
          cy
        );
        const p2 = project(
          rotateX(
            rotateY({ x: gx, y: gridY, z: 620 * dpr }, currentTiltY * 0.35),
            currentTiltX * 0.35
          ),
          fov,
          cx,
          cy
        );
        const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        grad.addColorStop(0, "rgba(0, 229, 255, 0.22)");
        grad.addColorStop(1, "rgba(0, 229, 255, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      const zScroll = (t * 40) % step;
      for (let gz = -40 * dpr; gz <= 600 * dpr; gz += step) {
        const zPos = gz + zScroll;
        const p1 = project(
          rotateX(
            rotateY({ x: -gridSpan, y: gridY, z: zPos }, currentTiltY * 0.35),
            currentTiltX * 0.35
          ),
          fov,
          cx,
          cy
        );
        const p2 = project(
          rotateX(
            rotateY({ x: gridSpan, y: gridY, z: zPos }, currentTiltY * 0.35),
            currentTiltX * 0.35
          ),
          fov,
          cx,
          cy
        );
        const alpha = Math.max(0, 0.22 * (1 - zPos / (620 * dpr)));
        ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. 3D Orbital Rings in Perspective
      const ringConfigs = [
        { rx: 220 * dpr, tiltX: 1.12, tiltZ: -0.25, speed: 0.55, color: "rgba(0, 229, 255, 0.42)" },
        { rx: 280 * dpr, tiltX: 1.24, tiltZ: 0.32, speed: -0.38, color: "rgba(139, 92, 246, 0.35)" },
      ];
      for (const ring of ringConfigs) {
        ctx.save();
        ctx.beginPath();
        const segs = 72;
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          let pt: Vec3 = {
            x: Math.cos(a) * ring.rx,
            y: 0,
            z: Math.sin(a) * ring.rx,
          };
          pt = rotateZ(rotateX(pt, ring.tiltX + currentTiltX), ring.tiltZ + currentTiltY + t * 0.1 * ring.speed);
          pt.y += 40 * dpr;
          const p = project(pt, fov, cx, cy);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 1.5 * dpr;
        ctx.stroke();
        ctx.restore();
      }

      // 3. Depth-sorted 3D Prisms (Octahedrons & Cubes)
      const scaleFactor = Math.min(w, h) / (780 * dpr);
      const responsiveScale = Math.max(0.65, Math.min(1.2, scaleFactor)) * dpr;

      const sortedPrisms = PRISMS.map((prism) => {
        const bobY = Math.sin(t * 1.4 + prism.phase) * 14;
        const pos = rotateY(
          rotateX(
            {
              x: prism.baseX * responsiveScale,
              y: (prism.baseY + bobY) * responsiveScale,
              z: prism.baseZ * responsiveScale,
            },
            currentTiltX * 0.6
          ),
          currentTiltY * 0.6
        );
        return { prism, pos };
      }).sort((a, b) => b.pos.z - a.pos.z);

      for (const { prism, pos } of sortedPrisms) {
        const verts = prism.kind === "cube" ? CUBE_VERTS : OCTA_VERTS;
        const faces = prism.kind === "cube" ? CUBE_FACES : OCTA_FACES;
        const s = prism.size * responsiveScale;

        const transformed = verts.map((v) => {
          let p: Vec3 = { x: v.x * s, y: v.y * s, z: v.z * s };
          p = rotateX(p, t * prism.speedX + prism.phase);
          p = rotateY(p, t * prism.speedY + prism.phase);
          p = rotateZ(p, t * 0.25);
          p = { x: p.x + pos.x, y: p.y + pos.y, z: p.z + pos.z };
          return { world: p, screen: project(p, fov, cx, cy) };
        });

        // Painter's algorithm sort for faces of this polyhedron
        const faceList = faces
          .map((idxs) => {
            const avgZ =
              idxs.reduce((sum, idx) => sum + transformed[idx].world.z, 0) /
              idxs.length;
            return { idxs, avgZ };
          })
          .sort((a, b) => b.avgZ - a.avgZ);

        ctx.save();

        for (const face of faceList) {
          ctx.beginPath();
          face.idxs.forEach((vIdx, i) => {
            const pt = transformed[vIdx].screen;
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.closePath();
          ctx.fillStyle = prism.color;
          ctx.fill();
          // Fast outer glow stroke without expensive mobile shadowBlur
          ctx.globalAlpha = 0.24;
          ctx.lineWidth = 4 * dpr;
          ctx.strokeStyle = prism.glow;
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.lineWidth = 1.4 * dpr;
          ctx.strokeStyle = prism.glow;
          ctx.stroke();
        }
        ctx.restore();
      }

      if (!prefersReduced && isVisible) {
        t += 0.014;
        animId = requestAnimationFrame(render);
      }
    }

    render();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const next = entry.isIntersecting;
          if (next !== isVisible) {
            isVisible = next;
            if (isVisible && !prefersReduced) {
              cancelAnimationFrame(animId);
              animId = requestAnimationFrame(render);
            }
          }
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-snap-section
      aria-label="Octopus Games — Play Without Limits"
      className="relative flex h-[calc(100svh-4.5rem)] min-h-[520px] flex-col items-center justify-center overflow-hidden bg-black md:snap-start"
    >
      {/* Interactive 3D Polyhedron & Grid Canvas Backdrop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_50%,rgba(0,229,255,0.14),transparent_70%)]"
      />

      {/* Centered Slogan Foreground (shifted slightly upward above main 3D crystal) */}
      <div className="relative z-10 mx-auto max-w-4xl -translate-y-10 px-4 text-center sm:-translate-y-14 sm:px-6">
        <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl lg:leading-[1.02]">
          Play Without{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
            Limits
          </span>
        </h1>
      </div>
    </section>
  );
}
