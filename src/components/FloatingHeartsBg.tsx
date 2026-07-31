import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';

export const FloatingHeartsBg: React.FC = () => {
  const hearts = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      left: `${(i * 4.2 + Math.random() * 3) % 100}%`,
      animationDuration: `${8 + (i % 7) * 2}s`,
      animationDelay: `${(i % 5) * 1.8}s`,
      size: 14 + (i % 5) * 6,
      opacity: 0.15 + (i % 4) * 0.08
    }));
  }, []);

  return (
    <div className="floating-hearts-container" aria-hidden="true">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            animationDuration: h.animationDuration,
            animationDelay: h.animationDelay,
            opacity: h.opacity
          }}
        >
          <Heart size={h.size} fill="currentColor" />
        </div>
      ))}
    </div>
  );
};
