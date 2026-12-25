import { motion } from 'framer-motion';
import type { EngineeringPrinciple } from '../types/portfolio';

interface ProofSectionProps {
  principles: EngineeringPrinciple[];
}

export function ProofSection({ principles }: ProofSectionProps) {
  return (
    <section id="proof" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="coord-eyebrow">02 // ENGINEERING CASE PROOFS</span>
          <h2 className="section-title">Production Outcomes &amp; Delivery Craft</h2>
          <p className="section-subtitle">
            Concrete systems shipped across enterprise e-commerce, warehouse logistics,
            microservices, query optimization, and AI-assisted SDLC workflows.
          </p>
        </motion.div>

        <div className="proof-grid">
          {principles.map((item, idx) => (
            <motion.article
              key={item.index}
              className="blueprint-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.7rem'
                }}
              >
                <span className="tag amber">{item.index} // {item.eyebrow}</span>
              </div>

              <h3
                style={{
                  margin: '0 0 0.55rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem'
                }}
              >
                {item.title}
              </h3>

              <p style={{ margin: '0 0 1.05rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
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
          ))}
        </div>
      </div>
    </section>
  );
}
