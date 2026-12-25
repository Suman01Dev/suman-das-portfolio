import { useEffect, useState } from 'react';
import { ArchitectureTraceLab } from './components/ArchitectureTraceLab';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProofSection } from './components/ProofSection';
import { ScrollHUD } from './components/ScrollHUD';
import { SkillsMatrix } from './components/SkillsMatrix';
import { fetchHealth, fetchPortfolio, starProject } from './services/api';
import type { HealthStatus, PortfolioData } from './types/portfolio';

const TECH_TO_SLUG: Record<string, string> = {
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
  const [selectedSlug, setSelectedSlug] = useState('zero-trust-api-mesh');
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
        if (portfolioData.projects[0]?.slug) {
          setSelectedSlug(portfolioData.projects[0].slug);
        }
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
    const targetSlug = TECH_TO_SLUG[techLabel];
    if (targetSlug) {
      setSelectedSlug(targetSlug);
    }
    document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' });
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
        handleName={portfolio?.profile.studio_handle || 'SD // Suman Das'}
      />

      {error && (
        <main className="container section">
          <div className="blueprint-card alert-banner error">
            <strong>Backend Connection Needed:</strong> {error}.
          </div>
        </main>
      )}

      {!portfolio && !error && (
        <main className="container section">
          <div className="blueprint-card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Initializing portfolio blueprint...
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
          <ArchitectureTraceLab
            projects={portfolio.projects}
            selectedSlug={selectedSlug}
            onSelectSlug={setSelectedSlug}
            onStarProject={handleStarProject}
          />
          <ProofSection principles={portfolio.profile.principles} />
          <SkillsMatrix skillGroups={portfolio.skillGroups} />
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
            © {new Date().getFullYear()} Suman Das · React + Node.js + PostgreSQL
          </span>
          <span>Press Ctrl+K for Quick Jump</span>
        </div>
      </footer>
    </>
  );
}

export default App;
