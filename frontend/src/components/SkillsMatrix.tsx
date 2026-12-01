import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Search } from 'lucide-react';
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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">
            <Cpu size={14} />
            Interactive Stack Matrix
          </span>
          <h2 className="section-title">
            Technologies I <span className="serif-italic">build</span> with
          </h2>
          <p className="section-subtitle">
            From React &amp; Angular frontends to .NET 8, Node.js, PostgreSQL, Docker, Azure, and
            AI-assisted workflows—filter or search any tool in the stack.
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
            <Search size={16} />
            <input
              type="search"
              className="search-input"
              placeholder="Search stack (React, .NET 8, Postgres...)"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              aria-label="Search technologies"
            />
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            No technologies matched &ldquo;{queryText}&rdquo;.
          </div>
        ) : (
          <div className="skills-bento">
            {filteredEntries.map(([category, items], groupIdx) => (
              <motion.article
                key={category}
                className="glass-card"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: groupIdx * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <h3
                  style={{
                    margin: '0 0 0.9rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{category}</span>
                  <span className="tag">{items.length}</span>
                </h3>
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
