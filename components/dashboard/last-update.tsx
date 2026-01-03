import { RefreshCw } from 'lucide-react'

import { Button } from '@/components/ui/button'

interface LastUpdateProps {
  loading: boolean
  lastUpdate: Date
  fetchData: () => void
}

export const LastUpdate = ({ loading, lastUpdate, fetchData }: LastUpdateProps) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  return (
    <div className="flex items-center gap-1 text-sm border px-2 rounded-md bg-muted/50">
      <span>Last update: {loading ? 'Loading...' : formatTime(lastUpdate)}</span>
      <Button
        variant="ghost"
        size="icon"
        onClick={fetchData}
        disabled={loading}
        title="Refresh Data"
      >
        <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
      </Button>
    </div>
  )
}
