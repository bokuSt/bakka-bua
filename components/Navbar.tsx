'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/lib/AppContext';
import Image from 'next/image';

const platforms = [
  { id: 'shop', label: 'theMARKET', color: '#00d4a8', emoji: '🛍', path: '/theMarket ' },
  { id: 'games', label: 'GAMER', color: '#9333ea', emoji: '🎮', path: '/gamer' },
  { id: 'entertainment', label: 'LAMP', color: '#e53e3e', emoji: '▶', path: '/lamp' },
] as const;

export function Navbar() {
  const { cartCount } = useApp();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="navbar">
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 'auto', textDecoration: 'none' }}>
        <div style={{ background: 'linear-gradient(135deg, #00d4a8, #9333ea)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Image src="/logobua.png" alt="Logo" width={90} height={68} />
        </div>
      </Link>

      <div style={{ display: 'flex', gap: 4 }} className="desktop-nav">
        {platforms.map((p) => (
          <Link
            key={p.id}
            href={p.path}
            style={{
              background: isActive(p.path) ? `${p.color}15` : 'transparent',
              border: isActive(p.path) ? `1px solid ${p.color}40` : '1px solid transparent',
              color: isActive(p.path) ? p.color : 'var(--text-dim)',
              borderRadius: 8, padding: '7px 16px', fontSize: 13, fontWeight: 700,
              fontFamily: 'var(--font-syne), sans-serif', letterSpacing: '0.06em',
              transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
              textDecoration: 'none',
            }}
          >
            <span>{p.emoji}</span>{p.label}
          </Link>
        ))}
      </div>

      <Link
        href="/theMarket/cart"
        style={{
          border: '1px solid var(--border-mid)', borderRadius: 8, color: 'var(--text)',
          padding: '7px 14px', fontSize: 14, marginLeft: 12, display: 'flex',
          alignItems: 'center', gap: 8, transition: 'all 0.2s',
          fontFamily: 'var(--font-dm), sans-serif', fontWeight: 500,
          position: 'relative', textDecoration: 'none',
        }}
      >
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        Cart
        {cartCount > 0 && (
          <span style={{ background: '#00d4a8', color: '#000', borderRadius: '50%', width: 18, height: 18, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'absolute', top: -6, right: -6 }}>
            {cartCount > 9 ? '9+' : cartCount}
          </span>
        )}
      </Link>

      <button
        onClick={() => setMobileOpen((v) => !v)}
        className="mobile-menu-btn"
        style={{ background: 'none', border: '1px solid var(--border-mid)', borderRadius: 8, color: 'var(--text)', cursor: 'pointer', padding: '7px 10px', marginLeft: 8, display: 'none' }}
        aria-label="Menu"
      >
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>

      {mobileOpen && (
        <div style={{ position: 'absolute', top: 64, left: 0, right: 0, background: 'var(--surface)', borderBottom: '1px solid var(--border-mid)', padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {platforms.map((p) => (
            <Link
              key={p.id}
              href={p.path}
              onClick={() => setMobileOpen(false)}
              style={{
                background: isActive(p.path) ? `${p.color}15` : 'transparent',
                border: `1px solid ${isActive(p.path) ? p.color + '40' : 'transparent'}`,
                color: isActive(p.path) ? p.color : 'var(--text)',
                borderRadius: 8, padding: '12px 16px', fontSize: 15, fontWeight: 700,
                fontFamily: 'var(--font-syne), sans-serif', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none',
              }}
            >
              <span>{p.emoji}</span> {p.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
