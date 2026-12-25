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
  { href: '#systems', label: '01 Systems' },
  { href: '#proof', label: '02 Proof' },
  { href: '#stack', label: '03 Stack' },
  { href: '#contact', label: '04 Contact' }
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
        <div className="navbar-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-slash">SD //</span>
            <span>{handleName.replace(/^SD\s*\/\/\s*/i, '')}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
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
                  ? `API & PostgreSQL Live (${health?.database.engine})`
                  : 'Checking API connection...'
              }
            >
              <span className={`status-dot ${dbConnected ? '' : 'offline'}`} />
              <span>Open to Relocate · Available</span>
            </span>

            <button
              type="button"
              className="icon-btn cmd-btn"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
            >
              <Command size={14} />
              <span>Jump</span>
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
