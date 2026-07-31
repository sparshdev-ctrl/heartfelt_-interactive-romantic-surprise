import React, { useState, useEffect } from 'react';
import { Heart, Clock, Calendar, Edit2, Check, Sparkles } from 'lucide-react';
import { DEFAULT_START_DATE } from '../data/romanticData';

interface TimeDifference {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const LoveCounter: React.FC = () => {
  const [startDateStr, setStartDateStr] = useState<string>(() => {
    return localStorage.getItem('love_counter_start_date') || DEFAULT_START_DATE;
  });

  const [timeDiff, setTimeDiff] = useState<TimeDifference>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [isEditing, setIsEditing] = useState(false);
  const [inputDate, setInputDate] = useState(startDateStr.slice(0, 10));

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(startDateStr).getTime();
      const now = new Date().getTime();
      const diffMs = Math.max(0, now - start);

      const seconds = Math.floor((diffMs / 1000) % 60);
      const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
      const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);

      // Estimate total days
      const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const years = Math.floor(totalDays / 365);
      const remainingDaysAfterYears = totalDays % 365;
      const months = Math.floor(remainingDaysAfterYears / 30);
      const days = remainingDaysAfterYears % 30;

      setTimeDiff({ years, months, days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [startDateStr]);

  const handleSaveDate = () => {
    if (inputDate) {
      const formatted = `${inputDate}T00:00:00`;
      setStartDateStr(formatted);
      localStorage.setItem('love_counter_start_date', formatted);
      setIsEditing(false);
    }
  };

  const counterBlocks = [
    { label: 'Years', value: timeDiff.years },
    { label: 'Months', value: timeDiff.months },
    { label: 'Days', value: timeDiff.days },
    { label: 'Hours', value: timeDiff.hours },
    { label: 'Minutes', value: timeDiff.minutes },
    { label: 'Seconds', value: timeDiff.seconds }
  ];

  return (
    <section id="love-counter" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Title */}
        <div className="section-title-wrap">
          <div className="section-badge">
            <Clock size={14} />
            <span>Time Since We Started Our Journey</span>
          </div>
          <h2 className="section-heading">Our Love Counter</h2>
          <p className="section-subtitle">
            Every second spent loving you has been a priceless blessing. Here is how long we have been creating magic together.
          </p>
        </div>

        {/* Counter Display Card */}
        <div
          className="glass-panel"
          style={{
            padding: '40px 28px',
            textAlign: 'center',
            position: 'relative',
            maxWidth: '1000px',
            margin: '0 auto',
            boxShadow: '0 12px 36px rgba(255, 94, 138, 0.15)'
          }}
        >
          {/* Subtle Heart Background Icon */}
          <Heart
            size={180}
            color="var(--primary)"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              opacity: 0.04,
              pointerEvents: 'none'
            }}
          />

          {/* Time Units Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '20px',
              marginBottom: '32px'
            }}
          >
            {counterBlocks.map((block) => (
              <div
                key={block.label}
                className="glass-card"
                style={{
                  padding: '24px 12px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-glass-card)',
                  border: '1px solid var(--border-glass)',
                  textAlign: 'center'
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: 'var(--primary)',
                    lineHeight: '1.1',
                    marginBottom: '6px'
                  }}
                >
                  {String(block.value).padStart(2, '0')}
                </div>
                <div
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    color: 'var(--text-muted)'
                  }}
                >
                  {block.label}
                </div>
              </div>
            ))}
          </div>

          {/* Romantic Footer Note inside counter */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border-glass)',
              color: 'var(--text-muted)',
              fontSize: '0.95rem'
            }}
          >
            <Sparkles size={16} color="var(--accent-gold)" />
            <span>
              Since {new Date(startDateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>

            {/* Custom Date Setter button */}
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  marginLeft: '8px'
                }}
                title="Change Relationship Start Date"
              >
                <Edit2 size={14} />
                <span>Change Date</span>
              </button>
            ) : (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="date"
                  value={inputDate}
                  onChange={(e) => setInputDate(e.target.value)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-glass)',
                    background: 'var(--bg-primary)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem'
                  }}
                />
                <button
                  onClick={handleSaveDate}
                  className="btn-primary"
                  style={{ padding: '4px 12px', fontSize: '0.82rem' }}
                >
                  <Check size={14} /> Save
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
