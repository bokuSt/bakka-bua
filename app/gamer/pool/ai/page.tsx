'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BuaGame } from '@/components/games/pool/poolGame';
import { Player } from '@/lib/pool/types';

export default function BotSetup() {
  const router = useRouter();
  const [name, setName] = useState('You');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [started, setStarted] = useState(false);

  if (started) {
    const players: Player[] = [
      { id: 'p1', name: name, score: 0, eliminated: false },
      { id: 'bot', name: 'Bot', score: 0, eliminated: false, isBot: true },
    ];
    return <BuaGame mode="bot" initialPlayers={players} onExit={() => router.push('/games/bua')} />;
  }

  return (
    <div className="container" style={{ maxWidth: 500 }}>
      <h1 style={{ marginBottom: '1.5rem' }}>Vs Bot</h1>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 6, fontSize: 14, color: 'var(--text-secondary)' }}>Your Name</label>
          <input value={name} onChange={e => setName(e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={() => setStarted(true)} style={{ justifyContent: 'center' }}>
          Start Match
        </button>
        <button className="btn btn-secondary" onClick={() => router.push('/games/bua')} style={{ justifyContent: 'center' }}>
          Back
        </button>
      </div>
    </div>
  );
}
