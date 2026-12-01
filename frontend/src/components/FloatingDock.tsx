import { motion } from 'framer-motion';
import { Compass, Cpu, Home, Layers, Mail, Moon, Sun } from 'lucide-react';

interface FloatingDockProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const DOCK_LINKS = [
  { href: '#top', label: 'Top', icon: Home },
  { href: '#lab', label: 'Architecture Lab', icon: Layers },
  { href: '#craft', label: 'Philosophy', icon: Compass },
  { href: '#stack', label: 'Tech Stack', icon: Cpu },
  { href: '#contact', label: 'Contact', icon: Mail }
];

export function FloatingDock({ theme, onToggleTheme }: FloatingDockProps) {
  return (
    <div className="floating-dock-wrap" aria-label="Quick dock">
      <nav className="floating-dock">
        {DOCK_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.a
              key={item.href}
              href={item.href}
              className="dock-item"
              title={item.label}
              aria-label={item.label}
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            >
              <Icon size={17} />
            </motion.a>
          );
        })}

        <span className="dock-divider" aria-hidden="true" />

        <motion.button
          type="button"
          className="dock-item"
          onClick={onToggleTheme}
          title="Switch theme"
          aria-label="Switch theme"
          whileHover={{ scale: 1.2, y: -5 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </motion.button>
      </nav>
    </div>
  );
}
