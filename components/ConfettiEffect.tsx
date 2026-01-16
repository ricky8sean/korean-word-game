
import React, { useEffect, useState, useRef } from 'react';
import { Particle } from '../types';

interface Props {
  x: number;
  y: number;
  onComplete: () => void;
}

const COLORS = ['#fbbf24', '#f87171', '#60a5fa', '#34d399', '#a78bfa', '#fb7185'];

const ConfettiEffect: React.FC<Props> = ({ x, y, onComplete }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const frameRef = useRef<number>();

  useEffect(() => {
    const initialParticles: Particle[] = Array.from({ length: 20 }).map((_, i) => ({
      id: Math.random().toString(),
      x,
      y,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10 - 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      type: Math.random() > 0.5 ? 'circle' : 'rect'
    }));
    setParticles(initialParticles);

    let startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed > 1000) {
        onComplete();
        return;
      }

      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        vy: p.vy + 0.2, // gravity
        rotation: p.rotation + 5
      })));

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <>
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.type === 'circle' ? '50%' : '2px',
            transform: `rotate(${p.rotation}deg)`,
            opacity: 1 - (Date.now() % 1000 / 1000),
            boxShadow: '1px 1px 2px rgba(0,0,0,0.2)',
            border: '1px solid rgba(255,255,255,0.3)'
          }}
        />
      ))}
    </>
  );
};

export default ConfettiEffect;
