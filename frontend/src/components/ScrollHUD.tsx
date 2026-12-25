import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <>
      <div className="ambient-stage" aria-hidden="true">
        <div className="ambient-beam gold" />
        <div className="ambient-beam cyan" />
        <div className="ambient-beam violet" />
      </div>
      <div className="scroll-progress-track" aria-hidden="true">
        <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      </div>
    </>
  );
}
