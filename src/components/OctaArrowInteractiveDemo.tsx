"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Undo2,
} from "lucide-react";

type Dir = "up" | "right" | "down" | "left";

interface ArrowTile {
  id: string;
  row: number;
  col: number;
  dir: Dir;
  tone: "cyan" | "coral" | "violet" | "emerald";
}

const INITIAL_TILES: ArrowTile[] = [
  { id: "a1", row: 0, col: 1, dir: "down", tone: "coral" },
  { id: "a2", row: 0, col: 2, dir: "left", tone: "emerald" },
  { id: "a3", row: 1, col: 1, dir: "right", tone: "violet" },
  { id: "a4", row: 1, col: 3, dir: "right", tone: "cyan" },
  { id: "a5", row: 2, col: 0, dir: "right", tone: "violet" },
  { id: "a6", row: 2, col: 2, dir: "up", tone: "cyan" },
];

const TONE_STYLES: Record<
  ArrowTile["tone"],
  { border: string; text: string; bg: string }
> = {
  cyan: {
    border: "border-cyan-400/50 hover:border-cyan-300",
    text: "text-cyan-300",
    bg: "bg-cyan-400/12",
  },
  coral: {
    border: "border-rose-400/50 hover:border-rose-300",
    text: "text-rose-300",
    bg: "bg-rose-400/12",
  },
  violet: {
    border: "border-violet-400/50 hover:border-violet-300",
    text: "text-violet-300",
    bg: "bg-violet-400/12",
  },
  emerald: {
    border: "border-emerald-400/50 hover:border-emerald-300",
    text: "text-emerald-300",
    bg: "bg-emerald-400/12",
  },
};

function isLaneClear(tile: ArrowTile, tiles: ArrowTile[]): boolean {
  const step =
    tile.dir === "right"
      ? { dr: 0, dc: 1 }
      : tile.dir === "left"
        ? { dr: 0, dc: -1 }
        : tile.dir === "down"
          ? { dr: 1, dc: 0 }
          : { dr: -1, dc: 0 };

  let r = tile.row + step.dr;
  let c = tile.col + step.dc;

  while (r >= 0 && r < 4 && c >= 0 && c < 4) {
    if (tiles.some((other) => other.row === r && other.col === c)) {
      return false;
    }
    r += step.dr;
    c += step.dc;
  }
  return true;
}

function DirIcon({ dir }: { dir: Dir }) {
  switch (dir) {
    case "up":
      return <ArrowUp className="h-6 w-6" />;
    case "right":
      return <ArrowRight className="h-6 w-6" />;
    case "down":
      return <ArrowDown className="h-6 w-6" />;
    case "left":
      return <ArrowLeft className="h-6 w-6" />;
  }
}

export function OctaArrowInteractiveDemo() {
  const [tiles, setTiles] = useState<ArrowTile[]>(INITIAL_TILES);
  const [history, setHistory] = useState<ArrowTile[][]>([]);
  const [blockedId, setBlockedId] = useState<string | null>(null);
  const [moves, setMoves] = useState(0);
  const [statusMessage, setStatusMessage] = useState(
    "Tap an unblocked arrow block to slide it cleanly off the board."
  );

  const solved = tiles.length === 0;

  function handleTileClick(tile: ArrowTile) {
    if (solved) return;

    if (!isLaneClear(tile, tiles)) {
      setBlockedId(tile.id);
      setStatusMessage("Path blocked! Clear the arrow ahead of it first.");
      window.setTimeout(() => {
        setBlockedId((curr) => (curr === tile.id ? null : curr));
      }, 350);
      return;
    }

    const nextTiles = tiles.filter((t) => t.id !== tile.id);
    setHistory((prev) => [...prev, tiles]);
    setTiles(nextTiles);
    setBlockedId(null);
    setMoves((m) => m + 1);

    if (nextTiles.length === 0) {
      setStatusMessage("Board cleared! Every directional path unlocked cleanly.");
    } else {
      setStatusMessage(
        `${nextTiles.length} arrow ${
          nextTiles.length === 1 ? "block" : "blocks"
        } remaining.`
      );
    }
  }

  function handleUndo() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setTiles(prev);
    setHistory((h) => h.slice(0, -1));
    setBlockedId(null);
    setMoves((m) => Math.max(0, m - 1));
    setStatusMessage("Stepped back one move.");
  }

  function handleReset() {
    setTiles(INITIAL_TILES);
    setHistory([]);
    setBlockedId(null);
    setMoves(0);
    setStatusMessage("Board reset. Tap any clear-lane arrow to begin.");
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
            Try Octa Arrow : Sort Puzzle directly—clear every arrow block in sequence.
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

      {/* 4x4 Interactive Grid */}
      <div className="relative mt-6 flex items-center justify-center rounded-2xl border border-white/[0.06] bg-[#060911]/85 p-6">
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {Array.from({ length: 16 }).map((_, idx) => {
            const row = Math.floor(idx / 4);
            const col = idx % 4;
            const tile = tiles.find((t) => t.row === row && t.col === col);

            if (!tile) {
              return (
                <div
                  key={idx}
                  className="h-14 w-14 rounded-xl border border-white/[0.05] bg-white/[0.02] sm:h-16 sm:w-16"
                />
              );
            }

            const style = TONE_STYLES[tile.tone];
            const isBlockedFlash = blockedId === tile.id;

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => handleTileClick(tile)}
                aria-label={`Arrow block pointing ${tile.dir} at row ${row + 1} column ${col + 1}`}
                className={`flex h-14 w-14 items-center justify-center rounded-xl border transition-all duration-200 sm:h-16 sm:w-16 ${
                  style.bg
                } ${style.border} ${style.text} ${
                  isBlockedFlash
                    ? "scale-95 border-rose-500 ring-2 ring-rose-500/40"
                    : "hover:-translate-y-0.5 hover:scale-[1.03]"
                } focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400`}
              >
                <DirIcon dir={tile.dir} />
              </button>
            );
          })}
        </div>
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
