import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Box, Sparkles } from 'lucide-react';
import { DeveloperScene3D } from './DeveloperScene3D';
import {
  AngularSymbol,
  AzureSymbol,
  DotNetSymbol,
  NodeSymbol,
  PostgresSymbol,
  ReactSymbol
} from './TechSymbols';

interface DeveloperCharacterStageProps {
  theme: 'dark' | 'light';
}

const ORBITING_TECHS = [
  { label: 'Azure', color: '#38bdf8', Symbol: AzureSymbol },
  { label: '.NET 8', color: '#a78bfa', Symbol: DotNetSymbol },
  { label: 'Angular', color: '#fb7185', Symbol: AngularSymbol },
  { label: 'React', color: '#22d3ee', Symbol: ReactSymbol },
  { label: 'Node.js', color: '#34d399', Symbol: NodeSymbol },
  { label: 'PostgreSQL', color: '#60a5fa', Symbol: PostgresSymbol }
];

const FLOATING_SPARKS = [
  { left: '66%', top: '20%', delay: 0, size: 6 },
  { left: '78%', top: '28%', delay: 0.7, size: 5 },
  { left: '58%', top: '38%', delay: 1.3, size: 7 },
  { left: '72%', top: '46%', delay: 0.4, size: 5 },
  { left: '84%', top: '36%', delay: 1.8, size: 6 },
  { left: '64%', top: '54%', delay: 2.2, size: 4 }
];

export function DeveloperCharacterStage({ theme }: DeveloperCharacterStageProps) {
  const [mode, setMode] = useState<'studio' | 'orbit'>('studio');
  const [greetingPhase, setGreetingPhase] = useState<'namaste' | 'coding'>('namaste');
  const stageRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 24
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 24
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setGreetingPhase('coding');
    }, 3400);
    return () => clearTimeout(timer);
  }, []);

  // Circular 60fps orbit tightly hugging the holographic Earth globe, kept clear of the character
  useEffect(() => {
    if (mode !== 'studio') return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) * 0.00062;
      const boxW = stageRef.current?.clientWidth || 540;
      const boxH = stageRef.current?.clientHeight || 430;
      const radius = Math.min(boxW * 0.165, boxH * 0.215, 92);

      ORBITING_TECHS.forEach((_, idx) => {
        const el = badgeRefs.current[idx];
        if (!el) return;

        const angle = t + (idx * Math.PI * 2) / ORBITING_TECHS.length;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const depth = Math.sin(angle);
        const scale = 0.86 + (depth + 1) * 0.1;
        const opacity = 0.72 + (depth + 1) * 0.14;

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = depth > 0 ? '5' : '3';
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mode]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }}>
      <AnimatePresence mode="wait">
        {mode === 'studio' ? (
          <motion.div
            key="studio-3d"
            ref={stageRef}
            className="scene3d-shell studio-portrait-shell"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35 }}
          >
            <div className="scene3d-hud-top" style={{ justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="icon-btn"
                style={{ height: '30px', fontSize: '0.73rem' }}
                onClick={() => setMode('orbit')}
              >
                <Box size={13} color="var(--accent-cyan)" />
                <span>3D Orbit</span>
              </button>
            </div>

            <motion.div
              className="studio-portrait-media"
              animate={{ scale: [1.01, 1.03, 1.01] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            >
              <AnimatePresence mode="sync">
                {greetingPhase === 'namaste' ? (
                  <motion.img
                    key="img-namaste"
                    src="/suman-3d-namaste.jpg"
                    alt="3D character of Suman Das facing the viewer with a gentle faint smile and Namaste greeting"
                    className="studio-portrait-img"
                    style={{ position: 'absolute', inset: 0 }}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : (
                  <motion.img
                    key="img-coding"
                    src="/suman-3d-hero.jpg"
                    alt="3D character of Suman Das coding at his desk and gazing up at a glowing holographic Earth"
                    className="studio-portrait-img"
                    style={{ position: 'absolute', inset: 0 }}
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </AnimatePresence>
              <div className="studio-portrait-vignette" aria-hidden="true" />
            </motion.div>

            {/* Circular tech stack symbols revolving strictly around the globe */}
            <div className="globe-orbit-anchor" aria-hidden="true">
              {ORBITING_TECHS.map((tech, idx) => {
                const Symbol = tech.Symbol;
                return (
                  <span
                    key={tech.label}
                    ref={(el) => {
                      badgeRefs.current[idx] = el;
                    }}
                    className="globe-symbol-orb"
                    title={tech.label}
                    style={{
                      borderColor: `${tech.color}88`,
                      boxShadow: `0 0 14px ${tech.color}44`
                    }}
                  >
                    <Symbol />
                  </span>
                );
              })}
            </div>

            <div className="holo-overlay" aria-hidden="true">
              <motion.div
                className="holo-orbit-ring"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              />
              {FLOATING_SPARKS.map((spark, idx) => (
                <motion.span
                  key={idx}
                  className="holo-spark"
                  style={{
                    left: spark.left,
                    top: spark.top,
                    width: `${spark.size}px`,
                    height: `${spark.size}px`
                  }}
                  animate={{
                    y: [0, -26, -42],
                    opacity: [0, 0.95, 0],
                    scale: [0.6, 1.2, 0.5]
                  }}
                  transition={{
                    duration: 3.2,
                    delay: spark.delay,
                    repeat: Infinity,
                    ease: 'easeOut'
                  }}
                />
              ))}
            </div>

            <div className="scene3d-caption">
              {greetingPhase === 'namaste'
                ? 'Namaste! Welcome to my engineering space.'
                : 'Smart code on the screen · A world to impact above.'}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="orbit-3d"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            style={{ position: 'relative' }}
          >
            <button
              type="button"
              className="icon-btn"
              style={{
                position: 'absolute',
                bottom: '0.78rem',
                right: '0.85rem',
                zIndex: 6,
                height: '30px',
                fontSize: '0.74rem'
              }}
              onClick={() => setMode('studio')}
            >
              <Sparkles size={13} color="var(--accent-cyan)" />
              <span>3D Character View</span>
            </button>
            <DeveloperScene3D theme={theme} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
