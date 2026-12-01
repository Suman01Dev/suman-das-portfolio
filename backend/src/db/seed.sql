-- Original Creative Portfolio Data (Tech stacks preserved, non-CV narrative)

INSERT INTO profile (
  id, full_name, studio_handle, tagline, bio, location, email, phone, linkedin_url,
  focus_pillars, principles
) VALUES (
  1,
  'Suman Das',
  'suman.build()',
  'Crafting fluid web interfaces, resilient APIs & distributed data systems.',
  'Full-stack software engineer bridging expressive React & Angular frontends with high-throughput .NET 8, Node.js, and PostgreSQL architectures—accelerated by modern AI engineering workflows.',
  'Ahmedabad, India · Open to Relocate',
  'sumandascoder@gmail.com',
  '+91 7008413918',
  'https://www.linkedin.com/in/suman-das-dev01',
  '[
    "Full-Stack Architecture",
    "React & Angular Craft",
    ".NET 8 & Node.js APIs",
    "PostgreSQL & SQL Tuning",
    "AI-Native Delivery"
  ]'::jsonb,
  '[
    {
      "index": "01",
      "title": "Interfaces That Feel Alive",
      "eyebrow": "Frontend Craft",
      "description": "Every screen deserves crisp state transitions, accessible motion, and responsive layouts that adapt effortlessly from pocket screens to ultrawide monitors.",
      "stack": ["React", "Angular 16", "TypeScript", "RxJS", "CSS3"]
    },
    {
      "index": "02",
      "title": "Clean Boundaries, Zero Fragility",
      "eyebrow": "API & Microservices",
      "description": "Clear separation between transport, domain logic, and persistence—backed by versioned contracts, Ocelot routing, and stateless token rotation.",
      "stack": [".NET 8", "ASP.NET Core", "Node.js", "Ocelot", "JWT & AES"]
    },
    {
      "index": "03",
      "title": "Data Without Bottlenecks",
      "eyebrow": "Storage & Telemetry",
      "description": "Schema-first thinking across PostgreSQL and SQL Server—combining indexed queries, Dapper micro-ORM speed, and fault-tolerant background retries.",
      "stack": ["PostgreSQL", "SQL Server", "EF Core", "Dapper", "SignalR"]
    },
    {
      "index": "04",
      "title": "AI-Accelerated Engineering",
      "eyebrow": "Modern Delivery",
      "description": "Using AI coding agents alongside automated CI/CD pipelines to turn complex specs into verified, well-tested, containerized software.",
      "stack": ["Claude Code", "OpenAI Codex", "Cursor", "Docker", "Azure & GHA"]
    }
  ]'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  studio_handle = EXCLUDED.studio_handle,
  tagline = EXCLUDED.tagline,
  bio = EXCLUDED.bio,
  location = EXCLUDED.location,
  email = EXCLUDED.email,
  phone = EXCLUDED.phone,
  linkedin_url = EXCLUDED.linkedin_url,
  focus_pillars = EXCLUDED.focus_pillars,
  principles = EXCLUDED.principles,
  updated_at = NOW();

TRUNCATE TABLE projects RESTART IDENTITY;
TRUNCATE TABLE skills RESTART IDENTITY;

INSERT INTO projects (
  slug, title, subtitle, domain_tag, accent_color, summary,
  architecture_flow, tech_stack, interactive_demo, stars, display_order
) VALUES
(
  'zero-trust-api-mesh',
  'Zero-Trust Gateway & Token Mesh',
  'Distributed edge routing with silent refresh rotation',
  'Distributed Systems',
  '#22d3ee',
  'A modular microservice blueprint splitting authentication, catalog, orders, and inventory behind an Ocelot edge gateway—keeping every domain decoupled with isolated data stores and automated container builds.',
  '[
    { "step": "01", "node": "SPA Interceptor", "role": "Client Edge", "note": "Detects 401 expiry and queues concurrent HTTP calls while silently rotating tokens." },
    { "step": "02", "node": "Ocelot Gateway", "role": "Unified Ingress", "note": "Validates JWT signatures, enforces route policies, and aggregates Swagger docs." },
    { "step": "03", "node": ".NET 8 Services", "role": "Domain Pods", "note": "Containerized Auth, Product, Order, and Inventory APIs emitting Serilog telemetry." },
    { "step": "04", "node": "Isolated Stores", "role": "Persistence", "note": "Database-per-service ownership eliminating cross-domain schema locks." }
  ]'::jsonb,
  '[".NET 8", "Ocelot API Gateway", "Angular 16", "JWT + Refresh Rotation", "Docker", "Serilog", "GitHub Actions", "SQL Server"]'::jsonb,
  '{ "latency": "14ms edge hop", "pattern": "Database-per-Service", "security": "Rotating JWT + AES" }'::jsonb,
  32,
  1
),
(
  'realtime-reactive-studio',
  'Reactive Commerce & Live Event Grid',
  'Full-stack React + Node + PostgreSQL + SignalR experience',
  'Full-Stack & Realtime',
  '#818cf8',
  'An event-driven web architecture uniting responsive React views, Node.js REST orchestration, PostgreSQL persistence, and live SignalR/FCM push channels for instant multi-device state synchronization.',
  '[
    { "step": "01", "node": "React Motion UI", "role": "Presentation", "note": "Responsive TypeScript components with optimistic updates and fluid scroll transitions." },
    { "step": "02", "node": "Node & .NET APIs", "role": "Orchestration", "note": "Versioned REST endpoints with Dependency Injection, validation, and webhook handlers." },
    { "step": "03", "node": "SignalR & FCM", "role": "Event Bus", "note": "Bi-directional live notifications pushing order and status events in milliseconds." },
    { "step": "04", "node": "PostgreSQL Core", "role": "Relational Store", "note": "Parameterized JSONB + indexed relational tables built for reliable concurrent writes." }
  ]'::jsonb,
  '["React", "TypeScript", "Node.js", "PostgreSQL", "SignalR", "Firebase FCM", "OpenAI API", "Payment Webhooks"]'::jsonb,
  '{ "latency": "Real-time WS", "pattern": "Event-Driven REST", "security": "OAuth + Role Guards" }'::jsonb,
  27,
  2
),
(
  'hyperquery-erp-bridge',
  'Resilient Data & ERP Sync Pipeline',
  'High-throughput query optimization & fault-tolerant integrations',
  'Data & Cloud',
  '#34d399',
  'A layered data-engineering backbone combining EF Core, Dapper, and tuned stored procedures with retry-safe connectors for external accounting, ERP, SMS, and automated reporting engines.',
  '[
    { "step": "01", "node": "Layered Service", "role": "Business Rules", "note": "SOLID repositories and AutoMapper DTO boundaries isolating domain workflows." },
    { "step": "02", "node": "Dapper & LINQ", "role": "Query Engine", "note": "Composite indexing and stored procedure tuning eliminating heavy N+1 bottlenecks." },
    { "step": "03", "node": "Retry Dispatcher", "role": "Sync Bridge", "note": "Resilient connectors bridging Tally Prime, HansaWorld ERP, and Twilio messaging." },
    { "step": "04", "node": "Azure & IIS CI/CD", "role": "Delivery", "note": "Automated Azure DevOps & GitHub Actions pipelines with RDLC/Bold report generation." }
  ]'::jsonb,
  '["C#", "EF Core", "Dapper", "SQL Server", "MySQL", "HansaWorld ERP", "Tally Prime", "Twilio", "Microsoft Azure", "Azure DevOps"]'::jsonb,
  '{ "latency": "Sub-50ms Reads", "pattern": "Repository + Retry", "security": "Single-Session AES" }'::jsonb,
  21,
  3
);

INSERT INTO skills (category, name, is_core, display_order) VALUES
('Frontend Craft', 'React', TRUE, 1),
('Frontend Craft', 'Angular 16', TRUE, 2),
('Frontend Craft', 'TypeScript', TRUE, 3),
('Frontend Craft', 'RxJS', FALSE, 4),
('Frontend Craft', 'Angular Material', FALSE, 5),
('Frontend Craft', 'PrimeNG', FALSE, 6),
('Frontend Craft', 'HTML5 & CSS3', TRUE, 7),
('Frontend Craft', 'Bootstrap', FALSE, 8),
('Frontend Craft', 'jQuery', FALSE, 9),

('Backend & APIs', 'C#', TRUE, 1),
('Backend & APIs', '.NET 8 / .NET Core', TRUE, 2),
('Backend & APIs', 'ASP.NET Core Web API & MVC', TRUE, 3),
('Backend & APIs', 'Node.js & Express', TRUE, 4),
('Backend & APIs', 'Entity Framework Core', TRUE, 5),
('Backend & APIs', 'Dapper', FALSE, 6),
('Backend & APIs', 'ADO.NET & LINQ', FALSE, 7),
('Backend & APIs', 'SignalR', FALSE, 8),
('Backend & APIs', 'REST & Swagger/OpenAPI', TRUE, 9),

('Architecture & Security', 'Microservices', TRUE, 1),
('Architecture & Security', 'Ocelot API Gateway', TRUE, 2),
('Architecture & Security', 'N-Tier / Repository Pattern', TRUE, 3),
('Architecture & Security', 'Dependency Injection & SOLID', TRUE, 4),
('Architecture & Security', 'JWT + Refresh Rotation', TRUE, 5),
('Architecture & Security', 'OAuth & RBAC', FALSE, 6),
('Architecture & Security', 'AES Encryption', FALSE, 7),
('Architecture & Security', 'AutoMapper', FALSE, 8),

('Data & Cloud', 'PostgreSQL', TRUE, 1),
('Data & Cloud', 'SQL Server', TRUE, 2),
('Data & Cloud', 'MySQL', FALSE, 3),
('Data & Cloud', 'Stored Procedures & Indexing', TRUE, 4),
('Data & Cloud', 'Docker', TRUE, 5),
('Data & Cloud', 'Microsoft Azure', TRUE, 6),
('Data & Cloud', 'GitHub Actions', TRUE, 7),
('Data & Cloud', 'Azure DevOps Pipelines', TRUE, 8),
('Data & Cloud', 'IIS & Git/GitLab', FALSE, 9),

('Integrations & AI', 'Claude / Claude Code', TRUE, 1),
('Integrations & AI', 'OpenAI Codex & API', TRUE, 2),
('Integrations & AI', 'Cursor & GitHub Copilot', TRUE, 3),
('Integrations & AI', 'Firebase (FCM)', FALSE, 4),
('Integrations & AI', 'Twilio', FALSE, 5),
('Integrations & AI', 'Payment Webhooks', FALSE, 6),
('Integrations & AI', 'HansaWorld ERP & Tally Prime', FALSE, 7),
('Integrations & AI', 'RDLC / Bold Reports', FALSE, 8);
