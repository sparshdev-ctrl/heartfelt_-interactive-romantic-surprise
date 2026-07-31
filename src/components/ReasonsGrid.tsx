import React, { useState } from 'react';
import { Heart, Sparkles, Smile, Star } from 'lucide-react';
import { REASONS_WHY } from '../data/romanticData';

export const ReasonsGrid: React.FC = () => {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="reasons" className="section-padding">
      <div className="container">
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Countless Reasons</span>
          </div>
          <h2 className="section-heading">30 Reasons Why I Love You</h2>
          <p className="section-subtitle">
            Out of a million reasons, here are 30 reasons why you have my entire heart. Hover or tap each card to reveal the secret!
          </p>
        </div>

        {/* 30 Flip Cards Grid */}
        <div className="grid-reasons">
          {REASONS_WHY.map((item) => {
            const isFlipped = !!flippedCards[item.id];
            return (
              <div
                key={item.id}
                className={`perspective-1000 flip-card-container ${isFlipped ? 'is-flipped' : ''}`}
                style={{ height: '210px', cursor: 'pointer' }}
                onClick={() => toggleFlip(item.id)}
              >
                <div className="flip-card-inner">
                  {/* FRONT SIDE */}
                  <div
                    className="flip-card-front glass-card"
                    style={{
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      background: 'var(--bg-glass-card)',
                      border: '1px solid var(--border-glass)'
                    }}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        background: 'rgba(255, 94, 138, 0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary)',
                        marginBottom: '12px'
                      }}
                    >
                      <Heart size={20} fill="currentColor" />
                    </div>

                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        color: 'var(--primary)',
                        marginBottom: '6px'
                      }}
                    >
                      Reason #{item.id}
                    </span>

                    <h3
                      style={{
                        fontSize: '1.05rem',
                        fontFamily: 'var(--font-serif)',
                        color: 'var(--text-main)',
                        lineHeight: '1.3'
                      }}
                    >
                      {item.title}
                    </h3>

                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        marginTop: '12px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <span>Tap to flip</span> 💖
                    </span>
                  </div>

                  {/* BACK SIDE */}
                  <div
                    className="flip-card-back glass-card"
                    style={{
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      background: 'linear-gradient(135deg, var(--primary) 0%, #D83B65 100%)',
                      color: '#FFFFFF',
                      border: 'none',
                      boxShadow: '0 8px 24px rgba(255, 94, 138, 0.3)'
                    }}
                  >
                    <Star size={18} color="var(--accent-gold)" style={{ marginBottom: '8px' }} />

                    <p
                      style={{
                        fontSize: '0.88rem',
                        lineHeight: '1.5',
                        fontWeight: 500
                      }}
                    >
                      "{item.reason}"
                    </p>

                    <span
                      style={{
                        fontSize: '0.72rem',
                        opacity: 0.85,
                        marginTop: '10px'
                      }}
                    >
                      ❤️ Forever Yours
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
