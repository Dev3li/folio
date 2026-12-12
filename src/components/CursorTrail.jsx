'use client';

import { useEffect, useRef } from 'react';

const MAX_PARTICLES = 60;
const TRAIL_INTERVAL = 6;

export default function CursorTrail() {
  const canvasRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const particles = useRef([]);
  const moveCount = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      moveCount.current++;

      if (moveCount.current % TRAIL_INTERVAL === 0) {
        particles.current.push({
          x: e.clientX,
          y: e.clientY,
          size: 2 + Math.random() * 3,
          alpha: 0.5 + Math.random() * 0.3,
          life: 1,
          decay: 0.015 + Math.random() * 0.02,
        });
        if (particles.current.length > MAX_PARTICLES) {
          particles.current.splice(0, particles.current.length - MAX_PARTICLES);
        }
      }
    };

    const onClick = (e) => {
      for (let i = 0; i < 12; i++) {
        particles.current.push({
          x: e.clientX + (Math.random() - 0.5) * 30,
          y: e.clientY + (Math.random() - 0.5) * 30,
          size: 3 + Math.random() * 6,
          alpha: 0.6 + Math.random() * 0.3,
          life: 1,
          decay: 0.02 + Math.random() * 0.025,
        });
      }
      if (particles.current.length > MAX_PARTICLES) {
        particles.current.splice(0, particles.current.length - MAX_PARTICLES);
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('click', onClick);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const p = particles.current;

      for (let i = p.length - 1; i >= 0; i--) {
        const pt = p[i];
        pt.life -= pt.decay;
        pt.alpha = pt.life * 0.6;

        if (pt.life <= 0) {
          p.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * pt.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(44,44,44,${pt.alpha})`;
        ctx.fill();
      }

      // cursor dot
      ctx.beginPath();
      ctx.arc(pos.current.x, pos.current.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212,163,115,0.5)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pos.current.x, pos.current.y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(44,44,44,0.8)';
      ctx.fill();

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9998]"
      style={{ cursor: 'none' }}
    />
  );
}
