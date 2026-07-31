import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music, Disc } from 'lucide-react';
import { SONGS_PLAYLIST } from '../data/romanticData';
import { SongTrack } from '../types';

// Extending the type locally to include your new MP3 file paths
interface RealSongTrack extends SongTrack {
  audioSrc?: string;
}

export const OurSong: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [eqHeights, setEqHeights] = useState<number[]>([30, 50, 20, 80, 40, 60, 30, 70, 50, 40, 60, 30]);

  // Create a reference to the hidden HTML5 audio element
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = SONGS_PLAYLIST[currentTrackIndex] as RealSongTrack;

  // Simulate the animated equalizer bouncing when music plays
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setEqHeights(Array.from({ length: 12 }, () => Math.floor(Math.random() * 60) + 20));
      }, 200);
    } else {
      setEqHeights([30, 50, 20, 80, 40, 60, 30, 70, 50, 40, 60, 30]);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Auto-play the new track when the index changes (if it was already playing)
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch((err) => console.error("Audio playback failed:", err));
    }
  }, [currentTrackIndex]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => console.error("Audio playback failed:", err));
    }
    setIsPlaying(!isPlaying);
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % SONGS_PLAYLIST.length);
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + SONGS_PLAYLIST.length) % SONGS_PLAYLIST.length);
  };

  const handleToggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const handleTrackSelect = (idx: number) => {
    setCurrentTrackIndex(idx);
    setIsPlaying(true);
  };

  return (
    <section id="our-song" className="section-padding">
      <div className="container">
        
        {/* Hidden Audio Player */}
        <audio
          ref={audioRef}
          src={currentTrack.audioSrc}
          onEnded={handleNextTrack}
        />

        {/* Title */}
        <div className="section-title-wrap">
          <div className="section-badge">
            <Music size={14} />
            <span>Soundtrack Of Our Love</span>
          </div>
          <h2 className="section-heading">"Our Song" Playlist</h2>
          <p className="section-subtitle">
            Every love story has its own symphony. Listen to the romantic melodies created specifically for our special moments.
          </p>
        </div>

        {/* Main Audio Player Glass Card */}
        <div
          className="glass-panel"
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            padding: '40px 32px',
            background: 'var(--bg-glass-card)',
            border: '1px solid var(--border-glass)',
            boxShadow: '0 16px 40px rgba(255, 94, 138, 0.2)'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '36px',
              alignItems: 'center'
            }}
          >
            {/* Vinyl / Album Art Container */}
            <div style={{ textAlign: 'center', position: 'relative' }}>
              <div
                style={{
                  position: 'relative',
                  width: '240px',
                  height: '240px',
                  margin: '0 auto',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  boxShadow: isPlaying
                    ? '0 12px 36px rgba(255, 94, 138, 0.4), 0 0 24px var(--primary-glow)'
                    : '0 8px 24px rgba(0, 0, 0, 0.15)',
                  transition: 'box-shadow var(--transition-normal)'
                }}
              >
                <img
                  src={currentTrack.albumArt}
                  alt={currentTrack.title}
                  referrerPolicy="no-referrer"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />

                {/* Spinning Vinyl Overlay effect */}
                <Disc
                  size={64}
                  color="#FFF"
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    opacity: 0.8,
                    animation: isPlaying ? 'spin 6s linear infinite' : 'none'
                  }}
                />
              </div>

              {/* Genre Badge */}
              <span
                style={{
                  display: 'inline-block',
                  marginTop: '16px',
                  padding: '4px 14px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'rgba(255, 94, 138, 0.12)',
                  color: 'var(--primary)',
                  fontSize: '0.8rem',
                  fontWeight: 600
                }}
              >
                {currentTrack.genre}
              </span>
            </div>

            {/* Track Info & Controls */}
            <div>
              <h3
                style={{
                  fontSize: '1.8rem',
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--text-main)',
                  marginBottom: '6px'
                }}
              >
                {currentTrack.title}
              </h3>

              <p
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  color: 'var(--primary)',
                  marginBottom: '16px'
                }}
              >
                {currentTrack.artist}
              </p>

              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6',
                  fontStyle: 'italic',
                  marginBottom: '24px',
                  padding: '12px 16px',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-sm)',
                  borderLeft: '3px solid var(--primary)'
                }}
              >
                "{currentTrack.note}"
              </p>

              {/* Bouncing Animated Equalizer Bars */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  gap: '6px',
                  height: '36px',
                  marginBottom: '28px'
                }}
              >
                {eqHeights.map((height, i) => (
                  <div
                    key={i}
                    style={{
                      width: '6px',
                      height: isPlaying ? `${height}%` : '8px',
                      background: 'linear-gradient(180deg, var(--primary), var(--secondary))',
                      borderRadius: '4px',
                      transition: 'height 0.15s ease-out'
                    }}
                  />
                ))}
              </div>

              {/* Playback Control Buttons */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '20px',
                  marginBottom: '20px'
                }}
              >
                <button
                  onClick={handlePrevTrack}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-main)',
                    cursor: 'pointer',
                    padding: '8px'
                  }}
                  title="Previous Song"
                >
                  <SkipBack size={24} />
                </button>

                <button
                  onClick={handlePlayPause}
                  className="btn-primary"
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    padding: 0
                  }}
                  title={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause size={24} color="#FFF" /> : <Play size={24} color="#FFF" style={{ marginLeft: '3px' }} />}
                </button>

                <button
                  onClick={handleNextTrack}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-main)',
                    cursor: 'pointer',
                    padding: '8px'
                  }}
                  title="Next Song"
                >
                  <SkipForward size={24} />
                </button>

                <button
                  onClick={handleToggleMute}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '8px',
                    marginLeft: '8px'
                  }}
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} color="var(--primary)" />}
                </button>
              </div>

              {/* Track Playlist Selector Pills */}
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  justifyContent: 'center',
                  flexWrap: 'wrap'
                }}
              >
                {SONGS_PLAYLIST.map((track, idx) => (
                  <button
                    key={track.id}
                    onClick={() => handleTrackSelect(idx)}
                    style={{
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      border: '1px solid',
                      borderColor: currentTrackIndex === idx ? 'var(--primary)' : 'var(--border-glass)',
                      background: currentTrackIndex === idx ? 'var(--primary)' : 'transparent',
                      color: currentTrackIndex === idx ? '#FFF' : 'var(--text-muted)',
                      cursor: 'pointer'
                    }}
                  >
                    Track #{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};