'use client';
import { useRef, useState, useCallback, useEffect } from 'react';

type Dir = { x: number; y: number };
type Snake = { x: number; y: number };
type GameState = {
  snake: Snake[];
  dir: Dir;
  nextDir: Dir;
  food: Snake;
  score: number;
  running: boolean;
  interval: ReturnType<typeof setInterval> | null;
};

export function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState>({
    snake: [{ x: 10, y: 10 }], dir: { x: 1, y: 0 }, nextDir: { x: 1, y: 0 },
    food: { x: 15, y: 10 }, score: 0, running: false, interval: null,
  });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [running, setRunning] = useState(false);

  const placeFood = useCallback((snake: Snake[]): Snake => {
    let pos: Snake;
    do { pos = { x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20) }; }
    while (snake.some((s) => s.x === pos.x && s.y === pos.y));
    return pos;
  }, []);

  const draw = useCallback(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    const s = stateRef.current;
    ctx.fillStyle = '#0a0a14'; ctx.fillRect(0, 0, 360, 360);
    ctx.strokeStyle = 'rgba(255,255,255,0.03)'; ctx.lineWidth = 0.5;
    for (let i = 0; i <= 20; i++) { ctx.beginPath(); ctx.moveTo(i * 18, 0); ctx.lineTo(i * 18, 360); ctx.stroke(); }
    for (let i = 0; i <= 20; i++) { ctx.beginPath(); ctx.moveTo(0, i * 18); ctx.lineTo(360, i * 18); ctx.stroke(); }
    // food
    ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 10; ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(s.food.x * 18 + 9, s.food.y * 18 + 9, 7, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
    // snake
    s.snake.forEach((seg, i) => {
      const alpha = i === 0 ? 1 : Math.max(0.3, 1 - i / s.snake.length);
      ctx.shadowColor = '#9333ea'; ctx.shadowBlur = i === 0 ? 8 : 0;
      ctx.fillStyle = `rgba(147,51,234,${0.5 + alpha * 0.5})`;
      const pad = i === 0 ? 1 : 2;
      ctx.beginPath(); ctx.roundRect(seg.x * 18 + pad, seg.y * 18 + pad, 18 - pad * 2, 18 - pad * 2, 4); ctx.fill(); ctx.shadowBlur = 0;
    });
    // eyes
    const head = s.snake[0];
    ctx.fillStyle = '#fff';
    if (s.dir.x !== 0) {
      const ex = s.dir.x > 0 ? head.x * 18 + 13 : head.x * 18 + 4;
      ctx.beginPath(); ctx.arc(ex, head.y * 18 + 5, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(ex, head.y * 18 + 13, 2, 0, Math.PI * 2); ctx.fill();
    } else {
      const ey = s.dir.y > 0 ? head.y * 18 + 13 : head.y * 18 + 4;
      ctx.beginPath(); ctx.arc(head.x * 18 + 5, ey, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(head.x * 18 + 13, ey, 2, 0, Math.PI * 2); ctx.fill();
    }
  }, []);

  const start = useCallback(() => {
    const s = stateRef.current;
    s.snake = [{ x: 10, y: 10 }]; s.dir = { x: 1, y: 0 }; s.nextDir = { x: 1, y: 0 };
    s.food = placeFood([{ x: 10, y: 10 }]); s.score = 0; s.running = true;
    setScore(0); setGameOver(false); setRunning(true);
    if (s.interval) clearInterval(s.interval);
    s.interval = setInterval(() => {
      if (!s.running) return;
      s.dir = { ...s.nextDir };
      const head: Snake = { x: s.snake[0].x + s.dir.x, y: s.snake[0].y + s.dir.y };
      if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20 || s.snake.some((seg) => seg.x === head.x && seg.y === head.y)) {
        s.running = false; clearInterval(s.interval!); setGameOver(true); draw(); return;
      }
      s.snake.unshift(head);
      if (head.x === s.food.x && head.y === s.food.y) { s.score += 10; setScore(s.score); s.food = placeFood(s.snake); }
      else s.snake.pop();
      draw();
    }, 130);
  }, [draw, placeFood]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = stateRef.current;
      const map: Record<string, Dir> = {
        ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 },
      };
      const d = map[e.key];
      if (d) { e.preventDefault(); if (d.x !== -s.dir.x || d.y !== -s.dir.y) s.nextDir = d; }
    };
    window.addEventListener('keydown', onKey); draw();
    return () => { window.removeEventListener('keydown', onKey); if (stateRef.current.interval) clearInterval(stateRef.current.interval); };
  }, [draw]);

  const dpad = (set: Dir) => { const s = stateRef.current; if (set.x !== -s.dir.x || set.y !== -s.dir.y) s.nextDir = set; };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, color: '#9333ea', fontSize: 20 }}>Score: {score}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>WASD / Arrow Keys</div>
      </div>
      <canvas ref={canvasRef} width={360} height={360} style={{ borderRadius: 10, border: '1px solid rgba(147,51,234,0.25)', display: 'block', margin: '0 auto' }} />
      {!running && !gameOver && <button className="btn btn-play" style={{ marginTop: 16 }} onClick={start}>▶ Start Game</button>}
      {gameOver && (
        <div style={{ marginTop: 16 }}>
          <div style={{ color: '#ef4444', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 18, marginBottom: 10 }}>Game Over! Score: {score}</div>
          <button className="btn btn-play" onClick={start}>↺ Play Again</button>
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, maxWidth: 120, margin: '16px auto 0' }}>
        <div /><button onClick={() => dpad({ x: 0, y: -1 })} style={dpadBtn}>↑</button><div />
        <button onClick={() => dpad({ x: -1, y: 0 })} style={dpadBtn}>←</button>
        <button onClick={() => dpad({ x: 0, y: 1 })} style={dpadBtn}>↓</button>
        <button onClick={() => dpad({ x: 1, y: 0 })} style={dpadBtn}>→</button>
      </div>
    </div>
  );
}

const dpadBtn: React.CSSProperties = { padding: 8, background: '#1a1a2e', border: '1px solid rgba(147,51,234,0.3)', borderRadius: 6, color: 'var(--text)', cursor: 'pointer', fontSize: 16 };
