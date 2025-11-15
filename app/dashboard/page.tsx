'use client'

import { Card } from '@/components/ui/card'
import { Calendar, Ticket, Armchair as Chair, AlertCircle } from 'lucide-react'

export default function DashboardPage() {
  // Mock data
  const stats = [
    {
      title: 'Upcoming Events',
      value: '12',
      icon: Calendar,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
    },
    {
      title: 'Tickets Sold',
      value: '2,847',
      icon: Ticket,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950',
    },
    {
      title: 'Seats Available',
      value: '1,153',
      icon: Chair,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950',
    },
    {
      title: 'Maintenance Tasks',
      value: '8',
      icon: AlertCircle,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950',
    },
  ]

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Welcome to StadioLink</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className={`mb-4 inline-flex rounded-lg ${stat.bgColor} p-3`}>
                  <Icon className={`${stat.color}`} size={24} />
                </div>
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Activity */}
      <Card className="shadow-md">
        <div className="p-6">
          <h2 className="text-xl font-bold text-foreground">Recent Activity</h2>
          <div className="mt-6 space-y-4">
            {[
              { event: 'Championship Final', action: 'Event created', time: '2 hours ago' },
              { event: 'Concert Series 2025', action: 'Tickets available', time: '5 hours ago' },
              { event: 'Stadium Renovation', action: 'Maintenance scheduled', time: '1 day ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                <div>
                  <p className="font-medium text-foreground">{activity.event}</p>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                </div>
                <p className="text-sm text-muted-foreground">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
