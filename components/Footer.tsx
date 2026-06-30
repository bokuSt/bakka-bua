'use client';
import Link from 'next/link';
import Image from 'next/image';

const columns = [
  { title: 'theMarket', color: '#00d4a8', links: ['New Arrivals','Electronics','Clothing','Accessories','Home & Living','Sale'], path: '/theMarket' },
  { title: 'Gamer', color: '#9333ea', links: ['Arcade Games','Puzzle Games','Strategy','Word Games','Leaderboards','Tournaments'], path: '/gamer' },
  { title: 'LAMP', color: '#e53e3e', links: ['New Releases','Top Rated','Movies','TV Shows','Anime','Documentaries'], path: '/lamp' },
  { title: 'COMPANY', color: 'var(--text-dim)', links: ['About BAKKA','Careers','Press Kit','Investor Relations','Terms of Service','Privacy Policy'], path: './component/companySections' },
];

export function Footer() {
  return (
    <footer style={{ background: '#06060d', borderTop: '1px solid var(--border-subtle)', padding: '64px 24px 40px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48 }}>
          <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #00d4a8, #9333ea)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span >
              <Image
                        src="/icon/logobua.png"
                        alt="BakkaBua's logo"
                        width={129}
                        height={50}
                        priority
                      />
                      </span>
          </div>
          <div>
            <div className="bebas" style={{ fontSize: 26, color: '#fff', letterSpacing: '0.1em' }}>BAKKA</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', marginTop: -2 }}>ONE PLATFORM. ALL WORLDS.</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '32px 48px', marginBottom: 48 }}>
          {columns.map((col) => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color: col.color, marginBottom: 16, fontFamily: 'var(--font-syne), sans-serif' }}>
                {col.title}
              </div>
              {col.links.map((link) => (
                col.path ? (
                  <Link key={link} href={col.path} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 14, padding: '4px 0', transition: 'color 0.15s', fontFamily: 'var(--font-dm), sans-serif', textDecoration: 'none' }}>
                    {link}
                  </Link>
                ) : (
                  <button key={link} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'default', color: 'var(--text-muted)', fontSize: 14, padding: '4px 0', transition: 'color 0.15s', fontFamily: 'var(--font-dm), sans-serif' }}>
                    {link}
                  </button>
                )
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>© 2024 BAKKA Multiplatform. All rights reserved.</div>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Twitter','Instagram','Discord','GitHub'].map((s) => (
              <button key={s} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 13, fontFamily: 'var(--font-dm), sans-serif', transition: 'color 0.15s' }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
