import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import type { EngineeringPrinciple } from '../types/portfolio';

interface ScrollStorySectionProps {
  principles: EngineeringPrinciple[];
}

export function ScrollStorySection({ principles }: ScrollStorySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = principles[activeIndex] || principles[0];

  if (!current) return null;

  return (
    <section id="craft" className="section">
      <div className="container story-grid">
        <div className="story-sticky">
          <div className="section-header" style={{ marginBottom: '1.25rem' }}>
            <span className="eyebrow">
              <Compass size={14} />
              Engineering Philosophy
            </span>
            <h2 className="section-title">
              How I <span className="serif-italic">architect</span> &amp; ship
            </h2>
            <p className="section-subtitle">
              Scroll through the four principles guiding every interface, API contract, and data
              layer I build.
            </p>
          </div>

          <div className="glass-card" style={{ textAlign: 'center' }}>
            <motion.div
              key={current.index}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="compass-ring"
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    color: 'var(--accent-cyan)',
                    marginBottom: '0.4rem'
                  }}
                >
                  CHAPTER {current.index} · {current.eyebrow}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    lineHeight: 1.2,
                    marginBottom: '0.85rem'
                  }}
                >
                  {current.title}
                </div>
                <div className="tech-pill-wrap" style={{ justifyContent: 'center' }}>
                  {current.stack.map((item) => (
                    <span key={item} className="tag accent">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="story-cards">
          {principles.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.article
                key={item.index}
                className={`glass-card story-card ${isActive ? 'active' : ''}`}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ amount: 0.55 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                onViewportEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.55rem'
                  }}
                >
                  <span className="tag accent">
                    {item.index} · {item.eyebrow}
                  </span>
                </div>

                <h3
                  style={{
                    margin: '0 0 0.5rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem'
                  }}
                >
                  {item.title}
                </h3>

                <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>

                <div className="tech-pill-wrap">
                  {item.stack.map((tech) => (
                    <span key={tech} className="skill-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
