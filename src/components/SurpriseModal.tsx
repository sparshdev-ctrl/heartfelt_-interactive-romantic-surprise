import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Gift, X, Sparkles, Heart, Copy, Check, Coffee, IceCream, HeartHandshake, Film, Crown } from 'lucide-react';
import { SURPRISE_COUPONS } from '../data/romanticData';

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SurpriseModal: React.FC<SurpriseModalProps> = ({ isOpen, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copiedCouponId, setCopiedCouponId] = React.useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Trigger Canvas Confetti burst
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#FF5E8A', '#D8B4FE', '#FFD1DC', '#E5A93C', '#FFFFFF']
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    // Canvas Fireworks Simulation
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animId: number;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; color: string; alpha: number }> = [];

    // Create 80 firework particles
    const colors = ['#FF5E8A', '#D8B4FE', '#FFD1DC', '#FFD700', '#FF8BAE'];
    for (let i = 0; i < 90; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1
      });
    }

    function renderFireworks() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity
        p.alpha -= 0.015;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      });

      if (particles.some((p) => p.alpha > 0)) {
        animId = requestAnimationFrame(renderFireworks);
      }
    }

    renderFireworks();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isOpen]);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCouponId(id);
    setTimeout(() => setCopiedCouponId(null), 2000);
  };

  const getCouponIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee': return <Coffee size={20} />;
      case 'IceCream': return <IceCream size={20} />;
      case 'HeartHandshake': return <HeartHandshake size={20} />;
      case 'Sparkles': return <Sparkles size={20} />;
      case 'Crown': return <Crown size={20} />;
      default: return <Film size={20} />;
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        background: 'rgba(0, 0, 0, 0.82)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px'
      }}
      onClick={onClose}
    >
      {/* Fireworks overlay canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      {/* Main Surprise Dialog */}
      <div
        className="glass-panel"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '720px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '40px 32px',
          background: 'var(--bg-glass-card)',
          border: '2px solid var(--border-glow)',
          boxShadow: '0 24px 60px rgba(255, 94, 138, 0.35)',
          animation: 'modalPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-glass)',
            color: 'var(--text-main)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        {/* Header Badge */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary) 0%, #D83B65 100%)',
              color: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto',
              boxShadow: '0 8px 24px var(--primary-glow)'
            }}
          >
            <Gift size={32} />
          </div>

          <h3
            style={{
              fontSize: '2rem',
              fontFamily: 'var(--font-serif)',
              color: 'var(--text-main)',
              marginBottom: '8px'
            }}
          >
            Surprise! Happy Girlfriend's Day 🎉
          </h3>

          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '520px', margin: '0 auto' }}>
            To show my endless love for you, here are 6 VIP Love Coupons redeemable anytime in real life!
          </p>
        </div>

        {/* Coupons Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '18px',
            marginBottom: '28px'
          }}
        >
          {SURPRISE_COUPONS.map((coupon) => (
            <div
              key={coupon.id}
              className="glass-card"
              style={{
                padding: '20px',
                background: 'var(--bg-glass)',
                border: '1px dashed var(--primary)',
                borderRadius: 'var(--radius-md)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '8px',
                  color: 'var(--primary)'
                }}
              >
                {getCouponIcon(coupon.icon)}
                <h4 style={{ fontSize: '1.05rem', fontFamily: 'var(--font-serif)', color: 'var(--text-main)' }}>
                  {coupon.title}
                </h4>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '14px' }}>
                {coupon.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '10px',
                  borderTop: '1px solid var(--border-glass)'
                }}
              >
                <code style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700 }}>
                  {coupon.code}
                </code>

                <button
                  onClick={() => handleCopyCode(coupon.id, coupon.code)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: copiedCouponId === coupon.id ? 'var(--accent-gold)' : 'var(--primary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.8rem',
                    fontWeight: 600
                  }}
                >
                  {copiedCouponId === coupon.id ? (
                    <>
                      <Check size={14} /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Redeem
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Note */}
        <div style={{ textAlign: 'center', paddingTop: '16px', borderTop: '1px solid var(--border-glass)' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--primary)', fontSize: '1.15rem' }}>
            "You deserve all the love, happiness, and sweet surprises in the universe!" ❤️
          </p>
        </div>
      </div>

      <style>{`
        @keyframes modalPop {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};
