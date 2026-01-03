import { Pool } from 'pg'

import { NextRequest, NextResponse } from 'next/server'

import { auth } from '@/lib/auth'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

// GET - Listar todos los servicios
export async function GET(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  })

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await pool.query(
      'SELECT id, name, url, type, description, "isActive", "createdAt", "updatedAt" FROM service ORDER BY name'
    )
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching services:', error)
    return NextResponse.json({ error: 'Error al obtener servicios' }, { status: 500 })
  }
}

// POST - Crear nuevo servicio
export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  })

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { name, url, type, description } = await req.json()

    if (!name || !url || !type) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos: name, url, type' },
        { status: 400 }
      )
    }

    const id = crypto.randomUUID()
    const result = await pool.query(
      'INSERT INTO service (id, name, url, type, description, "isActive") VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [id, name, url, type, description || null, true]
    )

    return NextResponse.json(result.rows[0], { status: 201 })
  } catch (error) {
    console.error('Error creating service:', error)
    return NextResponse.json({ error: 'Error al crear servicio' }, { status: 500 })
  }
}
