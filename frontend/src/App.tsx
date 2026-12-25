import { useEffect, useState } from 'react';
import { AuthorityCredentials } from './components/AuthorityCredentials';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { FlagshipWorks } from './components/FlagshipWorks';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScrollHUD } from './components/ScrollHUD';
import { fetchHealth, fetchPortfolio, starProject } from './services/api';
import type { HealthStatus, PortfolioData } from './types/portfolio';

const TECH_TO_WORK: Record<string, string> = {
  Azure: 'sfo-wms-enterprise-pipeline',
  '.NET 8': 'zero-trust-api-mesh',
  Angular: 'sfo-wms-enterprise-pipeline',
  React: 'realtime-react-node-postgres',
  'Node.js': 'realtime-react-node-postgres',
  PostgreSQL: 'realtime-react-node-postgres'
};

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('portfolio_theme') as 'dark' | 'light') || 'dark';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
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

  const handleSelectTech = (techLabel: string) => {
    const slug = TECH_TO_WORK[techLabel];
    if (slug) {
      setHighlightedSlug(slug);
    }
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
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
      />

      {error && (
        <main className="container section">
          <div className="luxury-card alert-banner error">
            <strong>Service Notice:</strong> {error}.
          </div>
        </main>
      )}

      {!portfolio && !error && (
        <main className="container section">
          <div className="luxury-card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Loading Suman Das&apos;s flagship portfolio...
          </div>
        </main>
      )}

      {portfolio && (
        <main>
          <HeroSection
            profile={portfolio.profile}
            theme={theme}
            onSelectTech={handleSelectTech}
          />
          <FlagshipWorks
            projects={portfolio.projects}
            highlightedSlug={highlightedSlug}
            onStarProject={handleStarProject}
          />
          <CapabilitiesBento skillGroups={portfolio.skillGroups} />
          <AuthorityCredentials />
          <ContactSection
            profile={portfolio.profile}
            health={health}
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

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} Suman Das · Engineered with React, Node.js &amp; PostgreSQL
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
            Press Ctrl+K to navigate
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
