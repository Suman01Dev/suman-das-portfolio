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
  onSelectTech?: (techLabel: string) => void;
}

const ORBITING_TECHS = [
  { label: 'Azure', color: '#38bdf8', Symbol: AzureSymbol },
  { label: '.NET 8', color: '#a78bfa', Symbol: DotNetSymbol },
  { label: 'Angular', color: '#fb7185', Symbol: AngularSymbol },
  { label: 'React', color: '#22d3ee', Symbol: ReactSymbol },
  { label: 'Node.js', color: '#34d399', Symbol: NodeSymbol },
  { label: 'PostgreSQL', color: '#60a5fa', Symbol: PostgresSymbol }
];

export function DeveloperCharacterStage({
  theme,
  onSelectTech
}: DeveloperCharacterStageProps) {
  const [mode, setMode] = useState<'studio' | 'orbit'>('studio');
  const [greetingPhase, setGreetingPhase] = useState<'namaste' | 'coding'>('namaste');
  const stageRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 26
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 26
  });

  // Preload both images immediately so Namaste -> Coding crossfade has zero dark flash
  useEffect(() => {
    const img1 = new Image();
    img1.src = '/suman-3d-namaste.jpg';
    const img2 = new Image();
    img2.src = '/suman-3d-hero.jpg';

    const timer = setTimeout(() => {
      setGreetingPhase('coding');
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (mode !== 'studio') return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) * 0.00058;
      const boxW = stageRef.current?.clientWidth || 540;
      const boxH = stageRef.current?.clientHeight || 440;
      const radius = Math.min(boxW * 0.165, boxH * 0.215, 92);

      ORBITING_TECHS.forEach((_, idx) => {
        const el = badgeRefs.current[idx];
        if (!el) return;

        const angle = t + (idx * Math.PI * 2) / ORBITING_TECHS.length;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const depth = Math.sin(angle);
        const scale = 0.88 + (depth + 1) * 0.09;
        const opacity = 0.78 + (depth + 1) * 0.11;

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
            className="scene3d-shell"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
          >
            <div className="scene3d-hud-top">
              <button
                type="button"
                className="icon-btn"
                style={{
                  height: '30px',
                  fontSize: '0.73rem',
                  background: 'rgba(9, 13, 22, 0.84)',
                  color: '#f8fafc',
                  borderColor: 'rgba(56, 189, 248, 0.35)'
                }}
                onClick={() => setMode('orbit')}
              >
                <Box size={13} color="#38bdf8" />
                <span>3D Orbit</span>
              </button>
            </div>

            {/* Both images stay mounted; opacity crossfades cleanly with zero black frame gap */}
            <motion.div
              className="studio-portrait-media"
              animate={{ scale: [1.01, 1.028, 1.01] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src="/suman-3d-hero.jpg"
                alt="3D character of Suman Das coding at his workstation gazing toward the holographic globe"
                className="studio-portrait-img"
                loading="eager"
                decoding="sync"
              />
              <motion.img
                src="/suman-3d-namaste.jpg"
                alt="3D character of Suman Das greeting with Namaste"
                className="studio-portrait-img"
                loading="eager"
                decoding="sync"
                initial={{ opacity: 1 }}
                animate={{ opacity: greetingPhase === 'namaste' ? 1 : 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="studio-portrait-vignette" aria-hidden="true" />
            </motion.div>

            {/* Interactive circular tech symbols orbiting strictly around the holographic Earth */}
            <div className="globe-orbit-anchor">
              {ORBITING_TECHS.map((tech, idx) => {
                const Symbol = tech.Symbol;
                return (
                  <button
                    key={tech.label}
                    type="button"
                    ref={(el) => {
                      badgeRefs.current[idx] = el;
                    }}
                    className="globe-symbol-orb"
                    title={`Inspect ${tech.label} in Architecture Lab`}
                    aria-label={`Inspect ${tech.label}`}
                    onClick={() => onSelectTech?.(tech.label)}
                    style={{
                      borderColor: `${tech.color}88`,
                      boxShadow: `0 0 14px ${tech.color}44`
                    }}
                  >
                    <Symbol />
                  </button>
                );
              })}
            </div>

            <div className="scene3d-caption">
              {greetingPhase === 'namaste'
                ? 'Namaste! Welcome to my engineering space.'
                : 'Click any orbiting stack symbol to inspect live systems.'}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="orbit-3d"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'relative' }}
          >
            <button
              type="button"
              className="icon-btn"
              style={{
                position: 'absolute',
                top: '0.85rem',
                left: '0.85rem',
                zIndex: 7,
                height: '30px',
                fontSize: '0.73rem',
                background: 'rgba(9, 13, 22, 0.86)',
                color: '#f8fafc',
                borderColor: 'rgba(56, 189, 248, 0.35)'
              }}
              onClick={() => setMode('studio')}
            >
              <Sparkles size={13} color="#f59e0b" />
              <span>3D Character View</span>
            </button>
            <DeveloperScene3D theme={theme} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
