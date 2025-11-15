'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Eye, EyeOff, Check, AlertCircle } from 'lucide-react'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onPaymentComplete: () => void
  amount: number
  ticketDetails: {
    ticketId: string
    event: string
    seat: string
    quantity: number
  }[]
}

export function PaymentModal({
  isOpen,
  onClose,
  onPaymentComplete,
  amount,
  ticketDetails,
}: PaymentModalProps) {
  const [step, setStep] = useState<'details' | 'review' | 'processing' | 'success'>('details')
  const [showCVV, setShowCVV] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    email: '',
  })

  const handleCardNumberChange = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    const formatted = cleaned
      .slice(0, 16)
      .replace(/(\d{4})/g, '$1 ')
      .trim()
    setCardData({ ...cardData, cardNumber: formatted })
  }

  const handleExpiryChange = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 2) {
      const formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`
      setCardData({ ...cardData, expiryDate: formatted })
    } else {
      setCardData({ ...cardData, expiryDate: cleaned })
    }
  }

  const handleProcessPayment = async () => {
    setIsProcessing(true)
    setStep('processing')

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    setIsProcessing(false)
    setStep('success')
  }

  const handleCompleteBooking = () => {
    onPaymentComplete()
    setStep('details')
    setCardData({
      cardNumber: '',
      cardName: '',
      expiryDate: '',
      cvv: '',
      email: '',
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="p-6">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {step === 'success' ? 'Payment Successful' : 'Complete Payment'}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {step === 'success'
                ? 'Your booking has been confirmed'
                : `Amount Due: ₹${amount.toLocaleString('en-IN')}`}
            </p>
          </div>

          {/* Success State */}
          {step === 'success' && (
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <Check size={32} className="text-green-600 dark:text-green-400" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm font-medium text-foreground mb-2">Booking Confirmation</p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Confirmation ID: <span className="text-foreground font-mono">BK{Math.random().toString(36).substr(2, 9).toUpperCase()}</span></p>
                    <p>Amount Paid: <span className="text-foreground font-medium">₹{amount.toLocaleString('en-IN')}</span></p>
                    <p>Tickets Booked: <span className="text-foreground font-medium">{ticketDetails.length}</span></p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/30 rounded-lg p-4">
                  <div className="flex gap-2">
                    <AlertCircle size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700 dark:text-blue-300">
                      A confirmation email has been sent to your registered email address.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCompleteBooking}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Done
              </Button>
            </div>
          )}

          {/* Processing State */}
          {step === 'processing' && (
            <div className="space-y-6 py-8">
              <div className="flex justify-center">
                <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin"></div>
              </div>
              <p className="text-center text-muted-foreground">Processing your payment...</p>
            </div>
          )}

          {/* Review State */}
          {step === 'review' && (
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium text-foreground mb-3">Booking Summary</p>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {ticketDetails.map((ticket, idx) => (
                    <div key={idx} className="flex justify-between text-sm bg-muted p-2 rounded">
                      <span className="text-foreground">{ticket.event} - {ticket.seat}</span>
                      <span className="text-muted-foreground">x{ticket.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between mb-3">
                  <span className="text-foreground font-medium">Total Amount:</span>
                  <span className="text-foreground font-bold text-lg">₹{amount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Payment Method:</span>
                  <span>{cardData.cardNumber.slice(-4)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep('details')}
                  variant="outline"
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={handleProcessPayment}
                  disabled={isProcessing}
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {isProcessing ? 'Processing...' : 'Pay Now'}
                </Button>
              </div>
            </div>
          )}

          {/* Payment Details State */}
          {step === 'details' && (
            <div className="space-y-6">
              <div className="bg-muted p-3 rounded-lg">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Amount to Pay</span>
                  <span className="text-lg font-bold text-foreground">₹{amount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Email Address</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={cardData.email}
                    onChange={(e) => setCardData({ ...cardData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Cardholder Name</label>
                  <Input
                    placeholder="John Doe"
                    value={cardData.cardName}
                    onChange={(e) => setCardData({ ...cardData, cardName: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Card Number</label>
                  <Input
                    placeholder="1234 5678 9012 3456"
                    value={cardData.cardNumber}
                    onChange={(e) => handleCardNumberChange(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Expiry Date</label>
                    <Input
                      placeholder="MM/YY"
                      value={cardData.expiryDate}
                      onChange={(e) => handleExpiryChange(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">CVV</label>
                    <div className="relative">
                      <Input
                        type={showCVV ? 'text' : 'password'}
                        placeholder="123"
                        value={cardData.cvv}
                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '') })}
                        maxLength={4}
                      />
                      <button
                        onClick={() => setShowCVV(!showCVV)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showCVV ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => setStep('review')}
                  disabled={
                    !cardData.email ||
                    !cardData.cardName ||
                    !cardData.cardNumber ||
                    !cardData.expiryDate ||
                    !cardData.cvv
                  }
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
