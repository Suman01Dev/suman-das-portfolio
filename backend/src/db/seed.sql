-- Architectural Blueprint & Copper Studio Portfolio Data

INSERT INTO profile (
  id, full_name, studio_handle, tagline, bio, location, email, phone, linkedin_url,
  focus_pillars, principles
) VALUES (
  1,
  'Suman Das',
  'SD // Suman Das',
  'Full-Stack Systems Built for Scale & Clarity',
  'Architecting resilient distributed backends, high-throughput APIs, and precision enterprise interfaces from database query plans to pixel-accurate frontends.',
  'Ahmedabad, India · Open to Relocate',
  'sumandascoder@gmail.com',
  '+91 7008413918',
  'https://www.linkedin.com/in/suman-das-dev01',
  '[
    "4+ Yrs Production",
    "30–40% Faster Queries",
    "8+ Angular Modules",
    "200+ Enterprise Reports"
  ]'::jsonb,
  '[
    {
      "index": "01",
      "title": "SFO 2.0 Enterprise E-Commerce & WMS",
      "eyebrow": "Production Delivery · UK Client",
      "description": "Core contributor to an ERP-style food distribution platform uniting storefront, sales-rep, and ePOD driver apps with a layered .NET 8 Web API, AES single-session security, SignalR alerts, and retry-resilient Tally Prime & HansaWorld ERP sync.",
      "stack": [".NET 8 Web API", "Angular 16", "React", "SQL Server", "SignalR", "HansaWorld ERP"]
    },
    {
      "index": "02",
      "title": "Ocelot Microservices Order Platform",
      "eyebrow": "Distributed Architecture",
      "description": "Decomposed order workflows into autonomous Auth, Product, Order, and Inventory services behind an Ocelot API Gateway—each owning an isolated database, rotating JWT refresh interceptor, Dockerfiles, Serilog telemetry, and GitHub Actions CI/CD.",
      "stack": ["Ocelot Gateway", ".NET 8", "Rotating JWT", "Docker", "Serilog", "GitHub Actions"]
    },
    {
      "index": "03",
      "title": "Query & Reporting Optimization",
      "eyebrow": "Data Performance",
      "description": "Eliminated N+1 bottlenecks across complex order-fulfillment views by tuning LINQ execution plans, composite SQL indexes, and stored procedures—cutting report and page response times by 30–40% across 200+ RDLC and Bold Reports.",
      "stack": ["EF Core", "Dapper", "SQL Server", "PostgreSQL", "Stored Procs", "Bold Reports"]
    },
    {
      "index": "04",
      "title": "AI-Assisted Full-Cycle SDLC",
      "eyebrow": "Modern Engineering Workflow",
      "description": "Turning requirements into versioned OpenAPI contracts, database schemas, scaffolded services, automated unit tests, and pre-PR diff reviews with Claude Code, OpenAI Codex, and Cursor—deployed via Azure DevOps and GitHub Actions.",
      "stack": ["Claude Code", "OpenAI Codex", "Cursor", "Azure DevOps", "IIS & Azure"]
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
  'Ocelot Microservices & Rotating JWT Mesh',
  'Distributed edge routing with silent 401 refresh & database isolation',
  'Ocelot Microservices',
  '#38bdf8',
  'Splits Auth, Product, Order, and Inventory domains into independent containerized .NET 8 services behind an Ocelot API Gateway, keeping schema ownership isolated and client sessions seamless.',
  '[
    { "step": "01", "node": "Client Interceptor", "role": "0–12ms · Edge", "note": "Detects 401 responses, queues concurrent API calls, and silently rotates refresh tokens before replaying." },
    { "step": "02", "node": "Ocelot Gateway", "role": "12–42ms · Routing", "note": "Validates JWT signatures, enforces downstream route policies, and aggregates Swagger/OpenAPI specs." },
    { "step": "03", "node": ".NET 8 Bounded Pod", "role": "42–68ms · Domain", "note": "Containerized Auth/Order/Inventory microservice emitting structured Serilog traces with DI & SOLID boundaries." },
    { "step": "04", "node": "Isolated SQL Store", "role": "68–110ms · Data", "note": "Dedicated database-per-service persistence preventing cross-domain locking during peak order bursts." }
  ]'::jsonb,
  '[".NET 8", "Ocelot API Gateway", "Angular 16", "Rotating JWT", "Docker", "Serilog", "GitHub Actions", "SQL Server"]'::jsonb,
  '{
    "latency": "110ms end-to-end",
    "pattern": "Database-per-Service",
    "security": "Rotating JWT + Interceptor",
    "traceSpans": [
      { "service": "Client", "startMs": 0, "durationMs": 12, "color": "amber" },
      { "service": "Ocelot Gateway", "startMs": 12, "durationMs": 30, "color": "amber" },
      { "service": ".NET 8 Service", "startMs": 42, "durationMs": 26, "color": "cyan" },
      { "service": "Isolated DB", "startMs": 68, "durationMs": 42, "color": "cyan" }
    ]
  }'::jsonb,
  34,
  1
),
(
  'sfo-wms-enterprise-pipeline',
  'SFO 2.0 — Enterprise WMS & ERP Sync',
  'UK food distribution platform · 30–40% faster queries & 200+ reports',
  'Enterprise WMS',
  '#f59e0b',
  'Production N-tier architecture powering storefront, sales-rep, and ePOD driver workflows—from credit control and picking approvals to retry-safe Tally Prime & HansaWorld ERP synchronization.',
  '[
    { "step": "01", "node": "Storefront & ePOD UI", "role": "0–14ms · Client", "note": "8+ lazy-loaded Angular 16 modules and reusable React components protected by route guards and reactive forms." },
    { "step": "02", "node": "Versioned REST + AES", "role": "14–38ms · Security", "note": "Layered API -> Services -> Repositories secured by AES-encrypted single-session tokens and DB-driven permissions." },
    { "step": "03", "node": "WMS & SignalR Engine", "role": "38–76ms · Workflow", "note": "Orchestrates SOP -> credit control -> picking -> route groups with live SignalR & Firebase FCM push updates." },
    { "step": "04", "node": "Tuned SQL & ERP Sync", "role": "76–108ms · Store", "note": "Optimized LINQ & stored procedures (30–40% speedup) paired with retry-safe HansaWorld & Tally Prime sync." }
  ]'::jsonb,
  '[".NET 8 Web API", "Angular 16", "React", "EF Core & Dapper", "SQL Server", "SignalR", "Firebase FCM", "HansaWorld ERP", "Tally Prime"]'::jsonb,
  '{
    "latency": "108ms p95 trace",
    "pattern": "Layered N-Tier + Retry",
    "security": "AES Single-Session + RBAC",
    "traceSpans": [
      { "service": "Angular / React", "startMs": 0, "durationMs": 14, "color": "amber" },
      { "service": "AES Auth Guard", "startMs": 14, "durationMs": 24, "color": "amber" },
      { "service": "WMS + SignalR", "startMs": 38, "durationMs": 38, "color": "cyan" },
      { "service": "SQL + ERP Sync", "startMs": 76, "durationMs": 32, "color": "cyan" }
    ]
  }'::jsonb,
  29,
  2
),
(
  'realtime-react-node-postgres',
  'Reactive React + Node + PostgreSQL Engine',
  'Full-stack live telemetry, parameterized SQL & serverless API',
  'React + Node + Postgres',
  '#34d399',
  'Modern full-stack architecture pairing React TypeScript interfaces with Node.js/Express orchestration and indexed PostgreSQL JSONB persistence for responsive, crash-safe web experiences.',
  '[
    { "step": "01", "node": "React TypeScript UI", "role": "0–10ms · View", "note": "Responsive components with Framer Motion state choreography, instant filtering, and accessible focus handling." },
    { "step": "02", "node": "Express Validation", "role": "10–26ms · API", "note": "Helmet security headers, strict payload validation, and clean REST handlers deployed serverlessly." },
    { "step": "03", "node": "Parameterized pg Pool", "role": "26–58ms · Query", "note": "Connection-pooled $1/$2 parameterized SQL queries with SSL auto-negotiation for cloud PostgreSQL." },
    { "step": "04", "node": "PostgreSQL JSONB", "role": "58–84ms · Persist", "note": "Atomic star counters, indexed lookups, and verified 201 Created submission receipts." }
  ]'::jsonb,
  '["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Vercel Serverless", "Helmet", "REST API"]'::jsonb,
  '{
    "latency": "84ms full roundtrip",
    "pattern": "Serverless REST + Pool",
    "security": "Helmet + Parameterized SQL",
    "traceSpans": [
      { "service": "React UI", "startMs": 0, "durationMs": 10, "color": "amber" },
      { "service": "Express API", "startMs": 10, "durationMs": 16, "color": "amber" },
      { "service": "pg Pool Query", "startMs": 26, "durationMs": 32, "color": "cyan" },
      { "service": "PostgreSQL", "startMs": 58, "durationMs": 26, "color": "cyan" }
    ]
  }'::jsonb,
  24,
  3
);

-- Balanced 6-category matrix (3x2 grid with zero empty cells)
INSERT INTO skills (category, name, is_core, display_order) VALUES
('Frontend Systems', 'React', TRUE, 1),
('Frontend Systems', 'Angular 16', TRUE, 2),
('Frontend Systems', 'TypeScript', TRUE, 3),
('Frontend Systems', 'RxJS', FALSE, 4),
('Frontend Systems', 'Angular Material & PrimeNG', FALSE, 5),
('Frontend Systems', 'HTML5, CSS3 & Bootstrap', TRUE, 6),
('Frontend Systems', 'jQuery', FALSE, 7),

('Backend & APIs', 'C# & .NET 8', TRUE, 1),
('Backend & APIs', 'ASP.NET Core Web API & MVC', TRUE, 2),
('Backend & APIs', 'Node.js & Express', TRUE, 3),
('Backend & APIs', 'Entity Framework Core', TRUE, 4),
('Backend & APIs', 'Dapper & ADO.NET', FALSE, 5),
('Backend & APIs', 'LINQ & SignalR', TRUE, 6),
('Backend & APIs', 'Swagger / OpenAPI', TRUE, 7),

('Security & Gateway', 'Ocelot API Gateway', TRUE, 1),
('Security & Gateway', 'Microservices', TRUE, 2),
('Security & Gateway', 'JWT + Refresh Rotation', TRUE, 3),
('Security & Gateway', 'AES Single-Session Auth', TRUE, 4),
('Security & Gateway', 'OAuth & RBAC', FALSE, 5),
('Security & Gateway', 'N-Tier / Repository Pattern', TRUE, 6),
('Security & Gateway', 'SOLID, DI & AutoMapper', FALSE, 7),

('Databases & Tuning', 'PostgreSQL', TRUE, 1),
('Databases & Tuning', 'SQL Server', TRUE, 2),
('Databases & Tuning', 'MySQL', FALSE, 3),
('Databases & Tuning', 'Stored Procedures', TRUE, 4),
('Databases & Tuning', 'Query Optimization', TRUE, 5),
('Databases & Tuning', 'Composite Indexing', TRUE, 6),

('Cloud & CI/CD', 'Microsoft Azure', TRUE, 1),
('Cloud & CI/CD', 'Docker', TRUE, 2),
('Cloud & CI/CD', 'GitHub Actions', TRUE, 3),
('Cloud & CI/CD', 'Azure DevOps Pipelines', TRUE, 4),
('Cloud & CI/CD', 'IIS Deployment', FALSE, 5),
('Cloud & CI/CD', 'Git / GitHub / GitLab', TRUE, 6),

('AI SDLC & Integrations', 'Claude / Claude Code', TRUE, 1),
('AI SDLC & Integrations', 'OpenAI Codex & API', TRUE, 2),
('AI SDLC & Integrations', 'Cursor & GitHub Copilot', TRUE, 3),
('AI SDLC & Integrations', 'HansaWorld ERP & Tally Prime', TRUE, 4),
('AI SDLC & Integrations', 'Firebase (FCM) & Twilio', FALSE, 5),
('AI SDLC & Integrations', 'Payment Webhooks', FALSE, 6),
('AI SDLC & Integrations', 'RDLC / Bold Reports', TRUE, 7);
