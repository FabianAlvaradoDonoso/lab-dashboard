import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export interface Service {
  id: string
  name: string
  url: string
  type: string
  description?: string
  isActive: boolean
  createdAt?: Date
  updatedAt?: Date
}

export async function getServices(): Promise<Service[]> {
  try {
    const result = await pool.query(
      'SELECT id, name, url, type, description, "isActive" as "isActive", "createdAt" as "createdAt", "updatedAt" as "updatedAt" FROM service WHERE "isActive" = true ORDER BY name'
    )
    return result.rows
  } catch (error) {
    console.error('Error fetching services:', error)
    return []
  }
}

export async function checkServiceStatus(url: string) {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000)

    const response = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal,
    })

    clearTimeout(timeout)
    return response.ok ? 'online' : 'offline'
  } catch {
    return 'offline'
  }
}
