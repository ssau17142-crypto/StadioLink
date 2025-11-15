'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PaymentModal } from '@/components/modals/payment-modal'
import { useNotification } from '@/lib/notification-context'

interface Ticket {
  ticketId: string
  event: string
  seat: string
  price: number
  status: 'Available' | 'Booked'
}

const mockTickets: Ticket[] = [
  { ticketId: 'T001', event: 'Championship Final', seat: 'A12', price: 2500, status: 'Available' },
  { ticketId: 'T002', event: 'Championship Final', seat: 'A13', price: 2500, status: 'Booked' },
  { ticketId: 'T003', event: 'Championship Final', seat: 'B5', price: 2250, status: 'Available' },
  { ticketId: 'T004', event: 'Concert Series 2025', seat: 'C1', price: 3750, status: 'Available' },
  { ticketId: 'T005', event: 'Concert Series 2025', seat: 'C2', price: 3750, status: 'Booked' },
  { ticketId: 'T006', event: 'Regional Tournament', seat: 'D10', price: 1500, status: 'Available' },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets)
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [selectedTickets, setSelectedTickets] = useState<Ticket[]>([])
  const { addNotification } = useNotification()

  const handleBookTicket = (ticket: Ticket) => {
    if (ticket.status === 'Available') {
      setSelectedTickets([ticket])
      setIsPaymentModalOpen(true)
    } else {
      addNotification('Not Available', 'This ticket is already booked', 'error')
    }
  }

  const handlePaymentComplete = () => {
    setTickets(tickets.map(t =>
      selectedTickets.some(st => st.ticketId === t.ticketId)
        ? { ...t, status: 'Booked' as const }
        : t
    ))
    addNotification('Booking Confirmed', 'Your tickets have been booked successfully', 'success')
    setIsPaymentModalOpen(false)
  }

  const totalAmount = selectedTickets.reduce((sum, ticket) => sum + ticket.price, 0)

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Ticket Management</h1>
        <p className="mt-2 text-muted-foreground">Manage stadium tickets - Prices in Indian Rupee (₹)</p>
      </div>

      {/* Tickets Table */}
      <Card className="shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Ticket ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Event</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Seat</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Price (₹)</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.ticketId} className="border-b border-border hover:bg-muted/50">
                  <td className="px-6 py-4 text-foreground font-medium">{ticket.ticketId}</td>
                  <td className="px-6 py-4 text-muted-foreground">{ticket.event}</td>
                  <td className="px-6 py-4 text-foreground font-medium">{ticket.seat}</td>
                  <td className="px-6 py-4 text-foreground font-medium">{formatCurrency(ticket.price)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                      ticket.status === 'Available'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300'
                    }`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Button
                      onClick={() => handleBookTicket(ticket)}
                      disabled={ticket.status === 'Booked'}
                      size="sm"
                      className="text-accent-foreground bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {ticket.status === 'Available' ? 'Book Now' : 'Booked'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onPaymentComplete={handlePaymentComplete}
        amount={totalAmount}
        ticketDetails={selectedTickets.map(t => ({
          ticketId: t.ticketId,
          event: t.event,
          seat: t.seat,
          quantity: 1,
        }))}
      />
    </div>
  )
}
