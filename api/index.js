import { createApp } from '../backend/src/app.js';
import { initializeDatabase } from '../backend/src/db/pool.js';

const app = createApp();

export default async function handler(req, res) {
  await initializeDatabase();
  return app(req, res);
}
