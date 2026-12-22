"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, UserCheck } from "lucide-react";
import type { GameEntry } from "@/data/games";
import { GooglePlayBadge } from "./GooglePlayBadge";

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

type ArrowDir = "up" | "right" | "down" | "left";

interface AnimatedArrowBlock {
  row: number;
  col: number;
  dir: ArrowDir;
  colorIdx: number;
  clearOrder: number;
}

const ARROW_PUZZLE_BLOCKS: AnimatedArrowBlock[] = [
  { row: 1, col: 3, dir: "right", colorIdx: 0, clearOrder: 0 },
  { row: 1, col: 1, dir: "right", colorIdx: 2, clearOrder: 1 },
  { row: 0, col: 1, dir: "down", colorIdx: 1, clearOrder: 2 },
  { row: 0, col: 2, dir: "left", colorIdx: 3, clearOrder: 3 },
  { row: 2, col: 2, dir: "up", colorIdx: 0, clearOrder: 4 },
  { row: 2, col: 0, dir: "right", colorIdx: 2, clearOrder: 5 },
];

const DIR_VECTORS: Record<ArrowDir, { dx: number; dy: number; angle: number }> = {
  right: { dx: 1, dy: 0, angle: 0 },
  down: { dx: 0, dy: 1, angle: Math.PI / 2 },
  left: { dx: -1, dy: 0, angle: Math.PI },
  up: { dx: 0, dy: -1, angle: -Math.PI / 2 },
};

/**
 * Full-bleed 60fps directional-arrow clearing gameplay simulation for Octa Arrow : Sort Puzzle.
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
      const gridSize = Math.min(w * (isNarrow ? 0.76 : 0.42), h * 0.62, 390 * dpr);
      const pad = gridSize * 0.08;
      const inner = gridSize - pad * 2;
      const cellGap = inner * 0.055;
      const cellSize = (inner - cellGap * 3) / 4;

      const boardLeft = boardCenterX - gridSize / 2;
      const boardTop = boardCenterY - gridSize / 2;

      // Board glass container
      drawRoundedBox(ctx, boardLeft, boardTop, gridSize, gridSize, 22 * dpr);
      ctx.fillStyle = "rgba(11, 17, 29, 0.82)";
      ctx.fill();
      ctx.lineWidth = 2 * dpr;
      ctx.strokeStyle = "rgba(139, 92, 246, 0.35)";
      ctx.stroke();

      // Empty 4x4 grid slots
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const sx = boardLeft + pad + c * (cellSize + cellGap);
          const sy = boardTop + pad + r * (cellSize + cellGap);
          drawRoundedBox(ctx, sx, sy, cellSize, cellSize, 12 * dpr);
          ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
          ctx.fill();
          ctx.lineWidth = 1 * dpr;
          ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
          ctx.stroke();
        }
      }

      // 6 steps * 65 ticks + 70 ticks pause = 460 ticks per full clear loop
      const t = progressRef.current;
      const totalCycle = 460;
      const localT = t % totalCycle;
      const activeStepFloat = localT / 62;

      // Clip sliding arrows cleanly around the board arena
      for (const block of ARROW_PUZZLE_BLOCKS) {
        const stepStart = block.clearOrder;
        const rawProgress = Math.max(0, Math.min(1, activeStepFloat - stepStart));
        const easeOut = 1 - Math.pow(1 - rawProgress, 3);
        const isLaunching = rawProgress > 0 && rawProgress < 1;

        if (rawProgress >= 1) continue;

        const baseX = boardLeft + pad + block.col * (cellSize + cellGap);
        const baseY = boardTop + pad + block.row * (cellSize + cellGap);
        const vec = DIR_VECTORS[block.dir];
        const travel = gridSize * 0.95 * easeOut;

        const bx = baseX + vec.dx * travel;
        const by = baseY + vec.dy * travel;
        const alpha = rawProgress > 0.65 ? Math.max(0, 1 - (rawProgress - 0.65) / 0.35) : 1;

        const pal = LIQUID_PALETTE[block.colorIdx % LIQUID_PALETTE.length];

        ctx.save();
        ctx.globalAlpha = alpha;

        // Motion trail streak while sliding
        if (isLaunching) {
          ctx.beginPath();
          ctx.moveTo(baseX + cellSize / 2, baseY + cellSize / 2);
          ctx.lineTo(bx + cellSize / 2, by + cellSize / 2);
          ctx.strokeStyle = pal.fill;
          ctx.lineWidth = cellSize * 0.28;
          ctx.lineCap = "round";
          ctx.globalAlpha = alpha * 0.25;
          ctx.stroke();
          ctx.globalAlpha = alpha;
        }

        // Tile body
        const cx = bx + cellSize / 2;
        const cy = by + cellSize / 2;
        const pulse =
          Math.floor(activeStepFloat) === block.clearOrder && rawProgress < 0.15
            ? 1.06
            : 1;

        ctx.translate(cx, cy);
        ctx.scale(pulse, pulse);

        drawRoundedBox(ctx, -cellSize / 2, -cellSize / 2, cellSize, cellSize, 13 * dpr);
        ctx.fillStyle = "rgba(18, 28, 46, 0.94)";
        ctx.fill();

        // Crisp colored border + fast outer glow
        ctx.globalAlpha = alpha * 0.28;
        ctx.lineWidth = 5 * dpr;
        ctx.strokeStyle = pal.fill;
        ctx.stroke();
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 2 * dpr;
        ctx.strokeStyle = pal.highlight;
        ctx.stroke();

        // Directional arrow glyph inside tile
        ctx.rotate(vec.angle);
        const ar = cellSize * 0.26;
        ctx.beginPath();
        ctx.moveTo(-ar * 0.9, 0);
        ctx.lineTo(ar * 0.75, 0);
        ctx.moveTo(ar * 0.2, -ar * 0.65);
        ctx.lineTo(ar * 0.9, 0);
        ctx.lineTo(ar * 0.2, ar * 0.65);
        ctx.strokeStyle = pal.highlight;
        ctx.lineWidth = 3.2 * dpr;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();

        ctx.restore();
      }

      // Celebratory board solved ring at end of sequence
      if (localT > 370) {
        const p = (localT - 370) / 90;
        const ringAlpha = Math.max(0, 1 - p);
        const r = gridSize * (0.42 + p * 0.22);
        ctx.beginPath();
        ctx.arc(boardCenterX, boardCenterY, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(139, 92, 246, ${ringAlpha * 0.65})`;
        ctx.lineWidth = 2.5 * dpr;
        ctx.stroke();
      }

      if (playing) {
        progressRef.current += 1.4;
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
      aria-label="Octa Arrow : Sort Puzzle directional clearing gameplay preview"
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
              <div className="grid h-14 w-14 shrink-0 grid-cols-2 gap-1 rounded-2xl border border-violet-400/45 bg-[#0f0c24]/90 p-2 shadow-lg shadow-violet-500/20 backdrop-blur-md">
                <span className="flex items-center justify-center rounded-md bg-cyan-400/20 text-xs font-bold text-cyan-300">
                  →
                </span>
                <span className="flex items-center justify-center rounded-md bg-violet-400/25 text-xs font-bold text-violet-300">
                  ↓
                </span>
                <span className="flex items-center justify-center rounded-md bg-rose-400/20 text-xs font-bold text-rose-300">
                  ↑
                </span>
                <span className="flex items-center justify-center rounded-md bg-emerald-400/20 text-xs font-bold text-emerald-300">
                  ←
                </span>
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
                {game.status}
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
