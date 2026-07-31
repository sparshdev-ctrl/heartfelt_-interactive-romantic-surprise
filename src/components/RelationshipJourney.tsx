import React, { useState } from 'react';
import { Compass, Sparkles, Heart, Award, Home, Crown, Star } from 'lucide-react';
import { RELATIONSHIP_MILESTONES } from '../data/romanticData';

export const RelationshipJourney: React.FC = () => {
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(RELATIONSHIP_MILESTONES[0].id);

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles size={20} />;
      case 'Heart': return <Heart size={20} />;
      case 'Compass': return <Compass size={20} />;
      case 'Award': return <Award size={20} />;
      case 'Home': return <Home size={20} />;
      case 'Crown': return <Crown size={20} />;
      default: return <Star size={20} />;
    }
  };

  return (
    <section id="journey" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-badge">
            <Compass size={14} />
            <span>Our Journey So Far</span>
          </div>
          <h2 className="section-heading">Relationship Milestones</h2>
          <p className="section-subtitle">
            From our very first coffee date to celebrating Girlfriend's Day today—every single step has been unforgettable.
          </p>
        </div>

        {/* Milestone Cards Timeline */}
        <div
          style={{
            maxWidth: '860px',
            margin: '0 auto',
            position: 'relative',
            paddingLeft: '24px'
          }}
        >
          {/* Vertical Connecting Guide Line */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              bottom: '20px',
              left: '36px',
              width: '3px',
              background: 'linear-gradient(180deg, var(--primary), var(--secondary), var(--accent-gold))',
              borderRadius: '2px',
              zIndex: 1
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {RELATIONSHIP_MILESTONES.map((milestone, idx) => {
              const isActive = activeMilestoneId === milestone.id;
              return (
                <div
                  key={milestone.id}
                  onClick={() => setActiveMilestoneId(milestone.id)}
                  style={{
                    position: 'relative',
                    paddingLeft: '48px',
                    cursor: 'pointer',
                    zIndex: 2
                  }}
                >
                  {/* Node Icon Circle */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '0',
                      top: '0',
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: isActive ? 'var(--primary)' : 'var(--bg-glass-card)',
                      color: isActive ? '#FFFFFF' : 'var(--primary)',
                      border: '3px solid',
                      borderColor: isActive ? '#FFFFFF' : 'var(--border-glass)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isActive ? '0 0 20px var(--primary-glow)' : '0 4px 12px rgba(0, 0, 0, 0.08)',
                      transition: 'all var(--transition-normal)'
                    }}
                  >
                    {getIconComponent(milestone.icon)}
                  </div>

                  {/* Card Content */}
                  <div
                    className="glass-card"
                    style={{
                      padding: '24px 28px',
                      borderRadius: 'var(--radius-md)',
                      background: isActive ? 'var(--bg-glass-card)' : 'var(--bg-glass)',
                      borderColor: isActive ? 'var(--border-glow)' : 'var(--border-glass)',
                      boxShadow: isActive ? 'var(--shadow-md), 0 0 20px var(--primary-glow)' : 'var(--shadow-sm)'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        marginBottom: '8px'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          color: 'var(--primary)'
                        }}
                      >
                        {milestone.date}
                      </span>

                      <span
                        style={{
                          padding: '4px 12px',
                          borderRadius: 'var(--radius-pill)',
                          background: 'rgba(255, 94, 138, 0.12)',
                          color: 'var(--primary)',
                          fontSize: '0.78rem',
                          fontWeight: 600
                        }}
                      >
                        {milestone.highlight}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: '1.35rem',
                        fontFamily: 'var(--font-serif)',
                        color: 'var(--text-main)',
                        marginBottom: '8px'
                      }}
                    >
                      {milestone.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.95rem',
                        color: 'var(--text-muted)',
                        lineHeight: '1.6'
                      }}
                    >
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
