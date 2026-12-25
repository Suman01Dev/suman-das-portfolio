import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onCursorChange?: (label: string | null) => void;
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = 'magnetic-cta',
  type = 'button',
  disabled = false,
  onCursorChange
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.28);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
    onCursorChange?.(null);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY, display: 'inline-block' }}
      onPointerMove={handleMove}
      onPointerEnter={() => onCursorChange?.('GO')}
      onPointerLeave={handleLeave}
    >
      {href ? (
        <a href={href} className={className}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          className={className}
          onClick={onClick}
          disabled={disabled}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
