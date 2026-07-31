import React, { useState } from 'react';
import { Camera, X, ZoomIn, Heart } from 'lucide-react';
import { POLAROID_GALLERY } from '../data/romanticData';
import { PolaroidItem } from '../types';

export const PolaroidGallery: React.FC = () => {
  const [activePolaroid, setActivePolaroid] = useState<PolaroidItem | null>(null);

  return (
    <section id="polaroids" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-badge">
            <Camera size={14} />
            <span>Captured In Time</span>
          </div>
          <h2 className="section-heading">Polaroid Gallery</h2>
          <p className="section-subtitle">
            Snapshots of raw joy, silly faces, warm hugs, and spontaneous magic. Click any polaroid to zoom in!
          </p>
        </div>

        {/* Masonry-Style Polaroid Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '28px',
            alignItems: 'start'
          }}
        >
          {POLAROID_GALLERY.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePolaroid(item)}
              style={{
                background: '#FFFFFF',
                padding: '14px 14px 28px 14px',
                borderRadius: '4px',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
                transform: `rotate(${item.rotation}deg)`,
                transition: 'transform var(--transition-normal), box-shadow var(--transition-normal)',
                cursor: 'pointer',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'rotate(0deg) scale(1.05) translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 16px 36px rgba(255, 94, 138, 0.25)';
                e.currentTarget.style.zIndex = '10';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `rotate(${item.rotation}deg) scale(1) translateY(0)`;
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.12)';
                e.currentTarget.style.zIndex = '1';
              }}
            >
              {/* Tape / Pin Accent */}
              <div
                style={{
                  position: 'absolute',
                  top: '-10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '60px',
                  height: '18px',
                  background: 'rgba(255, 255, 255, 0.75)',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.08)',
                  backdropFilter: 'blur(4px)',
                  zIndex: 2
                }}
              />

              {/* Photo Frame */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '220px',
                  background: '#F0F0F0',
                  overflow: 'hidden',
                  borderRadius: '2px',
                  marginBottom: '16px'
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.caption}
                  referrerPolicy="no-referrer"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />

                {/* Hover overlay icon */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(255, 94, 138, 0.25)',
                    opacity: 0,
                    transition: 'opacity var(--transition-fast)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFF'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '0')}
                >
                  <ZoomIn size={28} />
                </div>
              </div>

              {/* Handwritten Caption */}
              <div style={{ textAlign: 'center' }}>
                <p
                  className="handwriting"
                  style={{
                    fontSize: '1.45rem',
                    color: '#2A1A24',
                    lineHeight: '1.2',
                    margin: 0
                  }}
                >
                  {item.caption}
                </p>
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: '#8A7A84',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 600,
                    display: 'block',
                    marginTop: '4px'
                  }}
                >
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Zoom View */}
        {activePolaroid && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9995,
              background: 'rgba(0, 0, 0, 0.88)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
            onClick={() => setActivePolaroid(null)}
          >
            <div
              style={{
                position: 'relative',
                background: '#FFFFFF',
                padding: '20px 20px 36px 20px',
                borderRadius: '8px',
                maxWidth: '560px',
                width: '100%',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
                animation: 'lightboxZoom 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActivePolaroid(null)}
                style={{
                  position: 'absolute',
                  top: '-18px',
                  right: '-18px',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'var(--primary)',
                  color: '#FFF',
                  border: '2px solid #FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
                }}
              >
                <X size={22} />
              </button>

              <div
                style={{
                  width: '100%',
                  maxHeight: '480px',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  marginBottom: '20px'
                }}
              >
                <img
                  src={activePolaroid.imageUrl}
                  alt={activePolaroid.caption}
                  referrerPolicy="no-referrer"
                  style={{
                    width: '100%',
                    height: '100%',
                    maxHeight: '480px',
                    objectFit: 'contain',
                    background: '#1A1A1A'
                  }}
                />
              </div>

              <div style={{ textAlign: 'center' }}>
                <p
                  className="handwriting"
                  style={{
                    fontSize: '2.2rem',
                    color: '#2A1A24',
                    marginBottom: '4px'
                  }}
                >
                  {activePolaroid.caption}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#8A7A84', fontSize: '0.88rem' }}>
                  <Heart size={14} fill="var(--primary)" color="var(--primary)" />
                  <span>Captured: {activePolaroid.date}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes lightboxZoom {
          from { transform: scale(0.7); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};
