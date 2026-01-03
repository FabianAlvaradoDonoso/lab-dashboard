import { Code, ExternalLink, HardDrive, Layers, Monitor, Server } from 'lucide-react'

import React from 'react'

import { Service } from '@/app/dashboard/page'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ServicesProps {
  loading: boolean
  selectedFilter: string
  setSelectedFilter: any
  services: Service[]
}

export const Services = ({
  loading,
  selectedFilter,
  setSelectedFilter,
  services,
}: ServicesProps) => {
  const filteredServices =
    selectedFilter === 'all'
      ? services
      : services.filter((service) => service.type === selectedFilter)

  const servicesByType = {
    Backend: services.filter((s) => s.type === 'Backend').length,
    Frontend: services.filter((s) => s.type === 'Frontend').length,
    Database: services.filter((s) => s.type === 'Database').length,
    Monitoring: services.filter((s) => s.type === 'Monitoring').length,
  }

  const getServiceIcon = (type: Service['type']) => {
    switch (type) {
      case 'Backend':
        return <Server className="h-5 w-5" />
      case 'Frontend':
        return <Code className="h-5 w-5" />
      case 'Database':
        return <HardDrive className="h-5 w-5" />
      case 'Monitoring':
        return <Monitor className="h-5 w-5" />
      default:
        return <Layers className="h-5 w-5" />
    }
  }

  const getServiceColor = (type: Service['type']) => {
    switch (type) {
      case 'Backend':
        return 'bg-blue-500/10 text-blue-500'
      case 'Frontend':
        return 'bg-purple-500/10 text-purple-500'
      case 'Database':
        return 'bg-amber-500/10 text-amber-500'
      case 'Monitoring':
        return 'bg-emerald-500/10 text-emerald-500'
      default:
        return 'bg-gray-500/10 text-gray-500'
    }
  }

  const getStatusColor = (status: Service['status']) => {
    switch (status) {
      case 'online':
        return {
          badge: 'border-success/50 bg-success/10 text-success hover:bg-success/20 text-green-500',
          dot: 'bg-green-500',
        }
      case 'offline':
        return {
          badge:
            'border-destructive/50 bg-destructive/10 text-destructive hover:bg-destructive/20 text-red-500',
          dot: 'bg-red-500',
        }
      default:
        return {
          badge: 'border-warning/50 bg-warning/10 text-warning hover:bg-warning/20 text-yellow-500',
          dot: 'bg-yellow-500',
        }
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Deployed Services
          </h2>

          {loading ? null : (
            <Badge variant="secondary" className="ml-2">
              {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <BottonFilter
            title="All"
            count={services.length}
            isActive={selectedFilter === 'all'}
            onClick={() => setSelectedFilter('all')}
          />
          {Object.keys(servicesByType).map((type) => (
            <BottonFilter
              key={type}
              title={type}
              count={servicesByType[type as keyof typeof servicesByType]}
              isActive={selectedFilter === type}
              onClick={() => setSelectedFilter(type)}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="flex h-96 w-full items-center justify-center col-span-3">
            <div className="text-white text-xl">Loading services...</div>
          </div>
        ) : (
          <>
            {filteredServices.map((service) => (
              <CardService
                key={service.name}
                service={service}
                icon={getServiceIcon(service.type)}
                color={getServiceColor(service.type)}
                statusColor={getStatusColor(service.status)}
              />
            ))}
          </>
        )}
      </div>

      {filteredServices.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="rounded-full bg-muted p-4 mb-4">
            <Layers className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No services</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            No services of type {selectedFilter} were found
          </p>
        </div>
      )}
    </div>
  )
}

const BottonFilter = ({
  title,
  count,
  isActive,
  onClick,
}: {
  title: string
  count: number
  isActive: boolean
  onClick: () => void
}) => {
  return (
    <Button
      variant={isActive ? 'default' : 'outline'}
      size="sm"
      onClick={onClick}
      className="gap-2"
    >
      {title}
      <Badge variant="secondary" className="ml-1 h-5 px-1.5">
        {count}
      </Badge>
    </Button>
  )
}

const CardService = ({
  service,
  icon,
  color,
  statusColor,
}: {
  service: Service
  icon: React.ReactNode
  color: string
  statusColor: { badge: string; dot: string }
}) => {
  return (
    <Card
      key={service.name}
      className="border-border bg-card hover:shadow-lg transition-all hover:border-primary/50 group overflow-hidden"
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-lg shrink-0 ${color}`}
            >
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-base font-semibold text-foreground truncate">
                {service.name}
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                {service.type}
              </CardDescription>
            </div>
          </div>
          <Badge variant="outline" className={statusColor.badge}>
            <span
              className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full ${statusColor.dot} animate-pulse`}
            />
            {service.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Button
          variant="ghost"
          className="w-full justify-between text-primary hover:text-primary hover:bg-primary/10 group-hover:bg-primary/10 transition-colors"
          asChild
        >
          <a href={service.url} target="_blank" rel="noopener noreferrer">
            <span className="font-medium">Open service</span>
            <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </Button>
      </CardContent>
    </Card>
  )
}
