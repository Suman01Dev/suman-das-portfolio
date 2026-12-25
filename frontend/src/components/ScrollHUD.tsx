import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface ScrollHUDProps {
  cursorText: string | null;
}

export function ScrollHUD({ cursorText }: ScrollHUDProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hasPointer, setHasPointer] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    setHasPointer(fine);
    if (!fine) return;

    const onMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <div className="ambient-halo" aria-hidden="true" />

      <div className="scroll-progress-track" aria-hidden="true">
        <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      </div>

      {hasPointer && (
        <motion.div
          className={`custom-cursor-ring ${cursorText ? 'active' : ''}`}
          aria-hidden="true"
          animate={{
            x: pos.x - (cursorText ? 34 : 18),
            y: pos.y - (cursorText ? 34 : 18)
          }}
          transition={{ type: 'spring', stiffness: 460, damping: 32, mass: 0.45 }}
        >
          {cursorText || ''}
        </motion.div>
      )}
    </>
  );
}
