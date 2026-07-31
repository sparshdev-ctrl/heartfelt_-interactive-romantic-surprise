import React, { useState } from 'react';
import { Calendar, MapPin, Tag, Heart, X, Sparkles } from 'lucide-react';
import { MEMORY_TIMELINE } from '../data/romanticData';
import { MemoryItem } from '../types';

export const MemoryTimeline: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activeModalMemory, setActiveModalMemory] = useState<MemoryItem | null>(null);

  const tags = ['All', 'Firsts', 'Adventures', 'Cozy', 'Celebrations'];

  const filteredMemories = selectedTag === 'All'
    ? MEMORY_TIMELINE
    : MEMORY_TIMELINE.filter((m) => m.tag === selectedTag);

  return (
    <section id="memories" className="section-padding">
      <div className="container">
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-badge">
            <Heart size={14} />
            <span>Our Cherished Moments</span>
          </div>
          <h2 className="section-heading">Memory Timeline</h2>
          <p className="section-subtitle">
            A chapter-by-chapter story of our love. Each memory is a priceless gemstone in the vault of my heart.
          </p>
        </div>

        {/* Tag Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '48px'
          }}
        >
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.88rem',
                fontWeight: 600,
                border: '1px solid',
                borderColor: selectedTag === tag ? 'var(--primary)' : 'var(--border-glass)',
                background: selectedTag === tag ? 'var(--primary)' : 'var(--bg-glass-card)',
                color: selectedTag === tag ? '#FFFFFF' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Timeline Grid */}
        <div className="grid-autofill-300">
          {filteredMemories.map((memory, index) => (
            <div
              key={memory.id}
              className="glass-card"
              onClick={() => setActiveModalMemory(memory)}
              style={{
                cursor: 'pointer',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Photo Image Container */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '210px',
                  overflow: 'hidden',
                  background: 'var(--bg-secondary)'
                }}
              >
                <img
                  src={memory.imageUrl}
                  alt={memory.title}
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

                {/* Tag Badge */}
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    padding: '4px 12px',
                    borderRadius: 'var(--radius-pill)',
                    background: 'rgba(0, 0, 0, 0.65)',
                    backdropFilter: 'blur(8px)',
                    color: '#FFF',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}
                >
                  {memory.tag}
                </span>

                {/* Index Number */}
                <span
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    padding: '2px 10px',
                    borderRadius: 'var(--radius-pill)',
                    background: 'var(--primary)',
                    color: '#FFF',
                    fontSize: '0.75rem',
                    fontWeight: 700
                  }}
                >
                  #{index + 1}
                </span>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  flexGrow: 1
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                    marginBottom: '8px'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={13} color="var(--primary)" /> {memory.date}
                  </span>
                  <span>•</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={13} color="var(--primary)" /> {memory.location}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontFamily: 'var(--font-serif)',
                    marginBottom: '10px',
                    color: 'var(--text-main)'
                  }}
                >
                  {memory.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    lineHeight: '1.55',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {memory.description}
                </p>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--primary)'
                  }}
                >
                  <span>Read Memory →</span>
                  <Heart size={16} fill="var(--primary-glow)" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox for Detail View */}
        {activeModalMemory && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9990,
              background: 'rgba(0, 0, 0, 0.75)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
            onClick={() => setActiveModalMemory(null)}
          >
            <div
              className="glass-panel"
              style={{
                maxWidth: '650px',
                width: '100%',
                background: 'var(--bg-glass-card)',
                overflow: 'hidden',
                position: 'relative'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveModalMemory(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  zIndex: 10,
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(0, 0, 0, 0.6)',
                  color: '#FFF',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>

              <img
                src={activeModalMemory.imageUrl}
                alt={activeModalMemory.title}
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  maxHeight: '360px',
                  objectFit: 'cover'
                }}
              />

              <div style={{ padding: '28px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '0.88rem',
                    color: 'var(--text-muted)',
                    marginBottom: '10px'
                  }}
                >
                  <span><Calendar size={14} color="var(--primary)" /> {activeModalMemory.date}</span>
                  <span><MapPin size={14} color="var(--primary)" /> {activeModalMemory.location}</span>
                </div>

                <h3
                  style={{
                    fontSize: '1.6rem',
                    fontFamily: 'var(--font-serif)',
                    marginBottom: '14px',
                    color: 'var(--text-main)'
                  }}
                >
                  {activeModalMemory.title}
                </h3>

                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-main)',
                    lineHeight: '1.7',
                    marginBottom: '20px'
                  }}
                >
                  {activeModalMemory.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '16px',
                    borderTop: '1px solid var(--border-glass)'
                  }}
                >
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Tag: <strong>{activeModalMemory.tag}</strong>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)' }}>
                    <Sparkles size={16} />
                    <span style={{ fontWeight: 600 }}>Unforgettable Memory</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
