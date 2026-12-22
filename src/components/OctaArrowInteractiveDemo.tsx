"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, Sparkles, Undo2 } from "lucide-react";
import {
  ARROW_GRID_SIZE,
  ARROW_MAZE_PATHS,
  DIR_STEP,
  isArrowPathClear,
  type PolylineArrowSpec,
} from "@/data/arrowMaze";

function gridToSvg(gx: number, gy: number): [number, number] {
  // 8x8 coordinates centered inside a 320x320 SVG viewBox with 28px padding
  const pad = 28;
  const step = (320 - pad * 2) / (ARROW_GRID_SIZE - 1);
  return [pad + gx * step, pad + gy * step];
}

function buildPolylinePointsAttr(corners: Array<[number, number]>): string {
  return corners
    .map(([gx, gy]) => {
      const [sx, sy] = gridToSvg(gx, gy);
      return `${sx},${sy}`;
    })
    .join(" ");
}

function ArrowHeadTriangle({
  head,
  dir,
  color,
}: {
  head: [number, number];
  dir: PolylineArrowSpec["dir"];
  color: string;
}) {
  const [hx, hy] = gridToSvg(head[0], head[1]);
  const deg = (DIR_STEP[dir].angle * 180) / Math.PI;
  return (
    <polygon
      points="11,0 -6,-7.5 -3.5,0 -6,7.5"
      fill={color}
      transform={`translate(${hx}, ${hy}) rotate(${deg})`}
    />
  );
}

export function OctaArrowInteractiveDemo() {
  const [arrows, setArrows] = useState<PolylineArrowSpec[]>(ARROW_MAZE_PATHS);
  const [history, setHistory] = useState<PolylineArrowSpec[][]>([]);
  const [blockedId, setBlockedId] = useState<string | null>(null);
  const [moves, setMoves] = useState(0);
  const [statusMessage, setStatusMessage] = useState(
    "Tap any unblocked arrow path to slide it off the board."
  );

  const solved = arrows.length === 0;

  function handleArrowClick(arrow: PolylineArrowSpec) {
    if (solved) return;

    if (!isArrowPathClear(arrow, arrows)) {
      setBlockedId(arrow.id);
      setStatusMessage("Path blocked! Clear the arrow blocking its exit lane first.");
      window.setTimeout(() => {
        setBlockedId((curr) => (curr === arrow.id ? null : curr));
      }, 360);
      return;
    }

    const next = arrows.filter((a) => a.id !== arrow.id);
    setHistory((prev) => [...prev, arrows]);
    setArrows(next);
    setBlockedId(null);
    setMoves((m) => m + 1);

    if (next.length === 0) {
      setStatusMessage("Maze cleared! Every interlocking path unlocked cleanly.");
    } else {
      setStatusMessage(
        `${next.length} arrow ${next.length === 1 ? "path" : "paths"} remaining.`
      );
    }
  }

  function handleUndo() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setArrows(prev);
    setHistory((h) => h.slice(0, -1));
    setBlockedId(null);
    setMoves((m) => Math.max(0, m - 1));
    setStatusMessage("Stepped back one move.");
  }

  function handleReset() {
    setArrows(ARROW_MAZE_PATHS);
    setHistory([]);
    setBlockedId(null);
    setMoves(0);
    setStatusMessage("Maze reset. Tap any clear-path arrow to start.");
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#101424] to-[#080b13] p-5 shadow-2xl shadow-black/60 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-48 w-64 rounded-full bg-violet-500/15 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-300">
              <Sparkles className="h-3 w-3" />
              Interactive Preview
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              100% Ad-Free · 16+
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-400">
            Try Octa Arrow : Sort Puzzle directly—clear tangled arrow paths in order.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300">
            Moves: <strong className="text-white">{moves}</strong>
          </span>
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Undo last move"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Undo</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset arrow puzzle board"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Polyline Arrow Maze Board (No square box grid) */}
      <div className="relative mt-6 flex items-center justify-center rounded-2xl border border-white/[0.06] bg-[#060911]/90 p-4 sm:p-6">
        <svg
          viewBox="0 0 320 320"
          className="h-72 w-72 select-none sm:h-80 sm:w-80"
          role="img"
          aria-label="Interactive Octa Arrow : Sort Puzzle board"
        >
          {/* Subtle node dots matching path spacing without square boxes */}
          {Array.from({ length: 64 }).map((_, idx) => {
            const gx = idx % 8;
            const gy = Math.floor(idx / 8);
            const [sx, sy] = gridToSvg(gx, gy);
            return (
              <circle
                key={idx}
                cx={sx}
                cy={sy}
                r="1.4"
                fill="rgba(255,255,255,0.08)"
              />
            );
          })}

          {arrows.map((arrow) => {
            const pts = buildPolylinePointsAttr(arrow.corners);
            const head = arrow.corners[arrow.corners.length - 1];
            const isBlocked = blockedId === arrow.id;
            const strokeColor = isBlocked ? "#fb7185" : arrow.color;

            return (
              <g
                key={arrow.id}
                onClick={() => handleArrowClick(arrow)}
                role="button"
                tabIndex={0}
                aria-label={`Arrow path ${arrow.id} pointing ${arrow.dir}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleArrowClick(arrow);
                  }
                }}
                className="cursor-pointer transition-opacity duration-150 hover:opacity-85 focus:outline-none"
              >
                {/* Wide invisible hit target for easy tapping */}
                <polyline
                  points={pts}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="22"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Soft halo */}
                <polyline
                  points={pts}
                  fill="none"
                  stroke={strokeColor}
                  strokeOpacity={isBlocked ? 0.45 : 0.22}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Crisp main bent arrow path */}
                <polyline
                  points={pts}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <ArrowHeadTriangle
                  head={head}
                  dir={arrow.dir}
                  color={strokeColor}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <p
          className={`flex items-center gap-2 ${
            solved ? "font-semibold text-emerald-300" : "text-slate-400"
          }`}
          aria-live="polite"
        >
          {solved && <CheckCircle2 className="h-4 w-4 shrink-0" />}
          <span>{statusMessage}</span>
        </p>
        {solved && (
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg bg-emerald-400/15 px-3 py-1 font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/25"
          >
            Play Again
          </button>
        )}
      </div>
    </div>
  );
}
