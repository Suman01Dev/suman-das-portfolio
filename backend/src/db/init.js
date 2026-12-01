import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { closePool, initializeDatabase } from './pool.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runInit() {
  const pool = await initializeDatabase();
  const schemaSql = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf8');
  const seedSql = await fs.readFile(path.join(__dirname, 'seed.sql'), 'utf8');

  await pool.query(schemaSql);
  await pool.query(seedSql);

  console.log('PostgreSQL schema initialized and seeded successfully.');
  await closePool();
}

runInit().catch(async (err) => {
  console.error('Failed to initialize PostgreSQL database:', err);
  await closePool();
  process.exit(1);
});
