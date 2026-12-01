import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { newDb } from 'pg-mem';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { Pool } = pg;

let poolInstance = null;
let initPromise = null;
let dbMode = 'postgresql';

async function bootstrapSchemaIfEmpty(pool) {
  let needsInit = false;
  try {
    const check = await pool.query('SELECT COUNT(*)::int AS cnt FROM profile');
    if ((check.rows[0]?.cnt ?? 0) === 0) {
      needsInit = true;
    }
  } catch (err) {
    if (err && err.code === '42P01') {
      needsInit = true;
    } else {
      throw err;
    }
  }

  if (needsInit) {
    const schemaSql = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf8');
    const seedSql = await fs.readFile(path.join(__dirname, 'seed.sql'), 'utf8');
    await pool.query(schemaSql);
    await pool.query(seedSql);
  }
}

export async function initializeDatabase() {
  if (poolInstance) {
    return poolInstance;
  }
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
    const useInMemory =
      process.env.USE_IN_MEMORY_DB === 'true' ||
      (Boolean(process.env.VERCEL) && !hasDatabaseUrl);

    if (useInMemory) {
      const mem = newDb({ autoCreateForeignKeyIndices: true });
      const adapter = mem.adapters.createPg();
      const MemPool = adapter.Pool;
      const memPool = new MemPool();
      dbMode = 'postgresql-in-memory';

      const schemaSql = await fs.readFile(path.join(__dirname, 'schema.sql'), 'utf8');
      const seedSql = await fs.readFile(path.join(__dirname, 'seed.sql'), 'utf8');
      await memPool.query(schemaSql);
      await memPool.query(seedSql);
      poolInstance = memPool;
      return poolInstance;
    }

    const connectionString = process.env.DATABASE_URL;
    const isRemoteDb =
      Boolean(connectionString) &&
      !connectionString.includes('localhost') &&
      !connectionString.includes('127.0.0.1');

    const pgPool = new Pool(
      connectionString
        ? {
            connectionString,
            ssl:
              process.env.PGSSL === 'true' || isRemoteDb
                ? { rejectUnauthorized: false }
                : false
          }
        : {
            host: process.env.PGHOST || 'localhost',
            port: Number(process.env.PGPORT || 5432),
            user: process.env.PGUSER || 'postgres',
            password: process.env.PGPASSWORD || 'postgres',
            database: process.env.PGDATABASE || 'suman_portfolio'
          }
    );

    await bootstrapSchemaIfEmpty(pgPool);
    dbMode = 'postgresql';
    poolInstance = pgPool;
    return poolInstance;
  })();

  try {
    return await initPromise;
  } catch (err) {
    initPromise = null;
    throw err;
  }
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
    initPromise = null;
  }
}
