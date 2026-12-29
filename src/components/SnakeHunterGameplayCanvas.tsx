"use client";

import React, { useEffect, useRef } from "react";
import {
  createSnakeArena,
  drawSnakeArena,
  paintArenaFloor,
  stepSnakeArena,
  type SnakeArena,
} from "@/data/snakeArena";

/**
 * Full-bleed snake arena preview for Snake Hunter: Hunting Game. The hunter
 * with the green hat and the BOT snakes all steer themselves.
 */
export function SnakeHunterGameplayCanvas({ playing }: { playing: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arenaRef = useRef<SnakeArena | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const floor = document.createElement("canvas");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    let lastTime = 0;

    function makeArena(): SnakeArena {
      const narrow = width < 768;
      const radius = Math.max(7.5, Math.min(13, Math.min(width, height) / 58));
      const arena = createSnakeArena({
        bounds: narrow
          ? { left: 6, top: 10, right: width - 6, bottom: height - 10 }
          : { left: width * 0.44, top: 16, right: width - 16, bottom: height - 16 },
        radius,
        speed: radius * 9,
        botCount: narrow ? 3 : 5,
        foodCount: narrow ? 22 : 34,
        hunterLength: radius * 32,
        hunterName: "Hunter",
        hunterIsBot: false,
        seed: 20,
      });
      // Let the bodies unroll before anybody sees them
      for (let i = 0; i < 160; i++) stepSnakeArena(arena, 1 / 30, false);
      return arena;
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      if (nextWidth === width && nextHeight === height) return;
      // A first size keeps the arena from the last time it was on screen
      if (width > 0) arenaRef.current = null;
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      floor.width = canvas.width;
      floor.height = canvas.height;
      const floorCtx = floor.getContext("2d");
      if (floorCtx) {
        floorCtx.scale(dpr, dpr);
        paintArenaFloor(floorCtx, width, height, width < 768 ? 30 : 44);
      }
      if (!playing || reducedMotion) draw();
    }

    function draw() {
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(floor, 0, 0);
      if (!arenaRef.current && playing) arenaRef.current = makeArena();
      if (!arenaRef.current) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawSnakeArena(ctx, arenaRef.current, width < 768 ? 10 : 12);
    }

    function renderFrame(now: number) {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
      lastTime = now;
      if (arenaRef.current) stepSnakeArena(arenaRef.current, dt, false);
      draw();
      animId = requestAnimationFrame(renderFrame);
    }

    resize();
    window.addEventListener("resize", resize);
    if (playing && !reducedMotion) animId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [playing]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Snake Hunter: Hunting Game arena preview with the hunter snake and BOT snakes"
      className="absolute inset-0 h-full w-full"
    />
  );
}
