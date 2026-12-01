import { useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { EngineeringLab } from './components/EngineeringLab';
import { FloatingDock } from './components/FloatingDock';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScrollHUD } from './components/ScrollHUD';
import { ScrollStorySection } from './components/ScrollStorySection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { StackMarquee } from './components/StackMarquee';
import { fetchHealth, fetchPortfolio, starProject } from './services/api';
import type { HealthStatus, PortfolioData } from './types/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('portfolio_theme') as 'dark' | 'light') || 'dark';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [portfolioData, healthData] = await Promise.all([
          fetchPortfolio(),
          fetchHealth().catch(() => null)
        ]);
        if (!active) return;
        setPortfolio(portfolioData);
        setHealth(healthData);
      } catch (err) {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to reach Node.js + PostgreSQL backend.'
        );
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const handleStarProject = async (slug: string) => {
    const updated = await starProject(slug);
    setPortfolio((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        projects: prev.projects.map((p) =>
          p.slug === updated.slug ? { ...p, stars: updated.stars } : p
        )
      };
    });
  };

  const handleInquirySaved = (newTotal: number) => {
    setPortfolio((prev) =>
      prev ? { ...prev, stats: { ...prev.stats, totalInquiries: newTotal } } : prev
    );
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <ScrollHUD />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        health={health}
        handleName={portfolio?.profile.studio_handle || 'suman.build()'}
      />

      {error && (
        <main className="container section">
          <div className="glass-card alert-banner error">
            <strong>Backend Connection Needed:</strong> {error}. Start the Node.js API server on
            port 5000.
          </div>
        </main>
      )}

      {!portfolio && !error && (
        <main className="container section">
          <div className="glass-card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Booting interactive portfolio from PostgreSQL...
          </div>
        </main>
      )}

      {portfolio && (
        <main>
          <HeroSection profile={portfolio.profile} theme={theme} />
          <StackMarquee skills={portfolio.skills} />
          <EngineeringLab
            projects={portfolio.projects}
            onStarProject={handleStarProject}
          />
          <ScrollStorySection principles={portfolio.profile.principles} />
          <SkillsMatrix skillGroups={portfolio.skillGroups} />
          <ContactSection
            profile={portfolio.profile}
            totalInquiries={portfolio.stats.totalInquiries}
            onInquirySaved={handleInquirySaved}
          />

          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onToggleTheme={toggleTheme}
            email={portfolio.profile.email}
          />
        </main>
      )}

      <FloatingDock theme={theme} onToggleTheme={toggleTheme} />

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} Suman Das · Built with React, Framer Motion, Node.js &amp;
            PostgreSQL
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
            Press Ctrl+K for Quick Jump
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
