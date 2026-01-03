import { NextRequest, NextResponse } from 'next/server'

import { auth } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { email, password, name } = await req.json()

    console.log('🔄 Intentando crear usuario:', { email, name })

    // Crear usuario usando Better-Auth directamente
    const result = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name,
      },
    })

    console.log('✅ Usuario creado exitosamente')
    return NextResponse.json({ success: true, user: result })
  } catch (error: any) {
    console.error('❌ Error en setup:', error)

    // Si el error es porque el usuario ya existe, está bien
    if (error?.message?.includes('already exists') || error?.message?.includes('duplicate')) {
      return NextResponse.json({ success: true, message: 'Usuario ya existe' })
    }

    return NextResponse.json(
      { error: error?.message || 'Error al configurar usuario' },
      { status: 500 }
    )
  }
}
