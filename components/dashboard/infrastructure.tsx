import { Activity, Clock, Server } from 'lucide-react'

import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'

interface InfrastructureProps {
  loading: boolean
  metrics: {
    cpu: number | null
    memory: number | null
    uptime: string | null
  } | null
}

export const Infrastructure = ({ loading, metrics }: InfrastructureProps) => {
  return (
    <div className="mb-12">
      <div className="mb-6 flex items-center gap-2">
        <Activity className="h-5 w-5 text-primary" />
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Infrastructure</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* CPU Card */}
        <CardInfrastructure
          title="CPU Usage"
          icon={<Clock className="h-4 w-4" />}
          loading={loading}
          data={metrics?.cpu}
          unit="%"
        />

        {/* Memory Card */}
        <CardInfrastructure
          title="Memory Usage"
          icon={<Server className="h-4 w-4" />}
          loading={loading}
          data={metrics?.memory}
          unit="MB"
        />

        {/* Uptime Card */}
        <CardInfrastructure
          title="Uptime"
          icon={<Activity className="h-4 w-4" />}
          loading={loading}
          data={metrics?.uptime}
          fontSize="text-xl"
        />
      </div>
    </div>
  )
}

const CardInfrastructure = ({
  title,
  icon,
  loading,
  data,
  unit,
  fontSize,
}: {
  title: string
  icon: React.ReactNode
  loading: boolean
  data: number | string | null | undefined
  unit?: string
  fontSize?: string
}) => {
  return (
    <Card className="border-border bg-card hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <CardDescription className="flex items-center gap-2 text-muted-foreground">
          {icon}
          {title}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          {loading ? (
            <span className="text-4xl font-bold tracking-tight text-foreground animate-pulse">
              --
            </span>
          ) : (
            <>
              <span
                className={`font-bold tracking-tight text-foreground ${fontSize ?? 'text-4xl'}`}
              >
                {data ?? 'N/A'}
              </span>
              {unit && <span className="text-xl text-muted-foreground">{unit}</span>}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
