import React, { useState, useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { ROMANTIC_QUOTES } from '../data/romanticData';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Select a random romantic quote
    const randomQuote = Math.floor(Math.random() * ROMANTIC_QUOTES.length);
    setQuoteIdx(randomQuote);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsFadingOut(true);
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'radial-gradient(circle at center, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px',
        opacity: isFadingOut ? 0 : 1,
        transition: 'opacity 0.8s ease-in-out',
        pointerEvents: isFadingOut ? 'none' : 'auto'
      }}
    >
      {/* Animated Heart Loader */}
      <div style={{ position: 'relative', marginBottom: '36px' }}>
        <div
          style={{
            position: 'absolute',
            inset: '-16px',
            borderRadius: '50%',
            background: 'var(--primary-glow)',
            filter: 'blur(20px)',
            animation: 'pulse 1.8s infinite ease-in-out'
          }}
        />
        <Heart
          size={72}
          color="var(--primary)"
          fill="var(--primary)"
          className="animate-heartbeat"
          style={{ position: 'relative', filter: 'drop-shadow(0 0 16px var(--primary-glow))' }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--primary)',
          fontSize: '0.9rem',
          fontWeight: 600,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          marginBottom: '16px'
        }}
      >
        <Sparkles size={16} />
        <span>Preparing Your Romantic Surprise</span>
        <Sparkles size={16} />
      </div>

      {/* Quote Display */}
      <p
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: '1.15rem',
          textAlign: 'center',
          color: 'var(--text-main)',
          maxWidth: '540px',
          lineHeight: '1.6',
          marginBottom: '36px',
          minHeight: '60px'
        }}
      >
        "{ROMANTIC_QUOTES[quoteIdx]}"
      </p>

      {/* Progress Bar Container */}
      <div
        style={{
          width: '100%',
          maxWidth: '280px',
          height: '6px',
          background: 'rgba(255, 94, 138, 0.15)',
          borderRadius: '10px',
          overflow: 'hidden',
          marginBottom: '12px'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
            borderRadius: '10px',
            transition: 'width 0.1s linear'
          }}
        />
      </div>

      <span
        style={{
          fontSize: '0.85rem',
          fontWeight: 600,
          color: 'var(--text-muted)'
        }}
      >
        {progress}%
      </span>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.25); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};
