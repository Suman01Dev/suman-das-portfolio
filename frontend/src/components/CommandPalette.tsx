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
    { label: 'Jump to Selected Work', run: () => (location.hash = '#work') },
    { label: 'Jump to Capabilities', run: () => (location.hash = '#capabilities') },
    { label: 'Jump to Authority & Credentials', run: () => (location.hash = '#credentials') },
    { label: 'Jump to Contact Studio', run: () => (location.hash = '#contact') },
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
          transition={{ duration: 0.16 }}
        >
          <motion.div
            className="command-modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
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
                placeholder="Jump to section or action..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontSize: '0.94rem',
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
