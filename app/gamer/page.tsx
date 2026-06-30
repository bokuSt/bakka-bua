'use client';
import { useState } from 'react';
import { games } from '@/lib/data';
import { GameModal } from '@/components/GameModal';
import type { Game } from '@/lib/data';

export default function Gamer() {
  const [active, setActive] = useState<Game | null>(null);

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <div style={{ background: 'linear-gradient(180deg, rgba(147,51,234,0.08) 0%, var(--bg) 100%)', borderBottom: '1px solid var(--border-subtle)', padding: '56px 24px 50px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: -50, right: -50, width: 400, height: 400, background: 'radial-gradient(circle, rgba(147,51,234,0.12) 0%, transparent 70%)' }} />
          <div className="dot-grid" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
        </div>
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
          <div className="accent-line-play" style={{ marginBottom: 16 }} />
          <div style={{ fontSize: 11, fontWeight: 700, color: '#9333ea', letterSpacing: '0.16em', marginBottom: 8, fontFamily: 'var(--font-syne), sans-serif' }}>NEXPLAY — HTML5 GAMES PLATFORM</div>
          <h1 style={{ fontSize: 'cNEXSTREAM(34px, 6vw, 54px)', fontWeight: 800, lineHeight: 1.05, marginBottom: 12 }}>Play <span style={{ color: '#9333ea' }}>Anywhere.</span></h1>
          <p style={{ color: 'var(--text-dim)', fontSize: 16, maxWidth: 500, lineHeight: 1.65 }}>Browser-native HTML5 games. No downloads, no installs. Just click and play.</p>
          <div style={{ display: 'flex', gap: 24, marginTop: 28, flexWrap: 'wrap' }}>
            {([['3', 'Playable Now'], ['50+', 'Coming Soon'], ['∞', 'Free Forever']] as const).map(([n, t]) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 22, color: '#9333ea' }}>{n}</span>
                <span style={{ fontSize: 14, color: 'var(--text-dim)' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 24, fontFamily: 'var(--font-syne), sans-serif' }}>All Games</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 22 }}>
          {games.map((g) => (
            <div key={g.id} className="card-base" style={{ padding: 24, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, background: `radial-gradient(circle, ${g.color}15 0%, transparent 70%)`, pointerEvents: 'none' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `${g.color}15`, border: `1px solid ${g.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>{g.emoji}</div>
                {g.status === 'soon'
                  ? <span className="badge" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}>Coming Soon</span>
                  : <span className="badge badge-play">Live</span>}
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4, fontFamily: 'var(--font-syne), sans-serif' }}>{g.title}</div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                <span className="badge" style={{ background: `${g.color}15`, color: g.color, border: `1px solid ${g.color}25`, fontSize: 10 }}>{g.genre}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>⚡ {g.diff}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>👤 {g.players}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.65, marginBottom: 20 }}>{g.desc}</p>
              {g.status === 'play'
                ? <button className="btn btn-play" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setActive(g)}>▶ Play Now</button>
                : <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', cursor: 'not-allowed', opacity: 0.6 }}>🔔 Notify Me</button>}
            </div>
          ))}
        </div> 
      </div>

      {active && <GameModal gameId={active.id} title={active.title} onClose={() => setActive(null)} />}
    </div>
  );
}
