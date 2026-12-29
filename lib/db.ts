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

function createPool(): Pool {
  const rawUrl = process.env.DATABASE_URL
  if (!rawUrl) {
    throw new Error(
      'DATABASE_URL is not configured. Run `neon deploy` or set DATABASE_URL in your environment.',
    )
  }

  const pool = new Pool({
    connectionString: normalizeConnectionString(rawUrl),
    max: 10,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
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
