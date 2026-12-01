import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform
} from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Cpu,
  Database,
  ExternalLink,
  MapPin,
  Play,
  Server,
  Sparkles
} from 'lucide-react';
import type { Profile } from '../types/portfolio';
import { DeveloperCharacterStage } from './DeveloperCharacterStage';

interface HeroSectionProps {
  profile: Profile;
  theme: 'dark' | 'light';
}

const SIM_STEPS = [
  {
    id: 'ui',
    icon: Sparkles,
    title: 'React & Angular UI',
    detail: 'TypeScript + Motion + RxJS'
  },
  {
    id: 'api',
    icon: Server,
    title: '.NET 8 & Node APIs',
    detail: 'Ocelot + JWT + SignalR'
  },
  {
    id: 'db',
    icon: Database,
    title: 'PostgreSQL & SQL',
    detail: 'Indexed JSONB + Dapper'
  },
  {
    id: 'ai',
    icon: Cpu,
    title: 'Azure + Docker + AI',
    detail: 'Claude · Codex · CI/CD'
  }
];

export function HeroSection({ profile, theme }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [pillarIndex, setPillarIndex] = useState(0);
  const [activeHop, setActiveHop] = useState(0);
  const [chromeTab, setChromeTab] = useState<'pipeline' | 'manifest'>('pipeline');
  const [istTime, setIstTime] = useState('');

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const bentoY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(new Date())
      );
    };
    updateClock();
    const t = setInterval(updateClock, 30000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setPillarIndex((prev) => (prev + 1) % profile.focus_pillars.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [profile.focus_pillars.length]);

  useEffect(() => {
    const pulse = setInterval(() => {
      setActiveHop((prev) => (prev + 1) % SIM_STEPS.length);
    }, 1550);
    return () => clearInterval(pulse);
  }, []);

  return (
    <section id="top" ref={heroRef} className="hero">
      <div className="container">
        <div className="hero-stage-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-top-meta">
              <div className="pillar-rotator">
                <span className="status-dot" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={profile.focus_pillars[pillarIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    {profile.focus_pillars[pillarIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--text-muted)'
                }}
              >
                ©{new Date().getFullYear()} · SUMAN DAS
              </span>
            </div>

            <h1 className="hero-headline">
              Engineering systems that feel{' '}
              <span className="serif-italic">effortless</span>, built to change the world.
            </h1>

            <p className="hero-lead-copy">
              I&apos;m <strong>{profile.full_name}</strong> — crafting{' '}
              <strong>fluid React &amp; Angular interfaces</strong> wired to{' '}
              <strong>.NET 8, Node.js &amp; PostgreSQL</strong> backends, driven by curiosity and
              modern AI-assisted engineering.
            </p>

            <div className="hero-cta-row">
              <a href="#lab" className="btn btn-primary">
                <span>Explore Live Lab</span>
                <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Start a Conversation</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <DeveloperCharacterStage theme={theme} />
          </motion.div>
        </div>

        <motion.div
          className="hero-bento"
          style={{ y: bentoY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left Tile: macOS Browser Window Preview */}
          <div className="macos-frame">
            <div className="macos-topbar">
              <div className="traffic-lights" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <span className="macos-url-bar">suman.build/pipeline</span>

              <div style={{ display: 'inline-flex', gap: '0.3rem' }}>
                <button
                  type="button"
                  className="icon-btn"
                  style={{
                    height: '28px',
                    padding: '0 0.65rem',
                    fontSize: '0.74rem',
                    borderColor: chromeTab === 'pipeline' ? 'var(--accent-cyan)' : undefined
                  }}
                  onClick={() => setChromeTab('pipeline')}
                >
                  Pipeline
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  style={{
                    height: '28px',
                    padding: '0 0.65rem',
                    fontSize: '0.74rem',
                    borderColor: chromeTab === 'manifest' ? 'var(--accent-cyan)' : undefined
                  }}
                  onClick={() => setChromeTab('manifest')}
                >
                  Stack
                </button>
              </div>
            </div>

            <div style={{ padding: '1.25rem' }}>
              {chromeTab === 'pipeline' ? (
                <>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.9rem'
                    }}
                  >
                    <span className="tag accent">Interactive Runtime Topology</span>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ height: '30px', fontSize: '0.75rem' }}
                      onClick={() => setActiveHop((prev) => (prev + 1) % SIM_STEPS.length)}
                    >
                      <Play size={12} />
                      <span>Step Hop</span>
                    </button>
                  </div>

                  <div className="stage-nodes">
                    {SIM_STEPS.map((step, idx) => {
                      const Icon = step.icon;
                      const lit = activeHop === idx;
                      return (
                        <motion.div
                          key={step.id}
                          className={`stage-node ${lit ? 'lit' : ''}`}
                          onClick={() => setActiveHop(idx)}
                          whileHover={{ scale: 1.02 }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.72rem' }}>
                            <div
                              style={{
                                width: '34px',
                                height: '34px',
                                borderRadius: '10px',
                                display: 'grid',
                                placeItems: 'center',
                                background: lit
                                  ? 'linear-gradient(135deg, var(--accent-cyan), var(--accent-indigo))'
                                  : 'var(--bg-card)',
                                color: lit ? '#ffffff' : 'var(--accent-cyan)',
                                border: '1px solid var(--border-subtle)'
                              }}
                            >
                              <Icon size={16} />
                            </div>
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                                {step.title}
                              </div>
                              <div
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '0.71rem',
                                  color: 'var(--text-muted)'
                                }}
                              >
                                {step.detail}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <pre
                  style={{
                    margin: 0,
                    padding: '1rem',
                    borderRadius: '14px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    lineHeight: 1.65,
                    color: 'var(--text-secondary)',
                    overflowX: 'auto'
                  }}
                >
{`{
  "frontend": ["React", "Angular 16", "TypeScript", "RxJS"],
  "backend": [".NET 8", "C#", "ASP.NET Core", "Node.js", "SignalR"],
  "data": ["PostgreSQL", "SQL Server", "MySQL", "EF Core", "Dapper"],
  "cloud": ["Docker", "Microsoft Azure", "GitHub Actions", "Azure DevOps"],
  "ai": ["Claude Code", "OpenAI Codex", "Cursor", "GitHub Copilot"]
}`}
                </pre>
              )}
            </div>
          </div>

          {/* Right Bento Column */}
          <div className="bento-side-stack">
            <div className="bento-tile">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span className="available-pill">
                  <span className="status-dot" />
                  Open to Work
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)'
                  }}
                >
                  <Clock size={13} />
                  {istTime || 'IST'}
                </span>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.12rem' }}>
                  Full-Stack &amp; Distributed Systems
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.86rem',
                    marginTop: '0.3rem'
                  }}
                >
                  <MapPin size={14} color="var(--accent-cyan)" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            <div className="bento-tile">
              <span className="tag" style={{ width: 'fit-content' }}>
                Core Stack Focus
              </span>
              <div className="tech-pill-wrap">
                {['React', '.NET 8', 'Angular 16', 'Node.js', 'PostgreSQL', 'Docker', 'Azure'].map(
                  (item) => (
                    <span key={item} className="skill-chip core">
                      {item}
                    </span>
                  )
                )}
              </div>
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--accent-cyan)',
                  textDecoration: 'none'
                }}
              >
                <span>linkedin.com/in/suman-das-dev01</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
