'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Ball, Player, GameMode } from '@/lib/pool/types';
import {
  TABLE, PLAYER_COLORS, getCurrentLowestBall
} from '@/lib/pool/constants';
import {
  getInitialBalls, stepPhysics, areBallsMoving,
  drawBoard, findFirstHit,
} from '@/lib/pool/physics';
import { processShot, applyTurn } from '@/lib/pool/engine';
import { getBotShot } from '@/lib/pool/ai';

interface Props {
  mode?: GameMode;
  initialPlayers?: Player[];
  myId?: string;
  socket?: any;
  roomId?: string;
  onExit?: () => void; 
}

export function BuaGame({ mode, initialPlayers, myId, socket, roomId, onExit=()=>{} }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const ballsRef = useRef<Ball[]>(getInitialBalls());
  const playersRef = useRef<Player[]>(
    initialPlayers?.map((p, i) => ({ ...p, color: p.color || PLAYER_COLORS[i % PLAYER_COLORS.length] })) || []
  );
  const currentIndexRef = useRef(0);
  const phaseRef = useRef<'aiming' | 'moving' | 'turnEnd' | 'gameOver'>('aiming');
  const isShooterRef = useRef(true); // for online: am I the one who shot?
  const turnPointsRef = useRef(0);
  const messageRef = useRef('');
  const lastFoulRef = useRef<string | null>(null);
  const winnerRef = useRef<Player | null>(null);

  const aimRef = useRef({
    active: false, startX: 0, startY: 0,
    currentX: 0, currentY: 0, angle: 0, power: 0,
  });
  const dragRef = useRef<{ active: boolean; startX: number; startY: number }>({
    active: false, startX: 0, startY: 0,
  });

  const [ui, setUi] = useState(() => {
    const target = getCurrentLowestBall(ballsRef.current);
    return {
      players: playersRef.current,
      currentPlayerIndex: 0,
      phase: 'aiming' as 'aiming' | 'moving' | 'turnEnd' | 'gameOver',
      targetBall: target,
      message: `${playersRef.current[0].name}'s turn. Aim for ball ${target}.`,
      turnPoints: 0,
      turnPocketed: [] as number[],
      lastFoul: null as string | null,
      winner: null as Player | null,
    };
  });

  // Canvas setup + render loop
 useEffect(() => {
  const canvas = canvasRef.current!;
  const ctx = canvas.getContext('2d')!;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = TABLE.WIDTH * dpr;
  canvas.height = TABLE.HEIGHT * dpr;
  canvas.style.width = '100%';
  canvas.style.height = 'auto';
  ctx.scale(dpr, dpr);

  let raf: number;
  const render = () => {
    drawBoard(ctx, {
      balls: ballsRef.current,
      aim: {
        active: aimRef.current.active,
        angle: aimRef.current.angle,
        power: aimRef.current.power,
      },
      showAim: phaseRef.current === 'aiming' && isMyTurnLocal(),
    });
    raf = requestAnimationFrame(render);
  };
  raf = requestAnimationFrame(render);
  return () => cancelAnimationFrame(raf);
}, []);


  // Re-render UI on state changes
  useEffect(() => {
    const target = getCurrentLowestBall(ballsRef.current);
    setUi(u => ({
      ...u,
      players: playersRef.current,
      currentPlayerIndex: currentIndexRef.current,
      phase: phaseRef.current,
      targetBall: target,
      message: messageRef.current,
      turnPoints: turnPointsRef.current,
      lastFoul: lastFoulRef.current,
      winner: winnerRef.current,
    }));
  }, [ui.phase, ui.turnPoints]);

  function isMyTurnLocal(): boolean {
    if (mode !== 'online') return true;
    return playersRef.current[currentIndexRef.current]?.id === myId;
  }

  function getCanvasCoords(e: React.MouseEvent | MouseEvent): { x: number; y: number } {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = TABLE.WIDTH / rect.width;
    const scaleY = TABLE.HEIGHT / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (phaseRef.current !== 'aiming' || !isMyTurnLocal()) return;
    const { x, y } = getCanvasCoords(e);
    const cue = ballsRef.current.find(b => b.id === 0);
    if (!cue) return;
    // Allow aim from anywhere
    dragRef.current = { active: true, startX: cue.x, startY: cue.y };
    aimRef.current = {
      active: true, startX: cue.x, startY: cue.y,
      currentX: x, currentY: y,
      angle: Math.atan2(y - cue.y, x - cue.x),
      power: 0,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragRef.current.active) return;
    const { x, y } = getCanvasCoords(e);
    const cue = ballsRef.current.find(b => b.id === 0)!;
    // Slingshot: drag opposite direction = shot direction
    const dragDx = x - cue.x;
    const dragDy = y - cue.y;
    const dist = Math.hypot(dragDx, dragDy);
    // Shot direction is opposite of drag
    aimRef.current.angle = Math.atan2(-dragDy, -dragDx);
    aimRef.current.power = Math.min(28, dist * 0.25);
    aimRef.current.currentX = x;
    aimRef.current.currentY = y;
  };

  const handleMouseUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    const { angle, power } = aimRef.current;
    aimRef.current.active = false;
    if (power < 1) return;
    shoot(angle, power);
  };

  const shoot = useCallback((angle: number, power: number) => {
    phaseRef.current = 'moving';
    isShooterRef.current = true;
    setUi(u => ({ ...u, phase: 'moving', turnPocketed: [], turnPoints: 0 }));

    // Broadcast to opponents
    if (mode === 'online' && socket) {
      socket.emit('shoot', { roomId, angle, power });
    }
    // Snapshot the ball state BEFORE the shot — used to detect scratch
  const prevBalls = ballsRef.current.map((b) => ({ ...b }));
  const firstHitId = findFirstHit(prevBalls, angle);

    // Run physics
    let iter = 0;
    const newBalls = ballsRef.current.map(b => ({ ...b }));
    const cue = newBalls.find(b => b.id === 0)!;
    cue.vx = Math.cos(angle) * power;
    cue.vy = Math.sin(angle) * power;

    const animate = () => {
      if (!areBallsMoving(newBalls) || iter > 5000) {
        finishShotLocal(prevBalls, newBalls, firstHitId);
        return;
      }
      const stepped = stepPhysics(newBalls);
      for (let i = 0; i < newBalls.length; i++) Object.assign(newBalls[i], stepped[i]);
      ballsRef.current = newBalls.map(b => ({ ...b }));
      iter++;
      // Broadcast physics state (throttled)
      if (mode === 'online' && socket && iter % 4 === 0) {
        socket.emit('physics-state', { roomId, balls: newBalls });
      }
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [mode, socket, roomId]);

  const finishShotLocal = (newBalls: Ball[]) => {
    const { result, target } = processShot(ballsRef.current,
      aimRef.current.angle, aimRef.current.power);

    // If foul, also reset positions of un-pocketed balls
    ballsRef.current = result.foul ? newBalls.map(b => {
      const orig = ballsRef.current.find(o => o.id === b.id);
      if (orig && !orig.pocketed) return orig;
      return b;
    }) : newBalls;

    // For foul with pocketed balls, restore them
    if (result.foul) {
      for (const b of ballsRef.current) {
        if (b.pocketed) b.pocketed = false;
      }
    }

    const update = applyTurn(ballsRef.current, playersRef.current, currentIndexRef.current, result);
    ballsRef.current = update.newBalls.map(b => ({ ...b }));
    playersRef.current = update.newPlayers;
    currentIndexRef.current = update.currentPlayerIndex;
    phaseRef.current = update.phase;
    turnPointsRef.current = update.turnPoints;
    messageRef.current = update.message;
    lastFoulRef.current = update.lastFoul;
    winnerRef.current = update.winner;

    setUi({
      players: playersRef.current,
      currentPlayerIndex: currentIndexRef.current,
      phase: phaseRef.current,
      targetBall: update.targetBall,
      message: update.message,
      turnPoints: update.turnPoints,
      turnPocketed: update.turnPocketed,
      lastFoul: update.lastFoul,
      winner: update.winner,
    });

    // Broadcast turn update (online)
    if (mode === 'online' && socket) {
      socket.emit('turn-update', {
        roomId,
        data: {
          newBalls: ballsRef.current,
          newPlayers: playersRef.current,
          currentPlayerIndex: currentIndexRef.current,
          phase: phaseRef.current,
          message: update.message,
          turnPoints: update.turnPoints,
          turnPocketed: update.turnPocketed,
          lastFoul: update.lastFoul,
          targetBall: update.targetBall,
          gameOver: update.gameOver,
          winnerId: update.winnerId,
        },
      });
    }
  };

  // Bot auto-shoot
  useEffect(() => {
    if (mode !== 'bot') return;
    const current = playersRef.current[currentIndexRef.current];
    if (!current?.isBot) return;
    if (phaseRef.current !== 'aiming') return;
    if (ui.winner) return;
    const t = setTimeout(() => {
      const { angle, power } = getBotShot(ballsRef.current);
      shoot(angle, power);
    }, 1500);
    return () => clearTimeout(t);
  }, [ui.phase, ui.currentPlayerIndex, ui.winner, mode, shoot]);

  // Online socket listeners
  useEffect(() => {
    if (mode !== 'online' || !socket) return;
    const onShoot = ({ playerId, angle, power }: any) => {
      isShooterRef.current = false;
      phaseRef.current = 'moving';
      setUi(u => ({ ...u, phase: 'moving' }));
      const newBalls = ballsRef.current.map(b => ({ ...b }));
      const cue = newBalls.find(b => b.id === 0)!;
      cue.vx = Math.cos(angle) * power;
      cue.vy = Math.sin(angle) * power;
      let iter = 0;
      const animate = () => {
        if (!areBallsMoving(newBalls) || iter > 5000) {
          ballsRef.current = newBalls.map(b => ({ ...b }));
          return;
        }
        const stepped = stepPhysics(newBalls);
        for (let i = 0; i < newBalls.length; i++) Object.assign(newBalls[i], stepped[i]);
        ballsRef.current = newBalls.map(b => ({ ...b }));
        iter++;
        requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    };

    const onPhysics = ({ balls }: any) => {
      if (!isShooterRef.current) ballsRef.current = balls;
    };

    const onTurnUpdate = (data: any) => {
      if (isShooterRef.current) return; // already applied
      ballsRef.current = data.newBalls;
      playersRef.current = data.newPlayers;
      currentIndexRef.current = data.currentPlayerIndex;
      phaseRef.current = data.phase;
      messageRef.current = data.message;
      turnPointsRef.current = data.turnPoints;
      lastFoulRef.current = data.lastFoul;
      winnerRef.current = data.winnerId
        ? playersRef.current.find(p => p.id === data.winnerId) || null
        : null;
      setUi({
        players: playersRef.current,
        currentPlayerIndex: currentIndexRef.current,
        phase: phaseRef.current,
        targetBall: data.targetBall,
        message: data.message,
        turnPoints: data.turnPoints,
        turnPocketed: data.turnPocketed,
        lastFoul: data.lastFoul,
        winner: winnerRef.current,
      });
    };

    const onPlayerLeft = () => {
      messageRef.current = 'Opponent disconnected.';
    };

    socket.on('opponent-shoot', onShoot);
    socket.on('physics-state', onPhysics);
    socket.on('turn-update', onTurnUpdate);
    socket.on('player-left', onPlayerLeft);

    return () => {
      socket.off('opponent-shoot', onShoot);
      socket.off('physics-state', onPhysics);
      socket.off('turn-update', onTurnUpdate);
      socket.off('player-left', onPlayerLeft);
    };
  }, [mode, socket]);

  const currentPlayer = ui.players[ui.currentPlayerIndex];
  const isMyTurn = mode !== 'online' || currentPlayer?.id === myId;

  return (
    <div ref={containerRef} style={{
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) 280px',
      gap: 20,
      padding: 20,
      maxWidth: 1400,
      margin: '0 auto',
    }}>
      <div>
        <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Current Turn</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: currentPlayer?.color }}>
              {currentPlayer?.name}
              {ui.targetBall && (
                <span style={{ marginLeft: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
                  Target: Ball <strong style={{ color: 'var(--accent)' }}>{ui.targetBall}</strong>
                </span>
              )}
            </div>
          </div>
          <button className="btn btn-secondary" onClick={onExit}>← Exit</button>
        </div>

        <div style={{
          background: '#0a0e1a',
          borderRadius: 12,
          border: '1px solid var(--border)',
          overflow: 'hidden',
          touchAction: 'none',
        }}>
          <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ display: 'block', cursor: isMyTurn && ui.phase === 'aiming' ? 'crosshair' : 'default' }}
          />
        </div>

        <div style={{
          marginTop: 12,
          padding: 12,
          background: ui.lastFoul ? 'rgba(239,68,68,0.1)' : 'var(--bg-secondary)',
          border: `1px solid ${ui.lastFoul ? 'var(--danger)' : 'var(--border)'}`,
          borderRadius: 8,
          fontSize: 14,
        }}>
          {ui.message}
        </div>
      </div>

      <aside style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="card">
          <h3 style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
            Scoreboard
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ui.players.map((p, i) => (
              <div key={p.id} style={{
                padding: 10,
                borderRadius: 8,
                background: i === ui.currentPlayerIndex ? 'rgba(16,185,129,0.1)' : 'var(--bg-tertiary)',
                border: `1px solid ${i === ui.currentPlayerIndex ? p.color : 'transparent'}`,
                opacity: p.eliminated ? 0.4 : 1,
                textDecoration: p.eliminated ? 'line-through' : 'none',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: p.color }} />
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                    {p.isBot && <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>BOT</span>}
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>{p.score}</span>
                </div>
                {p.eliminated && (
                  <div style={{ fontSize: 11, color: 'var(--danger)', marginTop: 4 }}>Knocked Out</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>
            How to Play
          </h3>
          <ul style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, paddingLeft: 16 }}>
            <li>Drag from the cue ball to aim and set power</li>
            <li>You must hit the lowest numbered ball first</li>
            <li>Score: 3–6 = 6pts, 7–15 increase by 1, 1 = 16pts, 2 = 17pts</li>
            <li>Keep shooting if you pocket a ball</li>
            <li>Foul = miss the target or scratch = turn passes</li>
            <li>Players with no chance to win are eliminated</li>
          </ul>
        </div>

        {ui.winner && (
          <div className="card" style={{ textAlign: 'center', background: 'rgba(16,185,129,0.1)', borderColor: 'var(--accent)' }}>
            <div style={{ fontSize: 40 }}>🏆</div>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Winner</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: ui.winner.color }}>{ui.winner.name}</div>
            <div style={{ fontSize: 18, marginTop: 4 }}>{ui.winner.score} points</div>
            <button className="btn btn-primary" style={{ marginTop: 12, width: '100%', justifyContent: 'center' }} onClick={onExit}>
              New Game
            </button>
          </div>
        )}
      </aside>

      <style jsx>{`
        @media (max-width: 900px) {
          div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
