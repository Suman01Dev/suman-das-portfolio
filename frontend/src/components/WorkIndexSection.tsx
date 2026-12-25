import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface WorkIndexSectionProps {
  projects: Project[];
  expandedSlug: string | null;
  onToggleSlug: (slug: string | null) => void;
  onStarProject: (slug: string) => Promise<void>;
  onCursorChange: (label: string | null) => void;
}

export function WorkIndexSection({
  projects,
  expandedSlug,
  onToggleSlug,
  onStarProject,
  onCursorChange
}: WorkIndexSectionProps) {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [starringSlug, setStarringSlug] = useState<string | null>(null);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const floatX = useSpring(mouseX, { stiffness: 260, damping: 26 });
  const floatY = useSpring(mouseY, { stiffness: 260, damping: 26 });

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    mouseX.set(e.clientX + 26);
    mouseY.set(e.clientY - 95);
  };

  const handleStar = async (slug: string) => {
    setStarringSlug(slug);
    try {
      await onStarProject(slug);
    } finally {
      setStarringSlug(null);
    }
  };

  return (
    <section
      id="work"
      className="section-block"
      onPointerMove={handleMouseMove}
    >
      <div className="container">
        <span className="section-label">Selected Work ({projects.length})</span>

        <div className="work-index-list">
          {projects.map((project, idx) => {
            const isOpen = expandedSlug === project.slug;
            return (
              <div key={project.slug} className="work-index-row">
                <button
                  type="button"
                  className="work-index-trigger"
                  onClick={() => onToggleSlug(isOpen ? null : project.slug)}
                  onMouseEnter={() => {
                    setHoveredProject(project);
                    onCursorChange(isOpen ? 'CLOSE' : 'VIEW');
                  }}
                  onMouseLeave={() => {
                    setHoveredProject(null);
                    onCursorChange(null);
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--accent-ember)',
                        marginBottom: '0.35rem'
                      }}
                    >
                      0{idx + 1} · {project.domain_tag}
                    </div>
                    <h2 className="work-index-title">{project.title}</h2>
                  </div>

                  <div className="work-index-meta">
                    <div>{project.interactive_demo.pattern}</div>
                    <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {project.interactive_demo.security}
                    </div>
                  </div>

                  <ArrowUpRight
                    size={26}
                    style={{
                      transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                      color: isOpen ? 'var(--accent-ember)' : 'var(--text-secondary)'
                    }}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="work-index-expand">
                        <div>
                          <p
                            style={{
                              margin: '0 0 1.25rem',
                              fontSize: '1.04rem',
                              color: 'var(--text-secondary)'
                            }}
                          >
                            {project.summary}
                          </p>

                          <div style={{ display: 'grid', gap: '0.65rem', marginBottom: '1.25rem' }}>
                            {project.architecture_flow.map((node) => (
                              <div
                                key={node.step}
                                style={{
                                  padding: '0.85rem 1rem',
                                  borderRadius: '12px',
                                  background: 'var(--bg-secondary)',
                                  border: '1px solid var(--border-subtle)'
                                }}
                              >
                                <div
                                  style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.73rem',
                                    color: 'var(--accent-ember)',
                                    marginBottom: '0.18rem'
                                  }}
                                >
                                  {node.step} · {node.node} ({node.role})
                                </div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                                  {node.note}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div
                          style={{
                            padding: '1.25rem',
                            borderRadius: '16px',
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border-subtle)',
                            display: 'grid',
                            gap: '1rem'
                          }}
                        >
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
                                color: 'var(--text-muted)'
                              }}
                            >
                              STACK &amp; ENDORSEMENT
                            </span>

                            <button
                              type="button"
                              className="minimal-btn"
                              onClick={() => handleStar(project.slug)}
                              disabled={starringSlug === project.slug}
                            >
                              <Star
                                size={13}
                                color="var(--accent-ember)"
                                fill={starringSlug === project.slug ? 'currentColor' : 'none'}
                              />
                              <span>{project.stars}</span>
                            </button>
                          </div>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                            {project.tech_stack.map((tech) => (
                              <span key={tech} className="pill-chip" style={{ fontSize: '0.78rem' }}>
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Cursor-Following Preview Card (Desktop) */}
      <AnimatePresence>
        {hoveredProject && expandedSlug !== hoveredProject.slug && (
          <motion.div
            className="floating-hover-card"
            style={{ x: floatX, y: floatY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.16 }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--accent-ember)',
                marginBottom: '0.35rem'
              }}
            >
              {hoveredProject.domain_tag}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.08rem',
                marginBottom: '0.45rem'
              }}
            >
              {hoveredProject.subtitle}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {hoveredProject.tech_stack.slice(0, 4).map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    padding: '0.18rem 0.5rem',
                    borderRadius: '999px',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
