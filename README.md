# Suman Das — Interactive Full-Stack Portfolio

An animation-driven, responsive developer portfolio built with **React (TypeScript + Framer Motion)**, **Node.js + Express**, and **PostgreSQL**.

## Highlights

- **Kinetic Scroll & Motion Choreography**: Top spring scroll-progress bar, floating chapter rail, cursor spotlight, parallax hero stage, dual-track infinite tech stack marquee, and sticky scroll-driven engineering philosophy section.
- **Interactive Architecture Lab**: Step-by-step live flow explorer across **Zero-Trust Gateway & Token Mesh**, **Reactive Commerce & Live Event Grid**, and **Resilient Data & ERP Sync Pipeline**, with PostgreSQL-persisted appreciation stars.
- **Responsive Design & Command Palette**: Dark/Light theme toggle, `Ctrl+K` Quick Jump modal, mobile drawer, and adaptive layouts from mobile to desktop.

## Quick Start

1. **PostgreSQL Setup** (Docker or local PostgreSQL):
   ```powershell
   docker compose up -d
   ```
   Or configure `DATABASE_URL` in `backend/.env` (set `USE_IN_MEMORY_DB=false`) and run `npm.cmd run db:init`. For instant preview without a local Postgres daemon, `backend/.env` defaults to `USE_IN_MEMORY_DB=true`.

2. **Start Backend API**:
   ```powershell
   cd E:\suman-das-portfolio\backend
   npm.cmd run dev
   ```

3. **Start React Frontend**:
   ```powershell
   cd E:\suman-das-portfolio\frontend
   npm.cmd run dev
   ```
   Open `http://localhost:5173`.
