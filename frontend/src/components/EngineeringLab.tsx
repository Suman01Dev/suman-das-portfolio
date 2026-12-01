import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Layers, Play, ShieldCheck, Zap } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface EngineeringLabProps {
  projects: Project[];
  onStarProject: (slug: string) => Promise<void>;
}

export function EngineeringLab({ projects, onStarProject }: EngineeringLabProps) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug || '');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [starring, setStarring] = useState(false);

  const activeProject = projects.find((p) => p.slug === activeSlug) || projects[0];

  useEffect(() => {
    setActiveStepIdx(0);
  }, [activeSlug]);

  useEffect(() => {
    if (!isPlaying || !activeProject?.architecture_flow.length) return;
    const timer = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % activeProject.architecture_flow.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isPlaying, activeProject]);

  if (!activeProject) return null;

  const activeStep =
    activeProject.architecture_flow[activeStepIdx] || activeProject.architecture_flow[0];

  const handleStar = async () => {
    setStarring(true);
    try {
      await onStarProject(activeProject.slug);
    } finally {
      setStarring(false);
    }
  };

  return (
    <section id="lab" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">
            <Layers size={14} />
            Interactive Architecture Lab
          </span>
          <h2 className="section-title">
            Blueprints in <span className="serif-italic">motion</span>
          </h2>
          <p className="section-subtitle">
            Switch between interactive system concepts and step through how requests, security
            tokens, and data flow across each stack.
          </p>
        </motion.div>

        <div className="lab-tabs" role="tablist" aria-label="Architecture blueprints">
          {projects.map((project) => {
            const selected = project.slug === activeProject.slug;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`lab-tab-btn ${selected ? 'active' : ''}`}
                onClick={() => setActiveSlug(project.slug)}
              >
                {selected && (
                  <motion.span
                    layoutId="lab-tab-indicator"
                    className="lab-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                {project.domain_tag}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={activeProject.slug}
            className="macos-frame"
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="macos-topbar">
              <div className="traffic-lights" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <span className="macos-url-bar">lab.suman.build/{activeProject.slug}</span>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ height: '30px', fontSize: '0.75rem' }}
                  onClick={() => setIsPlaying((p) => !p)}
                >
                  <Play size={12} />
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <motion.button
                  type="button"
                  className="bookmark-btn"
                  onClick={handleStar}
                  disabled={starring}
                  whileTap={{ scale: 0.92 }}
                  title="Bookmark / Appreciate in PostgreSQL"
                >
                  <Bookmark size={14} fill={starring ? 'currentColor' : 'none'} />
                  <span>{activeProject.stars}</span>
                </motion.button>
              </div>
            </div>

            <div style={{ padding: 'clamp(1.25rem, 2.8vw, 2rem)' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '0.75rem'
                }}
              >
                <span className="tag accent">{activeProject.domain_tag}</span>
                {activeProject.interactive_demo.pattern && (
                  <span className="tag">
                    <Zap size={12} />
                    {activeProject.interactive_demo.pattern}
                  </span>
                )}
                {activeProject.interactive_demo.security && (
                  <span className="tag">
                    <ShieldCheck size={12} />
                    {activeProject.interactive_demo.security}
                  </span>
                )}
              </div>

              <h3
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.45rem, 2.5vw, 2rem)'
                }}
              >
                {activeProject.title}
              </h3>
              <p style={{ margin: '0.25rem 0 0.95rem', color: 'var(--accent-cyan)', fontWeight: 500 }}>
                {activeProject.subtitle}
              </p>

              <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '74ch' }}>
                {activeProject.summary}
              </p>

              <div className="flow-grid">
                {activeProject.architecture_flow.map((node, idx) => {
                  const active = activeStepIdx === idx;
                  return (
                    <button
                      key={node.step}
                      type="button"
                      className={`flow-node-btn ${active ? 'active' : ''}`}
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStepIdx(idx);
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--accent-cyan)'
                        }}
                      >
                        <span>NODE {node.step}</span>
                        <span>{node.role}</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: '0.35rem' }}>
                        {node.node}
                      </div>
                      {active && (
                        <motion.div
                          layoutId="flow-active-bar"
                          style={{
                            height: '3px',
                            borderRadius: '99px',
                            background:
                              'linear-gradient(90deg, var(--accent-cyan), var(--accent-indigo))',
                            marginTop: '0.65rem'
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {activeStep && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeProject.slug}-${activeStep.step}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    style={{
                      padding: '0.95rem 1.1rem',
                      borderRadius: '14px',
                      background: 'var(--bg-secondary)',
                      border: '1px dashed var(--border-strong)',
                      marginBottom: '1.25rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <strong style={{ color: 'var(--text-primary)' }}>
                      [{activeStep.step}] {activeStep.node} — {activeStep.role}:
                    </strong>{' '}
                    {activeStep.note}
                  </motion.div>
                </AnimatePresence>
              )}

              <div className="tech-pill-wrap">
                {activeProject.tech_stack.map((tech) => (
                  <span key={tech} className="skill-chip core">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
