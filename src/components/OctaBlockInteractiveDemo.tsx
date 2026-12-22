"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, RotateCcw } from "lucide-react";

interface Coord {
  r: number;
  c: number;
}

interface Wall {
  orientation: "h" | "v";
  /** Top-left anchor cell (0..7, 0..7): spans 2 cells */
  r: number;
  c: number;
  owner: "green" | "red";
}

const GRID = 9;

function isBlockedStep(
  r1: number,
  c1: number,
  r2: number,
  c2: number,
  walls: Wall[]
): boolean {
  if (r2 < 0 || r2 >= GRID || c2 < 0 || c2 >= GRID) return true;
  if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return true;

  // Moving vertically between r1 and r2 in column c1
  if (c1 === c2) {
    const topRow = Math.min(r1, r2);
    return walls.some(
      (w) =>
        w.orientation === "h" &&
        w.r === topRow &&
        (w.c === c1 || w.c === c1 - 1)
    );
  }

  // Moving horizontally between c1 and c2 in row r1
  const leftCol = Math.min(c1, c2);
  return walls.some(
    (w) =>
      w.orientation === "v" &&
      w.c === leftCol &&
      (w.r === r1 || w.r === r1 - 1)
  );
}

function getValidMoves(
  pos: Coord,
  other: Coord,
  walls: Wall[]
): Coord[] {
  const dirs = [
    { dr: -1, dc: 0 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 0, dc: 1 },
  ];
  const moves: Coord[] = [];

  for (const { dr, dc } of dirs) {
    const nr = pos.r + dr;
    const nc = pos.c + dc;
    if (isBlockedStep(pos.r, pos.c, nr, nc, walls)) continue;

    if (nr === other.r && nc === other.c) {
      // Jump over opponent if clear behind
      const jr = nr + dr;
      const jc = nc + dc;
      if (!isBlockedStep(nr, nc, jr, jc, walls)) {
        moves.push({ r: jr, c: jc });
      }
    } else {
      moves.push({ r: nr, c: nc });
    }
  }
  return moves;
}

function shortestPathDist(
  start: Coord,
  targetRow: number,
  walls: Wall[]
): number {
  const queue: Array<{ r: number; c: number; d: number }> = [
    { r: start.r, c: start.c, d: 0 },
  ];
  const visited = new Set<string>([`${start.r},${start.c}`]);
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (curr.r === targetRow) return curr.d;

    for (const [dr, dc] of dirs) {
      const nr = curr.r + dr;
      const nc = curr.c + dc;
      const key = `${nr},${nc}`;
      if (visited.has(key)) continue;
      if (isBlockedStep(curr.r, curr.c, nr, nc, walls)) continue;
      visited.add(key);
      queue.push({ r: nr, c: nc, d: curr.d + 1 });
    }
  }
  return Infinity;
}

function canPlaceWall(
  candidate: Wall,
  walls: Wall[],
  greenPos: Coord,
  redPos: Coord
): boolean {
  if (candidate.r < 0 || candidate.r >= 8 || candidate.c < 0 || candidate.c >= 8)
    return false;

  for (const w of walls) {
    if (w.orientation === candidate.orientation) {
      if (
        w.orientation === "h" &&
        w.r === candidate.r &&
        Math.abs(w.c - candidate.c) <= 1
      ) {
        return false;
      }
      if (
        w.orientation === "v" &&
        w.c === candidate.c &&
        Math.abs(w.r - candidate.r) <= 1
      ) {
        return false;
      }
    } else if (w.r === candidate.r && w.c === candidate.c) {
      return false;
    }
  }

  const nextWalls = [...walls, candidate];
  return (
    shortestPathDist(greenPos, 0, nextWalls) < Infinity &&
    shortestPathDist(redPos, 8, nextWalls) < Infinity
  );
}

export function OctaBlockInteractiveDemo() {
  const [greenPos, setGreenPos] = useState<Coord>({ r: 8, c: 4 });
  const [redPos, setRedPos] = useState<Coord>({ r: 0, c: 4 });
  const [walls, setWalls] = useState<Wall[]>([]);
  const [greenWallsLeft, setGreenWallsLeft] = useState(10);
  const [redWallsLeft, setRedWallsLeft] = useState(10);
  const [mode, setMode] = useState<"move" | "h" | "v">("move");
  const [hoverCell, setHoverCell] = useState<Coord | null>(null);
  const [winner, setWinner] = useState<"green" | "red" | null>(null);
  const [status, setStatus] = useState(
    "Your turn (Green): tap an adjacent tile to advance, or place a wall."
  );

  const validMoves = winner
    ? []
    : getValidMoves(greenPos, redPos, walls);

  function runCpuTurn(
    nextGreen: Coord,
    nextWalls: Wall[],
    currRed: Coord,
    currRedWalls: number
  ) {
    // Smart Red CPU: only place a wall if it genuinely lengthens Green's shortest path
    const greenDist = shortestPathDist(nextGreen, 0, nextWalls);
    const redDist = shortestPathDist(currRed, 8, nextWalls);

    if (currRedWalls > 0 && greenDist <= redDist && nextGreen.r > 0) {
      let bestWall: Wall | null = null;
      let bestGain = 0;

      for (const wc of [nextGreen.c, nextGreen.c - 1]) {
        const w: Wall = {
          orientation: "h",
          r: nextGreen.r - 1,
          c: wc,
          owner: "red",
        };
        if (canPlaceWall(w, nextWalls, nextGreen, currRed)) {
          const newDist = shortestPathDist(nextGreen, 0, [...nextWalls, w]);
          if (newDist - greenDist > bestGain) {
            bestGain = newDist - greenDist;
            bestWall = w;
          }
        }
      }

      if (bestWall && bestGain >= 1) {
        setWalls([...nextWalls, bestWall]);
        setRedWallsLeft(currRedWalls - 1);
        setStatus("Rival placed a blocking wall. Your turn!");
        return;
      }
    }

    // Otherwise advance Red along shortest path toward bottom row (r = 8)
    const redMoves = getValidMoves(currRed, nextGreen, nextWalls);
    let bestMove = redMoves[0];
    let bestScore = Infinity;
    for (const m of redMoves) {
      const d = shortestPathDist(m, 8, nextWalls);
      if (d < bestScore) {
        bestScore = d;
        bestMove = m;
      }
    }

    if (bestMove) {
      setRedPos(bestMove);
      if (bestMove.r === 8) {
        setWinner("red");
        setStatus("Rival reached your home row! Tap Reset to play again.");
      } else {
        setStatus("Your turn (Green): advance toward the top green row.");
      }
    }
  }

  function handleCellClick(r: number, c: number) {
    if (winner) return;

    if (mode === "move") {
      const isValid = validMoves.some((m) => m.r === r && m.c === c);
      if (!isValid) {
        setStatus("Select a highlighted adjacent tile to move your green orb.");
        return;
      }
      const nextGreen = { r, c };
      setGreenPos(nextGreen);
      if (r === 0) {
        setWinner("green");
        setStatus("Victory! You reached the green goal row.");
        return;
      }
      runCpuTurn(nextGreen, walls, redPos, redWallsLeft);
      return;
    }

    // Wall placement mode ("h" or "v")
    if (greenWallsLeft <= 0) {
      setStatus("No walls left — switch to Move to advance your orb.");
      setMode("move");
      return;
    }

    const anchorR = Math.min(7, r);
    const anchorC = Math.min(7, c);
    const newWall: Wall = {
      orientation: mode,
      r: anchorR,
      c: anchorC,
      owner: "green",
    };

    if (!canPlaceWall(newWall, walls, greenPos, redPos)) {
      setStatus("Invalid wall spot (overlaps or fully traps a player).");
      return;
    }

    const nextWalls = [...walls, newWall];
    setWalls(nextWalls);
    setGreenWallsLeft((w) => w - 1);
    setMode("move");
    runCpuTurn(greenPos, nextWalls, redPos, redWallsLeft);
  }

  function handleReset() {
    setGreenPos({ r: 8, c: 4 });
    setRedPos({ r: 0, c: 4 });
    setWalls([]);
    setGreenWallsLeft(10);
    setRedWallsLeft(10);
    setMode("move");
    setHoverCell(null);
    setWinner(null);
    setStatus("Match reset. Advance your green orb to the top row.");
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#14151c] p-5 shadow-2xl shadow-black/60 sm:p-6">
      {/* Top Player Bar (Red CPU) */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="h-3.5 w-3.5 rounded-full bg-[#ff4b3a] shadow-[0_0_8px_#ff4b3a]" />
          <span className="font-display text-xs font-semibold text-white">
            Rival Bot
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] text-amber-200">
            <Clock className="h-3 w-3" />
            Coming Soon
          </span>
        </div>

        <div className="flex items-center gap-1" aria-label={`Rival walls left: ${redWallsLeft}`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className={`h-3 w-1.5 rounded-full ${
                i < redWallsLeft ? "bg-[#ff4d3d]" : "bg-white/10"
              }`}
            />
          ))}
        </div>
      </div>

      {/* 9x9 Tactical Board */}
      <div
        onMouseLeave={() => setHoverCell(null)}
        className="relative mx-auto mt-4 aspect-square w-full max-w-[330px] rounded-2xl bg-[#1b1d26] p-2.5"
      >
        <div className="grid h-full w-full grid-cols-9 gap-1">
          {Array.from({ length: 81 }).map((_, idx) => {
            const r = Math.floor(idx / 9);
            const c = idx % 9;
            const isGreen = greenPos.r === r && greenPos.c === c;
            const isRed = redPos.r === r && redPos.c === c;
            const isValidMove =
              mode === "move" &&
              validMoves.some((m) => m.r === r && m.c === c);

            let tileBg = "bg-[#434244]/85 hover:bg-[#525154]";
            if (r === 0) tileBg = "bg-[#6fa861]/85 hover:bg-[#7ebb70]";
            if (r === 8) tileBg = "bg-[#b0675c]/85 hover:bg-[#c37569]";

            return (
              <button
                key={idx}
                type="button"
                onMouseEnter={() => setHoverCell({ r, c })}
                onClick={() => handleCellClick(r, c)}
                aria-label={`Row ${r + 1} Column ${c + 1}`}
                className={`relative flex items-center justify-center rounded-[4px] transition-colors ${tileBg} ${
                  isValidMove ? "ring-2 ring-[#34f558]/80" : ""
                }`}
              >
                {isRed && (
                  <span className="h-[68%] w-[68%] rounded-full bg-gradient-to-br from-[#ff9a8a] via-[#ff4b3a] to-[#7f1d1d] shadow-[0_0_8px_rgba(255,75,58,0.65)]" />
                )}
                {isGreen && (
                  <span className="h-[68%] w-[68%] rounded-full bg-gradient-to-br from-[#b3ffbf] via-[#34f558] to-[#14532d] shadow-[0_0_8px_rgba(52,245,88,0.65)]" />
                )}
                {isValidMove && !isGreen && !isRed && (
                  <span className="h-2 w-2 rounded-full bg-[#34f558]/80" />
                )}
              </button>
            );
          })}
        </div>

        {/* Rendered Walls Overlay — exact calc() aligned to grid-cols-9 gap-1 (8 gaps * 0.25rem = 2rem) */}
        <div className="pointer-events-none absolute inset-2.5">
          {walls.map((w, i) => {
            if (w.orientation === "h") {
              return (
                <div
                  key={i}
                  style={{
                    left: `calc(${w.c} * ((100% - 2rem) / 9 + 0.25rem))`,
                    top: `calc(${w.r + 1} * ((100% - 2rem) / 9) + ${w.r} * 0.25rem + 0.125rem)`,
                    width: `calc(2 * ((100% - 2rem) / 9) + 0.25rem)`,
                  }}
                  className={`absolute h-[5px] -translate-y-1/2 rounded-full ${
                    w.owner === "green"
                      ? "bg-[#35f558] shadow-[0_0_8px_#35f558]"
                      : "bg-[#ff4d3d] shadow-[0_0_8px_#ff4d3d]"
                  }`}
                />
              );
            }
            return (
              <div
                key={i}
                style={{
                  left: `calc(${w.c + 1} * ((100% - 2rem) / 9) + ${w.c} * 0.25rem + 0.125rem)`,
                  top: `calc(${w.r} * ((100% - 2rem) / 9 + 0.25rem))`,
                  height: `calc(2 * ((100% - 2rem) / 9) + 0.25rem)`,
                }}
                className={`absolute w-[5px] -translate-x-1/2 rounded-full ${
                  w.owner === "green"
                    ? "bg-[#35f558] shadow-[0_0_8px_#35f558]"
                    : "bg-[#ff4d3d] shadow-[0_0_8px_#ff4d3d]"
                }`}
              />
            );
          })}

          {/* Hover preview when placing a wall */}
          {(mode === "h" || mode === "v") && hoverCell && !winner && (() => {
            const anchorR = Math.min(7, hoverCell.r);
            const anchorC = Math.min(7, hoverCell.c);
            const previewWall: Wall = {
              orientation: mode,
              r: anchorR,
              c: anchorC,
              owner: "green",
            };
            const legal = canPlaceWall(previewWall, walls, greenPos, redPos);
            const cls = legal
              ? "bg-[#35f558]/60"
              : "bg-rose-500/55";

            if (mode === "h") {
              return (
                <div
                  style={{
                    left: `calc(${anchorC} * ((100% - 2rem) / 9 + 0.25rem))`,
                    top: `calc(${anchorR + 1} * ((100% - 2rem) / 9) + ${anchorR} * 0.25rem + 0.125rem)`,
                    width: `calc(2 * ((100% - 2rem) / 9) + 0.25rem)`,
                  }}
                  className={`absolute h-[5px] -translate-y-1/2 rounded-full ${cls}`}
                />
              );
            }
            return (
              <div
                style={{
                  left: `calc(${anchorC + 1} * ((100% - 2rem) / 9) + ${anchorC} * 0.25rem + 0.125rem)`,
                  top: `calc(${anchorR} * ((100% - 2rem) / 9 + 0.25rem))`,
                  height: `calc(2 * ((100% - 2rem) / 9) + 0.25rem)`,
                }}
                className={`absolute w-[5px] -translate-x-1/2 rounded-full ${cls}`}
              />
            );
          })()}
        </div>
      </div>

      {/* Bottom Player Controls (Walls Left + Horizontal / Vertical Wall Toggles) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3">
        <div>
          <div className="flex items-center gap-1" aria-label={`Your walls left: ${greenWallsLeft}`}>
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className={`h-3 w-1.5 rounded-full ${
                  i < greenWallsLeft ? "bg-[#35f558]" : "bg-white/10"
                }`}
              />
            ))}
          </div>
          <span className="mt-1 block font-mono text-[11px] text-slate-400">
            {greenWallsLeft} left
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode("move")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === "move"
                ? "bg-[#35f558] text-[#051208]"
                : "border border-white/12 bg-white/[0.04] text-slate-300 hover:text-white"
            }`}
          >
            Move
          </button>
          <button
            type="button"
            onClick={() => setMode("h")}
            disabled={greenWallsLeft <= 0}
            aria-label="Place horizontal wall"
            className={`flex h-8 w-10 items-center justify-center rounded-lg border transition-colors disabled:opacity-40 ${
              mode === "h"
                ? "border-[#35f558] bg-[#35f558]/20"
                : "border-white/12 bg-white/[0.04] hover:border-white/30"
            }`}
          >
            <span className="h-1 w-5 rounded-full bg-[#35f558]" />
          </button>
          <button
            type="button"
            onClick={() => setMode("v")}
            disabled={greenWallsLeft <= 0}
            aria-label="Place vertical wall"
            className={`flex h-8 w-10 items-center justify-center rounded-lg border transition-colors disabled:opacity-40 ${
              mode === "v"
                ? "border-[#35f558] bg-[#35f558]/20"
                : "border-white/12 bg-white/[0.04] hover:border-white/30"
            }`}
          >
            <span className="h-5 w-1 rounded-full bg-[#35f558]" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset match"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 text-xs text-slate-200 hover:bg-white/[0.09]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p
        className={`mt-3 flex items-center gap-2 text-xs ${
          winner === "green"
            ? "font-semibold text-emerald-300"
            : winner === "red"
              ? "font-semibold text-rose-300"
              : "text-slate-400"
        }`}
        aria-live="polite"
      >
        {winner && <CheckCircle2 className="h-4 w-4 shrink-0" />}
        <span>{status}</span>
      </p>
    </div>
  );
}
