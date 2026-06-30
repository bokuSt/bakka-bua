'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BuaGame } from '@/components/games/pool/poolGame';
import { Player } from '@/lib/pool/types';

export default function LocalSetup() {
  const router = useRouter();
  const [count, setCount] = useState(2);
  const [names, setNames] = useState<string[]>(['Player 1', 'Player 2', 'Player 3', 'Player 4']);
  const [started, setStarted] = useState(false);

  if (started) {
    const players: Player[] = names.slice(0, count).map((n, i) => ({
      id: `p${i}`, name: n || `Player ${i + 1}`,
      score: 0, eliminated: false,
    }));
    return <BuaGame mode="local" initialPlayers={players} onExit={() => router.push('/games/bua')} />;
  }

  return (
    <div className="container" style={{ maxWidth: 500 }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Local Play Setup</h1>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 6, fontSize: 14, color: 'var(--text-secondary)' }}>
            Number of Players
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            {[2, 3, 4].map(n => (
              <button key={n} onClick={() => setCount(n)} className={`btn ${count === n ? 'btn-primary' : 'btn-secondary'}`} style={{ flex: 1, justifyContent: 'center' }}>
                {n} Players
              </button>
            ))}
          </div>
        </div>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i}>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 14, color: 'var(--text-secondary)' }}>
              Player {i + 1} Name
            </label>
            <input
              value={names[i]}
              onChange={e => {
                const next = [...names]; next[i] = e.target.value; setNames(next);
              }}
              placeholder={`Player ${i + 1}`}
            />
          </div>
        ))}
        <button className="btn btn-primary" onClick={() => setStarted(true)} style={{ justifyContent: 'center', marginTop: 8 }}>
          Start Game
        </button>
        <button className="btn btn-secondary" onClick={() => router.push('/games/bua')} style={{ justifyContent: 'center' }}>
          Back
        </button>
      </div>
    </div>
  );
}
