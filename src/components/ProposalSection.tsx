import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, CheckCircle2, Award } from 'lucide-react';

export const ProposalSection: React.FC = () => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isNoHovered, setIsNoHovered] = useState(false);
  const [proposalAccepted, setProposalAccepted] = useState(false);

  // Playful dodging algorithm for "No" button
  const handleNoHover = () => {
    setIsNoHovered(true);
    const randomX = (Math.random() - 0.5) * 280;
    const randomY = (Math.random() - 0.5) * 180;
    setNoButtonPos({ x: randomX, y: randomY });
  };

  const handleAcceptProposal = () => {
    setProposalAccepted(true);

    // Trigger explosive celebratory confetti stream
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF5E8A', '#D8B4FE', '#FFD700', '#FFFFFF']
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF5E8A', '#D8B4FE', '#FFD700', '#FFFFFF']
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <section id="proposal" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        {/* Proposal Glass Container */}
        <div
          className="glass-panel"
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            padding: '60px 32px',
            textAlign: 'center',
            position: 'relative',
            background: 'linear-gradient(135deg, var(--bg-glass-card) 0%, var(--bg-secondary) 100%)',
            border: '2px solid var(--border-glow)',
            boxShadow: '0 20px 60px rgba(255, 94, 138, 0.3)'
          }}
        >
          {/* Large Animated Beating Heart */}
          <div style={{ marginBottom: '32px', position: 'relative', display: 'inline-block' }}>
            <div
              style={{
                position: 'absolute',
                inset: '-20px',
                borderRadius: '50%',
                background: 'var(--primary-glow)',
                filter: 'blur(30px)',
                animation: 'pulseGlow 2s infinite ease-in-out'
              }}
            />
            <Heart
              size={96}
              color="var(--primary)"
              fill="var(--primary)"
              className="animate-heartbeat"
              style={{ position: 'relative', filter: 'drop-shadow(0 0 20px var(--primary-glow))' }}
            />
          </div>

          <div className="section-badge" style={{ marginBottom: '16px' }}>
            <Sparkles size={14} />
            <span>The Ultimate Question</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
              fontFamily: 'var(--font-serif)',
              fontWeight: 800,
              color: 'var(--text-main)',
              marginBottom: '20px',
              lineHeight: '1.25'
            }}
          >
            Will you continue making memories with me forever? ❤️
          </h2>

          <p
            style={{
              fontSize: '1.15rem',
              color: 'var(--text-muted)',
              maxWidth: '600px',
              margin: '0 auto 40px auto',
              lineHeight: '1.6'
            }}
          >
            Through every sunset, every smile, every quiet evening, and every grand adventure—I choose you today, tomorrow, and always.
          </p>

          {/* Action Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px',
              position: 'relative',
              minHeight: '80px'
            }}
          >
            {/* Yes Button */}
            <button
              onClick={handleAcceptProposal}
              className="btn-primary"
              style={{
                fontSize: '1.2rem',
                padding: '16px 36px',
                boxShadow: '0 8px 28px rgba(255, 94, 138, 0.4)'
              }}
            >
              ❤️ Yes!
            </button>

            {/* Of Course Button */}
            <button
              onClick={handleAcceptProposal}
              className="btn-primary"
              style={{
                fontSize: '1.2rem',
                padding: '16px 36px',
                background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)',
                boxShadow: '0 8px 28px rgba(216, 180, 254, 0.5)'
              }}
            >
              ❤️ Of Course!
            </button>

            {/* Playful Dodging No Button */}
            <button
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              onClick={handleNoHover}
              style={{
                padding: '12px 24px',
                fontSize: '0.95rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-pill)',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                position: isNoHovered ? 'relative' : 'static',
                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                transition: 'transform 0.22s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
            >
              No 💔
            </button>
          </div>
        </div>
      </div>

      {/* Acceptance Modal Overlay */}
      {proposalAccepted && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
        >
          <div
            className="glass-panel"
            style={{
              maxWidth: '600px',
              width: '100%',
              padding: '48px 32px',
              textAlign: 'center',
              background: 'var(--bg-glass-card)',
              border: '2px solid var(--primary)',
              boxShadow: '0 24px 60px rgba(255, 94, 138, 0.4)',
              animation: 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
          >
            <div
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'var(--primary)',
                color: '#FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto',
                boxShadow: '0 8px 24px var(--primary-glow)'
              }}
            >
              <CheckCircle2 size={40} />
            </div>

            <h3
              style={{
                fontSize: '2.4rem',
                fontFamily: 'var(--font-serif)',
                color: 'var(--text-main)',
                marginBottom: '12px'
              }}
            >
              Forever Starts Right Now! 💖
            </h3>

            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-muted)',
                lineHeight: '1.6',
                marginBottom: '32px'
              }}
            >
              You just made me the happiest person in the entire world! I promise to love, protect, and cherish you forever.
            </p>

            <button
              onClick={() => setProposalAccepted(false)}
              className="btn-primary"
              style={{ padding: '14px 32px', fontSize: '1rem' }}
            >
              ❤️ Celebrate Our Love ❤️
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulseGlow {
          0%, 100% { transform: scale(0.95); opacity: 0.4; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }
        @keyframes popIn {
          from { transform: scale(0.7); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};
