'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { EventModal } from '@/components/modals/event-modal'
import { Calendar, Edit2, Trash2, MapPin, Clock } from 'lucide-react'

interface Event {
  id: number
  name: string
  date: string
  time: string
  description: string
  status: 'Upcoming' | 'Ongoing' | 'Completed'
  image?: string
  location?: string
}

const mockEvents: Event[] = [
  {
    id: 1,
    name: 'Championship Final',
    date: '2025-05-14',
    time: '18:00',
    description: 'National football championship final match.',
    status: 'Upcoming',
    image: '/football-championship-final-match.jpg',
    location: 'Main Stadium',
  },
  {
    id: 2,
    name: 'Concert Series 2025',
    date: '2025-06-20',
    time: '19:30',
    description: 'Live music performance featuring international artists.',
    status: 'Upcoming',
    image: '/live-concert-music-performance.jpg',
    location: 'Central Arena',
  },
  {
    id: 3,
    name: 'Regional Tournament',
    date: '2025-04-10',
    time: '15:00',
    description: 'Basketball regional tournament finals.',
    status: 'Upcoming',
    image: '/basketball-tournament-final.jpg',
    location: 'East Wing Court',
  },
]

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(mockEvents)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)

  const handleAddEvent = (data: Omit<Event, 'id' | 'status'> & { status?: string }) => {
    if (editingEvent) {
      setEvents(events.map(e => e.id === editingEvent.id ? { ...editingEvent, ...data, status: data.status as any } : e))
      setEditingEvent(null)
    } else {
      const newEvent: Event = {
        id: Math.max(...events.map(e => e.id), 0) + 1,
        ...data,
        status: 'Upcoming',
      }
      setEvents([...events, newEvent])
    }
    setIsModalOpen(false)
  }

  const handleEdit = (event: Event) => {
    setEditingEvent(event)
    setIsModalOpen(true)
  }

  const handleDelete = (id: number) => {
    setEvents(events.filter(e => e.id !== id))
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Events</h1>
          <p className="mt-2 text-muted-foreground">Manage stadium events</p>
        </div>
        <Button
          onClick={() => {
            setEditingEvent(null)
            setIsModalOpen(true)
          }}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          Add Event
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <Card key={event.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            {/* Event Image */}
            <div className="relative h-48 w-full overflow-hidden bg-muted">
              <img
                src={event.image || "/placeholder.svg"}
                alt={event.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              {/* Status Badge */}
              <div className="absolute top-3 right-3">
                <span className="inline-flex rounded-full bg-accent/90 px-3 py-1 text-sm font-semibold text-accent-foreground">
                  {event.status}
                </span>
              </div>
            </div>

            {/* Event Content */}
            <div className="p-5 space-y-3">
              <h3 className="text-xl font-bold text-foreground line-clamp-2">{event.name}</h3>
              
              <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>

              {/* Event Details */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} />
                  <span>{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock size={16} />
                  <span>{event.time}</span>
                </div>
                {event.location && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} />
                    <span>{event.location}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-3 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(event)}
                  className="flex-1 text-foreground hover:bg-secondary"
                >
                  <Edit2 size={16} className="mr-2" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(event.id)}
                  className="flex-1 text-destructive hover:bg-red-50 dark:hover:bg-red-950"
                >
                  <Trash2 size={16} className="mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <EventModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingEvent(null)
        }}
        onSave={handleAddEvent}
        initialEvent={editingEvent}
      />
    </div>
  )
}
