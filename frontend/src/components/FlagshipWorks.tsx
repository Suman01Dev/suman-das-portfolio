import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, ShieldCheck, Star, X } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface FlagshipWorksProps {
  projects: Project[];
  highlightedSlug: string | null;
  onStarProject: (slug: string) => Promise<void>;
}

export function FlagshipWorks({
  projects,
  highlightedSlug,
  onStarProject
}: FlagshipWorksProps) {
  const [inspectProject, setInspectProject] = useState<Project | null>(null);
  const [starringSlug, setStarringSlug] = useState<string | null>(null);

  const handleStar = async (slug: string) => {
    setStarringSlug(slug);
    try {
      await onStarProject(slug);
    } finally {
      setStarringSlug(null);
    }
  };

  return (
    <section id="work" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="prestige-kicker">Selected Work</span>
          <h2 className="section-title">
            Systems Built for <span className="editorial-accent">Real-World</span> Impact
          </h2>
          <p className="section-subtitle">
            Flagship production platforms and distributed architectures combining crisp client
            experiences with resilient server engineering.
          </p>
        </motion.div>

        <div className="works-grid">
          {projects.map((project, idx) => {
            const isHighlighted = highlightedSlug === project.slug;
            return (
              <motion.article
                key={project.slug}
                className="luxury-card work-card"
                style={
                  isHighlighted
                    ? {
                        borderColor: 'var(--border-gold)',
                        boxShadow: 'var(--shadow-luxury), 0 0 55px -16px rgba(245, 158, 11, 0.35)'
                      }
                    : undefined
                }
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.55rem',
                      marginBottom: '0.85rem'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: 'var(--accent-gold-soft)',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase'
                      }}
                    >
                      {project.domain_tag}
                    </span>
                    {project.interactive_demo.security && (
                      <span className="luxe-pill">
                        <ShieldCheck size={13} style={{ marginRight: '0.35rem', color: 'var(--accent-emerald)' }} />
                        {project.interactive_demo.security}
                      </span>
                    )}
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.45rem, 2.5vw, 2rem)',
                      lineHeight: 1.15
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    style={{
                      margin: '0.45rem 0 0.95rem',
                      color: 'var(--accent-cyan)',
                      fontWeight: 500,
                      fontSize: '0.96rem'
                    }}
                  >
                    {project.subtitle}
                  </p>

                  <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)' }}>
                    {project.summary}
                  </p>

                  <div className="tech-pill-wrap">
                    {project.tech_stack.slice(0, 6).map((tech) => (
                      <span key={tech} className="luxe-pill featured">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="work-impact-panel">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em'
                      }}
                    >
                      Architecture Flow
                    </span>

                    <button
                      type="button"
                      className="icon-btn"
                      style={{ height: '32px', padding: '0 0.72rem' }}
                      onClick={() => handleStar(project.slug)}
                      disabled={starringSlug === project.slug}
                      title="Endorse this architecture"
                    >
                      <Star
                        size={14}
                        color="var(--accent-gold)"
                        fill={starringSlug === project.slug ? 'currentColor' : 'none'}
                      />
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                        {project.stars}
                      </span>
                    </button>
                  </div>

                  <div className="work-flow-pills">
                    {project.architecture_flow.map((node, nIdx) => (
                      <span key={node.step} className="luxe-pill">
                        {node.node}
                        {nIdx < project.architecture_flow.length - 1 ? ' →' : ''}
                      </span>
                    ))}
                  </div>

                  {project.interactive_demo.pattern && (
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.76rem',
                        color: 'var(--text-muted)'
                      }}
                    >
                      Pattern: <strong style={{ color: 'var(--text-primary)' }}>{project.interactive_demo.pattern}</strong>
                    </div>
                  )}

                  <button
                    type="button"
                    className="btn btn-glass"
                    style={{ padding: '0.68rem 1.15rem', fontSize: '0.86rem' }}
                    onClick={() => setInspectProject(project)}
                  >
                    <Layers size={15} color="var(--accent-gold)" />
                    <span>Inspect Architecture Breakdown</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Architecture Modal */}
      <AnimatePresence>
        {inspectProject && (
          <motion.div
            className="modal-overlay"
            onClick={() => setInspectProject(null)}
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="command-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              style={{ padding: '1.6rem' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}
              >
                <div>
                  <span className="prestige-kicker" style={{ marginBottom: '0.55rem' }}>
                    {inspectProject.domain_tag}
                  </span>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                    {inspectProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setInspectProject(null)}
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>

              <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.25rem' }}>
                {inspectProject.architecture_flow.map((step) => (
                  <div
                    key={step.step}
                    style={{
                      padding: '0.9rem 1rem',
                      borderRadius: '14px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: 'var(--accent-gold-soft)',
                        marginBottom: '0.2rem'
                      }}
                    >
                      LAYER {step.step} · {step.node}
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {step.note}
                    </div>
                  </div>
                ))}
              </div>

              <div className="tech-pill-wrap">
                {inspectProject.tech_stack.map((tech) => (
                  <span key={tech} className="luxe-pill featured">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
