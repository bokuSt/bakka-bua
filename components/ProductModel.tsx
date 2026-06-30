'use client';
import { useState, useEffect } from 'react';
import type { Product } from '@/lib/data';
import { useApp } from '@/lib/AppContext';
import Image from 'next/image';

const Stars = ({ rating }: { rating: number }) => (
  <span style={{ color: '#f59e0b', fontSize: 13 }}>
    {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
  </span>
);

export function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { addToCart } = useApp();
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes?.[0] ?? '');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: 'var(--surface)', border: '1px solid var(--border-mid)', borderRadius: 16, width: '100%', maxWidth: 860, maxHeight: '90vh', overflow: 'auto', display: 'flex', flexWrap: 'wrap', position: 'relative' }}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, zIndex: 10, background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', color: '#fff', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        <div style={{ flex: '1 1 300px', minHeight: 300, background: '#141422', position: 'relative', overflow: 'hidden' }}>
          <Image src={product.image} alt={product.name} style={{ width: '100%', height: '100%', minHeight: 300, objectFit: 'cover', display: 'block' }} />
          {product.badge && (
            <div style={{ position: 'absolute', top: 16, left: 16 }}>
              <span className={`badge ${product.badge === 'Sale' ? 'badge-sale' : 'badge-shop'}`}>{product.badge}</span>
            </div>
          )}
        </div>
        <div style={{ flex: '1 1 300px', padding: 32, display: 'flex', flexDirection: 'column', gap: 0 }}>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>{product.category}</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.2, marginBottom: 12 }}>{product.name}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Stars rating={product.rating} />
            <span style={{ fontSize: 13, color: 'var(--text-dim)' }}>{product.rating} · {product.reviews.toLocaleString()} reviews</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 18 }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: '#00d4a8' }}>${product.price}</span>
            {product.originalPrice && (
              <>
                <span style={{ fontSize: 16, color: 'var(--text-muted)', textDecoration: 'line-through' }}>${product.originalPrice}</span>
                <span className="badge badge-sale">-{Math.round((1 - product.price / product.originalPrice) * 100)}%</span>
              </>
            )}
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.75, marginBottom: 22 }}>{product.desc}</p>
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>Color</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {product.colors.map((c) => (
                <div key={c} className={`color-swatch ${color === c ? 'active' : ''}`} style={{ background: c }} onClick={() => setColor(c)} />
              ))}
            </div>
          </div>
          {product.sizes && (
            <div style={{ marginBottom: 22 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>Size</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.sizes.map((s) => (
                  <button key={s} className={`size-btn ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}
          <button className="btn btn-shop" style={{ width: '100%', justifyContent: 'center', padding: '13px 20px', fontSize: 15, marginTop: 'auto' }} onClick={() => { addToCart(product, color, size || undefined); onClose(); }}>
            🛒 Add to Cart — ${product.price}
          </button>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 10 }}>Free shipping · 30-day returns · 2-year warranty</div>
        </div>
      </div>
    </div>
  );
}
