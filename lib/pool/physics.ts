import type { Ball, Pocket } from "./types";
import {
  TABLE,
  BALL_RADIUS,
  POCKET_RADIUS,
  POCKETS,
  FRICTION,
  STOP_THRESHOLD,
  WALL_BOUNCE,
  BALL_BOUNCE,
  BALL_COLORS,
  CUE_BALL_START,
} from "./constants";

export function getInitialBalls(): Ball[] {
  const balls: Ball[] = [];
  balls.push({
    id: 0,
    x: CUE_BALL_START.x,
    y: CUE_BALL_START.y,
    vx: 0,
    vy: 0,
    pocketed: false,
    color: "#FFFFFF",
  });

  const order: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  const RACK_X = TABLE.WIDTH * 0.7;
  const RACK_Y = TABLE.HEIGHT / 2;
  const dx = BALL_RADIUS * 2;
  const dy = BALL_RADIUS * Math.sqrt(3);

  let idx = 0;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col <= row; col++) {
      const id = order[idx++]!;
      balls.push({
        id,
        x: RACK_X + row * dx,
        y: RACK_Y - (row * dy) / 2 + col * dy,
        vx: 0,
        vy: 0,
        pocketed: false,
        color: BALL_COLORS[id] ?? "#888888",
      });
    }
  }
  return balls;
}

export function resetCueBall(b: Ball): void {
  b.x = CUE_BALL_START.x;
  b.y = CUE_BALL_START.y;
  b.vx = 0;
  b.vy = 0;
  b.pocketed = false;
}

function inPocket(x: number, y: number, pockets: readonly Pocket[]): boolean {
  for (const p of pockets) {
    const ddx = x - p.x;
    const ddy = y - p.y;
    if (ddx * ddx + ddy * ddy < POCKET_RADIUS * POCKET_RADIUS) return true;
  }
  return false;
}

export function stepPhysics(balls: Ball[]): Ball[] {
  const b: Ball[] = balls.map((x) => ({ ...x }));

  for (const ball of b) {
    if (ball.pocketed) continue;
    ball.vx *= FRICTION;
    ball.vy *= FRICTION;
    if (Math.abs(ball.vx) < STOP_THRESHOLD) ball.vx = 0;
    if (Math.abs(ball.vy) < STOP_THRESHOLD) ball.vy = 0;
    ball.x += ball.vx;
    ball.y += ball.vy;
  }

  for (const ball of b) {
    if (ball.pocketed) continue;
    if (ball.x - BALL_RADIUS < 0) {
      ball.x = BALL_RADIUS;
      ball.vx = -ball.vx * WALL_BOUNCE;
    }
    if (ball.x + BALL_RADIUS > TABLE.WIDTH) {
      ball.x = TABLE.WIDTH - BALL_RADIUS;
      ball.vx = -ball.vx * WALL_BOUNCE;
    }
    if (ball.y - BALL_RADIUS < 0) {
      ball.y = BALL_RADIUS;
      ball.vy = -ball.vy * WALL_BOUNCE;
    }
    if (ball.y + BALL_RADIUS > TABLE.HEIGHT) {
      ball.y = TABLE.HEIGHT - BALL_RADIUS;
      ball.vy = -ball.vy * WALL_BOUNCE;
    }
  }

  for (let i = 0; i < b.length; i++) {
    for (let j = i + 1; j < b.length; j++) {
      const a = b[i]!;
      const c = b[j]!;
      if (a.pocketed || c.pocketed) continue;
      const ddx = c.x - a.x;
      const ddy = c.y - a.y;
      const dist = Math.sqrt(ddx * ddx + ddy * ddy);
      if (dist < BALL_RADIUS * 2 && dist > 0) {
        const overlap = BALL_RADIUS * 2 - dist;
        const nx = ddx / dist;
        const ny = ddy / dist;
        a.x -= (nx * overlap) / 2;
        a.y -= (ny * overlap) / 2;
        c.x += (nx * overlap) / 2;
        c.y += (ny * overlap) / 2;
        const dvx = c.vx - a.vx;
        const dvy = c.vy - a.vy;
        const dot = dvx * nx + dvy * ny;
        if (dot < 0) {
          a.vx += dot * nx * BALL_BOUNCE;
          a.vy += dot * ny * BALL_BOUNCE;
          c.vx -= dot * nx * BALL_BOUNCE;
          c.vy -= dot * ny * BALL_BOUNCE;
        }
      }
    }
  }

  for (const ball of b) {
    if (!ball.pocketed && inPocket(ball.x, ball.y, POCKETS)) {
      ball.pocketed = true;
      ball.vx = 0;
      ball.vy = 0;
    }
  }

  return b;
}

export function areBallsMoving(balls: Ball[]): boolean {
  return balls.some(
    (b) => !b.pocketed && (Math.abs(b.vx) > 0.1 || Math.abs(b.vy) > 0.1),
  );
}

export function findFirstHit(balls: Ball[], angle: number): number | null {
  const cue = balls.find((b) => b.id === 0);
  if (!cue) return null;
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  let firstId: number | null = null;
  let minT = Infinity;
  for (const b of balls) {
    if (b.id === 0 || b.pocketed) continue;
    const ox = cue.x - b.x;
    const oy = cue.y - b.y;
    const dot = dx * ox + dy * oy;
    const disc =
      dot * dot - (ox * ox + oy * oy - 4 * BALL_RADIUS * BALL_RADIUS);
    if (disc < 0) continue;
    const sd = Math.sqrt(disc);
    for (const t of [-dot - sd, -dot + sd]) {
      if (t > 0.01 && t < minT) {
        minT = t;
        firstId = b.id;
      }
    }
  }
  return firstId;
}

function lighten(hex: string, p: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.min(255, (n >> 16) + p);
  const g = Math.min(255, ((n >> 8) & 255) + p);
  const bl = Math.min(255, (n & 255) + p);
  return `rgb(${r},${g},${bl})`;
}

export interface DrawOptions {
  balls: Ball[];
  aim: { active: boolean; angle: number; power: number };
  showAim: boolean;
  pockets?: readonly Pocket[];
}

export function drawBoard(
  ctx: CanvasRenderingContext2D,
  options: DrawOptions,
): void {
  const { balls, aim, showAim } = options;
  const pockets = options.pockets ?? POCKETS;

  ctx.fillStyle = "#1a1208";
  ctx.fillRect(0, 0, TABLE.WIDTH, TABLE.HEIGHT);

  const B = TABLE.BORDER;
  ctx.fillStyle = "#5D3A1A";
  ctx.fillRect(0, 0, TABLE.WIDTH, TABLE.HEIGHT);
  ctx.fillStyle = "#3D2410";
  ctx.fillRect(B / 2, B / 2, TABLE.WIDTH - B, TABLE.HEIGHT - B);

  const feltX = B;
  const feltY = B;
  const feltW = TABLE.WIDTH - B * 2;
  const feltH = TABLE.HEIGHT - B * 2;
  const grad = ctx.createLinearGradient(feltX, feltY, feltX, feltY + feltH);
  grad.addColorStop(0, "#1f7a45");
  grad.addColorStop(0.5, "#0d4d28");
  grad.addColorStop(1, "#1f7a45");
  ctx.fillStyle = grad;
  ctx.fillRect(feltX, feltY, feltW, feltH);

  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(TABLE.WIDTH / 2, feltY);
  ctx.lineTo(TABLE.WIDTH / 2, feltY + feltH);
  ctx.stroke();

  for (const p of pockets) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, POCKET_RADIUS + 2, 0, Math.PI * 2);
    ctx.fillStyle = "#1a1208";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.x, p.y, POCKET_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = "#000";
    ctx.fill();
  }

  for (const ball of balls) {
    if (ball.pocketed) continue;
    ctx.beginPath();
    ctx.arc(ball.x + 2, ball.y + 3, BALL_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, BALL_RADIUS, 0, Math.PI * 2);
    const bg = ctx.createRadialGradient(
      ball.x - BALL_RADIUS / 3,
      ball.y - BALL_RADIUS / 3,
      2,
      ball.x,
      ball.y,
      BALL_RADIUS,
    );
    bg.addColorStop(0, lighten(ball.color, 50));
    bg.addColorStop(1, ball.color);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.4)";
    ctx.lineWidth = 1;
    ctx.stroke();
    if (ball.id !== 0) {
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, BALL_RADIUS * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.fillStyle = "#000";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(ball.id), ball.x, ball.y + 0.5);
    } else {
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,0,0,0.6)";
      ctx.fill();
    }
  }

  if (showAim && aim.active) {
    const cue = balls.find((b) => b.id === 0);
    if (cue && !cue.pocketed) {
      const endX = cue.x + Math.cos(aim.angle) * 220;
      const endY = cue.y + Math.sin(aim.angle) * 220;
      ctx.beginPath();
      ctx.setLineDash([6, 6]);
      ctx.moveTo(cue.x, cue.y);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = "rgba(255,255,255,0.5)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
      const ratio = Math.min(aim.power / 28, 1);
      ctx.beginPath();
      ctx.arc(cue.x, cue.y, BALL_RADIUS + 4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, ${Math.floor(255 - ratio * 255)}, 0, 0.8)`;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
}
