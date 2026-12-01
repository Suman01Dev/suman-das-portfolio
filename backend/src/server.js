import 'dotenv/config';
import { createApp } from './app.js';
import { closePool, initializeDatabase } from './db/pool.js';

const PORT = Number(process.env.PORT || 5000);

async function start() {
  await initializeDatabase();
  const app = createApp();

  const server = app.listen(PORT, () => {
    console.log(`Portfolio API running at http://localhost:${PORT}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await closePool();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
