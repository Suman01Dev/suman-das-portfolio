import { motion } from 'framer-motion';
import { Bot, Cloud, Cpu, Database, Layout, Server } from 'lucide-react';
import type { Skill } from '../types/portfolio';

interface CapabilitiesBentoProps {
  skillGroups: Record<string, Skill[]>;
}

export function CapabilitiesBento({ skillGroups }: CapabilitiesBentoProps) {
  const cards = [
    {
      span: 'bento-span-3',
      icon: Server,
      kicker: 'Core Architecture',
      title: 'Enterprise Backends & Microservices',
      summary:
        'Versioned .NET 8 Web APIs, Node.js orchestration, Ocelot gateways, and zero-trust JWT/AES session security built on SOLID layered boundaries.',
      skills: [
        ...(skillGroups['Backend & APIs'] || []),
        ...(skillGroups['Security & Gateway'] || []).slice(0, 4)
      ]
    },
    {
      span: 'bento-span-3',
      icon: Layout,
      kicker: 'Client Experience',
      title: 'Flagship React & Angular Interfaces',
      summary:
        'Responsive TypeScript applications with lazy-loaded modules, reactive RxJS flows, HTTP auth interceptors, and fluid motion design.',
      skills: skillGroups['Frontend Systems'] || []
    },
    {
      span: 'bento-span-2',
      icon: Database,
      kicker: 'High-Throughput Data',
      title: 'PostgreSQL & SQL Server',
      summary:
        'Composite indexing, stored procedures, EF Core, and Dapper query plans tuned for 30–40% faster responses.',
      skills: skillGroups['Databases & Tuning'] || []
    },
    {
      span: 'bento-span-2',
      icon: Cloud,
      kicker: 'Infrastructure',
      title: 'Azure, Docker & CI/CD',
      summary:
        'Containerized microservices, automated GitHub Actions & Azure DevOps pipelines, and zero-friction IIS/Azure releases.',
      skills: skillGroups['Cloud & CI/CD'] || []
    },
    {
      span: 'bento-span-2',
      icon: Bot,
      kicker: 'Velocity & Ecosystem',
      title: 'AI-Native SDLC & ERPs',
      summary:
        'Claude Code, Codex, and Cursor paired with HansaWorld ERP, Tally Prime, SignalR, Firebase FCM, and Bold Reports.',
      skills: skillGroups['AI SDLC & Integrations'] || []
    }
  ];

  return (
    <section id="capabilities" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="prestige-kicker">
            <Cpu size={13} />
            Capabilities
          </span>
          <h2 className="section-title">
            Full-Spectrum <span className="editorial-accent">Engineering</span> Mastery
          </h2>
          <p className="section-subtitle">
            Every layer of the modern stack—from high-craft UI motion to distributed gateways,
            relational tuning, and cloud automation.
          </p>
        </motion.div>

        <div className="luxury-bento">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                className={`luxury-card ${card.span}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.9rem'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--accent-gold-soft)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em'
                    }}
                  >
                    {card.kicker}
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '11px',
                      display: 'grid',
                      placeItems: 'center',
                      background: 'rgba(245, 158, 11, 0.1)',
                      border: '1px solid var(--border-gold)',
                      color: 'var(--accent-gold)'
                    }}
                  >
                    <Icon size={17} />
                  </div>
                </div>

                <h3
                  style={{
                    margin: '0 0 0.55rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.28rem'
                  }}
                >
                  {card.title}
                </h3>

                <p
                  style={{
                    margin: '0 0 1.15rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.93rem'
                  }}
                >
                  {card.summary}
                </p>

                <div className="tech-pill-wrap">
                  {card.skills.map((skill) => (
                    <span
                      key={`${card.title}-${skill.name}`}
                      className={`luxe-pill ${skill.is_core ? 'featured' : ''}`}
                    >
                      {skill.name}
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
