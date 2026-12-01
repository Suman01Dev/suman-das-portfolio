import type { Skill } from '../types/portfolio';

interface StackMarqueeProps {
  skills: Skill[];
}

export function StackMarquee({ skills }: StackMarqueeProps) {
  const half = Math.ceil(skills.length / 2);
  const rowOne = skills.slice(0, half);
  const rowTwo = skills.slice(half);

  const renderRow = (items: Skill[], reverse = false) => {
    const doubled = [...items, ...items];
    return (
      <div className="marquee-track-wrap">
        <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
          {doubled.map((skill, idx) => (
            <span key={`${skill.id}-${idx}`} className="marquee-pill">
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: skill.is_core ? 'var(--accent-cyan)' : 'var(--accent-indigo)'
                }}
              />
              <span>{skill.name}</span>
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id="marquee" className="marquee-section" aria-label="Tech stack showcase ribbon">
      {renderRow(rowOne, false)}
      {renderRow(rowTwo, true)}
    </section>
  );
}
