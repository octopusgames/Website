"use client";

import React, { useEffect, useRef, useState } from "react";
import { Clock, Play, RotateCcw, Zap } from "lucide-react";
import {
  createSnakeArena,
  drawSnakeArena,
  paintArenaFloor,
  stepSnakeArena,
  type SnakeArena,
} from "@/data/snakeArena";

type Phase = "idle" | "playing" | "burst";

interface Hud {
  length: number;
  place: number;
}

const KEY_ANGLES: Record<string, number> = {
  ArrowRight: 0,
  KeyD: 0,
  ArrowDown: Math.PI / 2,
  KeyS: Math.PI / 2,
  ArrowLeft: Math.PI,
  KeyA: Math.PI,
  ArrowUp: -Math.PI / 2,
  KeyW: -Math.PI / 2,
};

const BOT_COUNT = 3;

function makeArena(width: number, height: number, playerSteers: boolean, seed: number): SnakeArena {
  const radius = Math.max(6, Math.min(9, width / 60));
  const arena = createSnakeArena({
    bounds: { left: 3, top: 3, right: width - 3, bottom: height - 3 },
    radius,
    speed: radius * 10.5,
    botCount: BOT_COUNT,
    foodCount: 18,
    hunterLength: radius * 13,
    hunterName: "You",
    hunterIsBot: false,
    seed,
  });
  if (!playerSteers) {
    // Before the first game the hunter plays by itself
    for (let i = 0; i < 90; i++) stepSnakeArena(arena, 1 / 30, false);
  }
  return arena;
}

function readHud(arena: SnakeArena): Hud {
  const hunter = arena.snakes[0];
  const longer = arena.snakes.filter((s) => s.alive && s !== hunter && s.length > hunter.length);
  return {
    length: Math.floor(hunter.length / arena.radius),
    place: longer.length + 1,
  };
}

export function SnakeHunterInteractiveDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arenaRef = useRef<SnakeArena | null>(null);
  const phaseRef = useRef<Phase>("idle");
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const boostRef = useRef(false);
  const wakeRef = useRef<() => void>(() => {});

  const [phase, setPhase] = useState<Phase>("idle");
  const [hud, setHud] = useState<Hud>({ length: 0, place: 1 });
  const [best, setBest] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const floor = document.createElement("canvas");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    let lastTime = 0;
    let visible = false;
    let shown: Hud = { length: 0, place: 0 };

    function draw() {
      if (!ctx || !arenaRef.current) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(floor, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawSnakeArena(ctx, arenaRef.current, 10);
    }

    function resize() {
      if (!canvas) return;
      const nextWidth = Math.max(1, Math.floor(canvas.clientWidth));
      const nextHeight = Math.max(1, Math.floor(canvas.clientHeight));
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      floor.width = canvas.width;
      floor.height = canvas.height;
      const floorCtx = floor.getContext("2d");
      if (floorCtx) {
        floorCtx.scale(dpr, dpr);
        paintArenaFloor(floorCtx, width, height, 26);
      }
      // The arena has the size of the canvas, so a new size is a new game
      phaseRef.current = "idle";
      setPhase("idle");
      arenaRef.current = makeArena(width, height, false, 7);
      draw();
    }

    function frame(now: number) {
      animId = 0;
      const arena = arenaRef.current;
      if (!visible || !arena) return;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
      lastTime = now;

      const playing = phaseRef.current === "playing";
      if (playing) {
        const hunter = arena.snakes[0];
        const pointer = pointerRef.current;
        if (pointer) {
          const dx = pointer.x - hunter.trail[0].x;
          const dy = pointer.y - hunter.trail[0].y;
          if (Math.hypot(dx, dy) > arena.radius * 1.5) {
            hunter.targetAngle = Math.atan2(dy, dx);
          }
        }
        hunter.boosting = boostRef.current;
      }
      stepSnakeArena(arena, dt, phaseRef.current !== "idle");

      if (playing) {
        const next = readHud(arena);
        if (next.length !== shown.length || next.place !== shown.place) {
          shown = next;
          setHud(next);
        }
        if (!arena.snakes[0].alive) {
          phaseRef.current = "burst";
          boostRef.current = false;
          pointerRef.current = null;
          setPhase("burst");
          setBest((old) => Math.max(old, next.length));
        }
      }
      draw();
      wake();
    }

    function wake() {
      if (animId || !visible) return;
      if (phaseRef.current === "idle" && reducedMotion.matches) return;
      animId = requestAnimationFrame(frame);
    }
    wakeRef.current = wake;

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        lastTime = 0;
        wake();
      },
      { threshold: 0.15 }
    );
    viewObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      sizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  function handleStart() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    pointerRef.current = null;
    boostRef.current = false;
    const arena = makeArena(canvas.clientWidth, canvas.clientHeight, true, Date.now());
    arenaRef.current = arena;
    phaseRef.current = "playing";
    setPhase("playing");
    setHud(readHud(arena));
    canvas.focus({ preventScroll: true });
    wakeRef.current();
  }

  function handlePointer(event: React.PointerEvent<HTMLCanvasElement>) {
    if (phaseRef.current !== "playing") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }

  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    handlePointer(event);
    if (event.pointerType === "mouse" && phaseRef.current === "playing") {
      boostRef.current = true;
    }
  }

  function handlePointerUp(event: React.PointerEvent<HTMLCanvasElement>) {
    if (event.pointerType === "mouse") boostRef.current = false;
    else pointerRef.current = null;
  }

  function handlePointerLeave(event: React.PointerEvent<HTMLCanvasElement>) {
    pointerRef.current = null;
    if (event.pointerType === "mouse") boostRef.current = false;
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLCanvasElement>) {
    if (phaseRef.current !== "playing") return;
    if (event.code === "Space") {
      event.preventDefault();
      boostRef.current = true;
      return;
    }
    const angle = KEY_ANGLES[event.code];
    if (angle === undefined || !arenaRef.current) return;
    event.preventDefault();
    pointerRef.current = null;
    arenaRef.current.snakes[0].targetAngle = angle;
  }

  function handleKeyUp(event: React.KeyboardEvent<HTMLCanvasElement>) {
    if (event.code === "Space") boostRef.current = false;
  }

  function stopBoost() {
    boostRef.current = false;
  }

  const playing = phase === "playing";
  const status =
    phase === "burst"
      ? `You burst into snacks at length ${hud.length}. Best: ${best}.`
      : playing
        ? "Eat, grow, and make the others run into you."
        : "Steer with your finger, the mouse, or the arrow keys.";

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#12132a] p-5 shadow-2xl shadow-black/60 sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-[#ff9f1c] shadow-[0_0_8px_#ff9f1c]" />
          <span className="whitespace-nowrap font-display text-xs font-semibold text-white">
            Mini Arena
          </span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-amber-400/35 bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] text-amber-200">
            <Clock className="h-3 w-3" />
            Coming Soon
          </span>
        </div>
        <span className="whitespace-nowrap font-mono text-[11px] text-slate-300">
          {phase === "idle" ? (
            `${BOT_COUNT} AI snakes`
          ) : (
            <>
              Length {hud.length}
              <span className="hidden sm:inline">
                {` · Place ${hud.place} of ${BOT_COUNT + 1}`}
              </span>
            </>
          )}
        </span>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/10">
        <canvas
          ref={canvasRef}
          tabIndex={playing ? 0 : -1}
          role="application"
          aria-label="Playable Snake Hunter mini arena. Arrow keys steer, space boosts."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointer}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerLeave}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onBlur={stopBoost}
          style={{ touchAction: playing ? "none" : "auto" }}
          className="block aspect-square w-full select-none sm:aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        />
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#070819]/45">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center gap-2 rounded-full bg-[#ff9f1c] px-6 py-3 text-sm font-bold text-[#1d0f02] shadow-lg shadow-black/40 transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {phase === "burst" ? (
                <RotateCcw className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              <span>{phase === "burst" ? "Hunt Again" : "Try the Hunt"}</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-xs text-slate-400" aria-live="polite">
          {status}
        </p>
        <button
          type="button"
          disabled={!playing}
          onPointerDown={() => {
            boostRef.current = true;
          }}
          onPointerUp={stopBoost}
          onPointerLeave={stopBoost}
          onPointerCancel={stopBoost}
          onContextMenu={(event) => event.preventDefault()}
          style={{ touchAction: "none" }}
          className="inline-flex h-9 shrink-0 select-none items-center gap-1.5 rounded-lg border border-orange-400/40 bg-orange-400/15 px-3.5 text-xs font-semibold text-orange-200 transition-colors hover:bg-orange-400/25 disabled:opacity-40"
        >
          <Zap className="h-3.5 w-3.5" />
          <span>Hold to Boost</span>
        </button>
      </div>
    </div>
  );
}
