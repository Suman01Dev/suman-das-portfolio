import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Bookmark, Play, ShieldCheck, Zap } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ArchitectureTraceLabProps {
  projects: Project[];
  selectedSlug: string;
  onSelectSlug: (slug: string) => void;
  onStarProject: (slug: string) => Promise<void>;
}

export function ArchitectureTraceLab({
  projects,
  selectedSlug,
  onSelectSlug,
  onStarProject
}: ArchitectureTraceLabProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [traceRunKey, setTraceRunKey] = useState(0);
  const [starring, setStarring] = useState(false);

  const activeProject =
    projects.find((p) => p.slug === selectedSlug) || projects[0];

  useEffect(() => {
    setActiveStepIdx(0);
    setTraceRunKey((k) => k + 1);
  }, [activeProject?.slug]);

  if (!activeProject) return null;

  const spans = activeProject.interactive_demo.traceSpans || [];
  const totalMs =
    spans.length > 0
      ? Math.max(...spans.map((s) => s.startMs + s.durationMs), 100)
      : 120;

  const activeStep =
    activeProject.architecture_flow[activeStepIdx] ||
    activeProject.architecture_flow[0];

  const handleStar = async () => {
    setStarring(true);
    try {
      await onStarProject(activeProject.slug);
    } finally {
      setStarring(false);
    }
  };

  return (
    <section id="systems" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="coord-eyebrow">01 // LIVE ARCHITECTURE PROOFS</span>
          <h2 className="section-title">Request-Trace Waterfall &amp; System Topology</h2>
          <p className="section-subtitle">
            Select a production or distributed blueprint below to inspect how requests traverse
            edge security, domain orchestration, and database tuning—click any span to examine
            implementation details.
          </p>
        </motion.div>

        <div className="lab-tabs" role="tablist" aria-label="Architecture proofs">
          {projects.map((project) => {
            const selected = project.slug === activeProject.slug;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`lab-tab-btn ${selected ? 'active' : ''}`}
                onClick={() => onSelectSlug(project.slug)}
              >
                {project.domain_tag}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={activeProject.slug}
            className="blueprint-card"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                marginBottom: '0.85rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.55rem' }}>
                  {activeProject.interactive_demo.latency && (
                    <span className="tag amber">
                      <Activity size={12} />
                      {activeProject.interactive_demo.latency}
                    </span>
                  )}
                  {activeProject.interactive_demo.pattern && (
                    <span className="tag cyan">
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
                    fontSize: 'clamp(1.35rem, 2.3vw, 1.85rem)'
                  }}
                >
                  {activeProject.title}
                </h3>
                <p style={{ margin: '0.25rem 0 0', color: 'var(--accent-cyan-text)', fontWeight: 500 }}>
                  {activeProject.subtitle}
                </p>
              </div>

              <div style={{ display: 'inline-flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setTraceRunKey((k) => k + 1)}
                >
                  <Play size={13} color="var(--accent-amber)" />
                  <span>Simulate Trace</span>
                </button>

                <button
                  type="button"
                  className="icon-btn"
                  onClick={handleStar}
                  disabled={starring}
                  title="Endorse architecture (saved to PostgreSQL)"
                >
                  <Bookmark size={14} color="var(--accent-amber)" />
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{activeProject.stars}</span>
                </button>
              </div>
            </div>

            <p style={{ margin: 0, color: 'var(--text-secondary)', maxWidth: '76ch' }}>
              {activeProject.summary}
            </p>

            {/* Request-Trace Waterfall */}
            <div className="waterfall-wrap">
              <div className="waterfall-ruler" aria-hidden="true">
                <span>0ms</span>
                <span>{Math.round(totalMs * 0.25)}ms</span>
                <span>{Math.round(totalMs * 0.5)}ms</span>
                <span>{Math.round(totalMs * 0.75)}ms</span>
                <span>{totalMs}ms</span>
              </div>

              <div className="waterfall-rows">
                {spans.map((span, idx) => {
                  const leftPct = (span.startMs / totalMs) * 100;
                  const widthPct = Math.max(8, (span.durationMs / totalMs) * 100);
                  const isActive = activeStepIdx === idx;

                  return (
                    <button
                      key={`${activeProject.slug}-${span.service}-${traceRunKey}`}
                      type="button"
                      className={`waterfall-row ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveStepIdx(idx)}
                    >
                      <span className="waterfall-service">{span.service}</span>
                      <div className="waterfall-track">
                        <motion.div
                          className={`waterfall-bar ${span.color}`}
                          style={{ left: `${leftPct}%` }}
                          initial={{ width: '0%' }}
                          animate={{ width: `${widthPct}%` }}
                          transition={{
                            duration: 0.45,
                            delay: idx * 0.12,
                            ease: [0.22, 1, 0.36, 1]
                          }}
                        />
                      </div>
                      <span className="waterfall-ms">{span.durationMs}ms</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeStep && (
              <div
                style={{
                  padding: '0.95rem 1.1rem',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  borderLeft: '3px solid var(--accent-amber)',
                  marginBottom: '1.2rem',
                  color: 'var(--text-secondary)'
                }}
              >
                <strong style={{ color: 'var(--text-primary)' }}>
                  [{activeStep.step}] {activeStep.node} ({activeStep.role}):
                </strong>{' '}
                {activeStep.note}
              </div>
            )}

            <div className="tech-pill-wrap">
              {activeProject.tech_stack.map((tech) => (
                <span key={tech} className="skill-chip core">
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
