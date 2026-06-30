'use client';
import { useState, useEffect } from 'react';
import { contents, featured } from '@/lib/data';
import { ContentCard } from '@/components/ContentCard';
import { WatchModal } from '@/components/WatchModel';
import type { Content } from '@/lib/data';

const types = ['All', 'Movie', 'TV Show', 'Anime'] as const;
type Filter = (typeof types)[number];

export default function Lamp() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [filter, setFilter] = useState<Filter>('All');
  const [active, setActive] = useState<Content | null>(null);

  useEffect(() => {
    const id = setInterval(() => setHeroIdx((i) => (i + 1) % featured.length), 6000);
    return () => clearInterval(id);
  }, []);

  const filtered = contents.filter((c) => filter === 'All' || c.type === filter);
  const hero = featured[heroIdx];

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{ position: 'relative', minHeight: 480, display: 'flex', alignItems: 'flex-end', overflow: 'hidden', background: hero.bgGrad, transition: 'background 0.8s ease' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 6px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 30% 60%, ${hero.accentColor}18 0%, transparent 60%)`, pointerEvents: 'none', transition: 'all 0.8s' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%', background: 'linear-gradient(transparent, rgba(3,3,8,0.98))', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', padding: '0 24px 48px', width: '100%' }}>
          <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ background: 'rgba(229,62,62,0.9)', color: '#fff', padding: '4px 10px', borderRadius: 5, fontSize: 11, fontWeight: 700, letterSpacing: '0.08em' }}>FEATURED</span>
            <span className={`badge ${hero.type === 'Movie' ? 'badge-stream' : hero.type === 'Anime' ? 'badge-play' : 'badge-shop'}`}>{hero.type}</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>{hero.year} · {hero.genre} · {hero.duration}</span>
          </div>
          <h2 style={{ fontSize: 'cNEXSTREAM(28px, 6vw, 56px)', fontWeight: 800, marginBottom: 14, lineHeight: 1.1, maxWidth: 600 }}>{hero.title}</h2>
          <div style={{ color: '#f59e0b', fontWeight: 700, fontSize: 16, marginBottom: 14 }}>★ {hero.rating} / 10</div>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 15, maxWidth: 520, lineHeight: 1.7, marginBottom: 24 }}>{hero.desc.slice(0, 140)}...</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn btn-stream" onClick={() => setActive(hero)}>▶ Watch Now</button>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 20, right: 24, display: 'flex', gap: 7 }}>
          {featured.map((_, i) => (
            <button key={i} onClick={() => setHeroIdx(i)} style={{ width: i === heroIdx ? 24 : 8, height: 8, borderRadius: 4, background: i === heroIdx ? hero.accentColor : 'rgba(255,255,255,0.25)', border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0 }} />
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{ background: 'rgba(9,9,15,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border-subtle)', padding: '14px 24px', position: 'sticky', top: 64, zIndex: 200 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          {types.map((t) => (
            <button key={t} onClick={() => setFilter(t)} style={{ padding: '7px 18px', borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'var(--font-dm), sans-serif', background: filter === t ? '#e53e3e' : 'transparent', color: filter === t ? '#fff' : 'var(--text-dim)', border: `1px solid ${filter === t ? '#e53e3e' : 'var(--border-mid)'}` }}>
              {t === 'All' ? 'All Content' : t === 'Movie' ? '🎬 Movies' : t === 'TV Show' ? '📺 TV Shows' : '⚡ Anime'}
            </button>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--text-muted)' }}>{filtered.length} title{filtered.length === 1 ? '' : 's'}</span>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 22 }}>
          {filtered.map((c) => <ContentCard key={c.id} item={c} onClick={() => setActive(c)} />)}
        </div>
      </div>

      {active && <WatchModal content={active} onClose={() => setActive(null)} />}
    </div>
  );
}
