import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const CHAPTERS = [
  { id: 'top', label: 'Intro' },
  { id: 'lab', label: 'Architecture Lab' },
  { id: 'craft', label: 'Philosophy' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'contact', label: 'Connect' }
];

export function ScrollHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001
  });

  const [activeId, setActiveId] = useState('top');
  const [pointer, setPointer] = useState({ x: 50, y: 20 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setPointer({ x, y });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-38% 0px -45% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <div className="aurora-canvas" aria-hidden="true">
        <div className="aurora-orb one" />
        <div className="aurora-orb two" />
        <div className="aurora-orb three" />
      </div>

      <div
        className="cursor-spotlight"
        aria-hidden="true"
        style={{
          background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, rgba(34, 211, 238, 0.09), transparent 45%)`
        }}
      />

      <div className="scroll-progress-track" aria-hidden="true">
        <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      </div>

      <aside className="chapter-rail" aria-label="Scroll section navigator">
        {CHAPTERS.map((ch) => (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className={`chapter-dot ${activeId === ch.id ? 'active' : ''}`}
            title={ch.label}
            aria-label={`Scroll to ${ch.label}`}
          />
        ))}
      </aside>
    </>
  );
}
