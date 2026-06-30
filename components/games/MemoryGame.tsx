'use client';
import { useState, useEffect, useRef } from 'react';

const EMOJIS = ['🚀','🌙','⭐','💎','🎮','🎵','🔥','⚡'];
type Card = { id: number; emoji: string; flipped: boolean; matched: boolean };

const shuffle = (deck: Card[]): Card[] => {
  const arr = [...deck];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const buildDeck = (): Card[] =>
  [...EMOJIS, ...EMOJIS]
    .map((emoji, id) => ({ id, emoji, flipped: false, matched: false }))
    .sort(() => Math.random() - 0.5);

export function MemoryGame() {
  const [cards, setCards] = useState<Card[]>(buildDeck);
  const [picked, setPicked] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const allMatched = cards.every((c) => c.matched);

  useEffect(() => {
    if (!timerRef.current && !allMatched) {
      timerRef.current = setInterval(() => setTime((t) => t + 1), 1000);
    }
    if (allMatched && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [allMatched]);

  const flip = (idx: number) => {
    if (locked || cards[idx].flipped || cards[idx].matched) return;
    const next = [...picked, idx];
    setCards((cs) => cs.map((c, i) => (i === idx ? { ...c, flipped: true } : c)));
    if (next.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      setPicked([]);
      const [a, b] = next;
      setTimeout(() => {
        setCards((cs) => {
          const match = cs[a].emoji === cs[b].emoji;
          return cs.map((c, i) => (i === a || i === b ? (match ? { ...c, matched: true } : { ...c, flipped: false }) : c));
        });
        setLocked(false);
      }, cs_matchDelay(next, cards));
    } else setPicked(next);
  };

  const cs_matchDelay = (next: number[], cards: Card[]) => (cards[next[0]].emoji === cards[next[1]].emoji ? 500 : 900);

  const reset = () => {
    setCards(buildDeck()); setPicked([]); setLocked(false); setMoves(0); setTime(0);
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 20 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 2 }}>MOVES</div>
            <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 22, color: '#00d4a8' }}>{moves}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 2 }}>TIME</div>
            <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--text)' }}>
              {String(Math.floor(time / 60)).padStart(2, '0')}:{String(time % 60).padStart(2, '0')}
            </div>
          </div>
        </div>
        <button className="btn btn-ghost" style={{ padding: '7px 14px', fontSize: 13 }} onClick={reset}>↺ Reset</button>
      </div>
      {allMatched && (
        <div style={{ background: 'rgba(0,212,168,0.1)', border: '1px solid rgba(0,212,168,0.3)', borderRadius: 10, padding: '12px 20px', marginBottom: 16, textAlign: 'center', color: '#00d4a8', fontWeight: 700, fontSize: 16 }}>
          🎉 Completed in {moves} moves & {time}s!
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {cards.map((c, i) => (
          <div
            key={c.id}
            className={`memory-card-wrapper ${c.flipped || c.matched ? 'flipped' : ''}`}
            style={{ aspectRatio: '1', cursor: c.matched ? 'default' : 'pointer' }}
            onClick={() => flip(i)}
          >
            <div className="memory-card-inner">
              <div className="memory-card-face" style={{ background: c.matched ? 'rgba(0,212,168,0.12)' : '#1a1a2e', border: `1px solid ${c.matched ? 'rgba(0,212,168,0.4)' : 'rgba(255,255,255,0.06)'}` }}>
                <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700 }}>?</span>
              </div>
              <div className="memory-card-face memory-card-back-face" style={{ background: c.matched ? 'rgba(0,212,168,0.1)' : '#2a1a3a', border: `1px solid ${c.matched ? 'rgba(0,212,168,0.5)' : 'rgba(147,51,234,0.3)'}` }}>
                <span style={{ fontSize: 28 }}>{c.emoji}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
