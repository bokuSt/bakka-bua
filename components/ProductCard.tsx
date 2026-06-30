'use client';
import Image from 'next/image';
import type { Product } from '@/lib/data';
import { useApp } from '@/lib/AppContext';

const Stars = ({ rating }: { rating: number }) => (
  <span className="stars">
    {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
  </span>
);

export function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
  const { addToCart } = useApp();
  return (
    <div className="card-base" style={{ cursor: 'pointer' }}>
      <div onClick={onClick} style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px 12px 0 0' }}>
        <div style={{ height: 220, background: '#141422', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <Image
            src={product.image} alt={product.name} width= {320} height= {100}
            style={{  objectFit: 'cover', transition: 'transform 0.4s', display: 'block' }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          />
        </div>
        {product.badge && (
          <div style={{ position: 'absolute', top: 12, left: 12 }}>
            <span className={`badge ${product.badge === 'Sale' ? 'badge-sale' : product.badge === 'Premium' ? 'badge-gold' : 'badge-shop'}`}>
              {product.badge}
            </span>
          </div>
        )}
        {product.originalPrice && (
          <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
            <span style={{ background: 'rgba(229,62,62,0.9)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 4 }}>
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          </div>
        )}
      </div>
      <div style={{ padding: '14px 16px 16px' }}>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 5, fontWeight: 600 }}>
          {product.category}
        </div>
        <div onClick={onClick} style={{ fontSize: 15, fontWeight: 600, marginBottom: 7, lineHeight: 1.3, color: 'var(--text)' }}>
          {product.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({product.reviews.toLocaleString()})</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 7 }}>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#00d4a8' }}>${product.price}</span>
            {product.originalPrice && <span style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'line-through' }}>${product.originalPrice}</span>}
          </div>
          <button
            className="btn btn-shop"
            style={{ padding: '7px 13px', fontSize: 12 }}
            onClick={(e) => { e.stopPropagation(); addToCart(product, product.colors[0], product.sizes?.[0]); }}
          >
            + Cart
          </button>
        </div>
      </div>
    </div>
  );
}
