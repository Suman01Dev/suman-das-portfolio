import { useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import type { HealthStatus } from '../types/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  health: HealthStatus | null;
}

const NAV_ITEMS = [
  { href: '#work', label: 'Selected Work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#credentials', label: 'Authority' },
  { href: '#contact', label: 'Contact' }
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  health
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dbConnected = health?.database?.connected ?? false;

  return (
    <header className="navbar-wrap">
      <div className="container">
        <div className="navbar-capsule">
          <a href="#top" className="brand-mark">
            <span className="brand-crest">SD</span>
            <span>SUMAN DAS</span>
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
              className="status-badge"
              title={
                dbConnected
                  ? `API Connected (${health?.database.engine})`
                  : 'Checking service status...'
              }
            >
              <span className="status-dot" />
              <span>Available</span>
            </span>

            <button
              type="button"
              className="icon-btn cmd-btn"
              onClick={onOpenCommandPalette}
              aria-label="Open quick navigation"
            >
              <Command size={14} />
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
