import type { Ball, Pocket } from './types';

export const TABLE = {
  WIDTH: 1000,
  HEIGHT: 500,
  BORDER: 30,
} as const;

export const BALL_RADIUS = 12;
export const POCKET_RADIUS = 20;
export const FRICTION = 0.987;
export const STOP_THRESHOLD = 0.08;
export const WALL_BOUNCE = 0.7;
export const BALL_BOUNCE = 0.96;
export const MAX_POWER = 28;

export const POCKETS: readonly Pocket[] = [
  { x: TABLE.BORDER, y: TABLE.BORDER },
  { x: TABLE.WIDTH / 2, y: TABLE.BORDER - 4 },
  { x: TABLE.WIDTH - TABLE.BORDER, y: TABLE.BORDER },
  { x: TABLE.BORDER, y: TABLE.HEIGHT - TABLE.BORDER },
  { x: TABLE.WIDTH / 2, y: TABLE.HEIGHT - TABLE.BORDER + 4 },
  { x: TABLE.WIDTH - TABLE.BORDER, y: TABLE.HEIGHT - TABLE.BORDER },
] as const;

export const CUE_BALL_START = {
  x: 200,
  y: 360
} as const;

export const BALL_POINTS: Readonly<Record<number, number>> = {
  3: 6,
  4: 6,
  5: 6,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  11: 11,
  12: 12,
  13: 13,
  14: 14,
  15: 15,
  1: 16,
  2: 17,
};

export const BALL_COLORS: Readonly<Record<number, string>> = {
  1: '#FFD700',
  2: '#1E3A8A',
  3: '#EA580C',
  4: '#7C3AED',
  5: '#F97316',
  6: '#15803D',
  7: '#B91C1C',
  8: '#111827',
  9: '#FACC15',
  10: '#2563EB',
  11: '#DC2626',
  12: '#7C2D12',
  13: '#C2410C',
  14: '#0F766E',
  15: '#6B21A8',
};

export const PLAYER_COLORS: readonly string[] = [
  '#10b981',
  '#3b82f6',
  '#f59e0b',
  '#ec4899',
];

/** Returns the id of the lowest un-pocketed ball, or null if none remain. */
export function getCurrentLowestBall(balls: { id: number; pocketed: boolean }[]): number | null {
  let lowest: number | null = null;
  for (const b of balls) {
    if (b.id === 0) continue;
    if (b.pocketed) continue;
    if (lowest === null || b.id < lowest) lowest = b.id;
  }
  return lowest;
}

export function getAvailablePoints(balls: Ball[]): number {
  return balls
    .filter((b) => !b.pocketed && b.id !== 0)
    .reduce((sum, b) => sum + (BALL_POINTS[b.id] ?? 0), 0);
}
