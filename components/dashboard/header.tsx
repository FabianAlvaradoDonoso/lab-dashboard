import { Server } from 'lucide-react'

import { LastUpdate } from '@/components/dashboard/last-update'
import { UserInfo } from '@/components/dashboard/user-info'
import { ModeToggle } from '@/components/mode-toggle'

interface HeaderProps {
  fetchData: () => void
  loading: boolean
  lastUpdate: Date
}

export function Header({ fetchData, loading, lastUpdate }: HeaderProps) {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-24 md:h-16 flex-col items-center justify-center gap-2 md:flex-row md:items-center md:justify-between ">
          {/* Left */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Server className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-md font-semibold tracking-tight text-foreground">
                Raspberry Pi Lab
              </h1>
              <p className="text-xs text-muted-foreground">redpandachile.dev</p>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 justify-between">
            {/* Theme Toggle */}
            <ModeToggle />

            {/* Update Time */}
            <LastUpdate loading={loading} lastUpdate={lastUpdate} fetchData={fetchData} />

            {/* User Info and Sign Out */}
            <UserInfo />
          </div>
        </div>
      </div>
    </header>
  )
}
