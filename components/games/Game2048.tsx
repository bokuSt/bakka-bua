'use client';
import { useState, useCallback, useEffect } from 'react';

type Board = number[][];
type Direction = 'left' | 'right' | 'up' | 'down';

const TILES: Record<number, { bg: string; color: string; fontSize: number }> = {
  0:    { bg: '#111120', color: 'transparent', fontSize: 26 },
  2:    { bg: '#1e1e38', color: '#c8c8e8', fontSize: 26 },
  4:    { bg: '#28204a', color: '#d8c8f0', fontSize: 26 },
  8:    { bg: '#4a2878', color: '#fff', fontSize: 26 },
  16:   { bg: '#6b21a8', color: '#fff', fontSize: 26 },
  32:   { bg: '#7c3aed', color: '#fff', fontSize: 24 },
  64:   { bg: '#9333ea', color: '#fff', fontSize: 24 },
  128:  { bg: '#a855f7', color: '#fff', fontSize: 22 },
  256:  { bg: '#c084fc', color: '#1a0a2a', fontSize: 20 },
  512:  { bg: '#f59e0b', color: '#1a0a00', fontSize: 20 },
  1024: { bg: '#fbbf24', color: '#1a0a00', fontSize: 18 },
  2048: { bg: '#fde68a', color: '#1a0a00', fontSize: 18 },
};

const rotate = (b: Board): Board => b[0].map((_, i) => b.map((row) => row[i]));

const reverse = (b: Board): Board => b.map((r) => [...r].reverse());

const merge = (line: number[]): [number[], number] => {
  let score = 0;
  const filtered = line.filter((v) => v !== 0);
  for (let i = 0; i < filtered.length - 1; i++) {
    if (filtered[i] === filtered[i + 1]) { filtered[i] *= 2; score += filtered[i]; filtered[i + 1] = 0; }
  }
  const merged = filtered.filter((v) => v !== 0);
  while (merged.length < 4) merged.push(0);
  return [merged, score];
};

const move = (b: Board, dir: Direction): [Board, number] => {
  let m = b.map((r) => [...r]);
  let score = 0;
  const transform = (board: Board): Board => {
    const t = board.map((row) => { const [r, s] = merge(row); score += s; return r; });
    return t;
  };
  if (dir === 'right') m = transform(reverse(m)).map(reverse);
  else if (dir === 'up') m = rotate(transform(rotate(m)));
  else if (dir === 'down') m = rotate(reverse(transform(reverse(rotate(m)))));
  else m = transform(m);
  return [m, score];
};

const addRandom = (b: Board): Board => {
  const empty: [number, number][] = [];
  b.forEach((row, i) => row.forEach((v, j) => v === 0 && empty.push([i, j])));
  if (!empty.length) return b;
  const [i, j] = empty[Math.floor(Math.random() * empty.length)];
  const out = b.map((r) => [...r]);
  out[i][j] = Math.random() < 0.9 ? 2 : 4;
  return out;
};

const initBoard = (): Board => addRandom(addRandom(Array.from({ length: 4 }, () => Array(4).fill(0))));

const equalBoards = (a: Board, b: Board) => a.every((row, i) => row.every((v, j) => v === b[i][j]));

const canMove = (b: Board) => {
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    if (b[i][j] === 0) return true;
    if (j < 3 && b[i][j] === b[i][j + 1]) return true;
    if (i < 3 && b[i][j] === b[i + 1][j]) return true;
  }
  return false;
};

export function Game2048() {
  const [board, setBoard] = useState<Board>(initBoard);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [won, setWon] = useState(false);
  const [over, setOver] = useState(false);

  const play = useCallback((dir: Direction) => {
    setBoard((b) => {
      const [next, gain] = move(b, dir);
      if (equalBoards(b, next)) return b;
      const withNew = addRandom(next);
      if (gain > 0) {
        setScore((s) => { const ns = s + gain; setBest((bb) => Math.max(bb, ns)); return ns; });
      }
      setTimeout(() => {
        if (withNew.flat().includes(2048) && !won) setWon(true);
        if (!canMove(withNew)) setOver(true);
      }, 0);
      return withNew;
    });
  }, [won]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, Direction> = {
        ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
        a: 'left', d: 'right', w: 'up', s: 'down', A: 'left', D: 'right', W: 'up', S: 'down',
      };
      const dir = map[e.key];
      if (dir) { e.preventDefault(); play(dir); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [play]);

  const reset = () => { setBoard(initBoard()); setScore(0); setWon(false); setOver(false); };

  return (
    <div style={{ maxWidth: 340, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 16 }}>
          {([['SCORE', score, '#f59e0b'], ['BEST', best, 'var(--text)']] as const).map(([label, val, color]) => (
            <div key={label} style={{ background: 'var(--card)', borderRadius: 8, padding: '8px 16px', textAlign: 'center', border: '1px solid var(--border-subtle)', minWidth: 70 }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.1em', fontWeight: 700 }}>{label}</div>
              <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 22, color }}>{val}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-ghost" style={{ padding: '7px 14px', fontSize: 13 }} onClick={reset}>↺ New</button>
      </div>
      <div style={{ background: '#0a0a14', borderRadius: 10, padding: 8, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, border: '1px solid rgba(147,51,234,0.2)' }}>
        {board.flat().map((v, i) => {
          const s = TILES[v] || { bg: '#fde68a', color: '#1a0a00', fontSize: 16 };
          return (
            <div key={i} style={{ background: s.bg, color: s.color, aspectRatio: '1', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: s.fontSize, transition: 'background 0.1s' }}>
              {v === 0 ? '' : v}
            </div>
          );
        })}
      </div>
      {(won || over) && (
        <div style={{ marginTop: 14, textAlign: 'center', background: won ? 'rgba(245,158,11,0.1)' : 'rgba(229,62,62,0.1)', border: `1px solid ${won ? 'rgba(245,158,11,0.3)' : 'rgba(229,62,62,0.3)'}`, borderRadius: 10, padding: 16 }}>
          <div style={{ color: won ? '#f59e0b' : '#ef4444', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 18, marginBottom: 10 }}>{won ? '🏆 You reached 2048!' : '💀 Game Over!'}</div>
          <button className="btn btn-play" onClick={reset}>Play Again</button>
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, maxWidth: 120, margin: '14px auto 0' }}>
        <div /><button onClick={() => play('up')} style={dpadBtn}>↑</button><div />
        <button onClick={() => play('left')} style={dpadBtn}>←</button>
        <button onClick={() => play('down')} style={dpadBtn}>↓</button>
        <button onClick={() => play('right')} style={dpadBtn}>→</button>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 10 }}>Use arrow keys or WASD to move</div>
    </div>
  );
}

const dpadBtn: React.CSSProperties = { padding: 8, background: '#1a1a2e', border: '1px solid rgba(147,51,234,0.3)', borderRadius: 6, color: 'var(--text)', cursor: 'pointer', fontSize: 16 };
