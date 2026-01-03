import { readFileSync } from 'fs'
import { join } from 'path'
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

async function initDatabase() {
  try {
    console.log('🔄 Inicializando base de datos...')

    const sqlSchema = readFileSync(join(__dirname, 'db-schema.sql'), 'utf-8')

    await pool.query(sqlSchema)

    console.log('✅ Base de datos inicializada correctamente')
    console.log('📝 Tablas creadas: user, session, account, verification')
  } catch (error) {
    console.error('❌ Error al inicializar la base de datos:', error)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

initDatabase()
