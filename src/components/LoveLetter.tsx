import React, { useState, useEffect } from 'react';
import { Mail, MailOpen, Sparkles, Heart, RefreshCw } from 'lucide-react';
import { LOVE_LETTER_CONTENT } from '../data/romanticData';

export const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [typedParagraphs, setTypedParagraphs] = useState<string[]>([]);
  const [currentParaIdx, setCurrentParaIdx] = useState(0);
  const [currentCharIdx, setCurrentCharIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setTypedParagraphs([]);
      setCurrentParaIdx(0);
      setCurrentCharIdx(0);
      return;
    }

    const { paragraphs } = LOVE_LETTER_CONTENT;

    if (currentParaIdx < paragraphs.length) {
      const targetText = paragraphs[currentParaIdx];
      
      if (currentCharIdx < targetText.length) {
        const timer = setTimeout(() => {
          setTypedParagraphs((prev) => {
            const copy = [...prev];
            copy[currentParaIdx] = (copy[currentParaIdx] || '') + targetText[currentCharIdx];
            return copy;
          });
          setCurrentCharIdx((prev) => prev + 1);
        }, 22);

        return () => clearTimeout(timer);
      } else {
        // Move to next paragraph
        const timer = setTimeout(() => {
          setCurrentParaIdx((prev) => prev + 1);
          setCurrentCharIdx(0);
        }, 400);

        return () => clearTimeout(timer);
      }
    }
  }, [isOpen, currentParaIdx, currentCharIdx]);

  return (
    <section id="love-letter" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-badge">
            <Mail size={14} />
            <span>From My Heart To Yours</span>
          </div>
          <h2 className="section-heading">Interactive Love Letter</h2>
          <p className="section-subtitle">
            Click the wax-sealed envelope below to open the secret letter written specially for you.
          </p>
        </div>

        {/* Envelope Container */}
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            perspective: '1000px'
          }}
        >
          {!isOpen ? (
            /* CLOSED ENVELOPE */
            <div
              className="glass-panel"
              onClick={() => setIsOpen(true)}
              style={{
                padding: '60px 40px',
                textAlign: 'center',
                cursor: 'pointer',
                position: 'relative',
                background: 'linear-gradient(135deg, var(--bg-glass-card) 0%, var(--bg-secondary) 100%)',
                border: '2px solid var(--border-glow)',
                boxShadow: '0 16px 40px rgba(255, 94, 138, 0.25)',
                transition: 'transform var(--transition-normal), box-shadow var(--transition-normal)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 24px 50px rgba(255, 94, 138, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(255, 94, 138, 0.25)';
              }}
            >
              {/* Wax Seal Circle */}
              <div
                style={{
                  width: '72px',
                  height: '72px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #FF3B6B 0%, #B81D41 100%)',
                  margin: '0 auto 24px auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 18px rgba(184, 29, 65, 0.5)',
                  border: '3px solid #FFF',
                  position: 'relative'
                }}
              >
                <Heart size={32} color="#FFF" fill="#FFF" className="animate-heartbeat" />
              </div>

              <h3
                style={{
                  fontSize: '1.8rem',
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--text-main)',
                  marginBottom: '10px'
                }}
              >
                For My Darling Girlfriend
              </h3>

              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '24px' }}>
                Sealed with everlasting love & affection
              </p>

              <div
                className="btn-primary"
                style={{ display: 'inline-flex', padding: '12px 28px', fontSize: '0.95rem' }}
              >
                <MailOpen size={18} />
                <span>Tap To Unseal Letter</span>
              </div>
            </div>
          ) : (
            /* OPENED LETTER CONTAINER WITH TYPEWRITER EFFECT */
            <div
              className="glass-panel"
              style={{
                padding: '48px 36px',
                background: 'var(--bg-glass-card)',
                border: '1px solid var(--border-glass)',
                boxShadow: '0 20px 50px rgba(255, 94, 138, 0.2)',
                position: 'relative',
                animation: 'unfoldLetter 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* Top Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '28px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid var(--border-glass)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
                  <Sparkles size={20} />
                  <span style={{ fontWeight: 700, fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                    A Private Love Letter
                  </span>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.85rem'
                  }}
                  title="Close Letter"
                >
                  <RefreshCw size={14} /> Close
                </button>
              </div>

              {/* Greeting */}
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  marginBottom: '20px'
                }}
              >
                {LOVE_LETTER_CONTENT.greeting}
              </p>

              {/* Paragraphs with Typewriter streaming */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                {typedParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    style={{
                      fontSize: '1.05rem',
                      lineHeight: '1.75',
                      color: 'var(--text-main)'
                    }}
                  >
                    {para}
                    {idx === currentParaIdx && (
                      <span
                        style={{
                          display: 'inline-block',
                          width: '2px',
                          height: '1.1em',
                          backgroundColor: 'var(--primary)',
                          marginLeft: '3px',
                          verticalAlign: 'middle',
                          animation: 'blink 0.7s infinite'
                        }}
                      />
                    )}
                  </p>
                ))}
              </div>

              {/* Closing */}
              {currentParaIdx >= LOVE_LETTER_CONTENT.paragraphs.length - 1 && (
                <div
                  style={{
                    marginTop: '28px',
                    paddingTop: '20px',
                    borderTop: '1px dashed var(--border-glass)',
                    animation: 'fadeIn 0.5s ease-in'
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      fontSize: '1.2rem',
                      color: 'var(--text-muted)'
                    }}
                  >
                    {LOVE_LETTER_CONTENT.closing}
                  </p>
                  <p
                    className="handwriting"
                    style={{
                      fontSize: '2rem',
                      color: 'var(--primary)',
                      marginTop: '6px'
                    }}
                  >
                    {LOVE_LETTER_CONTENT.signature}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes unfoldLetter {
          from { transform: scale(0.8) rotateX(-20deg); opacity: 0; }
          to { transform: scale(1) rotateX(0deg); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
};
