import type { Ball } from './types';
import { BALL_RADIUS, POCKETS, getCurrentLowestBall } from './constants';

export interface BotShot {
  angle: number;
  power: number;
}

interface ShotOption {
  angle: number;
  power: number;
  score: number;
}

export function getBotShot(balls: Ball[]): BotShot {
  const cue = balls.find((b) => b.id === 0);
  if (!cue) return { angle: 0, power: 10 };

  const targetId = getCurrentLowestBall(balls);
  if (targetId === null) return { angle: 0, power: 10 };

  const target = balls.find((b) => b.id === targetId);
  if (!target) return { angle: 0, power: 10 };

  let best: ShotOption | null = null;

  for (const pocket of POCKETS) {
    const dx = pocket.x - target.x;
    const dy = pocket.y - target.y;
    const d = Math.hypot(dx, dy) || 1;
    const nx = dx / d;
    const ny = dy / d;

    const ghostX = target.x - nx * (BALL_RADIUS * 2);
    const ghostY = target.y - ny * (BALL_RADIUS * 2);

    const aimDx = ghostX - cue.x;
    const aimDy = ghostY - cue.y;
    const dist = Math.hypot(aimDx, aimDy);
    const angle = Math.atan2(aimDy, aimDx);
    const power = Math.min(22, dist * 0.4 + 4 + Math.random() * 2);

    let blocked = false;
    for (const b of balls) {
      if (b.id === 0 || b.id === targetId || b.pocketed) continue;
      const t = (b.x - cue.x) * Math.cos(angle) + (b.y - cue.y) * Math.sin(angle);
      if (t < 0 || t > dist) continue;
      const px = cue.x + Math.cos(angle) * t;
      const py = cue.y + Math.sin(angle) * t;
      if (Math.hypot(b.x - px, b.y - py) < BALL_RADIUS * 2.2) {
        blocked = true;
        break;
      }
    }

    const score = (blocked ? -1000 : 0) - dist * 0.01 + Math.random() * 0.5;
    if (!best || score > best.score) {
      best = { angle, power, score };
    }
  }

  return best ?? { angle: 0, power: 10 };
}
