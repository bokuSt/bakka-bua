'use client';
import { useState, useEffect } from 'react';
import type { Content } from '@/lib/data';
import { useApp } from '@/lib/AppContext';

export function WatchModal({ content, onClose }: { content: Content; onClose: () => void }) {
  const { toggleWatchlist, watchlist } = useApp();
  const [playing, setPlaying] = useState(false);
  const isInList = watchlist.includes(content.id);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'var(--surface)', border: '1px solid var(--border-mid)', borderRadius: 16, width: '100%', maxWidth: 780, maxHeight: '92vh', overflow: 'auto' }}>
        <div style={{ position: 'relative', background: '#000', borderRadius: '16px 16px 0 0', overflow: 'hidden', aspectRatio: '16/9', cursor: 'pointer' }} onClick={() => setPlaying((p) => !p)}>
          <div style={{ position: 'absolute', inset: 0, background: content.bgGrad }} />
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)', pointerEvents: 'none' }} />
          {playing ? (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              <div style={{ width: 48, height: 48, border: `3px solid ${content.accentColor}`, borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Streaming in Demo Mode</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>Full playback available in production</div>
            </div>
          ) : (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', border: `3px solid ${content.accentColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, background: `${content.accentColor}20`, backdropFilter: 'blur(4px)' }}>
                <span style={{ color: content.accentColor, fontSize: 28, marginLeft: 4 }}>▶</span>
              </div>
              <div style={{ color: '#fff', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 'cNEXSTREAM(20px, 4vw, 32px)', textAlign: 'center', padding: '0 20px', textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}>{content.title}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, marginTop: 8 }}>{content.duration} · {content.genre}</div>
            </div>
          )}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 16px 12px', background: 'linear-gradient(transparent, rgba(0,0,0,0.85))' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>0:00</span>
              <div style={{ flex: 1, height: 3, background: 'rgba(255,255,255,0.2)', borderRadius: 2, position: 'relative' }}>
                <div style={{ width: playing ? '15%' : '0%', height: '100%', background: content.accentColor, borderRadius: 2, transition: 'width 2s linear' }} />
              </div>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{content.duration}</span>
              <button onClick={(e) => { e.stopPropagation(); onClose(); }} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: 18, padding: '0 4px' }}>✕</button>
            </div>
          </div>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
            <div>
              <h2 style={{ fontWeight: 800, fontSize: 24, marginBottom: 8 }}>{content.title}</h2>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: 15 }}>★ {content.rating}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{content.year}</span>
                <span className={`badge ${content.type === 'Movie' ? 'badge-stream' : content.type === 'Anime' ? 'badge-play' : 'badge-shop'}`}>{content.type}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{content.duration}</span>
                <span style={{ background: `${content.accentColor}18`, color: content.accentColor, border: `1px solid ${content.accentColor}30`, padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{content.genre}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => toggleWatchlist(content.id)}
                style={{ padding: '9px 16px', borderRadius: 8, border: `1px solid ${isInList ? 'rgba(0,212,168,0.4)' : 'var(--border-mid)'}`, background: isInList ? 'rgba(0,212,168,0.1)' : 'transparent', color: isInList ? '#00d4a8' : 'var(--text)', cursor: 'pointer', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-dm), sans-serif' }}
              >
                {isInList ? '✓ Watchlisted' : '+ Watchlist'}
              </button>
              <button className="btn btn-stream" style={{ padding: '9px 18px' }} onClick={() => setPlaying(true)}>▶ Watch Now</button>
            </div>
          </div>
          <p style={{ fontSize: 15, color: 'var(--text-dim)', lineHeight: 1.75 }}>{content.desc}</p>
        </div>
      </div>
    </div>
  );
}
