'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Header } from './header'
import { Sidebar } from './sidebar'
import { AuthProvider, useAuth } from '@/lib/auth-context'
import { NotificationProvider } from '@/lib/notification-context'

function MainLayoutContent({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !isAuthenticated && !pathname.startsWith('/auth')) {
      router.push('/auth/login')
    }
  }, [isAuthenticated, loading, pathname, router])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/70 rounded-lg flex items-center justify-center shadow-md mx-auto mb-4 animate-pulse">
            <span className="text-xl font-bold text-accent-foreground">S</span>
          </div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated && !pathname.startsWith('/auth')) {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - only show on dashboard pages */}
      {isAuthenticated && !pathname.startsWith('/auth') && (
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header - only show on dashboard pages */}
        {isAuthenticated && !pathname.startsWith('/auth') && (
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        )}

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <div className="h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <NotificationProvider>
        <MainLayoutContent>{children}</MainLayoutContent>
      </NotificationProvider>
    </AuthProvider>
  )
}
