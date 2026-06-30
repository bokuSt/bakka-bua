import type { Ball, Player } from './types';
import { getCurrentLowestBall, CUE_BALL_START } from './constants';
import { resetCueBall } from './physics';

export interface ShotResult {
  /** Did the shooter legally hit the target ball first? */
  legalHit: boolean;
  /** What ball id was first contacted (or null) */
  firstHitId: number | null;
  /** Ball ids pocketed this shot */
  pocketed: number[];
  /** Did the cue ball go into a pocket? */
  scratch: boolean;
  /** Was it an illegal shot? (wrong ball hit, no rail after contact, etc.) */
  foul: boolean;
  /** Human-readable reason */
  foulReason: string | null;
  /** True if any non-cue ball was pocketed */
  anyPocketed: boolean;
}

export interface TurnUpdate {
  newBalls: Ball[];
  newPlayers: Player[];
  currentPlayerIndex: number;
  phase: 'aiming' | 'moving' | 'turnEnd' | 'gameOver';
  message: string;
  turnPoints: number;
  turnPocketed: number[];
  lastFoul: string | null;
  targetBall: number | null;
  winner: Player | null;
  winnerId: string | null;
  gameOver: boolean;
  /** Was the cue ball pocketed this turn (scratch)? */
  scratch: boolean;
}

/**
 * Build the ShotResult from balls after physics has settled.
 *
 * @param prevBalls  the ball state BEFORE the shot (to detect cue scratch)
 * @param currBalls  the ball state AFTER physics settled
 * @param firstHitId the id of the first ball contacted by the cue (from findFirstHit)
 */
export function processShot(
  prevBalls: Ball[],
  currBalls: Ball[],
  firstHitId: number | null,
): ShotResult {
  // Pocketed this turn = (now pocketed) && (was not pocketed before)
  const pocketed: number[] = [];
  for (const b of currBalls) {
    if (b.pocketed) {
      const wasPocketed = prevBalls.find((p) => p.id === b.id)?.pocketed ?? false;
      if (!wasPocketed) pocketed.push(b.id);
    }
  }

  // Scratch = cue ball went from un-pocketed to pocketed this turn
  const prevCue = prevBalls.find((b) => b.id === 0);
  const currCue = currBalls.find((b) => b.id === 0);
  const scratch = !!prevCue && !prevCue.pocketed && !!currCue?.pocketed;
 
  // Foul logic — target ball must be hit first
  const target = getCurrentLowestBall(currBalls);
  let foul = false;
  let foulReason: string | null = null;

  if (target !== null) {
    if (firstHitId === null) {
      foul = true;
      foulReason = 'No ball hit.';
    } else if (firstHitId !== target) {
      foul = true;
      foulReason = `Must hit ball ${target} first.`;
    }
  }

  // Scratch overrides / stacks with foul
  if (scratch) {
    foul = true;
    foulReason = foulReason
      ? `${foulReason} Scratch!`
      : 'Scratch! Cue ball pocketed.';
  }

  // No non-cue pocketed?
  const anyPocketed = pocketed.some((id) => id !== 0);

  return {
    legalHit: !foul,
    firstHitId,
    pocketed,
    scratch,
    foul,
    foulReason,
    anyPocketed,
  };
}

/**
 * Apply the result of a shot to the game state.
 * - Scores pocketed balls
 * - Handles scratch: -4 to shooter, cue ball respawns, turn passes
 * - Advances player index on turn end
 * - Detects elimination & winner
 */
export function applyTurn(
  balls: Ball[],
  players: Player[],
  currentIndex: number,
  result: ShotResult,
): TurnUpdate {
  const newBalls = balls.map((b) => ({ ...b }));
  const newPlayers = players.map((p) => ({ ...p }));
  const shooter = newPlayers[currentIndex];

  let turnPoints = 0;
  const turnPocketed: number[] = [];

  // 1. Score pocketed non-cue balls
  for (const id of result.pocketed) {
    if (id === 0) continue; // cue ball handled separately
    const pts = ballPoints(id);
    shooter.score += pts;
    turnPoints += pts;
    turnPocketed.push(id);
  }

  // 2. Handle scratch: -4 points, respawn cue
  if (result.scratch) {
    shooter.score -= 4;
    turnPoints -= 4;
    const cue = newBalls.find((b) => b.id === 0);
    if (cue) {
      // Un-pocket and reset position
      cue.pocketed = false;
      resetCueBall(cue);
    }
    // Scratch: always pass turn (regardless of other pocketed balls).
    // Restore any non-cue balls that got pocketed alongside the scratch.
    for (const id of result.pocketed) {
      if (id === 0) continue;
      const b = newBalls.find((x) => x.id === id);
      if (b) {
        b.pocketed = false;
      }
    }
    turnPocketed.length = 0; // nothing counts on a scratch
  }

  // 3. Decide whether shooter continues
  //    - Continues ONLY if: NOT a foul AND pocketed at least one non-cue ball
  //    - Scratch is a foul, so this naturally passes the turn.
  const shooterContinues = !result.foul && result.anyPocketed && !result.scratch;

  let nextIndex = currentIndex;
  if (!shooterContinues) {
    nextIndex = (currentIndex + 1) % newPlayers.length;
    // Skip eliminated players
    let safety = 0;
    while (newPlayers[nextIndex].eliminated && safety < newPlayers.length) {
      nextIndex = (nextIndex + 1) % newPlayers.length;
      safety++;
    }
  }

  // 4. Build message
  let message: string;
  if (result.scratch) {
    message = `Scratch! ${shooter.name} loses 4 points. Cue ball returns.`;
  } else if (result.foul) {
    message = `${result.foulReason ?? 'Foul.'} ${shooter.name} loses turn.`;
  } else if (turnPocketed.length > 0) {
    message = `${shooter.name} pockets ${turnPocketed.join(', ')} for ${turnPoints} pts. Shoot again!`;
  } else {
    message = `${shooter.name} missed. ${newPlayers[nextIndex].name}'s turn.`;
  }

  // 5. Recompute target for next turn
  const targetBall = getCurrentLowestBall(newBalls);

  // 6. Elimination + winner detection
  //    A player is eliminated if they can no longer possibly win.
  //    Simplest rule: eliminated if remaining balls (target set) score is < some threshold.
  //    Here we use: if total remaining points < leading player's lead, eliminate.
  const maxScore = Math.max(...newPlayers.map((p) => p.score));
  let gameOver = false;
  let winner: Player | null = null;

  // Game ends when no balls remain (besides cue)
  const remainingScoringBalls = newBalls.filter(
    (b) => b.id !== 0 && !b.pocketed,
  );
  if (remainingScoringBalls.length === 0) {
    gameOver = true;
    winner = newPlayers.reduce((best, p) => (p.score > best.score ? p : best), newPlayers[0]);
  }

  // Elimination check (only if not game over)
  if (!gameOver) {
    const remainingPts = remainingScoringBalls.reduce(
      (sum, b) => sum + ballPoints(b.id),
      0,
    );
    for (const p of newPlayers) {
      if (p.eliminated) continue;
      const maxPossible = p.score + remainingPts;
      if (maxPossible < maxScore) {
        p.eliminated = true;
      }
    }
    // If only one player remains not-eliminated, game over
    const survivors = newPlayers.filter((p) => !p.eliminated);
    if (survivors.length === 1) {
      gameOver = true;
      winner = survivors[0];
    }
  }

  // 7. Update message for game over
  if (gameOver && winner) {
    message = `🏆 ${winner.name} wins with ${winner.score} points!`;
  }

  return {
    newBalls,
    newPlayers,
    currentPlayerIndex: nextIndex,
    phase: gameOver ? 'gameOver' : 'aiming',
    message,
    turnPoints,
    turnPocketed,
    lastFoul: result.foulReason,
    targetBall,
    winner,
    winnerId: winner?.id ?? null,
    gameOver,
    scratch: result.scratch,
  };
}

/** Points per ball per the Bua scoring rules. */
export function ballPoints(id: number): number {
  if (id === 1) return 16;
  if (id === 2) return 17;
  if (id >= 3 && id <= 6) return 6;
  if (id >= 7 && id <= 15) return id; // 7–15
  return 0;
}






// import type { Ball, Player, ShotResult, TurnUpdate } from './types';
// import {
//   CUE_BALL_START,
//   BALL_POINTS,
//   getCurrentLowestBall,
//   getAvailablePoints,
// } from './constants';
// import {
//   stepPhysics,
//   areBallsMoving,
//   findFirstHit,
//   resetCueBall,
// } from './physics';

// export interface ProcessShotResult {
//   newBalls: Ball[];
//   result: ShotResult;
//   target: number | null;
// }

// export function processShot(
//   balls: Ball[],
//   angle: number,
//   power: number,
// ): ProcessShotResult {
//   const newBalls: Ball[] = balls.map((b) => ({ ...b }));
//   const cue = newBalls.find((b) => b.id === 0);
//   if (!cue) {
//     return {
//       newBalls,
//       result: {
//         pocketedBalls: [],
//         cueBallPocketed: false,
//         firstHitBallId: null,
//         foul: true,
//         foulReason: 'Cue ball missing',
//       },
//       target: null,
//     };
//   }

//   const firstHitId = findFirstHit(balls, angle);
//   const target = getCurrentLowestBall(balls);

//   cue.vx = Math.cos(angle) * power;
//   cue.vy = Math.sin(angle) * power;

//   let iter = 0;
//   while (areBallsMoving(newBalls) && iter < 8000) {
//     const stepped = stepPhysics(newBalls);
//     for (let i = 0; i < newBalls.length; i++) {
//       const target_ball = stepped[i];
//       const source_ball = newBalls[i];
//       if (target_ball && source_ball) {
//         Object.assign(source_ball, target_ball);
//       }
//     }
//     iter++;
//   }

//   let cuePocketed = false;
//   const pocketed: number[] = [];
//   for (const b of newBalls) {
//     if (!b.pocketed) continue;
//     if (b.id === 0) cuePocketed = true;
//     else pocketed.push(b.id);
//   }

//   let foul = false;
//   let foulReason: string | undefined;
//   if (cuePocketed) {
//     foul = true;
//     foulReason = 'Cue ball pocketed';
//   } else if (firstHitId !== target) {
//     foul = true;
//     foulReason = `Must hit ball ${target} first (hit ${firstHitId ?? 'nothing'})`;
//   }

//   if (foul) {
//     resetCueBall(cue);
//     for (const b of newBalls) {
//       if (b.pocketed && b.id !== 0) b.pocketed = false;
//     }
//   }

//   const result: ShotResult = {
//     pocketedBalls: foul ? [] : pocketed,
//     cueBallPocketed: cuePocketed,
//     firstHitBallId: firstHitId,
//     foul,
//     foulReason,
//   };
//   return { newBalls, result, target };
// }

// export interface GameOverResult {
//   over: boolean;
//   winner: Player | null;
// }

// export function checkGameOver(
//   players: Player[],
//   balls: Ball[],
// ): GameOverResult {
//   const active = players.filter((p) => !p.eliminated);
//   const remaining = balls.filter((b) => !b.pocketed && b.id !== 0);

//   if (active.length === 1 && remaining.length > 0 && players.length > 1) {
//     return { over: true, winner: active[0]! };
//   }
//   if (remaining.length === 0) {
//     const winner = players.reduce((a, b) => (a.score > b.score ? a : b));
//     return { over: true, winner };
//   }
//   return { over: false, winner: null };
// }

// export function checkKnockouts(players: Player[], balls: Ball[]): Player[] {
//   const active = players.filter((p) => !p.eliminated);
//   if (active.length <= 1) return players;
//   const high = Math.max(...active.map((p) => p.score));
//   const avail = getAvailablePoints(balls);
//   return players.map((p) => {
//     if (p.eliminated) return p;
//     if (p.score + avail < high) return { ...p, eliminated: true };
//     return p;
//   });
// }

// export function nextActivePlayer(players: Player[], from: number): number {
//   let next = (from + 1) % players.length;
//   let safety = 0;
//   while (players[next]?.eliminated && safety < players.length) {
//     next = (next + 1) % players.length;
//     safety++;
//   }
//   return next;
// }

// export function applyTurn(
//   balls: Ball[],
//   players: Player[],
//   currentIndex: number,
//   result: ShotResult,
// ): TurnUpdate {
//   let turnPoints = 0;
//   for (const id of result.pocketedBalls) {
//     turnPoints += BALL_POINTS[id] ?? 0;
//   }

//   const currentPlayer = players[currentIndex];
//   const newPlayers: Player[] = players.map((p) =>
//     p.id === currentPlayer?.id ? { ...p, score: p.score + turnPoints } : p,
//   );

//   const continues = !result.foul && result.pocketedBalls.length > 0;
//   let nextIndex = currentIndex;
//   if (!continues) nextIndex = nextActivePlayer(newPlayers, currentIndex);

//   const checked = checkKnockouts(newPlayers, balls);
//   const finalIndex = continues ? currentIndex : nextActivePlayer(checked, currentIndex);
//   const over = checkGameOver(checked, balls);
//   const target = getCurrentLowestBall(balls);

//   let message = '';
//   if (over.over && over.winner) {
//     message = `🏆 ${over.winner.name} wins with ${over.winner.score} points!`;
//   } else if (result.foul) {
//     const next = checked[finalIndex];
//     message = `❌ Foul: ${result.foulReason}. ${next?.name ?? 'Next'}'s turn.`;
//   } else if (result.pocketedBalls.length > 0 && currentPlayer) {
//     message = `✅ ${currentPlayer.name} pocketed ${result.pocketedBalls.join(', ')} (+${turnPoints}). Shoot again!`;
//   } else {
//     const next = checked[finalIndex];
//     message = `${next?.name ?? 'Next'}'s turn. Hit ball ${target} first.`;
//   }

//   return {
//     newBalls: balls,
//     newPlayers: checked,
//     currentPlayerIndex: finalIndex,
//     phase: over.over ? 'gameOver' : 'aiming',
//     message,
//     turnPoints,
//     turnPocketed: result.pocketedBalls,
//     lastFoul: result.foul ? result.foulReason ?? 'Foul' : null,
//     targetBall: target,
//     gameOver: over.over,
//     winnerId: over.winner?.id ?? null,
//   };
// }
