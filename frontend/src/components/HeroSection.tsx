import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { DeveloperCharacterStage } from './DeveloperCharacterStage';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  profile: Profile;
  theme: 'dark' | 'light';
  onSelectTech: (techLabel: string) => void;
  onCursorChange: (label: string | null) => void;
}

export function HeroSection({
  profile,
  theme,
  onSelectTech,
  onCursorChange
}: HeroSectionProps) {
  return (
    <section id="top" className="hero-monolith">
      <div className="container hero-top-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-kicker">
            <span className="pulse-dot" />
            <span>Available Worldwide · Ahmedabad, India</span>
          </div>

          <h1 className="hero-statement">
            Senior Full-Stack Engineer shaping <span>resilient</span> systems &amp; interfaces.
          </h1>

          <p className="hero-sub">
            Building high-velocity <strong>.NET 8</strong>, <strong>React</strong>,{' '}
            <strong>Angular</strong>, and <strong>PostgreSQL</strong> software across UK
            enterprise commerce, logistics, and distributed cloud architectures.
          </p>

          <div className="hero-actions">
            <MagneticButton href="#contact" onCursorChange={onCursorChange}>
              <span>Get in Touch</span>
              <ArrowUpRight size={17} />
            </MagneticButton>

            <a
              href="#work"
              className="ghost-link"
              onMouseEnter={() => onCursorChange('VIEW')}
              onMouseLeave={() => onCursorChange(null)}
            >
              <span>Selected Work</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <DeveloperCharacterStage theme={theme} onSelectTech={onSelectTech} />
        </motion.div>
      </div>

      {/* Massive Edge-to-Edge Kinetic Name Marquee */}
      <div className="kinetic-name-marquee" aria-hidden="true">
        <div className="kinetic-name-track">
          <span className="kinetic-name-text">
            {profile.full_name.toUpperCase()} <span className="kinetic-name-sep">—</span>{' '}
            FULL-STACK ARCHITECT <span className="kinetic-name-sep">—</span>
          </span>
          <span className="kinetic-name-text">
            {profile.full_name.toUpperCase()} <span className="kinetic-name-sep">—</span>{' '}
            FULL-STACK ARCHITECT <span className="kinetic-name-sep">—</span>
          </span>
        </div>
      </div>
    </section>
  );
}
