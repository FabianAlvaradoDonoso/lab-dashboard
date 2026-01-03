import { NextRequest, NextResponse } from 'next/server'

import { auth } from '@/lib/auth'
import { checkServiceStatus, getServices } from '@/lib/services'

export async function GET(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  })

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const services = await getServices()
  const statusChecks = await Promise.all(
    services.map(async (service) => ({
      ...service,
      status: await checkServiceStatus(service.url),
    }))
  )

  return NextResponse.json(statusChecks)
}
