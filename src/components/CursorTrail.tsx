import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  heart: string;
}

export const CursorTrail: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const hearts = ['❤️', '💖', '🌸', '✨', '💕', '💗'];

  useEffect(() => {
    let count = 0;
    const handleMouseMove = (e: MouseEvent) => {
      // Throttle creation
      if (Math.random() > 0.35) return;

      count++;
      const id = Date.now() + count;
      const heart = hearts[Math.floor(Math.random() * hearts.length)];
      
      const newParticle: Particle = {
        id,
        x: e.clientX,
        y: e.clientY,
        heart
      };

      setParticles((prev) => [...prev.slice(-15), newParticle]);

      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {particles.map((p) => (
        <span
          key={p.id}
          className="heart-particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`
          }}
        >
          {p.heart}
        </span>
      ))}
    </>
  );
};
