import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Skill } from '../types/portfolio';

interface CraftExplorerProps {
  skillGroups: Record<string, Skill[]>;
}

const CRAFT_CHAPTERS = [
  {
    id: 'Backend & APIs',
    title: '01 · Distributed Backends',
    headline: 'Layered .NET 8 & Node.js services engineered for predictable scale.',
    detail:
      'Clean API -> Services -> Repositories architecture with Dependency Injection, Entity Framework Core, Dapper speedups, SignalR real-time channels, and Swagger/OpenAPI contracts.'
  },
  {
    id: 'Frontend Systems',
    title: '02 · Expressive Interfaces',
    headline: 'Fluid React & Angular experiences built with strict TypeScript.',
    detail:
      'Lazy-loaded enterprise modules, reactive RxJS pipelines, silent 401 refresh interceptors, and physics-driven React motion that feels natural across every viewport.'
  },
  {
    id: 'Databases & Tuning',
    title: '03 · High-Throughput Data',
    headline: 'PostgreSQL & SQL Server tuned from execution plans up.',
    detail:
      'Composite indexing, optimized stored procedures, and LINQ execution tuning that cut production report and page latency by 30–40%.'
  },
  {
    id: 'Security & Gateway',
    title: '04 · Zero-Trust Boundaries',
    headline: 'Ocelot API Gateways paired with rotating JWT & AES session guards.',
    detail:
      'Isolated database-per-service ownership, DB-driven page/action permissions, OAuth, and single-session encrypted token authentication.'
  },
  {
    id: 'Cloud & CI/CD',
    title: '05 · Cloud, ERPs & AI Velocity',
    headline: 'Dockerized Azure pipelines accelerated with modern AI agents.',
    detail:
      'Automated GitHub Actions & Azure DevOps pipelines, retry-safe HansaWorld ERP & Tally Prime integrations, and Claude Code / Codex / Cursor workflows.'
  }
];

export function CraftExplorer({ skillGroups }: CraftExplorerProps) {
  const [activeId, setActiveId] = useState(CRAFT_CHAPTERS[0].id);
  const current =
    CRAFT_CHAPTERS.find((c) => c.id === activeId) || CRAFT_CHAPTERS[0];

  const activeSkills =
    activeId === 'Cloud & CI/CD'
      ? [
          ...(skillGroups['Cloud & CI/CD'] || []),
          ...(skillGroups['AI SDLC & Integrations'] || [])
        ]
      : skillGroups[activeId] || [];

  return (
    <section id="craft" className="section-block">
      <div className="container">
        <span className="section-label">Engineering Craft &amp; Stack</span>

        <div className="craft-shell">
          <div className="craft-nav" role="tablist" aria-label="Engineering craft domains">
            {CRAFT_CHAPTERS.map((chapter) => {
              const active = chapter.id === activeId;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`craft-tab ${active ? 'active' : ''}`}
                  onClick={() => setActiveId(chapter.id)}
                >
                  <span>{chapter.title}</span>
                  <ArrowRight
                    size={16}
                    style={{
                      opacity: active ? 1 : 0.3,
                      color: active ? 'var(--accent-ember)' : 'inherit'
                    }}
                  />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="craft-stage"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    color: 'var(--accent-ember)',
                    marginBottom: '0.75rem'
                  }}
                >
                  {current.id.toUpperCase()}
                </div>
                <h3
                  style={{
                    margin: '0 0 0.85rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.45rem, 2.5vw, 2.05rem)',
                    lineHeight: 1.15
                  }}
                >
                  {current.headline}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '1rem' }}>
                  {current.detail}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {activeSkills.map((skill) => (
                  <span key={skill.name} className="pill-chip">
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="impact-row">
          <div>
            <div className="impact-num">4+ Yrs</div>
            <div className="impact-cap">ENTERPRISE PRODUCTION</div>
          </div>
          <div>
            <div className="impact-num">30–40%</div>
            <div className="impact-cap">QUERY &amp; REPORT SPEEDUP</div>
          </div>
          <div>
            <div className="impact-num">8+</div>
            <div className="impact-cap">LAZY ANGULAR MODULES</div>
          </div>
          <div>
            <div className="impact-num">200+</div>
            <div className="impact-cap">AUTOMATED REPORTS</div>
          </div>
        </div>
      </div>
    </section>
  );
}
