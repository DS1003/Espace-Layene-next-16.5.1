import { attachDatabasePool } from '@vercel/functions'
import { Pool } from 'pg'

const globalForDb = globalThis as unknown as {
  __espaceLayenePgPool?: Pool
}

function normalizeConnectionString(raw: string): string {
  try {
    const parsed = new URL(raw)
    if (parsed.searchParams.get('sslmode') === 'require') {
      parsed.searchParams.set('sslmode', 'verify-full')
    }
    return parsed.toString()
  } catch {
    return raw
  }
}

function getPoolMax(): number {
  const raw = Number.parseInt(process.env.PG_POOL_MAX ?? '10', 10)
  return Number.isFinite(raw) && raw >= 1 && raw <= 30 ? raw : 10
}

function createPool(): Pool {
  const rawUrl = process.env.DATABASE_URL
  if (!rawUrl) {
    throw new Error(
      'DATABASE_URL is not configured. Run `neon deploy` or set DATABASE_URL in your environment.',
    )
  }

  const pool = new Pool({
    connectionString: normalizeConnectionString(rawUrl),
    max: getPoolMax(),
    idleTimeoutMillis: 15_000,
    connectionTimeoutMillis: 5_000,
    statement_timeout: 5_000,
    query_timeout: 6_000,
    allowExitOnIdle: true,
  })

  // Prevent unhandled idle socket errors (e.g. Neon scale-to-zero reset) from crashing Node
  pool.on('error', (err) => {
    console.error('[pg:pool] idle client error:', err.message)
  })

  // Neon + Vercel Fluid Compute best practice: cleanly recycle pooled connections across invocations
  attachDatabasePool(pool)
  return pool
}

export function getDbPool(): Pool {
  if (!globalForDb.__espaceLayenePgPool) {
    globalForDb.__espaceLayenePgPool = createPool()
  }
  return globalForDb.__espaceLayenePgPool
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL)
}
