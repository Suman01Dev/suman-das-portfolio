import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import type { Skill } from '../types/portfolio';

interface SkillsMatrixProps {
  skillGroups: Record<string, Skill[]>;
}

export function SkillsMatrix({ skillGroups }: SkillsMatrixProps) {
  const categories = useMemo(() => ['All', ...Object.keys(skillGroups)], [skillGroups]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [queryText, setQueryText] = useState('');

  const filteredEntries = useMemo(() => {
    const q = queryText.trim().toLowerCase();

    return Object.entries(skillGroups)
      .filter(([category]) => selectedCategory === 'All' || category === selectedCategory)
      .map(([category, items]) => {
        const matched = q
          ? items.filter(
              (s) =>
                s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
            )
          : items;
        return [category, matched] as const;
      })
      .filter(([, items]) => items.length > 0);
  }, [skillGroups, selectedCategory, queryText]);

  return (
    <section id="stack" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="coord-eyebrow">03 // CAPABILITIES MATRIX</span>
          <h2 className="section-title">Full-Stack &amp; Cloud Capabilities</h2>
          <p className="section-subtitle">
            Six balanced engineering domains spanning React &amp; Angular frontends, .NET 8 &amp;
            Node.js APIs, security gateways, database tuning, cloud CI/CD, and AI-assisted delivery.
          </p>
        </motion.div>

        <div className="skills-controls">
          <div className="filter-tabs" role="tablist" aria-label="Skill category filter">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-input-wrap">
            <Search size={15} />
            <input
              type="search"
              className="search-input"
              placeholder="Search technologies..."
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              aria-label="Search technologies"
            />
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="blueprint-card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            No technologies matched &ldquo;{queryText}&rdquo;.
          </div>
        ) : (
          <div className="skills-matrix-grid">
            {filteredEntries.map(([category, items], groupIdx) => (
              <motion.article
                key={category}
                className="blueprint-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: groupIdx * 0.05 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.85rem'
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.05rem'
                    }}
                  >
                    {category}
                  </h3>
                  <span className="tag">{items.length}</span>
                </div>

                <div className="tech-pill-wrap">
                  {items.map((skill) => (
                    <span
                      key={skill.id}
                      className={`skill-chip ${skill.is_core ? 'core' : ''}`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
