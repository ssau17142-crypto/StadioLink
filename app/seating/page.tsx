'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'

interface Seat {
  id: string
  row: string
  number: number
  status: 'available' | 'booked'
}

export default function SeatingPage() {
  const rows = ['A', 'B', 'C', 'D']
  const seatsPerRow = 20

  // Generate initial seats
  const generateSeats = (): Seat[] => {
    const seats: Seat[] = []
    rows.forEach(row => {
      for (let i = 1; i <= seatsPerRow; i++) {
        seats.push({
          id: `${row}${i}`,
          row,
          number: i,
          status: Math.random() > 0.7 ? 'booked' : 'available',
        })
      }
    })
    return seats
  }

  const [seats, setSeats] = useState<Seat[]>(generateSeats())

  const toggleSeat = (seatId: string) => {
    setSeats(seats.map(s =>
      s.id === seatId
        ? { ...s, status: s.status === 'available' ? 'booked' : 'available' }
        : s
    ))
  }

  const availableSeats = seats.filter(s => s.status === 'available').length
  const bookedSeats = seats.filter(s => s.status === 'booked').length

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Seating Map</h1>
        <p className="mt-2 text-muted-foreground">Stadium seating arrangement</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-md p-4">
          <p className="text-sm font-medium text-muted-foreground">Available Seats</p>
          <p className="mt-2 text-2xl font-bold text-emerald-600">{availableSeats}</p>
        </Card>
        <Card className="shadow-md p-4">
          <p className="text-sm font-medium text-muted-foreground">Booked Seats</p>
          <p className="mt-2 text-2xl font-bold text-orange-600">{bookedSeats}</p>
        </Card>
        <Card className="shadow-md p-4">
          <p className="text-sm font-medium text-muted-foreground">Total Capacity</p>
          <p className="mt-2 text-2xl font-bold text-foreground">{seats.length}</p>
        </Card>
      </div>

      {/* Seating Grid */}
      <Card className="shadow-md p-8">
        <div className="mb-6 flex gap-6 justify-center">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-emerald-500"></div>
            <span className="text-sm text-muted-foreground">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-orange-500"></div>
            <span className="text-sm text-muted-foreground">Booked</span>
          </div>
        </div>

        <div className="space-y-4">
          {rows.map(row => (
            <div key={row} className="flex items-center gap-4">
              <span className="w-8 text-center font-bold text-foreground">{row}</span>
              <div className="flex flex-wrap gap-2">
                {seats
                  .filter(s => s.row === row)
                  .map(seat => (
                    <button
                      key={seat.id}
                      onClick={() => toggleSeat(seat.id)}
                      className={`h-8 w-8 rounded text-xs font-semibold transition-all hover:scale-110 ${
                        seat.status === 'available'
                          ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                          : 'bg-orange-500 text-white hover:bg-orange-600'
                      }`}
                      title={`${seat.id} - ${seat.status}`}
                    >
                      {seat.number}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
