import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { getDbHealth } from './db/pool.js';
import portfolioRoutes from './routes/portfolioRoutes.js';

export function createApp() {
  const app = express();

  const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
          return callback(null, true);
        }
        return callback(null, true);
      }
    })
  );
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', async (_req, res) => {
    try {
      const db = await getDbHealth();
      res.json({ status: 'ok', database: db });
    } catch (err) {
      res.status(503).json({
        status: 'degraded',
        database: { connected: false, error: err.message }
      });
    }
  });

  app.use('/api', portfolioRoutes);

  app.use((req, res) => {
    res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
  });

  app.use((err, _req, res, _next) => {
    console.error('API Error:', err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}
