import { LogOut } from 'lucide-react'

import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { signOut, useSession } from '@/lib/auth-client'

export const UserInfo = () => {
  const { data: session } = useSession()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push('/login')
  }

  return (
    <div className="flex items-center gap-2">
      <div className="hidden sm:block text-right">
        <p className="text-sm font-medium text-foreground">{session?.user.name}</p>
        <p className="text-xs text-muted-foreground">{session?.user.email}</p>
      </div>
      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-chart-3 flex items-center justify-center text-xs font-semibold text-primary-foreground">
        {session?.user.name.charAt(0).toUpperCase()}
      </div>

      <Button
        variant="outline"
        size="icon"
        onClick={handleSignOut}
        className="h-9 w-9 text-destructive hover:text-destructive hover:bg-destructive/10"
        title="Cerrar sesión"
      >
        <LogOut className="h-4 w-4" />
      </Button>
    </div>
  )
}
