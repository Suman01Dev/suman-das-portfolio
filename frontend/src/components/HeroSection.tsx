import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { DeveloperCharacterStage } from './DeveloperCharacterStage';

interface HeroSectionProps {
  profile: Profile;
  theme: 'dark' | 'light';
  onSelectTech: (techLabel: string) => void;
}

const PROOF_METRICS = [
  { value: '4+ Yrs', label: 'Production' },
  { value: '30–40%', label: 'Faster Queries' },
  { value: '8+', label: 'Angular Modules' },
  { value: '200+', label: 'Enterprise Reports' }
];

export function HeroSection({ profile, theme, onSelectTech }: HeroSectionProps) {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="coord-eyebrow" style={{ marginBottom: '0.9rem' }}>
            00 // FULL-STACK ARCHITECT · AHMEDABAD, INDIA
          </span>

          <h1 className="hero-headline">{profile.tagline}</h1>

          <p className="hero-bio">{profile.bio}</p>

          <div className="hero-cta-row">
            <a href="#systems" className="btn btn-copper">
              <span>Inspect Live Systems</span>
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-outline">
              <span>Start a Project</span>
            </a>
          </div>

          <div className="proof-bar" aria-label="Production impact metrics">
            {PROOF_METRICS.map((item) => (
              <div key={item.label} className="proof-metric">
                <div className="proof-metric-val">{item.value}</div>
                <div className="proof-metric-lbl">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <DeveloperCharacterStage theme={theme} onSelectTech={onSelectTech} />
        </motion.div>
      </div>
    </section>
  );
}
