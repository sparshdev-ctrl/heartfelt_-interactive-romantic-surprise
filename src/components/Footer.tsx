import React from 'react';
import { Heart, ArrowUp, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-glass)',
        padding: '60px 0 40px 0',
        position: 'relative',
        textAlign: 'center'
      }}
    >
      <div className="container">
        {/* Back to top button */}
        <div style={{ marginBottom: '32px' }}>
          <button
            onClick={scrollToTop}
            className="btn-secondary"
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              padding: 0,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)'
            }}
            title="Back to Top"
          >
            <ArrowUp size={20} color="var(--primary)" />
          </button>
        </div>

        {/* Heart icon */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
          <Sparkles size={18} color="var(--accent-gold)" />
          <Heart size={24} color="var(--primary)" fill="var(--primary)" className="animate-heartbeat" />
          <Sparkles size={18} color="var(--accent-gold)" />
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.6rem',
            color: 'var(--text-main)',
            marginBottom: '8px'
          }}
        >
          Happy Girlfriend's Day, My Love
        </h3>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '500px', margin: '0 auto 24px auto' }}>
          Designed and crafted with infinite love & affection. Every second spent with you is my greatest gift.
        </p>

        <div style={{ fontSize: '0.82rem', color: 'var(--text-light)', borderTop: '1px solid var(--border-glass)', paddingTop: '20px' }}>
          © {new Date().getFullYear()} Our Forever Story. Made with ❤️ for my one and only.
        </div>
      </div>
    </footer>
  );
};
