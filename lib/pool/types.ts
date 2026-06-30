export interface Ball {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  pocketed: boolean;
  color: string;
}

export interface Player {
  id: string;
  name: string;
  score: number;
  eliminated: boolean;
  isBot?: boolean;
  color: string;
}

export type GamePhase = 'aiming' | 'moving' | 'turnEnd' | 'gameOver';
export type GameMode = 'local' | 'bot' | 'online';

export interface ShotResult {
  pocketedBalls: number[];
  cueBallPocketed: boolean;
  firstHitBallId: number | null;
  foul: boolean;
  foulReason?: string;
}

export interface TurnUpdate {
  newBalls: Ball[];
  newPlayers: Player[];
  currentPlayerIndex: number;
  phase: GamePhase;
  message: string;
  turnPoints: number;
  turnPocketed: number[];
  lastFoul: string | null;
  targetBall: number | null;
  gameOver: boolean;
  winnerId: string | null;
}

export interface Pocket {
  x: number;
  y: number;
}

export interface AimState {
  active: boolean;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  angle: number;
  power: number;
}
