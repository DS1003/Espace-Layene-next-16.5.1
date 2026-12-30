import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

function loadEnvFile(fileName) {
  const fullPath = path.join(rootDir, fileName)
  if (!fs.existsSync(fullPath)) return
  const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/)
  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eqIdx = line.indexOf('=')
    if (eqIdx <= 0) continue
    const key = line.slice(0, eqIdx).trim()
    let val = line.slice(eqIdx + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    if (!(key in process.env)) {
      process.env[key] = val
    }
  }
}

loadEnvFile('.env.local')
loadEnvFile('.env')

// Neon best practice: run schema migrations on the DIRECT (unpooled) connection string
const rawConnectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL
if (!rawConnectionString) {
  console.error('Missing DATABASE_URL_UNPOOLED / DATABASE_URL. Run `neon deploy` first.')
  process.exit(1)
}

function normalizeTls(raw) {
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

const connectionString = normalizeTls(rawConnectionString)

const migrationsDir = path.join(rootDir, 'db', 'migrations')
const files = fs
  .readdirSync(migrationsDir)
  .filter((f) => f.endsWith('.sql'))
  .sort()

const client = new pg.Client({ connectionString })

try {
  await client.connect()
  await client.query(`
    CREATE TABLE IF NOT EXISTS _schema_migrations (
      filename TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `)

  const { rows: appliedRows } = await client.query('SELECT filename FROM _schema_migrations')
  const applied = new Set(appliedRows.map((r) => r.filename))

  for (const file of files) {
    if (applied.has(file)) {
      console.log(`SKIP ${file} (already applied)`)
      continue
    }
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8')
    await client.query('BEGIN')
    try {
      await client.query(sql)
      await client.query('INSERT INTO _schema_migrations (filename) VALUES ($1)', [file])
      await client.query('COMMIT')
      console.log(`APPLIED ${file}`)
    } catch (err) {
      await client.query('ROLLBACK')
      throw err
    }
  }

  const { rows } = await client.query(`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name IN (
        'articles',
        'contact_messages',
        'admin_sessions',
        'security_rate_limits',
        'admin_audit_logs',
        'prayer_schedule',
        'team_members',
        'seo_settings',
        'seo_page_overrides'
      )
    ORDER BY table_name
  `)
  console.log('Verified public tables:', rows.map((r) => r.table_name))
} finally {
  await client.end()
}
