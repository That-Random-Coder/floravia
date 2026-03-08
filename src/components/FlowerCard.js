'use client';

import Link from 'next/link';

export default function FlowerCard({ flower }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden',
      transition: 'all var(--duration-fast) var(--ease-smooth)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      cursor: 'pointer',
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.borderColor = 'rgba(200,240,77,0.4)';
      e.currentTarget.style.boxShadow = 'var(--glow-hover)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.borderColor = 'var(--border)';
      e.currentTarget.style.boxShadow = 'none';
    }}
    >
      <Link href={`/flower/${flower.id}`} className="interactive-element" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        
        {/* Image Section (65%) */}
        <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
          <img 
            src={flower.images[0]} 
            alt={flower.commonName} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            loading="lazy"
          />
          <div style={{
            position: 'absolute',
            top: 'var(--space-sm)',
            right: 'var(--space-sm)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            padding: '4px 8px',
            borderRadius: 'var(--radius-tag)',
            fontFamily: 'var(--font-ui)',
            fontSize: '10px',
            fontWeight: 700,
            textTransform: 'uppercase',
            color: 'var(--text-primary)',
            letterSpacing: '0.12em',
          }}>
            {flower.family}
          </div>
        </div>

        {/* Info Section */}
        <div style={{ padding: 'var(--space-md)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '24px',
              fontWeight: 600,
              marginBottom: '4px',
              color: 'var(--text-primary)',
            }}>
              {flower.commonName}
            </h3>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--text-muted)',
              marginBottom: 'var(--space-md)'
            }}>
              {flower.latinName}
            </p>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '11px', color: 'var(--text-secondary)' }}>From</span>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                color: 'var(--accent)'
              }}>
                ${flower.price.toFixed(2)}
              </div>
            </div>
            <span style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '12px',
              color: 'var(--text-secondary)',
            }}>
              View Details &rarr;
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
