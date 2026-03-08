'use client';

import Link from 'next/link';
import { Upload } from 'lucide-react';

export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 var(--space-xl)',
      background: 'rgba(8, 8, 8, 0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--surface-elevated)',
      zIndex: 100,
    }}>
      <div style={{ flex: 1 }}>
        <Link href="/" style={{
          fontFamily: 'var(--font-display)',
          fontSize: '24px',
          fontStyle: 'italic',
          fontWeight: 700,
          letterSpacing: '-0.02em',
        }}>
          FLORAVIA
        </Link>
      </div>
      
      <div style={{
        display: 'flex',
        gap: 'var(--space-md)',
        fontFamily: 'var(--font-ui)',
        fontSize: '14px',
        fontWeight: 600,
      }}>
        <Link href="/catalog" className="interactive-element" style={{ transition: 'color 0.2s', ':hover': { color: 'var(--accent)' } }}>Explore</Link>
        <Link href="/checkout" className="interactive-element" style={{ transition: 'color 0.2s', ':hover': { color: 'var(--accent)' } }}>Buy</Link>
        <Link href="/archive" className="interactive-element" style={{ transition: 'color 0.2s', ':hover': { color: 'var(--accent)' } }}>Community</Link>
        <Link href="/about" className="interactive-element" style={{ transition: 'color 0.2s', ':hover': { color: 'var(--accent)' } }}>About</Link>
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
        <button className="interactive-element" style={{
          background: 'var(--accent)',
          color: 'var(--bg-primary)',
          fontFamily: 'var(--font-ui)',
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          padding: '12px 24px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'none',
          transition: 'all 0.3s ease',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.background = 'var(--bg-primary)';
          e.currentTarget.style.color = 'var(--accent)';
          e.currentTarget.style.boxShadow = 'inset 0 0 0 1px var(--accent)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.background = 'var(--accent)';
          e.currentTarget.style.color = 'var(--bg-primary)';
          e.currentTarget.style.boxShadow = 'none';
        }}
        >
          <Upload size={14} /> Upload Photo
        </button>
      </div>
    </nav>
  );
}
