import React from 'react';
import { Plane, Home, Gem, Mountain, Infinity as InfinityIcon, Sparkles } from 'lucide-react';
import { FUTURE_DREAMS } from '../data/romanticData';

export const FutureDreams: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Plane': return <Plane size={20} />;
      case 'Home': return <Home size={20} />;
      case 'Ring': return <Gem size={20} />;
      case 'Mountain': return <Mountain size={20} />;
      default: return <InfinityIcon size={20} />;
    }
  };

  return (
    <section id="future-dreams" className="section-padding">
      <div className="container">
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Our Next Chapters</span>
          </div>
          <h2 className="section-heading">Future Dreams Together</h2>
          <p className="section-subtitle">
            The best chapters of our story are still waiting to be written. Here is what I cannot wait to build with you.
          </p>
        </div>

        {/* Dream Cards Grid */}
        <div className="grid-autofill-300">
          {FUTURE_DREAMS.map((dream) => (
            <div
              key={dream.id}
              className="glass-card"
              style={{
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Image Banner */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '200px',
                  background: 'var(--bg-secondary)',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={dream.imageUrl}
                  alt={dream.title}
                  referrerPolicy="no-referrer"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform var(--transition-slow)'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />

                {/* Target Year Tag */}
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    padding: '4px 14px',
                    borderRadius: 'var(--radius-pill)',
                    background: 'var(--primary)',
                    color: '#FFF',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    boxShadow: '0 4px 12px rgba(255, 94, 138, 0.4)'
                  }}
                >
                  {dream.targetYear}
                </span>

                {/* Floating Icon Circle */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(0, 0, 0, 0.65)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {getIcon(dream.icon)}
                </div>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  flexGrow: 1
                }}
              >
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontFamily: 'var(--font-serif)',
                    color: 'var(--text-main)',
                    marginBottom: '4px'
                  }}
                >
                  {dream.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: 'var(--primary)',
                    marginBottom: '12px'
                  }}
                >
                  {dream.subtitle}
                </p>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    lineHeight: '1.6'
                  }}
                >
                  {dream.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
