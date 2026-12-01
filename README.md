# Suman Das — Interactive Full-Stack 3D Portfolio

A modern, responsive full-stack developer portfolio built with **React 18**, **TypeScript**, **Three.js**, **Framer Motion**, **Node.js**, **Express**, and **PostgreSQL**.

![React](https://img.shields.io/badge/React-18.3-22d3ee?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.170-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_4-339933?style=flat-square&logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169e1?style=flat-square&logo=postgresql&logoColor=white)

---

## Key Features

- **3D Hero Character & Revolving Tech Orbit**
  - Opens with a warm **Namaste greeting** before transitioning into a workstation coding pose gazing at a glowing holographic Earth.
  - Features **circular SVG tech symbols** (`Azure`, `.NET 8`, `Angular`, `React`, `Node.js`, `PostgreSQL`) revolving in orbit around the globe, plus a switchable **Interactive 3D Orbit** mode built with **Three.js**.
- **Scroll Choreography & Tactile UI**
  - **Obsidian Dot-Matrix** (dark) and **Warm Editorial Paper** (light) themes with `Space Grotesk`, `Instrument Serif`, and `JetBrains Mono` typography.
  - Spring-smoothed top scroll progress bar, floating right-edge chapter rail, cursor spotlight glow, dual-track infinite tech stack marquee, and a bottom **macOS-style floating dock**.
  - `Ctrl+K` / `Cmd+K` **Command Palette** for instant navigation and theme switching.
- **Interactive Architecture Lab**
  - Tabbed system showcase (`Distributed Systems`, `Full-Stack & Realtime`, `Data & Cloud`) inside macOS-framed previews with clickable/auto-stepping flow nodes and **PostgreSQL-persisted appreciation counters**.
- **Scroll-Driven Engineering Philosophy & Stack Matrix**
  - Sticky left **Architecture Compass** that updates dynamically as you scroll through engineering principles.
  - Category-filterable and searchable technology matrix backed by PostgreSQL.
- **Direct Studio Contact Form**
  - Server-validated contact form that stores visitor inquiries in PostgreSQL (`contact_messages`) and displays live inquiry counts.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite, Framer Motion, Three.js, Lucide React |
| **Backend** | Node.js, Express, Helmet, CORS, `dotenv` |
| **Database** | PostgreSQL (`pg` pool, SQL schema + seed scripts, `pg-mem` optional dev fallback) |
| **Containerization** | Docker Compose (`postgres:16-alpine`) |

---

## Project Structure

```text
suman-das-portfolio/
├── docker-compose.yml              # PostgreSQL 16 service with auto schema + seed
├── README.md
├── backend/
│   ├── .env.example                # Environment configuration template
│   ├── package.json
│   ├── src/
│   │   ├── app.js                  # Express app, Helmet, CORS, health & error handlers
│   │   ├── server.js               # HTTP server entrypoint & graceful shutdown
│   │   ├── db/
│   │   │   ├── pool.js             # PostgreSQL connection pool (+ optional pg-mem mode)
│   │   │   ├── init.js             # CLI schema + seed runner (`npm run db:init`)
│   │   │   ├── schema.sql          # Tables: profile, projects, skills, contact_messages
│   │   │   └── seed.sql            # Initial portfolio & tech stack seed data
│   │   └── routes/
│   │       └── portfolioRoutes.js  # REST API endpoints
│   └── tests/
│       └── api.test.js             # Node test runner integration suite
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.ts              # Dev proxy `/api` -> `http://localhost:5000`
    ├── public/
    │   ├── suman-3d-hero.jpg
    │   └── suman-3d-namaste.jpg
    └── src/
        ├── App.tsx
        ├── main.tsx
        ├── types/portfolio.ts
        ├── services/api.ts
        ├── styles/theme.css
        └── components/
            ├── CommandPalette.tsx
            ├── ContactSection.tsx
            ├── DeveloperCharacterStage.tsx
            ├── DeveloperScene3D.tsx
            ├── EngineeringLab.tsx
            ├── FloatingDock.tsx
            ├── HeroSection.tsx
            ├── Navbar.tsx
            ├── ScrollHUD.tsx
            ├── ScrollStorySection.tsx
            ├── SkillsMatrix.tsx
            ├── StackMarquee.tsx
            └── TechSymbols.tsx
```

---

## Getting Started

### Prerequisites

- **Node.js** `v20+` (tested on `v22.13.0`)
- **PostgreSQL 14–16** (local installation, cloud Postgres such as Neon/Supabase, or **Docker Desktop**)

### 1. Clone the Repository

```bash
git clone https://github.com/Suman01Dev/suman-das-portfolio.git
cd suman-das-portfolio
```

### 2. Configure Database & Environment

#### Option A: Using Docker Compose (Recommended)

Starts PostgreSQL 16 on port `5432` and automatically runs `schema.sql` and `seed.sql`:

```bash
docker compose up -d
```

Copy `backend/.env.example` to `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

#### Option B: Local or Cloud PostgreSQL

Create a database named `suman_portfolio`, copy `backend/.env.example` to `backend/.env`, set `DATABASE_URL`, and initialize the schema + seed:

```bash
cd backend
npm install
npm run db:init
```

#### Option C: Quick Preview Without Local PostgreSQL

Set `USE_IN_MEMORY_DB=true` in `backend/.env` to emulate PostgreSQL queries via `pg-mem` during local preview.

---

### 3. Run the Backend API

```bash
cd backend
npm install
npm run dev
```

The API listens on `http://localhost:5000`.

### 4. Run the React Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. *(On Windows PowerShell, use `npm.cmd` if script execution policy restricts `npm.ps1`.)*

---

## Environment Variables (`backend/.env`)

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `5000` | Port for the Express API server |
| `NODE_ENV` | `development` | Runtime environment |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed frontend origin(s), comma-separated |
| `DATABASE_URL` | `postgresql://postgres:postgres@localhost:5432/suman_portfolio` | PostgreSQL connection string |
| `USE_IN_MEMORY_DB` | `false` | Set `true` to use `pg-mem` when no Postgres server is running |

---

## API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Verifies API & PostgreSQL connection status |
| `GET` | `/api/portfolio` | Returns profile, projects, grouped skills, and inquiry count |
| `GET` | `/api/projects` | Lists architecture showcases ordered by `display_order` |
| `PATCH` | `/api/projects/:slug/star` | Increments project appreciation count in PostgreSQL |
| `GET` | `/api/skills?category=&q=` | Filters skills by category and search query |
| `POST` | `/api/contact` | Validates and stores a contact inquiry in `contact_messages` |

---

## Testing & Production Build

### Backend Integration Tests

```bash
cd backend
npm test
```

### Frontend TypeScript Check & Vite Build

```bash
cd frontend
npm run build
```

---

## Deploy to Vercel

This repository is pre-configured for full-stack Vercel deployment (`vercel.json` + `api/index.js`):

1. Import `Suman01Dev/suman-das-portfolio` in [Vercel](https://vercel.com/new) (leave **Root Directory** as `./`).
2. *(Recommended for persistent inquiries & stars)* Connect a cloud PostgreSQL database (such as **Neon**, **Supabase**, or **Vercel Postgres**) and add `DATABASE_URL` in **Project Settings -> Environment Variables**.
   - On first request, the serverless API automatically creates the schema (`schema.sql`) and seeds initial data (`seed.sql`) if the database is empty.
   - If `DATABASE_URL` is omitted, the Vercel API falls back to in-memory `pg-mem` emulation so the site runs immediately.
3. Click **Deploy** — Vercel builds `frontend/dist` and serves `/api/*` via `api/index.js`.

---

## Contact

- **Name**: Suman Das
- **Email**: `sumandascoder@gmail.com`
- **LinkedIn**: [linkedin.com/in/suman-das-dev01](https://www.linkedin.com/in/suman-das-dev01)
