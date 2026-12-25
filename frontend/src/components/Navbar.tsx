import { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { href: '#work', label: 'Work' },
  { href: '#craft', label: 'Craft' },
  { href: '#recognition', label: 'Credentials' },
  { href: '#contact', label: 'Contact' }
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommandPalette
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const update = () => {
      setIstTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="studio-header">
      <div className="container">
        <div className="studio-header-inner">
          <a href="#top" className="brand-copyright">
            <span className="brand-glyph">©</span>
            <span>Code by Suman</span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="header-nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-meta">
            <span className="live-clock">IN · {istTime || 'IST'}</span>

            <button
              type="button"
              className="minimal-btn cmd-btn"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
            >
              <Command size={12} />
              <span>Ctrl K</span>
            </button>

            <button
              type="button"
              className="minimal-btn"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            <button
              type="button"
              className="minimal-btn mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="header-nav-link"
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
