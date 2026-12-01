import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeft, Search } from 'lucide-react';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  email: string;
}

export function CommandPalette({
  open,
  onClose,
  onToggleTheme,
  email
}: CommandPaletteProps) {
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!open) setSearch('');
  }, [open]);

  const actions = [
    { label: 'Jump to Interactive Architecture Lab', run: () => (location.hash = '#lab') },
    { label: 'Jump to Engineering Philosophy', run: () => (location.hash = '#craft') },
    { label: 'Jump to Interactive Tech Stack', run: () => (location.hash = '#stack') },
    { label: 'Jump to Direct Studio Contact', run: () => (location.hash = '#contact') },
    { label: 'Toggle Dark / Light Theme', run: onToggleTheme },
    { label: `Copy Email (${email})`, run: () => navigator.clipboard?.writeText(email) }
  ].filter((a) => a.label.toLowerCase().includes(search.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="command-modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.85rem 1rem',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <Search size={17} color="var(--text-muted)" />
              <input
                autoFocus
                type="text"
                placeholder="Type a command or section..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontSize: '0.96rem',
                  outline: 'none'
                }}
              />
              <button
                type="button"
                className="kbd-hint"
                onClick={onClose}
                style={{ cursor: 'pointer', background: 'transparent' }}
              >
                ESC
              </button>
            </div>

            <div className="command-list">
              {actions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  className="command-item"
                  onClick={() => {
                    action.run();
                    onClose();
                  }}
                >
                  <span>{action.label}</span>
                  <CornerDownLeft size={14} color="var(--text-muted)" />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
