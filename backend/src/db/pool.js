import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { newDb } from 'pg-mem';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { Pool } = pg;

let poolInstance = null;
let dbMode = 'postgresql';

export async function initializeDatabase() {
  if (poolInstance) {
    return poolInstance;
  }

  const useInMemory = process.env.USE_IN_MEMORY_DB === 'true';

  if (useInMemory) {
    const mem = newDb({ autoCreateForeignKeyIndices: true });
    const adapter = mem.adapters.createPg();
    const MemPool = adapter.Pool;
    poolInstance = new MemPool();
    dbMode = 'postgresql-in-memory';

    const schemaSql = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf8');
    const seedSql = await fs.readFile(path.join(__dirname, 'seed.sql'), 'utf8');
    await poolInstance.query(schemaSql);
    await poolInstance.query(seedSql);
    return poolInstance;
  }

  const connectionString = process.env.DATABASE_URL;
  poolInstance = new Pool(
    connectionString
      ? {
          connectionString,
          ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false
        }
      : {
          host: process.env.PGHOST || 'localhost',
          port: Number(process.env.PGPORT || 5432),
          user: process.env.PGUSER || 'postgres',
          password: process.env.PGPASSWORD || 'postgres',
          database: process.env.PGDATABASE || 'suman_portfolio'
        }
  );

  dbMode = 'postgresql';
  return poolInstance;
}

export async function query(text, params = []) {
  const pool = await initializeDatabase();
  return pool.query(text, params);
}

export async function getDbHealth() {
  const pool = await initializeDatabase();
  const result = await pool.query('SELECT NOW() AS server_time');
  return {
    connected: true,
    engine: dbMode,
    serverTime: result.rows[0]?.server_time
  };
}

export async function closePool() {
  if (poolInstance) {
    await poolInstance.end();
    poolInstance = null;
  }
}
