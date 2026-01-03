import { type NextRequest, NextResponse } from 'next/server'

import { auth } from '@/lib/auth'

export default async function proxy(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  })

  const isLoggedIn = !!session
  const isOnDashboard = req.nextUrl.pathname.startsWith('/dashboard')
  const isOnApi = req.nextUrl.pathname.startsWith('/api/services')

  if ((isOnDashboard || isOnApi) && !isLoggedIn) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/services/:path*'],
}
