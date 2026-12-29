"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, UserCheck } from "lucide-react";
import type { GameEntry } from "@/data/games";
import {
  ARROW_GRID_SIZE,
  ARROW_MAZE_PATHS,
  DIR_STEP,
  sliceSlidingPolyline,
} from "@/data/arrowMaze";
import { GooglePlayBadge } from "./GooglePlayBadge";
import { SnakeHunterGameplayCanvas } from "./SnakeHunterGameplayCanvas";

interface GameVideoShowcaseProps {
  game: GameEntry;
  index: number;
}

const LIQUID_PALETTE = [
  { fill: "#00d8ff", highlight: "#8bf6ff" },
  { fill: "#ff5c6c", highlight: "#ff9ea8" },
  { fill: "#8b5cf6", highlight: "#c4b5fd" },
  { fill: "#10b981", highlight: "#6ee7b7" },
];

/**
 * Full-bleed 60fps gameplay simulation canvas used when no external .mp4 file
 * is attached yet. Automatically starts/pauses with scroll visibility.
 */
function ColorSortGameplayCanvas({ playing }: { playing: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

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

    function drawVessel(
      c: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      w: number,
      h: number,
      tiltRad: number,
      layers: number[],
      shapeIndex: number,
      dpr: number,
      topLayerScale = 1,
      gravityPourProgress?: number
    ) {
      c.save();
      c.translate(cx, cy);
      c.rotate(tiltRad);

      const halfW = w / 2;
      const halfH = h / 2;

      function traceVesselPath(inset = 0) {
        const hw = halfW - inset;
        const hh = halfH - inset;
        c.beginPath();
        if (shapeIndex % 3 === 1) {
          // Apothecary flask silhouette
          c.moveTo(-hw * 0.55, -hh);
          c.lineTo(hw * 0.55, -hh);
          c.lineTo(hw * 0.55, -hh * 0.45);
          c.lineTo(hw, hh * 0.15);
          c.quadraticCurveTo(hw, hh, 0, hh);
          c.quadraticCurveTo(-hw, hh, -hw, hh * 0.15);
          c.lineTo(-hw * 0.55, -hh * 0.45);
          c.closePath();
        } else if (shapeIndex % 3 === 2) {
          // Crystal decanter faceted silhouette
          c.moveTo(-hw * 0.55, -hh);
          c.lineTo(hw * 0.55, -hh);
          c.lineTo(hw * 0.65, -hh * 0.55);
          c.lineTo(hw, -hh * 0.25);
          c.lineTo(hw * 0.92, hh * 0.8);
          c.lineTo(hw * 0.55, hh);
          c.lineTo(-hw * 0.55, hh);
          c.lineTo(-hw * 0.92, hh * 0.8);
          c.lineTo(-hw, -hh * 0.25);
          c.lineTo(-hw * 0.65, -hh * 0.55);
          c.closePath();
        } else {
          // Classic test tube
          c.moveTo(-hw, -hh);
          c.lineTo(hw, -hh);
          c.lineTo(hw, hh - hw);
          c.arc(0, hh - hw, hw, 0, Math.PI);
          c.closePath();
        }
      }

      // Outer vessel glow (fast double-stroke without expensive shadowBlur)
      traceVesselPath(0);
      c.fillStyle = "rgba(15, 25, 38, 0.62)";
      c.fill();
      c.lineWidth = 5 * dpr;
      c.strokeStyle = "rgba(0, 229, 255, 0.12)";
      c.stroke();

      // Clipped liquid layers
      c.save();
      traceVesselPath(3 * dpr);
      c.clip();

      const totalCap = 4;
      const layerH = (h * 0.78) / totalCap;
      const baseBottom = halfH - 2 * dpr;

      if (Math.abs(tiltRad) > 0.02 && gravityPourProgress !== undefined) {
        // Counter-rotate so liquid surface stays 100% horizontal with gravity while glass tilts
        c.rotate(-tiltRad);
        const absT = Math.abs(tiltRad);
        const lipHW = (shapeIndex % 3 === 0 ? 0.9 : 0.52) * halfW;
        // World-Y of the pouring lip (+lipHW, -halfH) after clockwise rotation by +absT:
        // y_world = x * sin(absT) + y * cos(absT)
        const rimY =
          lipHW * Math.sin(absT) + (-halfH + 4 * dpr) * Math.cos(absT);
        // World-Y of the lowest belly/base wall on the tilted side
        const bellyY =
          (halfW - 4 * dpr) * Math.sin(absT) +
          (halfH - 4 * dpr) * Math.cos(absT);
        const lowestY = Math.max(rimY, bellyY);

        const uprightSurface = baseBottom - layers.length * layerH;
        // Blend smoothly from upright level into the rim-locked pouring surface as the glass tilts
        const tiltFactor = Math.min(1, absT / 1.14);
        const surfaceY =
          uprightSurface + (rimY - 1.5 * dpr - uprightSurface) * tiltFactor;

        if (surfaceY < lowestY - 1 * dpr && layers.length > 0 && gravityPourProgress < 0.98) {
          const pal = LIQUID_PALETTE[layers[layers.length - 1] % LIQUID_PALETTE.length];
          const span = Math.max(w, h) * 2.5;
          c.fillStyle = pal.fill;
          c.fillRect(-span / 2, surfaceY, span, lowestY - surfaceY + span * 0.5);

          // Horizontal gravity-level meniscus highlight touching the pouring rim
          c.fillStyle = pal.highlight;
          c.globalAlpha = 0.85;
          c.fillRect(-span / 2, surfaceY, span, 4 * dpr);
          c.globalAlpha = 1;
        }
      } else {
        layers.forEach((colorIdx, idx) => {
          const isTop = idx === layers.length - 1;
          const frac = isTop ? Math.max(0, Math.min(1, topLayerScale)) : 1;
          if (frac <= 0.01) return;
          const pal = LIQUID_PALETTE[colorIdx % LIQUID_PALETTE.length];
          const segH = layerH * frac;
          const topY = baseBottom - idx * layerH - segH;
          c.fillStyle = pal.fill;
          c.fillRect(-halfW - 10, topY, w + 20, segH + 2);

          if (isTop) {
            c.fillStyle = pal.highlight;
            c.globalAlpha = 0.7;
            c.fillRect(-halfW - 10, topY, w + 20, 4 * dpr);
            c.globalAlpha = 1;
          }
        });
      }

      c.restore();

      // Glass rim & outline
      traceVesselPath(0);
      c.lineWidth = 2.4 * dpr;
      c.strokeStyle = "rgba(255, 255, 255, 0.34)";
      c.stroke();

      // Specular glass highlight stripe
      c.beginPath();
      c.moveTo(-halfW * 0.62, -halfH * 0.65);
      c.lineTo(-halfW * 0.62, halfH * 0.55);
      c.strokeStyle = "rgba(255, 255, 255, 0.26)";
      c.lineWidth = 2.8 * dpr;
      c.lineCap = "round";
      c.stroke();

      c.restore();
    }

    function renderFrame() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const dpr = getDpr();

      // Rich studio puzzle stage backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, "#05090e");
      bgGrad.addColorStop(0.5, "#091522");
      bgGrad.addColorStop(1, "#081a24");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Soft ambient bokeh orbs matching liquid palette
      const t = progressRef.current;
      const bokehPositions = [
        [w * 0.72, h * 0.28, w * 0.22, "rgba(0, 216, 255, 0.14)"],
        [w * 0.55, h * 0.75, w * 0.2, "rgba(139, 92, 246, 0.14)"],
        [w * 0.88, h * 0.68, w * 0.18, "rgba(255, 92, 108, 0.12)"],
      ] as const;
      for (const [bx, by, br, col] of bokehPositions) {
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        g.addColorStop(0, col);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle tabletop floor horizon
      const floorY = h * 0.76;
      const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
      floorGrad.addColorStop(0, "rgba(0, 229, 255, 0.08)");
      floorGrad.addColorStop(1, "rgba(0, 0, 0, 0.45)");
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, floorY, w, h - floorY);

      ctx.beginPath();
      ctx.moveTo(0, floorY);
      ctx.lineTo(w, floorY);
      ctx.strokeStyle = "rgba(0, 229, 255, 0.16)";
      ctx.lineWidth = 1.5 * dpr;
      ctx.stroke();

      // Cycle duration 6 seconds per pour sequence
      const cycle = Math.floor(t / 360);
      const local = (t % 360) / 360; // 0..1

      // Position vessels on the right-center stage on desktop, centered on narrow viewports
      const isNarrow = w / dpr < 768;
      const stageCenterX = isNarrow ? w * 0.5 : w * 0.66;
      const vesselSpacing = Math.min(w * (isNarrow ? 0.2 : 0.115), 135 * dpr);
      const vesselW = Math.min(vesselSpacing * 0.64, 76 * dpr);
      const vesselH = vesselW * 2.25;
      const baseY = floorY - vesselH * 0.52;

      const xPositions = [
        stageCenterX - vesselSpacing * 1.5,
        stageCenterX - vesselSpacing * 0.5,
        stageCenterX + vesselSpacing * 0.5,
        stageCenterX + vesselSpacing * 1.5,
      ];

      // Determine pour interpolation (vessel 0 pours cyan layer into vessel 2)
      let lift = 0;
      let pourFraction = 0;
      if (local < 0.22) {
        lift = local / 0.22;
      } else if (local < 0.68) {
        lift = 1;
        pourFraction = (local - 0.22) / 0.46;
      } else if (local < 0.9) {
        lift = 1 - (local - 0.68) / 0.22;
        pourFraction = 1;
      } else {
        lift = 0;
        pourFraction = 1;
      }

      const ease = (v: number) => v * v * (3 - 2 * v);
      const eLift = ease(lift);

      // Source vessel 0 lifts and tilts from 66 deg (1.16 rad) to 110 deg (1.92 rad) as it drains so liquid stays connected to rim
      const peakSrcX = xPositions[1] - vesselW * 1.24;
      const srcX = xPositions[0] + (peakSrcX - xPositions[0]) * eLift;
      const srcY = baseY - vesselH * 0.78 * eLift;
      const pourAngle = 1.16 + 0.76 * ease(pourFraction);
      const srcTilt = pourAngle * eLift;

      // Exact top-right rim coordinate of the rotated source tube
      const lipHalfW = (cycle % 3 === 0 ? 0.9 : 0.52) * (vesselW / 2);
      const lipY = -vesselH * 0.485;
      const cosT = Math.cos(srcTilt);
      const sinT = Math.sin(srcTilt);
      const spoutX = srcX + lipHalfW * cosT - lipY * sinT;
      const spoutY = srcY + lipHalfW * sinT + lipY * cosT;

      // Liquid stream while pouring directly from the top-right rim down into Tube 2's rising liquid surface
      if (local >= 0.22 && local <= 0.68) {
        const streamColor = LIQUID_PALETTE[cycle % LIQUID_PALETTE.length];
        const targetX = xPositions[1];
        const layerH = (vesselH * 0.78) / 4;
        const targetSurfaceY =
          baseY + vesselH / 2 - 2 * dpr - (2 + 2 * pourFraction) * layerH;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(spoutX, spoutY);
        ctx.quadraticCurveTo(
          spoutX + (targetX - spoutX) * 0.75,
          spoutY + 10 * dpr,
          targetX,
          targetSurfaceY + 4 * dpr
        );
        ctx.lineCap = "round";
        ctx.globalAlpha = 0.25;
        ctx.strokeStyle = streamColor.fill;
        ctx.lineWidth = 10 * dpr;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.lineWidth = (5.5 + Math.sin(t * 0.3) * 0.9) * dpr;
        ctx.stroke();
        ctx.restore();
      }

      const activeColor = cycle % LIQUID_PALETTE.length;
      const secondColor = (cycle + 1) % LIQUID_PALETTE.length;
      const thirdColor = (cycle + 2) % LIQUID_PALETTE.length;

      // Tube 1 holds 2 layers of activeColor and drains completely to empty via gravity physics
      const v0Layers: number[] =
        pourFraction >= 0.98 ? [] : [activeColor, activeColor];
      const v0TopScale = 1;

      // Tube 2 fills from 2 layers up to 4 full layers
      const added = 2 * pourFraction;
      let v1Layers: number[] = [activeColor, activeColor];
      let v1TopScale = 1;
      if (added > 1) {
        v1Layers = [activeColor, activeColor, activeColor, activeColor];
        v1TopScale = added - 1;
      } else if (added > 0.02) {
        v1Layers = [activeColor, activeColor, activeColor];
        v1TopScale = added;
      }

      const v2Layers = [thirdColor, secondColor, secondColor, thirdColor];
      const v3Layers = [secondColor, thirdColor, secondColor];

      // Draw stationary vessels 2, 3, 4 first, then lifting/emptying source vessel 1 on top
      drawVessel(
        ctx,
        xPositions[1],
        baseY,
        vesselW,
        vesselH,
        0,
        v1Layers,
        cycle,
        dpr,
        v1TopScale
      );
      drawVessel(
        ctx,
        xPositions[2],
        baseY + Math.sin(t * 0.03) * 2 * dpr,
        vesselW,
        vesselH,
        0,
        v2Layers,
        cycle,
        dpr
      );
      drawVessel(
        ctx,
        xPositions[3],
        baseY - Math.sin(t * 0.03) * 2 * dpr,
        vesselW,
        vesselH,
        0,
        v3Layers,
        cycle,
        dpr
      );
      drawVessel(
        ctx,
        srcX,
        srcY,
        vesselW,
        vesselH,
        srcTilt,
        v0Layers,
        cycle,
        dpr,
        v0TopScale,
        pourFraction
      );

      // Celebratory completion ring around Vessel 2 after pour completes
      if (pourFraction > 0.72) {
        const ringAlpha = Math.max(0, 1 - (local - 0.55) * 2.2);
        const pulseR = vesselW * (0.85 + (local - 0.55) * 1.2);
        ctx.beginPath();
        ctx.arc(xPositions[1], baseY, pulseR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${ringAlpha * 0.65})`;
        ctx.lineWidth = 2.2 * dpr;
        ctx.stroke();
      }

      if (playing) {
        progressRef.current += 1.5;
        animId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [playing]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Octa Color : Sort Puzzle liquid pouring gameplay preview"
      className="absolute inset-0 h-full w-full"
    />
  );
}

/**
 * Full-bleed 60fps interlocking polyline arrow-maze gameplay simulation for Octa Arrow : Sort Puzzle.
 */
function OctaArrowGameplayCanvas({ playing }: { playing: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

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

    function drawRoundedBox(
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    function renderFrame() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const dpr = getDpr();

      // Atmospheric dark violet/cyan stage backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, "#05070d");
      bgGrad.addColorStop(0.5, "#0b1021");
      bgGrad.addColorStop(1, "#100c24");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const bokeh = [
        [w * 0.7, h * 0.3, w * 0.24, "rgba(139, 92, 246, 0.16)"],
        [w * 0.56, h * 0.72, w * 0.2, "rgba(0, 216, 255, 0.14)"],
        [w * 0.86, h * 0.7, w * 0.18, "rgba(16, 185, 129, 0.12)"],
      ] as const;
      for (const [bx, by, br, col] of bokeh) {
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        g.addColorStop(0, col);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }

      const isNarrow = w / dpr < 768;
      const boardCenterX = isNarrow ? w * 0.5 : w * 0.67;
      const boardCenterY = isNarrow ? h * 0.64 : h * 0.5;
      const boardSize = Math.min(w * (isNarrow ? 0.78 : 0.44), h * 0.68, 420 * dpr);
      const pad = boardSize * 0.095;
      const step = (boardSize - pad * 2) / (ARROW_GRID_SIZE - 1);
      const boardLeft = boardCenterX - boardSize / 2;
      const boardTop = boardCenterY - boardSize / 2;

      // Subtle architectural frame (NO square grid boxes inside)
      drawRoundedBox(ctx, boardLeft, boardTop, boardSize, boardSize, 24 * dpr);
      ctx.fillStyle = "rgba(8, 12, 22, 0.78)";
      ctx.fill();
      ctx.lineWidth = 1.6 * dpr;
      ctx.strokeStyle = "rgba(139, 92, 246, 0.28)";
      ctx.stroke();

      // Faint alignment dots
      ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
      for (let gy = 0; gy < ARROW_GRID_SIZE; gy++) {
        for (let gx = 0; gx < ARROW_GRID_SIZE; gx++) {
          ctx.beginPath();
          ctx.arc(boardLeft + pad + gx * step, boardTop + pad + gy * step, 1.3 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 12 paths * 34 ticks + 60 ticks pause = 468 ticks per full maze clear
      const t = progressRef.current;
      const ticksPerArrow = 34;
      const totalCycle = ARROW_MAZE_PATHS.length * ticksPerArrow + 64;
      const localT = t % totalCycle;
      const activeStepFloat = localT / ticksPerArrow;

      const lineW = Math.max(5 * dpr, step * 0.34);

      for (const arrow of ARROW_MAZE_PATHS) {
        const rawProgress = Math.max(0, Math.min(1, activeStepFloat - arrow.demoOrder));
        if (rawProgress >= 1) continue;

        const easeOut = 1 - Math.pow(1 - rawProgress, 2.6);
        const offsetUnits = easeOut * 11;
        const pts = sliceSlidingPolyline(arrow.corners, arrow.dir, offsetUnits, 12);
        if (pts.length < 2) continue;

        const alpha =
          rawProgress > 0.65 ? Math.max(0, 1 - (rawProgress - 0.65) / 0.35) : 1;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Trace polyline in screen space
        ctx.beginPath();
        pts.forEach(([gx, gy], idx) => {
          const sx = boardLeft + pad + gx * step;
          const sy = boardTop + pad + gy * step;
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });

        // Soft outer glow stroke
        ctx.globalAlpha = alpha * 0.22;
        ctx.strokeStyle = arrow.color;
        ctx.lineWidth = lineW * 1.75;
        ctx.stroke();

        // Main vibrant arrow path
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = arrow.color;
        ctx.lineWidth = lineW;
        ctx.stroke();

        // Crisp arrowhead at tip
        const [hxGrid, hyGrid] = pts[pts.length - 1];
        const hx = boardLeft + pad + hxGrid * step;
        const hy = boardTop + pad + hyGrid * step;
        const tipSize = lineW * 1.25;

        ctx.translate(hx, hy);
        ctx.rotate(DIR_STEP[arrow.dir].angle);
        ctx.beginPath();
        ctx.moveTo(tipSize * 0.95, 0);
        ctx.lineTo(-tipSize * 0.55, -tipSize * 0.72);
        ctx.lineTo(-tipSize * 0.3, 0);
        ctx.lineTo(-tipSize * 0.55, tipSize * 0.72);
        ctx.closePath();
        ctx.fillStyle = arrow.color;
        ctx.fill();

        ctx.restore();
      }

      // Celebratory board solved ring at end of sequence
      if (localT > ARROW_MAZE_PATHS.length * ticksPerArrow) {
        const p =
          (localT - ARROW_MAZE_PATHS.length * ticksPerArrow) / 64;
        const ringAlpha = Math.max(0, 1 - p);
        const r = boardSize * (0.36 + p * 0.2);
        ctx.beginPath();
        ctx.arc(boardCenterX, boardCenterY, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${ringAlpha * 0.65})`;
        ctx.lineWidth = 2.5 * dpr;
        ctx.stroke();
      }

      if (playing) {
        progressRef.current += 1.2;
        animId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [playing]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Octa Arrow : Sort Puzzle interlocking arrow maze gameplay preview"
      className="absolute inset-0 h-full w-full"
    />
  );
}

/**
 * Full-bleed 60fps 9x9 tactical wall-blocking board game preview for Octa Block : Board Game.
 */
function OctaBlockGameplayCanvas({ playing }: { playing: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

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

    function drawRoundedBox(
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    function drawPawn(
      c: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      mainColor: string,
      highlightColor: string,
      dpr: number
    ) {
      c.save();
      // Subtle ambient ring without shadowBlur
      c.beginPath();
      c.arc(cx, cy, radius * 1.22, 0, Math.PI * 2);
      c.fillStyle = mainColor;
      c.globalAlpha = 0.22;
      c.fill();

      c.globalAlpha = 1;
      const grad = c.createRadialGradient(
        cx - radius * 0.3,
        cy - radius * 0.3,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      grad.addColorStop(0, highlightColor);
      grad.addColorStop(0.65, mainColor);
      grad.addColorStop(1, "#0f172a");

      c.beginPath();
      c.arc(cx, cy, radius, 0, Math.PI * 2);
      c.fillStyle = grad;
      c.fill();

      c.lineWidth = 1.2 * dpr;
      c.strokeStyle = "rgba(255,255,255,0.35)";
      c.stroke();
      c.restore();
    }

    function renderFrame() {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const dpr = getDpr();

      // Deep dark studio arena matching the phone UI
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, "#07080d");
      bgGrad.addColorStop(0.55, "#11141c");
      bgGrad.addColorStop(1, "#0b1116");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const bokeh = [
        [w * 0.68, h * 0.24, w * 0.22, "rgba(239, 68, 68, 0.11)"],
        [w * 0.66, h * 0.78, w * 0.24, "rgba(52, 245, 88, 0.11)"],
      ] as const;
      for (const [bx, by, br, col] of bokeh) {
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        g.addColorStop(0, col);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }

      const isNarrow = w / dpr < 768;
      const boardCenterX = isNarrow ? w * 0.5 : w * 0.67;
      const boardCenterY = isNarrow ? h * 0.64 : h * 0.5;
      const boardSize = Math.min(w * (isNarrow ? 0.78 : 0.44), h * 0.66, 410 * dpr);
      const pad = boardSize * 0.045;
      const inner = boardSize - pad * 2;
      const gap = inner * 0.022;
      const cell = (inner - gap * 8) / 9;

      const left = boardCenterX - boardSize / 2;
      const top = boardCenterY - boardSize / 2;

      // Board outer frame
      drawRoundedBox(ctx, left, top, boardSize, boardSize, 16 * dpr);
      ctx.fillStyle = "rgba(22, 24, 31, 0.94)";
      ctx.fill();
      ctx.lineWidth = 1.5 * dpr;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
      ctx.stroke();

      // 9x9 tiles: top row muted green, bottom row muted terracotta-coral, middle muted slate
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          const tx = left + pad + c * (cell + gap);
          const ty = top + pad + r * (cell + gap);
          drawRoundedBox(ctx, tx, ty, cell, cell, 4 * dpr);
          if (r === 0) {
            ctx.fillStyle = "rgba(116, 174, 102, 0.78)";
          } else if (r === 8) {
            ctx.fillStyle = "rgba(176, 106, 94, 0.78)";
          } else {
            ctx.fillStyle = "rgba(74, 72, 72, 0.72)";
          }
          ctx.fill();
        }
      }

      // Calm turn-by-turn animation: strictly ONE 1-tile move or ONE wall placement per turn
      // 17 discrete turns * 72 ticks + 76 ticks pause = 1300 ticks
      const t = progressRef.current;
      const ticksPerTurn = 72;
      const numTurns = 17;
      const totalCycle = numTurns * ticksPerTurn + 76;
      const local = t % totalCycle;
      const turnIdx = Math.floor(local / ticksPerTurn);
      const turnFrac = (local % ticksPerTurn) / ticksPerTurn;
      // Move during first 62% of turn, rest calmly for 38% so every move reads clearly
      const moveP = Math.min(1, turnFrac / 0.62);
      const ease = (p: number) => p * p * (3 - 2 * p);
      const lerp = (a: number, b: number, p: number) => a + (b - a) * ease(p);

      // Step-by-step sequence:
      // 0: Green (4,8)->(4,7)
      // 1: Red   (4,0)->(4,1)
      // 2: Green (4,7)->(4,6)
      // 3: Red   places h(3,5)
      // 4: Green (4,6)->(5,6)
      // 5: Red   (4,1)->(4,2)
      // 6: Green places h(3,2)
      // 7: Red   (4,2)->(3,2)
      // 8: Green (5,6)->(5,5)
      // 9: Red   (3,2)->(2,2)
      // 10: Green (5,5)->(5,4)
      // 11: Red   (2,2)->(2,3)
      // 12: Green (5,4)->(5,3)
      // 13: Red   places h(4,2)
      // 14: Green (5,3)->(6,3)
      // 15: Red   (2,3)->(2,4)
      // 16: Green (6,3)->(6,2) -> wait let's keep Green reaching top cleanly at 16?
      // Actually let's place Red wall at (5,2) only if needed or let Green reach (6,0) smoothly 1 step per turn:
      // Let's trace 0..16:
      // 0: G (4,8)->(4,7)
      // 1: R (4,0)->(4,1)
      // 2: G (4,7)->(4,6)
      // 3: R wall h(3,5)
      // 4: G (4,6)->(5,6)
      // 5: R (4,1)->(4,2)
      // 6: G wall h(3,2)
      // 7: R (4,2)->(3,2)
      // 8: G (5,6)->(5,5)
      // 9: R (3,2)->(2,2)
      // 10: G (5,5)->(5,4)
      // 11: R (2,2)->(2,3)
      // 12: G (5,4)->(5,3)
      // 13: R (2,3)->(2,4)
      // 14: G (5,3)->(5,2)
      // 15: R (2,4)->(2,5)
      // 16: G (5,2)->(5,1)
      // 17: R (2,5)->(2,6)
      // 18: G (5,1)->(5,0) -> WIN!
      const greenSteps: Array<[number, number]> = [
        [4, 8], // start
        [4, 7], // after turn 0
        [4, 7], // after turn 1 (R)
        [4, 6], // after turn 2
        [4, 6], // after turn 3 (R wall)
        [5, 6], // after turn 4
        [5, 6], // after turn 5 (R)
        [5, 6], // after turn 6 (G wall)
        [5, 6], // after turn 7 (R)
        [5, 5], // after turn 8
        [5, 5], // after turn 9 (R)
        [5, 4], // after turn 10
        [5, 4], // after turn 11 (R)
        [5, 3], // after turn 12
        [5, 3], // after turn 13 (R)
        [5, 2], // after turn 14
        [5, 2], // after turn 15 (R)
        [5, 1], // after turn 16
        [5, 1], // after turn 17 (R)
        [5, 0], // after turn 18 (WIN)
      ];

      const redSteps: Array<[number, number]> = [
        [4, 0], // start
        [4, 0], // after turn 0 (G)
        [4, 1], // after turn 1
        [4, 1], // after turn 2 (G)
        [4, 1], // after turn 3 (R wall)
        [4, 1], // after turn 4 (G)
        [4, 2], // after turn 5
        [4, 2], // after turn 6 (G wall)
        [3, 2], // after turn 7
        [3, 2], // after turn 8 (G)
        [2, 2], // after turn 9
        [2, 2], // after turn 10 (G)
        [2, 3], // after turn 11
        [2, 3], // after turn 12 (G)
        [2, 4], // after turn 13
        [2, 4], // after turn 14 (G)
        [2, 5], // after turn 15
        [2, 5], // after turn 16 (G)
        [2, 6], // after turn 17
        [2, 6], // after turn 18 (G wins)
      ];

      const maxIdx = greenSteps.length - 1;
      const currIdx = Math.min(maxIdx, turnIdx);
      const nextIdx = Math.min(maxIdx, turnIdx + 1);

      const gx = lerp(greenSteps[currIdx][0], greenSteps[nextIdx][0], moveP);
      const gy = lerp(greenSteps[currIdx][1], greenSteps[nextIdx][1], moveP);
      const rx = lerp(redSteps[currIdx][0], redSteps[nextIdx][0], moveP);
      const ry = lerp(redSteps[currIdx][1], redSteps[nextIdx][1], moveP);

      // Helper to draw a 2-cell glowing wall strictly inside the tile gap
      function drawWall(
        c: CanvasRenderingContext2D,
        orientation: "h" | "v",
        col: number,
        row: number,
        color: string,
        appearTurn: number
      ) {
        if (turnIdx < appearTurn) return;
        const p =
          turnIdx === appearTurn ? Math.min(1, turnFrac * 2.2) : 1;

        c.save();
        c.globalAlpha = p;
        const thickness = Math.max(4 * dpr, gap * 1.1);
        const span = cell * 2 + gap;

        if (orientation === "h") {
          const wx = left + pad + col * (cell + gap);
          const wy = top + pad + (row + 1) * cell + row * gap + gap / 2 - thickness / 2;
          drawRoundedBox(c, wx, wy, span, thickness, thickness / 2);
        } else {
          const wx = left + pad + (col + 1) * cell + col * gap + gap / 2 - thickness / 2;
          const wy = top + pad + row * (cell + gap);
          drawRoundedBox(c, wx, wy, thickness, span, thickness / 2);
        }

        c.fillStyle = color;
        c.fill();
        c.lineWidth = 1.1 * dpr;
        c.strokeStyle = "rgba(255,255,255,0.45)";
        c.stroke();
        c.restore();
      }

      // Red places horizontal wall h(3, 5) on Turn 3
      drawWall(ctx, "h", 3, 5, "#ff4d3d", 3);
      // Green places horizontal wall h(3, 2) on Turn 6 (blocking Red in cols 3..4; col 5 stays open for Green!)
      drawWall(ctx, "h", 3, 2, "#35f558", 6);

      // Wall indicator bars outside top-right (Red) and bottom-left (Green)
      const redUsed = turnIdx >= 3 ? 1 : 0;
      const greenUsed = turnIdx >= 6 ? 1 : 0;
      const barW = Math.max(3.5 * dpr, boardSize * 0.015);
      const barH = Math.max(8 * dpr, boardSize * 0.036);
      const barGap = barW * 0.65;

      for (let i = 0; i < 10; i++) {
        const rbx = left + boardSize - (10 - i) * (barW + barGap);
        const rby = top - barH - 8 * dpr;
        drawRoundedBox(ctx, rbx, rby, barW, barH, barW / 2);
        ctx.fillStyle = i < 10 - redUsed ? "#ff4d3d" : "rgba(255,255,255,0.1)";
        ctx.fill();

        const gbx = left + i * (barW + barGap);
        const gby = top + boardSize + 8 * dpr;
        drawRoundedBox(ctx, gbx, gby, barW, barH, barW / 2);
        ctx.fillStyle = i < 10 - greenUsed ? "#35f558" : "rgba(255,255,255,0.1)";
        ctx.fill();
      }

      // Draw Red & Green Pawn Orbs
      const redCx = left + pad + rx * (cell + gap) + cell / 2;
      const redCy = top + pad + ry * (cell + gap) + cell / 2;
      drawPawn(ctx, redCx, redCy, cell * 0.36, "#ff4b3a", "#ff9a8a", dpr);

      const greenCx = left + pad + gx * (cell + gap) + cell / 2;
      const greenCy = top + pad + gy * (cell + gap) + cell / 2;
      drawPawn(ctx, greenCx, greenCy, cell * 0.36, "#34f558", "#b3ffbf", dpr);

      // Goal reached pulse when green hits top row (turn >= 18)
      if (turnIdx >= 18) {
        const p = Math.min(1, (local - 18 * ticksPerTurn) / (ticksPerTurn + 76));
        ctx.beginPath();
        ctx.arc(greenCx, greenCy, cell * (0.45 + p * 0.9), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(52, 245, 88, ${Math.max(0, 1 - p) * 0.75})`;
        ctx.lineWidth = 2.5 * dpr;
        ctx.stroke();
      }

      if (playing) {
        progressRef.current += 0.75;
        animId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [playing]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Octa Block : Board Game 9x9 tactical wall strategy preview"
      className="absolute inset-0 h-full w-full"
    />
  );
}

export function GameVideoShowcase({ game, index }: GameVideoShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inView) {
      video.play().catch(() => {
        // Ignore autoplay promise rejections in strict browsers
      });
    } else {
      video.pause();
    }
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      data-snap-section
      id={`game-showcase-${index}`}
      aria-label={`${game.title} Gameplay Video Showcase`}
      className="relative flex h-[calc(100svh-4.5rem)] min-h-[540px] items-center overflow-hidden bg-[#05090e] md:snap-start"
    >
      {/* Background Video or Live 60fps Gameplay Canvas */}
      {game.videoUrl ? (
        <video
          ref={videoRef}
          src={game.videoUrl}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : game.previewVariant === "arrow" ? (
        <OctaArrowGameplayCanvas playing={inView} />
      ) : game.previewVariant === "block" ? (
        <OctaBlockGameplayCanvas playing={inView} />
      ) : game.previewVariant === "snake" ? (
        <SnakeHunterGameplayCanvas playing={inView} />
      ) : (
        <ColorSortGameplayCanvas playing={inView} />
      )}

      {/* Left-to-right gradient scrim matching Voodoo's high-contrast text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04070b]/95 via-[#04070b]/70 to-transparent sm:via-[#04070b]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06090d] to-transparent"
      />

      {/* Foreground Left Overlay (Game Logo, Pitch, and ONLY Google Play Store Badge) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <div className="inline-flex flex-wrap items-center gap-2">
            {game.status === "Coming Soon" && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-200 backdrop-blur-md">
                <Clock className="h-3.5 w-3.5 text-amber-300" />
                {game.status}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/12 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-200 backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" />
              {game.monetization}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
              <UserCheck className="h-3.5 w-3.5 text-cyan-300" />
              {game.ageRating} Focus
            </span>
          </div>

          {/* Stylized Game Title Lockup */}
          <div className="mt-5 flex items-center gap-4">
            {game.previewVariant === "arrow" ? (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-400/45 bg-[#0b0e1e]/90 p-2 shadow-lg shadow-violet-500/20 backdrop-blur-md">
                <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                  <polyline
                    points="6,26 6,12 20,12"
                    fill="none"
                    stroke="#00d8ff"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polygon points="25,12 18,8 18,16" fill="#00d8ff" />
                  <polyline
                    points="30,10 30,24 16,24"
                    fill="none"
                    stroke="#ff5c6c"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polygon points="11,24 18,20 18,28" fill="#ff5c6c" />
                </svg>
              </div>
            ) : game.previewVariant === "block" ? (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/45 bg-[#12161f]/90 p-2 shadow-lg shadow-emerald-500/20 backdrop-blur-md">
                <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                  <rect x="4" y="4" width="28" height="28" rx="5" fill="#1c2029" stroke="rgba(255,255,255,0.14)" />
                  <circle cx="18" cy="10" r="3.5" fill="#ff4b3a" />
                  <rect x="9" y="16.5" width="18" height="3" rx="1.5" fill="#34f558" />
                  <circle cx="18" cy="26" r="3.5" fill="#34f558" />
                </svg>
              </div>
            ) : game.previewVariant === "snake" ? (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-400/45 bg-[#1a0f2e]/90 p-2 shadow-lg shadow-orange-500/20 backdrop-blur-md">
                <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                  <path d="M4 31c4-7 10 1 14-6" fill="none" stroke="#ff9f1c" strokeWidth="6" strokeLinecap="round" />
                  <path d="M4 31c4-7 10 1 14-6" fill="none" stroke="#ffd34d" strokeWidth="6" strokeDasharray="2.5 4" />
                  <circle cx="21" cy="20" r="8.5" fill="#ff9f1c" />
                  <circle cx="18" cy="20.5" r="2.4" fill="#ffffff" />
                  <circle cx="24.5" cy="20.5" r="2.4" fill="#ffffff" />
                  <circle cx="18.5" cy="21" r="1.2" fill="#1a0f2e" />
                  <circle cx="24" cy="21" r="1.2" fill="#1a0f2e" />
                  <path d="M21 26v3m0 0-1.6 1.8M21 29l1.6 1.8" fill="none" stroke="#ff4b6e" strokeWidth="1.5" strokeLinecap="round" />
                  <ellipse cx="21" cy="14.5" rx="11" ry="2.6" fill="#15803d" />
                  <path d="M14.5 14c0-6 2.5-8.5 6.5-8.5s6.5 2.5 6.5 8.5z" fill="#22a94f" />
                  <path d="M14.4 13.8h13.2v-2H14.6z" fill="#ffd34d" />
                  <path d="M27 11.5c1-5 3.5-7.5 5.5-8 .5 4-1.5 7.5-5.5 8z" fill="#ff4b6e" />
                </svg>
              </div>
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center gap-1 rounded-2xl border border-cyan-400/40 bg-[#08131f]/90 p-2 shadow-lg shadow-cyan-500/20 backdrop-blur-md">
                <span className="h-8 w-2 rounded-full bg-cyan-400" />
                <span className="h-6 w-2 self-end rounded-full bg-rose-400" />
                <span className="h-8 w-2 rounded-full bg-violet-400" />
              </div>
            )}
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300 uppercase">
                {game.subtitle}
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-5xl">
                {game.title}
              </h2>
            </div>
          </div>

          <p className="mt-5 text-base leading-relaxed font-medium text-slate-100 sm:text-xl">
            {game.shortPitch}
          </p>

          {/* ONLY Google Play Store Badge + Game Details link */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <GooglePlayBadge
              href={game.playStoreUrl || `/games/${game.slug}`}
              external={Boolean(game.playStoreUrl)}
            />

            <Link
              href={`/games/${game.slug}`}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition-colors hover:text-white"
            >
              <span>Explore Game Details</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
