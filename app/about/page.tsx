'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, TrendingUp, Zap, CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  const features = [
    {
      icon: Users,
      title: 'User Management',
      description: 'Comprehensive admin controls for managing stadium staff and user roles with granular permissions.',
    },
    {
      icon: TrendingUp,
      title: 'Revenue Analytics',
      description: 'Real-time tracking of ticket sales, event revenue, and financial performance metrics.',
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Instant notifications and live status updates for all stadium operations and activities.',
    },
    {
      icon: CheckCircle2,
      title: 'Quality Assurance',
      description: 'Automated maintenance tracking and quality checks to ensure optimal stadium conditions.',
    },
  ]

  const stats = [
    { number: '50+', label: 'Events Managed' },
    { number: '10K+', label: 'Tickets Sold' },
    { number: '5K+', label: 'Seat Inventory' },
    { number: '99.9%', label: 'Uptime' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Hero Section */}
      <div className="px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Badge className="mx-auto bg-accent/15 text-accent hover:bg-accent/25">
            Professional Stadium Management
          </Badge>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            StadioLink
            <span className="block text-accent">StadioLink</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A comprehensive, modern platform designed to streamline stadium operations. From event management to ticket booking and maintenance scheduling, StadioLink delivers efficiency and reliability.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight size={18} />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-6 py-12 md:py-16 bg-card/50 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Core Features
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to manage a modern stadium operation efficiently and effectively.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <Card key={idx} className="p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg flex-shrink-0">
                      <Icon className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="px-6 py-16 md:py-24 bg-card/50 border-t border-border">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Mission</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            To empower stadium operators with intelligent, user-friendly technology that simplifies 
            complex operations. We believe that great management systems should be intuitive, reliable, 
            and scalable—enabling stadiums to focus on what matters most: creating memorable experiences for fans.
          </p>
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">24/7</div>
              <p className="text-muted-foreground">System Availability</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">100K+</div>
              <p className="text-muted-foreground">Capacity Support</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">Global</div>
              <p className="text-muted-foreground">Scalability</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 py-16 md:py-24">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8 md:p-12 text-center space-y-6 border border-accent/20">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Ready to Transform Your Stadium Operations?
          </h2>
          <p className="text-lg text-muted-foreground">
            Join stadiums worldwide using StadioLink to streamline their operations and boost efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/dashboard">
              <Button size="lg">Start Now</Button>
            </Link>
            <Link href="/settings">
              <Button size="lg" variant="outline">
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
