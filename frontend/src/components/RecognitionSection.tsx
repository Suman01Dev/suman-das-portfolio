const RECOGNITION_ROWS = [
  {
    year: '2023 — NOW',
    title: 'Abbacus Technologies · UK Client',
    summary:
      'Full Stack .NET Developer leading storefront, sales-rep, ePOD driver, and WMS logistics modules for SFO 2.0 in Agile sprints.'
  },
  {
    year: '2024',
    title: 'Rising Star & Go-Getter of the Month',
    summary:
      'Recognized at Abbacus Technologies for cross-stack ownership, production resilience, and consistent sprint delivery.'
  },
  {
    year: '2023',
    title: 'Master of Computer Applications (9.11 SGPA)',
    summary:
      'Ajay Binay Institute of Technology, Odisha — grounded in distributed systems, relational databases, and software architecture.'
  }
];

export function RecognitionSection() {
  return (
    <section id="recognition" className="section-block">
      <div className="container">
        <span className="section-label">Experience &amp; Credentials</span>

        <div className="recognition-rows">
          {RECOGNITION_ROWS.map((row) => (
            <div key={row.title} className="recognition-row">
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--accent-ember)'
                }}
              >
                {row.year}
              </span>

              <h3
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 700
                }}
              >
                {row.title}
              </h3>

              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                {row.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
