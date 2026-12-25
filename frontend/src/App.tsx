import { useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CraftExplorer } from './components/CraftExplorer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { RecognitionSection } from './components/RecognitionSection';
import { ScrollHUD } from './components/ScrollHUD';
import { WorkIndexSection } from './components/WorkIndexSection';
import { fetchPortfolio, starProject } from './services/api';
import type { PortfolioData } from './types/portfolio';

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
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [cursorText, setCursorText] = useState<string | null>(null);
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
        const portfolioData = await fetchPortfolio();
        if (!active) return;
        setPortfolio(portfolioData);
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
      setExpandedSlug(slug);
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
      <ScrollHUD cursorText={cursorText} />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      {error && (
        <main className="container section-block">
          <div className="alert-banner error">
            <strong>Service Notice:</strong> {error}.
          </div>
        </main>
      )}

      {!portfolio && !error && (
        <main className="container section-block">
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            Loading...
          </div>
        </main>
      )}

      {portfolio && (
        <main>
          <HeroSection
            profile={portfolio.profile}
            theme={theme}
            onSelectTech={handleSelectTech}
            onCursorChange={setCursorText}
          />
          <WorkIndexSection
            projects={portfolio.projects}
            expandedSlug={expandedSlug}
            onToggleSlug={setExpandedSlug}
            onStarProject={handleStarProject}
            onCursorChange={setCursorText}
          />
          <CraftExplorer skillGroups={portfolio.skillGroups} />
          <RecognitionSection />
          <ContactSection
            profile={portfolio.profile}
            onInquirySaved={handleInquirySaved}
            onCursorChange={setCursorText}
          />

          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onToggleTheme={toggleTheme}
            email={portfolio.profile.email}
          />
        </main>
      )}
    </>
  );
}

export default App;
