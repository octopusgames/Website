/**
 * Small snake arena used by the Snake Hunter: Hunting Game home preview and
 * the playable demo on its game page. All sizes are CSS pixels, all times are
 * seconds. Nothing in here touches the DOM except the 2D canvas context.
 */

export interface ArenaPoint {
  x: number;
  y: number;
}

export interface SnakeSkin {
  /** Colours of the bands along the body, repeated from head to tail */
  bands: string[];
  outline: string;
  head: string;
}

export interface ArenaSnake {
  name: string;
  isBot: boolean;
  hasHat: boolean;
  skin: SnakeSkin;
  /** Path of the head, newest point first */
  trail: ArenaPoint[];
  /** Body points in equal steps from head to tail, rebuilt every step */
  body: ArenaPoint[];
  angle: number;
  targetAngle: number;
  length: number;
  boosting: boolean;
  alive: boolean;
  /** Cannot burst right after it appears */
  shield: number;
  thinkIn: number;
  respawnIn: number;
  startLength: number;
}

export interface ArenaFood {
  x: number;
  y: number;
  radius: number;
  value: number;
  color: string;
  age: number;
}

export interface ArenaBounds {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface SnakeArena {
  bounds: ArenaBounds;
  radius: number;
  speed: number;
  foodCount: number;
  maxLength: number;
  random: () => number;
  /** snakes[0] is the hunter with the green hat */
  snakes: ArenaSnake[];
  foods: ArenaFood[];
  time: number;
}

export interface ArenaOptions {
  bounds: ArenaBounds;
  radius: number;
  speed: number;
  botCount: number;
  foodCount: number;
  hunterLength: number;
  hunterName: string;
  hunterIsBot: boolean;
  seed: number;
}

const BODY_STEP = 5;
const TURN_RATE = 3.6;
const BOOST_FACTOR = 1.65;
const MIN_LENGTH = 60;

const HUNTER_SKIN: SnakeSkin = {
  bands: ["#ff9f1c", "#ff9f1c", "#ffd34d"],
  outline: "#7a3208",
  head: "#ff9f1c",
};

const BOT_SKINS: SnakeSkin[] = [
  { bands: ["#8b5cf6", "#8b5cf6", "#c4b5fd"], outline: "#3b1d7a", head: "#8b5cf6" },
  { bands: ["#14b8a6", "#14b8a6", "#5eead4"], outline: "#0b4a44", head: "#14b8a6" },
  { bands: ["#38a3ff", "#38a3ff", "#a5d8ff"], outline: "#123f73", head: "#38a3ff" },
  {
    bands: ["#ff5c6c", "#ffb020", "#f7e34b", "#4ade80", "#38a3ff", "#a78bfa"],
    outline: "#4c1d5f",
    head: "#ff5c6c",
  },
  { bands: ["#f472b6", "#f472b6", "#fbcfe8"], outline: "#7a1f4f", head: "#f472b6" },
];

const BOT_NAMES = ["Mango", "Pixel", "Coco", "Ziggy", "Noodle"];
const FOOD_COLORS = ["#ff5c6c", "#ffb020", "#4ade80", "#38a3ff", "#f472b6", "#c4b5fd"];

/** Repeatable random numbers, so the preview looks good on every visit */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wrapAngle(angle: number): number {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

function rebuildBody(snake: ArenaSnake): void {
  const body: ArenaPoint[] = [snake.trail[0]];
  let need = BODY_STEP;
  let walked = 0;
  let i = 1;
  for (; i < snake.trail.length && walked < snake.length; i++) {
    let from = snake.trail[i - 1];
    const to = snake.trail[i];
    let dist = Math.hypot(to.x - from.x, to.y - from.y);
    while (dist >= need && walked < snake.length) {
      const k = need / dist;
      from = { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k };
      body.push(from);
      walked += BODY_STEP;
      dist -= need;
      need = BODY_STEP;
    }
    need -= dist;
  }
  // Everything behind the tail is not needed any more
  if (walked >= snake.length) snake.trail.length = Math.min(snake.trail.length, i + 40);
  snake.body = body;
}

function placeSnake(arena: SnakeArena, snake: ArenaSnake): void {
  const { bounds, random, radius } = arena;
  const width = bounds.right - bounds.left;
  const height = bounds.bottom - bounds.top;
  let best: ArenaPoint = { x: bounds.left + width / 2, y: bounds.top + height / 2 };
  let bestRoom = -1;
  for (let i = 0; i < 14; i++) {
    const spot = {
      x: bounds.left + width * (0.12 + 0.76 * random()),
      y: bounds.top + height * (0.12 + 0.76 * random()),
    };
    let room = Infinity;
    for (const other of arena.snakes) {
      if (other === snake || !other.alive) continue;
      for (const p of other.body) {
        room = Math.min(room, Math.hypot(p.x - spot.x, p.y - spot.y));
      }
    }
    if (room > bestRoom) {
      bestRoom = room;
      best = spot;
    }
  }
  const angle = Math.atan2(
    bounds.top + height / 2 - best.y,
    bounds.left + width / 2 - best.x
  );
  snake.angle = angle;
  snake.targetAngle = angle;
  snake.length = snake.startLength;
  // The body starts rolled up under the head and unrolls while it moves
  snake.trail = [best, { x: best.x - Math.cos(angle) * radius, y: best.y - Math.sin(angle) * radius }];
  snake.alive = true;
  snake.boosting = false;
  snake.shield = snake.isBot ? 1.6 : 2.6;
  snake.thinkIn = 0;
  rebuildBody(snake);
}

function addFood(arena: SnakeArena, at?: ArenaPoint, color?: string): void {
  const { bounds, random } = arena;
  const margin = arena.radius * 2;
  const x = at ? at.x : bounds.left + margin + random() * (bounds.right - bounds.left - margin * 2);
  const y = at ? at.y : bounds.top + margin + random() * (bounds.bottom - bounds.top - margin * 2);
  arena.foods.push({
    x,
    y,
    radius: arena.radius * (at ? 0.5 : 0.36 + random() * 0.16),
    value: at ? 7 : 9,
    color: color ?? FOOD_COLORS[Math.floor(random() * FOOD_COLORS.length)],
    age: 0,
  });
}

export function createSnakeArena(options: ArenaOptions): SnakeArena {
  const width = options.bounds.right - options.bounds.left;
  const height = options.bounds.bottom - options.bounds.top;
  const arena: SnakeArena = {
    bounds: options.bounds,
    radius: options.radius,
    speed: options.speed,
    foodCount: options.foodCount,
    maxLength: Math.max(260, (width + height) * 0.55),
    random: createRandom(options.seed),
    snakes: [],
    foods: [],
    time: 0,
  };

  for (let i = 0; i <= options.botCount; i++) {
    const isHunter = i === 0;
    const snake: ArenaSnake = {
      name: isHunter ? options.hunterName : BOT_NAMES[(i - 1) % BOT_NAMES.length],
      isBot: isHunter ? options.hunterIsBot : true,
      hasHat: isHunter,
      skin: isHunter ? HUNTER_SKIN : BOT_SKINS[(i - 1) % BOT_SKINS.length],
      trail: [],
      body: [],
      angle: 0,
      targetAngle: 0,
      length: 0,
      boosting: false,
      alive: false,
      shield: 0,
      thinkIn: 0,
      respawnIn: 0,
      startLength: isHunter ? options.hunterLength : 90 + arena.random() * 90,
    };
    arena.snakes.push(snake);
    placeSnake(arena, snake);
  }
  for (let i = 0; i < options.foodCount; i++) addFood(arena);
  return arena;
}

/** Computer steering: go for near food, but never through a body or the edge */
function think(arena: SnakeArena, snake: ArenaSnake): void {
  const head = snake.trail[0];
  let goal = snake.angle;
  let bestCost = Infinity;
  for (const food of arena.foods) {
    const dist = Math.hypot(food.x - head.x, food.y - head.y);
    const toFood = Math.atan2(food.y - head.y, food.x - head.x);
    const turn = Math.abs(wrapAngle(toFood - snake.angle));
    // Food beside the head is out of reach: the snake would only circle it
    const cost = dist + turn * (dist < arena.speed * 0.6 ? 160 : 40);
    if (cost < bestCost) {
      bestCost = cost;
      goal = toFood;
    }
  }

  const reach = [arena.radius * 2.2, arena.radius * 4.4, arena.radius * 7];
  const { bounds } = arena;
  let bestScore = -Infinity;
  let bestAngle = snake.angle;
  for (let i = -5; i <= 5; i++) {
    const angle = snake.angle + i * 0.32;
    let score = Math.cos(goal - angle) - Math.abs(i) * 0.015;
    for (let r = 0; r < reach.length; r++) {
      const x = head.x + Math.cos(angle) * reach[r];
      const y = head.y + Math.sin(angle) * reach[r];
      const weight = 6 - r * 2;
      if (
        x < bounds.left + arena.radius * 1.5 ||
        x > bounds.right - arena.radius * 1.5 ||
        y < bounds.top + arena.radius * 1.5 ||
        y > bounds.bottom - arena.radius * 1.5
      ) {
        score -= weight;
      }
      const clear = arena.radius * 2.7;
      for (const other of arena.snakes) {
        if (other === snake || !other.alive) continue;
        let hit = false;
        for (let b = 0; b < other.body.length; b += 2) {
          const p = other.body[b];
          if (Math.abs(p.x - x) < clear && Math.abs(p.y - y) < clear) {
            hit = true;
            break;
          }
        }
        if (hit) score -= weight;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestAngle = angle;
    }
  }
  snake.targetAngle = bestAngle;
  snake.boosting = false;
}

function burst(arena: SnakeArena, snake: ArenaSnake): void {
  snake.alive = false;
  snake.boosting = false;
  snake.respawnIn = 2.4;
  for (let i = 0; i < snake.body.length; i += 4) {
    const p = snake.body[i];
    addFood(
      arena,
      {
        x: p.x + (arena.random() - 0.5) * arena.radius,
        y: p.y + (arena.random() - 0.5) * arena.radius,
      },
      snake.skin.bands[(i / 4) % snake.skin.bands.length]
    );
  }
}

/**
 * Moves everything on by `dt` seconds. With `playerSteers` the hunter follows
 * the angle set from outside and stays burst until the arena is made again.
 */
export function stepSnakeArena(arena: SnakeArena, dt: number, playerSteers: boolean): void {
  arena.time += dt;
  const { bounds, radius } = arena;

  arena.snakes.forEach((snake, index) => {
    const steered = playerSteers && index === 0;
    if (!snake.alive) {
      if (steered) return;
      snake.respawnIn -= dt;
      if (snake.respawnIn <= 0) placeSnake(arena, snake);
      return;
    }

    if (!steered) {
      snake.thinkIn -= dt;
      if (snake.thinkIn <= 0) {
        think(arena, snake);
        snake.thinkIn = (snake.hasHat ? 0.05 : 0.09) + arena.random() * 0.05;
      }
    }

    const diff = wrapAngle(snake.targetAngle - snake.angle);
    const maxTurn = TURN_RATE * dt;
    snake.angle += Math.max(-maxTurn, Math.min(maxTurn, diff));

    const boosting = snake.boosting && snake.length > MIN_LENGTH + 8;
    if (boosting) snake.length -= 16 * dt;
    const travel = arena.speed * (boosting ? BOOST_FACTOR : 1) * dt;
    const old = snake.trail[0];
    // The edge is a soft wall: the snake slides along it
    const head = {
      x: Math.max(bounds.left + radius, Math.min(bounds.right - radius, old.x + Math.cos(snake.angle) * travel)),
      y: Math.max(bounds.top + radius, Math.min(bounds.bottom - radius, old.y + Math.sin(snake.angle) * travel)),
    };
    if (Math.hypot(head.x - old.x, head.y - old.y) > 0.05) snake.trail.unshift(head);
    snake.shield = Math.max(0, snake.shield - dt);

    for (let i = arena.foods.length - 1; i >= 0; i--) {
      const food = arena.foods[i];
      const dist = Math.hypot(food.x - head.x, food.y - head.y);
      if (dist < radius * 1.3 + food.radius) {
        snake.length = Math.min(arena.maxLength, snake.length + food.value);
        arena.foods.splice(i, 1);
      } else if (dist < radius * 3.2) {
        // Near food is pulled into the mouth
        const pull = Math.min(1, (arena.speed * 1.1 * dt) / dist);
        food.x += (head.x - food.x) * pull;
        food.y += (head.y - food.y) * pull;
      }
    }

    rebuildBody(snake);
  });

  for (const food of arena.foods) food.age += dt;

  const crashed: ArenaSnake[] = [];
  for (const snake of arena.snakes) {
    if (!snake.alive || snake.shield > 0.1) continue;
    const head = snake.trail[0];
    for (const other of arena.snakes) {
      if (other === snake || !other.alive || other.shield > 0) continue;
      const touches = other.body.some((p, i) => {
        // Head against head: the shorter snake bursts
        if (i < 2 && snake.length > other.length) return false;
        return Math.hypot(p.x - head.x, p.y - head.y) < radius * 1.75;
      });
      if (touches) {
        // The shield only ends in a free place, never on top of a rival
        if (snake.shield > 0) snake.shield = 0.1;
        else crashed.push(snake);
        break;
      }
    }
  }
  for (const snake of crashed) burst(arena, snake);

  while (arena.foods.length < arena.foodCount) addFood(arena);
}

/** Dark blue arena floor with glowing hexagons, painted once per size */
export function paintArenaFloor(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cell: number
): void {
  const base = ctx.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, "#080a24");
  base.addColorStop(0.6, "#0e1440");
  base.addColorStop(1, "#0a0c2b");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);

  const stepX = cell * Math.sqrt(3);
  const stepY = cell * 1.5;
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = "rgba(78, 116, 255, 0.3)";
  ctx.beginPath();
  for (let row = -1; row * stepY < height + cell * 2; row++) {
    for (let col = -1; col * stepX < width + stepX * 2; col++) {
      const cx = col * stepX + (row % 2 === 0 ? 0 : stepX / 2);
      const cy = row * stepY;
      // Three sides per cell: the neighbours draw the other three
      for (let side = 0; side <= 3; side++) {
        const a = (Math.PI / 3) * side - Math.PI / 2;
        const x = cx + Math.cos(a) * cell;
        const y = cy + Math.sin(a) * cell;
        if (side === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }
  }
  ctx.stroke();
}

function drawBody(ctx: CanvasRenderingContext2D, snake: ArenaSnake, radius: number): void {
  const { body, skin } = snake;
  const last = body.length - 1;
  if (last < 1) return;

  const left: ArenaPoint[] = [];
  const right: ArenaPoint[] = [];
  const widths: number[] = [];
  for (let i = 0; i <= last; i++) {
    const a = body[Math.max(0, i - 1)];
    const b = body[Math.min(last, i + 1)];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = -(b.y - a.y) / len;
    const ny = (b.x - a.x) / len;
    const width = radius * Math.min(1, 0.24 + ((last - i) / Math.max(6, last * 0.4)) * 0.76);
    widths.push(width);
    left.push({ x: nx, y: ny });
    right.push({ x: -nx, y: -ny });
  }

  function trace(from: number, to: number, grow: number) {
    ctx.beginPath();
    for (let i = from; i <= to; i++) {
      const w = widths[i] + grow;
      const x = body[i].x + left[i].x * w;
      const y = body[i].y + left[i].y * w;
      if (i === from) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = to; i >= from; i--) {
      const w = widths[i] + grow;
      ctx.lineTo(body[i].x + right[i].x * w, body[i].y + right[i].y * w);
    }
    ctx.closePath();
  }

  ctx.save();
  ctx.translate(0, radius * 0.35);
  trace(0, last, 1.5);
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.fill();
  ctx.restore();

  trace(0, last, 1.8);
  ctx.fillStyle = skin.outline;
  ctx.fill();

  for (let i = 0; i < last; i++) {
    trace(i, i + 1, 0);
    const color = skin.bands[i % skin.bands.length];
    ctx.fillStyle = color;
    ctx.fill();
    // Thin line in the same colour closes the seam to the next band
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  ctx.beginPath();
  body.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = radius * 0.45;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  ctx.stroke();
}

function drawHead(ctx: CanvasRenderingContext2D, snake: ArenaSnake, radius: number, time: number): void {
  const head = snake.body[0];
  const r = radius * 1.22;
  ctx.save();
  ctx.translate(head.x, head.y);
  ctx.rotate(snake.angle);

  if (Math.sin(time * 3 + snake.startLength) > 0.55) {
    ctx.beginPath();
    ctx.moveTo(r * 0.9, 0);
    ctx.lineTo(r * 1.55, 0);
    ctx.lineTo(r * 1.85, -r * 0.2);
    ctx.moveTo(r * 1.55, 0);
    ctx.lineTo(r * 1.85, r * 0.2);
    ctx.strokeStyle = "#ff4b6e";
    ctx.lineWidth = Math.max(1.2, r * 0.13);
    ctx.lineCap = "round";
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.08, r, 0, 0, Math.PI * 2);
  ctx.fillStyle = snake.skin.head;
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = snake.skin.outline;
  ctx.stroke();

  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(r * 0.42, side * r * 0.46, r * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.54, side * r * 0.44, r * 0.17, 0, Math.PI * 2);
    ctx.fillStyle = "#14102b";
    ctx.fill();
  }

  if (snake.hasHat) {
    // Green hunter hat with yellow band and red feather, seen from above
    ctx.beginPath();
    ctx.ellipse(-r * 0.45, 0, r * 0.72, r * 1.08, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "#0b3d20";
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(-r * 0.45, 0, r * 0.46, r * 0.7, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#ffd34d";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-r * 0.45, 0, r * 0.35, r * 0.56, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#27b457";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-r * 0.5, r * 0.55);
    ctx.quadraticCurveTo(-r * 1.1, r * 1.5, -r * 1.9, r * 1.35);
    ctx.quadraticCurveTo(-r * 1.4, r * 0.75, -r * 0.5, r * 0.55);
    ctx.fillStyle = "#ff4b6e";
    ctx.fill();
  }
  ctx.restore();
}

function drawLabel(ctx: CanvasRenderingContext2D, snake: ArenaSnake, radius: number, font: number): void {
  const head = snake.body[0];
  const y = head.y - radius * 2.6;
  ctx.font = `600 ${font}px system-ui, sans-serif`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const nameWidth = ctx.measureText(snake.name).width;
  const pill = snake.isBot ? font * 2.5 : 0;
  const x = head.x - (nameWidth + (pill ? pill + 4 : 0)) / 2;

  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.fillText(snake.name, x, y);
  if (!pill) return;

  const h = font * 1.3;
  ctx.beginPath();
  ctx.roundRect(x + nameWidth + 4, y - h / 2, pill, h, h / 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  ctx.fill();
  ctx.font = `700 ${font * 0.78}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.fillText("BOT", x + nameWidth + 4 + pill / 2, y + 0.5);
}

/** Draws food, snakes and names; the floor must be painted before */
export function drawSnakeArena(ctx: CanvasRenderingContext2D, arena: SnakeArena, labelSize: number): void {
  for (const food of arena.foods) {
    const pop = Math.min(1, food.age / 0.25);
    const r = food.radius * pop * (1 + Math.sin(arena.time * 3 + food.x) * 0.06);
    ctx.beginPath();
    ctx.arc(food.x, food.y, r * 1.9, 0, Math.PI * 2);
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = food.color;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(food.x, food.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(food.x - r * 0.3, food.y - r * 0.3, r * 0.32, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    ctx.fill();
  }

  // The hunter comes last, so it is always on top
  for (let i = arena.snakes.length - 1; i >= 0; i--) {
    const snake = arena.snakes[i];
    if (!snake.alive) continue;
    ctx.globalAlpha = snake.shield > 0 ? 0.72 : 1;
    drawBody(ctx, snake, arena.radius);
    drawHead(ctx, snake, arena.radius, arena.time);
    drawLabel(ctx, snake, arena.radius, labelSize);
    ctx.globalAlpha = 1;
  }
}
