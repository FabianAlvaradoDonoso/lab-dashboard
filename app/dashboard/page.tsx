'use client'

import { useEffect, useState } from 'react'

import { useRouter } from 'next/navigation'

import { Header } from '@/components/dashboard/header'
import { Infrastructure } from '@/components/dashboard/infrastructure'
import { Services } from '@/components/dashboard/services'
import { useSession } from '@/lib/auth-client'

export interface Service {
  id: number
  name: string
  url: string
  status: 'online' | 'offline' | 'warning'
  type: string
  responseTime?: number
}

interface Metrics {
  cpu: number
  memory: number
  uptime: string
  requests: number
}

export default function DashboardPage() {
  const { data: session, isPending } = useSession()
  const router = useRouter()
  const [services, setServices] = useState<Service[]>([])
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const [selectedFilter, setSelectedFilter] = useState<
    'all' | 'Backend' | 'Frontend' | 'Database' | 'Monitoring'
  >('all')

  useEffect(() => {
    if (!isPending && !session) {
      router.push('/login')
    }
  }, [session, isPending, router])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [servicesRes, metricsRes] = await Promise.all([
        fetch('/api/services/status'),
        fetch('/api/metrics'),
      ])

      if (servicesRes.ok) {
        const servicesData = await servicesRes.json()
        setServices(servicesData)
      }

      if (metricsRes.ok) {
        const metricsData = await metricsRes.json()
        setMetrics(metricsData)
      }

      setLastUpdate(new Date())
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (session) {
      fetchData()
      const interval = setInterval(fetchData, 30000) // Actualizar cada 30s
      return () => clearInterval(interval)
    }
  }, [session])

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header fetchData={fetchData} loading={isPending || loading} lastUpdate={lastUpdate} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Infrastructure Section */}
        <Infrastructure metrics={metrics} loading={isPending || loading} />

        {/* Services Section */}
        <Services
          services={services}
          loading={isPending || loading}
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />
      </main>
    </div>
  )
}
