'use client';
import { useEffect, useMemo } from 'react';
import { SnakeGame } from './games/SnakeGame';
import { MemoryGame } from './games/MemoryGame';
import { Game2048 } from './games/Game2048';
import { BuaGame } from './games/pool/poolGame';
import type {Player} from './lib/pool/types';


export function GameModal({ gameId, title, onClose }: { gameId: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
   // Default roster when launching Bua from the modal (pass-and-play).
  const localPlayers = useMemo<Player[]>(() => [
    { id: 'p1', name: 'Player 1', score: 0, color: '#10b981', isBot: false, eliminated: false },
    { id: 'p2', name: 'Player 2', score: 0, color: '#3b82f6', isBot: false, eliminated: false },
  ], []);

  return (
    <div className="modal-overlay" onClick={onClose} style={{ alignItems: 'center' }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: 'var(--surface)', border: '1px solid var(--border-mid)',
                 borderRadius: 16, width: '100%', maxWidth: 520, maxHeight: '92vh', overflow: 'auto' }}
      >
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-subtle)',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 18 }}>{title}</div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.08)', border: 'none',
                   borderRadius: 8, color: 'var(--text)', cursor: 'pointer', width: 32, height: 32,
                   display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>✕</button>
        </div>
        <div style={{ padding: 24 }}>
          {gameId === 'snake' && <SnakeGame />}
          {gameId === 'memory' && <MemoryGame />}
          {gameId === '2048' && <Game2048 />}
          {gameId === 'bua' && (
            <BuaGame
              mode="local"
              initialPlayers={localPlayers}
              onExit={onClose}
            />
          )}
          {/* {gameId === 'assauult' && <AssaultGame />}
          {gameId === 'baseball' && <Baseball />}
          {gameId === 'chess' && <Chess />}
          {gameId === 'football' && <Football />}
          {gameId === 'horseracing' && <HorseRacing />}
          {gameId === 'racing' && <RacingGame />} */}
        </div>
      </div>
    </div>
  );
}
