import { useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import type { HealthStatus } from '../types/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  health: HealthStatus | null;
  handleName: string;
}

const NAV_ITEMS = [
  { href: '#lab', label: 'Lab' },
  { href: '#craft', label: 'Craft' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Connect' }
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  health,
  handleName
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dbConnected = health?.database?.connected ?? false;

  return (
    <header className="navbar-wrap">
      <div className="container">
        <div className="navbar-pill-shell">
          <a href="#top" className="brand-mark">
            <span className="brand-orb">SD</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem' }}>
              {handleName}
            </span>
          </a>

          <nav className="nav-segmented" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <span
              className="available-pill"
              title={
                dbConnected
                  ? `PostgreSQL Live (${health?.database.engine})`
                  : 'Connecting to PostgreSQL API...'
              }
            >
              <span className={`status-dot ${dbConnected ? '' : 'offline'}`} />
              <span>{dbConnected ? 'Available' : 'Connecting'}</span>
            </span>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
            >
              <Command size={14} />
              <span className="cmd-trigger-text">Jump</span>
              <span className="kbd-hint">Ctrl K</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
