import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { DeveloperCharacterStage } from './DeveloperCharacterStage';

interface HeroSectionProps {
  profile: Profile;
  theme: 'dark' | 'light';
  onSelectTech: (techLabel: string) => void;
}

const AUTHORITY_METRICS = [
  { value: '4+ Yrs', label: 'Enterprise Production Delivery' },
  { value: 'UK Scale', label: 'Direct Client Commerce & WMS' },
  { value: '30–40%', label: 'Query & Report Speedup' },
  { value: '200+', label: 'Mission-Critical Reports' }
];

export function HeroSection({ profile, theme, onSelectTech }: HeroSectionProps) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="prestige-kicker" style={{ marginBottom: '1.15rem' }}>
              <Sparkles size={13} />
              Senior-Grade Full-Stack Engineer · Open Worldwide
            </span>

            <h1 className="hero-headline">
              Engineering Flagship Software That{' '}
              <span className="editorial-accent">Commands</span> Scale.
            </h1>

            <p className="hero-bio">
              I&apos;m <strong>{profile.full_name}</strong> — architecting{' '}
              <strong>.NET 8</strong>, <strong>React</strong>, <strong>Angular</strong>, and{' '}
              <strong>PostgreSQL</strong> platforms trusted across UK enterprise commerce,
              real-time logistics, and distributed cloud ecosystems.
            </p>

            <div className="hero-cta-row">
              <a href="#work" className="btn btn-prestige">
                <span>Explore Selected Work</span>
                <ArrowUpRight size={17} />
              </a>
              <a href="#contact" className="btn btn-glass">
                <span>Start a Conversation</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <DeveloperCharacterStage theme={theme} onSelectTech={onSelectTech} />
          </motion.div>
        </div>

        <motion.div
          className="authority-strip"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {AUTHORITY_METRICS.map((item) => (
            <div key={item.label}>
              <div className="authority-stat-val">{item.value}</div>
              <div className="authority-stat-lbl">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
