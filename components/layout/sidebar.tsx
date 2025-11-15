'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Calendar, Ticket, LayoutGrid, Wrench, ChevronRight, Shield, Settings, Info } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

interface SidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export function Sidebar({ open }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuth()

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/events', label: 'Events', icon: Calendar },
    { href: '/tickets', label: 'Tickets', icon: Ticket },
    { href: '/seating', label: 'Seating', icon: LayoutGrid },
    { href: '/maintenance', label: 'Maintenance', icon: Wrench },
    ...(user?.role === 'admin' ? [{ href: '/admin', label: 'Admin', icon: Shield }] : []),
    { href: '/settings', label: 'Settings', icon: Settings },
    { href: '/about', label: 'About', icon: Info },
  ]

  return (
    <aside
      className={cn(
        'border-r border-sidebar-border bg-gradient-to-b from-sidebar via-sidebar to-sidebar/95 text-sidebar-foreground transition-all duration-300 ease-in-out flex flex-col shadow-lg',
        open ? 'w-64' : 'w-20'
      )}
    >
      <div className="flex items-center justify-center border-b border-sidebar-border/50 px-4 py-8">
        <div className="flex items-center gap-3 w-full">
          <div className="w-10 h-10 bg-gradient-to-br from-sidebar-primary to-sidebar-primary/70 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
            <span className="text-lg font-bold text-sidebar-primary-foreground">SL</span>
          </div>
          {open && (
            <div className="flex flex-col min-w-0">
              <p className="text-sm font-semibold text-sidebar-primary leading-tight">StadioLink</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">Management</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-6 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link key={item.href} href={item.href}>
              <button
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 relative group',
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-md'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/40 hover:text-sidebar-primary'
                )}
              >
                <Icon size={20} className="flex-shrink-0" />
                {open && (
                  <>
                    <span className="text-sm font-medium">{item.label}</span>
                    {isActive && (
                      <ChevronRight size={16} className="ml-auto opacity-60" />
                    )}
                  </>
                )}
              </button>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-sidebar-border/50 px-3 py-4">
        <div className="rounded-lg bg-sidebar-accent/20 px-3 py-3">
          {open ? (
            <>
              <p className="text-xs font-semibold text-sidebar-primary mb-1">System Status</p>
              <p className="text-xs text-sidebar-foreground/70">All systems operational</p>
            </>
          ) : (
            <div className="w-2 h-2 bg-sidebar-primary rounded-full mx-auto"></div>
          )}
        </div>
      </div>
    </aside>
  )
}
