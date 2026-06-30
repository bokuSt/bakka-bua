'use client';
import Link from 'next/link';
import { products, games, contents } from '@/lib/data';
import Image from 'next/image';

const homeGames = games.slice(0, 3);

export default function HomePage() {
  return (
    <div style={{ background: 'var(--bg)' }}>
      {/* Hero */}
      <section style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '15%', left: '10%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,212,168,0.12) 0%, transparent 70%)', animation: 'orb1 12s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', top: '20%', right: '10%', width: 450, height: 450, background: 'radial-gradient(circle, rgba(147,51,234,0.12) 0%, transparent 70%)', animation: 'orb2 15s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', bottom: '10%', left: '30%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(229,62,62,0.08) 0%, transparent 70%)', animation: 'orb3 10s ease-in-out infinite' }} />
          <div className="dot-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
        </div>
        <div style={{ position: 'relative', textAlign: 'center', maxWidth: 900 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', color: 'var(--text-muted)', marginBottom: 24, textTransform: 'uppercase', fontFamily: 'var(--font-syne), sans-serif' }}>Three Platforms. One Destination.</div>
          <h1 className="bebas" style={{ fontSize: 'cNEXSTREAM(80px, 15vw, 180px)', lineHeight: 0.9, letterSpacing: '0.05em', background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.6) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 24 }}>BAKKA</h1>
          <p style={{ fontSize: 18, color: 'var(--text-dim)', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.65 }}>Shop the future, play without limits, and watch what matters — all from one seamlessly connected platform.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/theMarket" className="btn btn-shop">🛍 Explore theMARKET </Link>
            <Link href="/gamer" className="btn btn-play">🎮 Play on GAMER</Link>
            <Link href="/lamp" className="btn btn-stream" title='Lencho Animation Media Platform'>▶ Watch LAMP</Link>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 72, flexWrap: 'wrap', justifyContent: 'center', position: 'relative' }}>
          {[{ label: 'Products', value: '10K+', color: '#00d4a8', desc: 'theMarket catalog' }, { label: 'Games', value: '50+', color: '#9333ea', desc: 'Browser playable' }, { label: 'Titles', value: '500+', color: '#e53e3e', desc: 'Stream ready' }].map((s) => (
            <div key={s.label} style={{ background: 'var(--card)', border: `1px solid ${s.color}25`, borderRadius: 12, padding: '20px 28px', textAlign: 'center', minWidth: 140 }}>
              <div style={{ fontSize: 32, fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>{s.label}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* theMarket preview */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg, var(--bg) 0%, rgba(0,212,168,0.03) 50%, var(--bg) 100%)', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="accent-line-shop" style={{ marginBottom: 14 }} />
              <div style={{ fontSize: 11, fontWeight: 700, color: '#00d4a8', letterSpacing: '0.15em', marginBottom: 8, fontFamily: 'var(--font-syne), sans-serif' }}>theMarket — E-COMMERCE</div>
              <h2 style={{ fontSize: 'cNEXSTREAM(32px, 5vw, 48px)', fontWeight: 800, lineHeight: 1.1 }}>Shop the<br /><span style={{ color: '#00d4a8' }}>future.</span></h2>
              <p style={{ fontSize: 16, color: 'var(--text-dim)', marginTop: 12, maxWidth: 420, lineHeight: 1.6 }}>From cutting-edge electronics to premium fashion, discover products that define your lifestyle.</p>
            </div>
            <Link href="/theMarket" className="btn btn-ghost-shop">Browse All Products →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {products.slice(0, 3).map((p) => (
              <Link key={p.id} href="/theMarket" className="card-base" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <Image src={p.image} alt={p.name} width={100} height={200} style={{ objectFit: 'cover', display: 'block', transition: 'transform 0.4s' }} />
                  {p.badge && <div style={{ position: 'absolute', top: 12, left: 12 }}><span className="badge badge-shop">{p.badge}</span></div>}
                </div>
                <div style={{ padding: 18 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6, color: 'var(--text)' }}>{p.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 18, fontWeight: 700, color: '#00d4a8' }}>${p.price}</span>
                    <span className="stars">{'★'.repeat(Math.round(p.rating))}{'☆'.repeat(5 - Math.round(p.rating))}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gamer preview */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(180deg, var(--bg) 0%, rgba(147,51,234,0.04) 50%, var(--bg) 100%)', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="accent-line-play" style={{ marginBottom: 14 }} />
              <div style={{ fontSize: 11, fontWeight: 700, color: '#9333ea', letterSpacing: '0.15em', marginBottom: 8, fontFamily: 'var(--font-syne), sans-serif' }}>GAMER — HTML5 GAMES</div>
              <h2 style={{ fontSize: 'cNEXSTREAM(32px, 5vw, 48px)', fontWeight: 800, lineHeight: 1.1 }}>Play without<br /><span style={{ color: '#9333ea' }}>limits.</span></h2>
              <p style={{ fontSize: 16, color: 'var(--text-dim)', marginTop: 12, maxWidth: 420, lineHeight: 1.6 }}>Immersive browser games that need no downloads. Challenge yourself and climb the leaderboards.</p>
            </div>
            <Link href="/gamer" className="btn btn-ghost-play">View All Games →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {homeGames.map((g) => (
              <Link key={g.id} href="/gamer" className="card-base" style={{ cursor: 'pointer', padding: 24, textDecoration: 'none' }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `${g.color}20`, border: `1px solid ${g.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 16 }}>{g.emoji}</div>
                <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4, color: 'var(--text)' }}>{g.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>{g.genre}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: g.color, fontSize: 13, fontWeight: 600 }}><span>▶</span>{g.status === 'play' ? 'Play Now' : 'Coming Soon'}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LAMP preview */}
      <section style={{ padding: '80px 24px 100px', background: 'linear-gradient(180deg, var(--bg) 0%, rgba(229,62,62,0.04) 50%, var(--bg) 100%)', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="accent-line-stream" style={{ marginBottom: 14 }} />
              <div style={{ fontSize: 11, fontWeight: 700, color: '#e53e3e', letterSpacing: '0.15em', marginBottom: 8, fontFamily: 'var(--font-syne), sans-serif' }} title='Lencho Animation Media Platform'>LAMP — ENTERTAINMENT</div>
              <h2 style={{ fontSize: 'cNEXSTREAM(32px, 5vw, 48px)', fontWeight: 800, lineHeight: 1.1 }}>Watch what<br /><span style={{ color: '#e53e3e' }}>matters.</span></h2>
              <p style={{ fontSize: 16, color: 'var(--text-dim)', marginTop: 12, maxWidth: 420, lineHeight: 1.6 }}>Movies, shows, and exclusive content curated for your taste. Stream in stunning quality.</p>
            </div>
            <Link href="/lamp" className="btn btn-ghost-stream">Explore Content →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {contents.slice(0, 3).map((c, i) => {
              const grads = ['#1a1535', '#151a28', '#1a1215'];
              const accents = ['#9333ea', '#3b82f6', '#e53e3e'];
              return (
                <Link key={c.id} href="/lamp" className="card-base" style={{ cursor: 'pointer', overflow: 'hidden', textDecoration: 'none' }}>
                  <div style={{ height: 160, background: `linear-gradient(135deg, ${grads[i]}, #0a0a12)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', border: `2px solid ${accents[i]}60`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: 20, color: accents[i] }}>▶</span></div>
                    <div style={{ position: 'absolute', top: 12, right: 12 }}><span className="badge badge-stream">{c.type}</span></div>
                  </div>
                  <div style={{ padding: 18 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4, color: 'var(--text)' }}>{c.title}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{c.year} · {c.genre}</span>
                      <span style={{ color: '#f59e0b', fontWeight: 700, fontSize: 14 }}>★ {c.rating}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
