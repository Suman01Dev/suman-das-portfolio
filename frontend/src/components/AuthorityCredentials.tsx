import { motion } from 'framer-motion';
import { Award, Globe2, GraduationCap } from 'lucide-react';

const CREDENTIALS = [
  {
    icon: Globe2,
    kicker: 'Enterprise Delivery · Feb 2023 – Present',
    title: 'Abbacus Technologies · UK Client',
    detail:
      'Leading full-stack feature delivery on SFO 2.0 in Agile sprints with direct UK client collaboration, production deployments, and code reviews.'
  },
  {
    icon: Award,
    kicker: 'Recognition · 2024',
    title: 'Rising Star & Go-Getter of the Month',
    detail:
      'Awarded at Abbacus Technologies for high-velocity enterprise execution, cross-stack ownership, and reliable production problem solving.'
  },
  {
    icon: GraduationCap,
    kicker: 'Academic Foundation · 2023',
    title: 'Master of Computer Applications (9.11 SGPA)',
    detail:
      'Ajay Binay Institute of Technology, Odisha — grounded in software architecture, relational database systems, and algorithmic problem solving.'
  }
];

export function AuthorityCredentials() {
  return (
    <section id="credentials" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="prestige-kicker">Authority &amp; Pedigree</span>
          <h2 className="section-title">
            Proven in <span className="editorial-accent">Production</span>
          </h2>
        </motion.div>

        <div className="credentials-grid">
          {CREDENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                className="luxury-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    display: 'grid',
                    placeItems: 'center',
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1px solid rgba(56, 189, 248, 0.35)',
                    color: 'var(--accent-cyan)',
                    marginBottom: '1rem'
                  }}
                >
                  <Icon size={18} />
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--accent-gold-soft)',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    marginBottom: '0.45rem'
                  }}
                >
                  {item.kicker}
                </div>

                <h3
                  style={{
                    margin: '0 0 0.5rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.18rem'
                  }}
                >
                  {item.title}
                </h3>

                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {item.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
