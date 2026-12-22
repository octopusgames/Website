"use client";

import React, { useId, useState } from "react";
import { RotateCcw, Undo2, Sparkles, CheckCircle2 } from "lucide-react";
import { VESSEL_SHAPES, type VesselShapeId } from "@/data/games";

type LiquidColor = "cyan" | "coral" | "violet";

const COLOR_MAP: Record<
  LiquidColor,
  { fill: string; top: string; glow: string; label: string }
> = {
  cyan: {
    fill: "#00c8e6",
    top: "#67f3ff",
    glow: "rgba(0, 229, 255, 0.35)",
    label: "Cyan Lagoon",
  },
  coral: {
    fill: "#ff5c6c",
    top: "#ff95a0",
    glow: "rgba(255, 92, 108, 0.35)",
    label: "Coral Ember",
  },
  violet: {
    fill: "#8b5cf6",
    top: "#b69bff",
    glow: "rgba(139, 92, 246, 0.35)",
    label: "Violet Prism",
  },
};

const CAPACITY = 4;

const INITIAL_BOARD: LiquidColor[][] = [
  ["cyan", "coral", "violet", "cyan"],
  ["violet", "cyan", "coral", "violet"],
  ["coral", "violet", "cyan", "coral"],
  [],
  [],
];

function cloneBoard(board: LiquidColor[][]): LiquidColor[][] {
  return board.map((vessel) => [...vessel]);
}

function isVesselComplete(vessel: LiquidColor[]): boolean {
  if (vessel.length !== CAPACITY) return false;
  return vessel.every((color) => color === vessel[0]);
}

function isBoardSolved(board: LiquidColor[][]): boolean {
  return board.every(
    (vessel) => vessel.length === 0 || isVesselComplete(vessel)
  );
}

function canPour(source: LiquidColor[], target: LiquidColor[]): boolean {
  if (source.length === 0) return false;
  if (target.length >= CAPACITY) return false;
  if (target.length === 0) return true;
  return source[source.length - 1] === target[target.length - 1];
}

// Vessel paths inside a 84 x 180 SVG viewBox
function getVesselPaths(shape: VesselShapeId): {
  outline: string;
  clip: string;
  highlight: string;
} {
  switch (shape) {
    case "flask":
      return {
        outline:
          "M28 18 H56 V44 L72 92 C76 105 76 154 62 162 H22 C8 154 8 105 12 92 L28 44 Z",
        clip: "M30 22 H54 V46 L69 93 C73 105 73 151 60 158 H24 C11 151 11 105 15 93 L30 46 Z",
        highlight: "M24 96 C21 114 21 142 26 154",
      };
    case "decanter":
      return {
        outline:
          "M30 16 H54 L58 34 L74 56 L72 146 L58 164 H26 L12 146 L10 56 L26 34 Z",
        clip: "M32 20 H52 L55 36 L70 57 L68 144 L56 160 H28 L16 144 L14 57 L29 36 Z",
        highlight: "M22 62 L21 140 L29 152",
      };
    case "vial":
      return {
        outline:
          "M24 16 H60 L64 28 V146 L52 164 H32 L20 146 V28 Z",
        clip: "M26 20 H58 L61 30 V144 L50 160 H34 L23 144 V30 Z",
        highlight: "M28 36 V142 L35 154",
      };
    case "tube":
    default:
      return {
        outline:
          "M22 18 H62 V140 C62 154 53 164 42 164 C31 164 22 154 22 140 Z",
        clip: "M25 21 H59 V139 C59 151 51 160 42 160 C33 160 25 151 25 139 Z",
        highlight: "M30 32 V136 C30 145 34 152 38 155",
      };
  }
}

function VesselSvg({
  layers,
  shape,
  selected,
  complete,
  justPoured,
}: {
  layers: LiquidColor[];
  shape: VesselShapeId;
  selected: boolean;
  complete: boolean;
  justPoured: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const clipId = `vessel-clip-${uid}`;
  const paths = getVesselPaths(shape);

  // Interior vertical range: y=28 (top of 4th layer) to y=160 (bottom).
  // Each of the 4 layers is 32px tall.
  const layerHeight = 32;
  const bottomY = 160;

  return (
    <svg
      viewBox="0 0 84 180"
      className={`h-36 w-16 transition-transform duration-300 sm:h-44 sm:w-20 ${
        selected
          ? "-translate-y-3 rotate-[-5deg] scale-105"
          : justPoured
            ? "scale-[1.03]"
            : "group-hover:-translate-y-1"
      }`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={paths.clip} />
        </clipPath>
      </defs>

      {/* Subtle glass fill */}
      <path
        d={paths.outline}
        fill="rgba(255, 255, 255, 0.03)"
        stroke={
          selected
            ? "#35ffff"
            : complete
              ? "rgba(0, 229, 255, 0.7)"
              : "rgba(255, 255, 255, 0.24)"
        }
        strokeWidth={selected ? "2.4" : "1.8"}
      />

      {/* Rim accent */}
      <ellipse
        cx="42"
        cy="18"
        rx={shape === "flask" || shape === "decanter" ? "14" : "20"}
        ry="3.2"
        fill="rgba(255,255,255,0.06)"
        stroke={
          selected ? "#35ffff" : "rgba(255,255,255,0.28)"
        }
        strokeWidth="1.4"
      />

      {/* Clipped liquid layers */}
      <g clipPath={`url(#${clipId})`}>
        {layers.map((color, idx) => {
          const c = COLOR_MAP[color];
          const y = bottomY - (idx + 1) * layerHeight;
          const isTopLayer = idx === layers.length - 1;
          return (
            <g key={`${idx}-${color}`}>
              <rect
                x="6"
                y={y}
                width="72"
                height={layerHeight + 2}
                fill={c.fill}
                className="transition-all duration-300"
              />
              {/* Meniscus highlight on the topmost liquid surface */}
              {isTopLayer && (
                <rect
                  x="6"
                  y={y}
                  width="72"
                  height="5"
                  fill={c.top}
                  opacity="0.75"
                />
              )}
            </g>
          );
        })}
      </g>

      {/* Specular glass reflection */}
      <path
        d={paths.highlight}
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ColorSortInteractiveDemo({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [board, setBoard] = useState<LiquidColor[][]>(() =>
    cloneBoard(INITIAL_BOARD)
  );
  const [history, setHistory] = useState<LiquidColor[][][]>([]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [lastTargetIdx, setLastTargetIdx] = useState<number | null>(null);
  const [shape, setShape] = useState<VesselShapeId>("tube");
  const [moves, setMoves] = useState(0);
  const [statusMessage, setStatusMessage] = useState(
    "Tap a vessel to select its top layer, then tap a matching or empty vessel to pour."
  );

  const solved = isBoardSolved(board);

  function handleVesselClick(index: number) {
    if (solved) return;

    if (selectedIdx === null) {
      if (board[index].length === 0) {
        setStatusMessage("Select a vessel containing liquid first.");
        return;
      }
      setSelectedIdx(index);
      const topColor = board[index][board[index].length - 1];
      setStatusMessage(
        `Selected ${COLOR_MAP[topColor].label}. Choose a matching or empty vessel.`
      );
      return;
    }

    if (selectedIdx === index) {
      setSelectedIdx(null);
      setStatusMessage("Selection cleared.");
      return;
    }

    const source = board[selectedIdx];
    const target = board[index];

    if (!canPour(source, target)) {
      // Switch selection if user tapped another non-empty vessel that cannot receive
      if (board[index].length > 0 && target.length >= CAPACITY) {
        setStatusMessage("That vessel is already full.");
      } else {
        setStatusMessage(
          "Top colors must match—or pour into an empty vessel."
        );
      }
      setSelectedIdx(null);
      return;
    }

    const nextBoard = cloneBoard(board);
    const movingColor = nextBoard[selectedIdx][nextBoard[selectedIdx].length - 1];

    // Pour all contiguous matching top layers that fit
    let pouredCount = 0;
    while (
      nextBoard[selectedIdx].length > 0 &&
      nextBoard[selectedIdx][nextBoard[selectedIdx].length - 1] === movingColor &&
      nextBoard[index].length < CAPACITY
    ) {
      const popped = nextBoard[selectedIdx].pop();
      if (popped) {
        nextBoard[index].push(popped);
        pouredCount += 1;
      }
    }

    setHistory((prev) => [...prev, cloneBoard(board)]);
    setBoard(nextBoard);
    setSelectedIdx(null);
    setLastTargetIdx(index);
    setMoves((m) => m + 1);

    if (isBoardSolved(nextBoard)) {
      setStatusMessage("Board sorted cleanly! Pure focus, zero interruptions.");
    } else {
      setStatusMessage(
        `Poured ${pouredCount} ${COLOR_MAP[movingColor].label} ${
          pouredCount === 1 ? "layer" : "layers"
        }.`
      );
    }
  }

  function handleUndo() {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setBoard(prev);
    setHistory((h) => h.slice(0, -1));
    setSelectedIdx(null);
    setLastTargetIdx(null);
    setMoves((m) => Math.max(0, m - 1));
    setStatusMessage("Stepped back one move.");
  }

  function handleReset() {
    setBoard(cloneBoard(INITIAL_BOARD));
    setHistory([]);
    setSelectedIdx(null);
    setLastTargetIdx(null);
    setMoves(0);
    setStatusMessage("Board reset. Tap any vessel to begin pouring.");
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-[#0e1620] to-[#080d13] p-5 shadow-2xl shadow-black/60 sm:p-7">
      {/* Subtle top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-48 w-64 rounded-full bg-cyan-400/10 blur-3xl"
      />

      {/* Header row */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
              <Sparkles className="h-3 w-3" />
              Interactive Preview
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
              100% Ad-Free · 16+
            </span>
          </div>
          {!compact && (
            <p className="mt-1.5 text-xs text-slate-400">
              Try Octa Color : Sort Puzzle directly—switch vessel shapes and pour matching layers.
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300">
            Moves: <strong className="text-white">{moves}</strong>
          </span>
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Undo last pour"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Undo</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset puzzle board"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Vessel shape switcher */}
      <div className="relative mt-4 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
          Vessel:
        </span>
        {VESSEL_SHAPES.map((item) => {
          const active = shape === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setShape(item.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                active
                  ? "bg-cyan-400 text-[#051016] shadow-sm shadow-cyan-400/30"
                  : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              {item.name.replace("Classic ", "")}
            </button>
          );
        })}
      </div>

      {/* Interactive vessel stage */}
      <div className="relative mt-6 flex min-h-[195px] items-end justify-center gap-2.5 rounded-2xl border border-white/[0.06] bg-[#060a0f]/80 px-3 py-6 sm:gap-5 sm:px-6">
        {board.map((vessel, idx) => {
          const selected = selectedIdx === idx;
          const complete = isVesselComplete(vessel);
          const topColor =
            vessel.length > 0 ? COLOR_MAP[vessel[vessel.length - 1]].label : "Empty";
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleVesselClick(idx)}
              aria-label={`Vessel ${idx + 1}, ${
                vessel.length
              } of ${CAPACITY} layers, top ${topColor}${
                selected ? ", selected" : ""
              }${complete ? ", completed" : ""}`}
              className="group relative flex flex-col items-center rounded-xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <VesselSvg
                layers={vessel}
                shape={shape}
                selected={selected}
                complete={complete}
                justPoured={lastTargetIdx === idx}
              />
              <span
                className={`mt-1.5 h-1.5 w-6 rounded-full transition-all ${
                  selected
                    ? "bg-cyan-300 shadow-[0_0_10px_rgba(0,229,255,0.8)]"
                    : complete
                      ? "bg-emerald-400/80"
                      : "bg-white/10"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Status / feedback footer */}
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
