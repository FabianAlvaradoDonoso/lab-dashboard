import { Pool } from 'pg'

import { NextRequest, NextResponse } from 'next/server'

import { auth } from '@/lib/auth'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

// PUT - Actualizar servicio
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({
    headers: req.headers,
  })

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id } = await params
    const { name, url, type, description, isActive } = await req.json()

    const result = await pool.query(
      'UPDATE service SET name = $1, url = $2, type = $3, description = $4, "isActive" = $5, "updatedAt" = CURRENT_TIMESTAMP WHERE id = $6 RETURNING *',
      [name, url, type, description, isActive, id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Servicio no encontrado' }, { status: 404 })
    }

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('Error updating service:', error)
    return NextResponse.json({ error: 'Error al actualizar servicio' }, { status: 500 })
  }
}

// DELETE - Eliminar servicio (soft delete)
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({
    headers: req.headers,
  })

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { id } = await params

    const result = await pool.query(
      'UPDATE service SET "isActive" = false, "updatedAt" = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *',
      [id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Servicio no encontrado' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Servicio desactivado correctamente' })
  } catch (error) {
    console.error('Error deleting service:', error)
    return NextResponse.json({ error: 'Error al eliminar servicio' }, { status: 500 })
  }
}
