'use client';
import type { Content } from '@/lib/data';
import { useApp } from '@/lib/AppContext';

export function ContentCard({ item, onClick }: { item: Content; onClick: () => void }) {
  const { watchlist } = useApp();
  const isWatchlisted = watchlist.includes(item.id);
  return (
    <div className="card-base" style={{ cursor: 'pointer', overflow: 'hidden' }} onClick={onClick}>
      <div style={{ height: 160, background: item.bgGrad, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 6px)', pointerEvents: 'none' }} />
        <div
          style={{ width: 46, height: 46, borderRadius: '50%', background: `${item.accentColor}22`, border: `2px solid ${item.accentColor}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, transition: 'all 0.2s' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = `${item.accentColor}40`; e.currentTarget.style.transform = 'scale(1.1)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = `${item.accentColor}22`; e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <span style={{ color: item.accentColor, fontSize: 18, marginLeft: 3 }}>▶</span>
        </div>
        <div style={{ position: 'absolute', top: 10, left: 10 }}>
          <span className={`badge ${item.type === 'Movie' ? 'badge-stream' : item.type === 'Anime' ? 'badge-play' : 'badge-shop'}`} style={{ fontSize: 10 }}>{item.type}</span>
        </div>
        {isWatchlisted && <div style={{ position: 'absolute', top: 10, right: 10, width: 24, height: 24, background: 'rgba(0,212,168,0.2)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>📌</div>}
        <div style={{ position: 'absolute', bottom: 10, right: 10, background: 'rgba(0,0,0,0.7)', borderRadius: 5, padding: '3px 8px', fontSize: 12, fontWeight: 700, color: '#f59e0b' }}>★ {item.rating}</div>
      </div>
      <div style={{ padding: '14px 16px' }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 5, lineHeight: 1.3 }}>{item.title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.year} · {item.genre}</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.duration}</span>
        </div>
      </div>
    </div>
  );
}
