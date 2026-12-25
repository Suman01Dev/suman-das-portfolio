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
      <div className="blueprint-canvas" aria-hidden="true" />
      <div className="scroll-progress-track" aria-hidden="true">
        <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      </div>
    </>
  );
}
