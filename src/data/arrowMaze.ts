export type ArrowDirection = "up" | "right" | "down" | "left";

export interface PolylineArrowSpec {
  id: string;
  /** Corner/control grid points in 8x8 coordinates (tail -> ... -> head) */
  corners: Array<[number, number]>;
  /** All occupied integer grid cells for collision/blocking checks */
  cells: Array<[number, number]>;
  dir: ArrowDirection;
  color: string;
  glow: string;
  /** Verified valid clear step index for auto-playing demo */
  demoOrder: number;
}

export const ARROW_GRID_SIZE = 8;

export const DIR_STEP: Record<ArrowDirection, { dx: number; dy: number; angle: number }> = {
  right: { dx: 1, dy: 0, angle: 0 },
  down: { dx: 0, dy: 1, angle: Math.PI / 2 },
  left: { dx: -1, dy: 0, angle: Math.PI },
  up: { dx: 0, dy: -1, angle: -Math.PI / 2 },
};

export const ARROW_MAZE_PATHS: PolylineArrowSpec[] = [
  {
    id: "A",
    corners: [[2, 2], [0, 2], [0, 0]],
    cells: [[2, 2], [1, 2], [0, 2], [0, 1], [0, 0]],
    dir: "up",
    color: "#ff5c6c",
    glow: "#ff95a0",
    demoOrder: 0,
  },
  {
    id: "B",
    corners: [[4, 0], [1, 0]],
    cells: [[4, 0], [3, 0], [2, 0], [1, 0]],
    dir: "left",
    color: "#10b981",
    glow: "#6ee7b7",
    demoOrder: 1,
  },
  {
    id: "C",
    corners: [[4, 1], [5, 1], [5, 0], [7, 0]],
    cells: [[4, 1], [5, 1], [5, 0], [6, 0], [7, 0]],
    dir: "right",
    color: "#00d8ff",
    glow: "#8bf6ff",
    demoOrder: 2,
  },
  {
    id: "F",
    corners: [[4, 2], [6, 2], [6, 1], [7, 1]],
    cells: [[4, 2], [5, 2], [6, 2], [6, 1], [7, 1]],
    dir: "right",
    color: "#3b82f6",
    glow: "#93c5fd",
    demoOrder: 3,
  },
  {
    id: "D",
    corners: [[1, 1], [3, 1]],
    cells: [[1, 1], [2, 1], [3, 1]],
    dir: "right",
    color: "#8b5cf6",
    glow: "#c4b5fd",
    demoOrder: 4,
  },
  {
    id: "E",
    corners: [[3, 3], [3, 2]],
    cells: [[3, 3], [3, 2]],
    dir: "up",
    color: "#f59e0b",
    glow: "#fcd34d",
    demoOrder: 5,
  },
  {
    id: "G",
    corners: [[6, 3], [7, 3], [7, 2]],
    cells: [[6, 3], [7, 3], [7, 2]],
    dir: "up",
    color: "#ec4899",
    glow: "#f9a8d4",
    demoOrder: 6,
  },
  {
    id: "I",
    corners: [[3, 7], [0, 7]],
    cells: [[3, 7], [2, 7], [1, 7], [0, 7]],
    dir: "left",
    color: "#f59e0b",
    glow: "#fcd34d",
    demoOrder: 7,
  },
  {
    id: "H",
    corners: [[0, 3], [1, 3], [1, 5], [0, 5], [0, 6]],
    cells: [[0, 3], [1, 3], [1, 4], [1, 5], [0, 5], [0, 6]],
    dir: "down",
    color: "#10b981",
    glow: "#6ee7b7",
    demoOrder: 8,
  },
  {
    id: "J",
    corners: [[2, 5], [2, 6], [5, 6], [5, 4], [7, 4]],
    cells: [[2, 5], [2, 6], [3, 6], [4, 6], [5, 6], [5, 5], [5, 4], [6, 4], [7, 4]],
    dir: "right",
    color: "#8b5cf6",
    glow: "#c4b5fd",
    demoOrder: 9,
  },
  {
    id: "K",
    corners: [[4, 3], [4, 5], [3, 5], [3, 4], [2, 4]],
    cells: [[4, 3], [4, 4], [4, 5], [3, 5], [3, 4], [2, 4]],
    dir: "left",
    color: "#ec4899",
    glow: "#f9a8d4",
    demoOrder: 10,
  },
  {
    id: "L",
    corners: [[6, 5], [7, 5], [7, 7], [4, 7]],
    cells: [[6, 5], [7, 5], [7, 6], [7, 7], [6, 7], [5, 7], [4, 7]],
    dir: "left",
    color: "#00d8ff",
    glow: "#8bf6ff",
    demoOrder: 11,
  },
];

export function isArrowPathClear(
  arrow: PolylineArrowSpec,
  remainingArrows: PolylineArrowSpec[]
): boolean {
  const occupied = new Set<string>();
  for (const item of remainingArrows) {
    if (item.id === arrow.id) continue;
    for (const [cx, cy] of item.cells) {
      occupied.add(`${cx},${cy}`);
    }
  }

  const [hx, hy] = arrow.corners[arrow.corners.length - 1];
  const { dx, dy } = DIR_STEP[arrow.dir];
  let x = hx + dx;
  let y = hy + dy;

  while (x >= 0 && x < ARROW_GRID_SIZE && y >= 0 && y < ARROW_GRID_SIZE) {
    if (occupied.has(`${x},${y}`)) {
      return false;
    }
    x += dx;
    y += dy;
  }

  return true;
}

/**
 * Slides a polyline forward along its own path + exit ray by `offsetUnits` grid cells,
 * keeping total visible length constant until it leaves the board.
 */
export function sliceSlidingPolyline(
  corners: Array<[number, number]>,
  dir: ArrowDirection,
  offsetUnits: number,
  exitUnits = 10
): Array<[number, number]> {
  const { dx, dy } = DIR_STEP[dir];
  const head = corners[corners.length - 1];
  const extended: Array<[number, number]> = [
    ...corners,
    [head[0] + dx * exitUnits, head[1] + dy * exitUnits],
  ];

  // Calculate cumulative arc lengths along original polyline & extended polyline
  let origLen = 0;
  for (let i = 1; i < corners.length; i++) {
    origLen += Math.hypot(
      corners[i][0] - corners[i - 1][0],
      corners[i][1] - corners[i - 1][1]
    );
  }

  const startDist = Math.max(0, offsetUnits);
  const endDist = startDist + origLen;

  const result: Array<[number, number]> = [];
  let accum = 0;

  for (let i = 1; i < extended.length; i++) {
    const [ax, ay] = extended[i - 1];
    const [bx, by] = extended[i];
    const segLen = Math.hypot(bx - ax, by - ay);
    const segStart = accum;
    const segEnd = accum + segLen;
    accum = segEnd;

    if (segEnd < startDist || segStart > endDist || segLen === 0) continue;

    const t0 = Math.max(0, (startDist - segStart) / segLen);
    const t1 = Math.min(1, (endDist - segStart) / segLen);

    const p0: [number, number] = [ax + (bx - ax) * t0, ay + (by - ay) * t0];
    const p1: [number, number] = [ax + (bx - ax) * t1, ay + (by - ay) * t1];

    if (result.length === 0) {
      result.push(p0);
    } else {
      const last = result[result.length - 1];
      if (Math.hypot(last[0] - p0[0], last[1] - p0[1]) > 0.001) {
        result.push(p0);
      }
    }
    if (Math.hypot(p1[0] - result[result.length - 1][0], p1[1] - result[result.length - 1][1]) > 0.001) {
      result.push(p1);
    }
  }

  return result;
}
