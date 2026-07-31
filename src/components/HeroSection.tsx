import React, { useState, useEffect } from 'react';
import { Heart, Play, Pause, Gift, Sparkles, ChevronDown } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import heroBg from '../assets/images/couple_memory_hero_1785498315337.jpg';

interface HeroSectionProps {
  onOpenSurprise: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSurprise }) => {
  const [typedTitle, setTypedTitle] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const fullTitle = "Happy Girlfriend's Day ❤️";

  // Typing animation effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullTitle.length) {
        setTypedTitle(fullTitle.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 110);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const unsubscribe = audioEngine.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return () => unsubscribe();
  }, []);

  const handleToggleMusic = () => {
    audioEngine.togglePlay('s1', 'romantic');
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 'var(--nav-height)',
        overflow: 'hidden'
      }}
    >
      {/* Animated Background Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
          filter: 'blur(3px)',
          transform: 'scale(1.05)',
          zIndex: 0
        }}
      />

      {/* Radiant Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(255, 94, 138, 0.15) 0%, var(--bg-primary) 75%)',
          zIndex: 1
        }}
      />

      {/* Main Hero Card Container */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '820px',
          padding: '40px 24px'
        }}
      >
        {/* Top Floating Badge */}
        <div
          className="glass-panel"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            borderRadius: 'var(--radius-pill)',
            marginBottom: '28px',
            borderColor: 'var(--border-glow)',
            boxShadow: '0 0 20px var(--primary-glow)'
          }}
        >
          <Sparkles size={16} color="var(--primary)" />
          <span
            style={{
              fontSize: '0.9rem',
              fontWeight: 600,
              color: 'var(--primary)',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            Special Edition For My Love
          </span>
          <Sparkles size={16} color="var(--primary)" />
        </div>

        {/* Typed Main Title */}
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.2rem)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 800,
            marginBottom: '20px',
            lineHeight: '1.15',
            minHeight: '1.2em',
            background: 'linear-gradient(135deg, var(--text-main) 20%, var(--primary) 70%, var(--accent-gold) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 2px 10px rgba(255, 94, 138, 0.2))'
          }}
        >
          {typedTitle}
          <span
            style={{
              display: 'inline-block',
              width: '3px',
              height: '1em',
              backgroundColor: 'var(--primary)',
              marginLeft: '4px',
              verticalAlign: 'middle',
              animation: 'blink 0.8s infinite'
            }}
          />
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            color: 'var(--text-muted)',
            marginBottom: '40px',
            lineHeight: '1.6'
          }}
        >
          "Every moment with you is my favorite memory."
        </p>

        {/* Call-to-action buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            marginBottom: '48px'
          }}
        >
          <button onClick={onOpenSurprise} className="btn-primary" style={{ fontSize: '1.1rem', padding: '16px 36px' }}>
            <Gift size={22} />
            <span>Open Your Surprise</span>
          </button>

          <button
            onClick={handleToggleMusic}
            className="btn-secondary"
            style={{
              padding: '16px 28px',
              fontSize: '1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            {isPlaying ? <Pause size={20} color="var(--primary)" /> : <Play size={20} color="var(--primary)" />}
            <span>{isPlaying ? 'Pause Song ♪' : 'Play Romantic Music ♪'}</span>
          </button>
        </div>

        {/* Floating Heart Icon Animation */}
        <div style={{ display: 'inline-block', position: 'relative' }}>
          <Heart size={36} color="var(--primary)" fill="var(--primary)" className="animate-heartbeat" />
        </div>

        {/* Scroll down arrow */}
        <div style={{ marginTop: '32px' }}>
          <a
            href="#love-counter"
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 500,
              gap: '6px'
            }}
          >
            <span>Scroll To Begin Our Story</span>
            <ChevronDown size={20} style={{ animation: 'bounce 1.5s infinite' }} />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
};
