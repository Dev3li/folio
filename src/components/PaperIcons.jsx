'use client';

import { useRef, useEffect } from 'react';

const tags = [
  { label: 'React', color: '#61DAFB', x: '5%', y: '12%', r: -6 },
  { label: 'Supabase', color: '#3ECF8E', x: '85%', y: '18%', r: 4 },
  { label: 'TypeScript', color: '#3178C6', x: '10%', y: '50%', r: 8 },
  { label: 'Tailwind', color: '#06B6D4', x: '78%', y: '55%', r: -5 },
  { label: 'Next.js', color: '#000', x: '3%', y: '78%', r: 3 },
  { label: 'Node.js', color: '#339933', x: '88%', y: '82%', r: -7 },
  { label: 'Vite', color: '#646CFF', x: '92%', y: '6%', r: 5 },
  { label: 'CSS', color: '#1572B6', x: '8%', y: '35%', r: -4 },
  { label: 'Firebase', color: '#FFCA28', x: '82%', y: '38%', r: 6 },
  { label: 'Git', color: '#F05032', x: '15%', y: '90%', r: -3 },
  { label: 'Figma', color: '#F24E1E', x: '20%', y: '65%', r: 7 },
  { label: 'GraphQL', color: '#E10098', x: '72%', y: '70%', r: -6 },
  { label: 'Docker', color: '#2496ED', x: '93%', y: '48%', r: 4 },
  { label: 'MongoDB', color: '#47A248', x: '25%', y: '25%', r: -5 },
  { label: 'Sass', color: '#CC6699', x: '70%', y: '92%', r: 3 },
];

export default function PaperIcons() {
  const container = useRef(null);

  useEffect(() => {
    const els = container.current?.querySelectorAll('[data-paper-tag]');
    if (!els) return;
    const anims = [];
    els.forEach((el) => {
      const duration = 4 + Math.random() * 4;
      const delay = Math.random() * 2;
      const yRange = 4 + Math.random() * 6;
      const rotRange = 1 + Math.random() * 2;
      const anim = el.animate(
        [
          { transform: `translateY(0px) rotate(0deg)` },
          { transform: `translateY(-${yRange}px) rotate(${rotRange}deg)` },
          { transform: `translateY(0px) rotate(0deg)` },
        ],
        { duration: duration * 1000, delay: delay * 1000, iterations: Infinity, easing: 'ease-in-out' }
      );
      anims.push(anim);
    });
    return () => anims.forEach((a) => a.cancel());
  }, []);

  return (
    <div
      ref={container}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true">
      {tags.map((t) => (
        <div
          key={t.label}
          data-paper-tag
          className="absolute sketch-border bg-[var(--color-paper)]/60 backdrop-blur-[2px] px-3 py-1.5 font-hand text-sm flex items-center gap-2 opacity-[0.3]"
          style={{ left: t.x, top: t.y, transform: `rotate(${t.r}deg)` }}>
          <span
            className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: t.color }}
          />
          {t.label}
        </div>
      ))}
    </div>
  );
}
