'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useNotification } from '@/lib/notification-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { CreditCard, Bell, User, Eye, EyeOff, Trash2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface SavedCard {
  id: string
  lastFour: string
  brand: string
  expiryMonth: number
  expiryYear: number
  isDefault: boolean
}

interface UserSettings {
  emailNotifications: boolean
  smsNotifications: boolean
  bookingReminders: boolean
  darkMode: boolean
}

export default function SettingsPage() {
  const { user } = useAuth()
  const { addNotification } = useNotification()

  const [settings, setSettings] = useState<UserSettings>({
    emailNotifications: true,
    smsNotifications: false,
    bookingReminders: true,
    darkMode: false,
  })

  const [savedCards, setSavedCards] = useState<SavedCard[]>([
    {
      id: '1',
      lastFour: '4242',
      brand: 'Visa',
      expiryMonth: 12,
      expiryYear: 2026,
      isDefault: true,
    },
  ])

  const [newCard, setNewCard] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  })

  const [showCVV, setShowCVV] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleSettingChange = (key: keyof UserSettings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key],
    }))
    addNotification('Settings Updated', 'Your preferences have been saved', 'success')
  }

  const handleAddCard = () => {
    if (!newCard.cardNumber || !newCard.cardName || !newCard.expiryDate || !newCard.cvv) {
      addNotification('Validation Error', 'Please fill in all card details', 'error')
      return
    }

    const card: SavedCard = {
      id: Math.random().toString(),
      lastFour: newCard.cardNumber.slice(-4),
      brand: 'Visa', // In real app, detect from card number
      expiryMonth: parseInt(newCard.expiryDate.split('/')[0]),
      expiryYear: 2000 + parseInt(newCard.expiryDate.split('/')[1]),
      isDefault: false,
    }

    setSavedCards([...savedCards, card])
    setNewCard({ cardNumber: '', cardName: '', expiryDate: '', cvv: '' })
    setDialogOpen(false)
    addNotification('Card Added', 'Your payment card has been saved successfully', 'success')
  }

  const handleDeleteCard = (id: string) => {
    setSavedCards(savedCards.filter(c => c.id !== id))
    addNotification('Card Deleted', 'Payment card has been removed', 'success')
  }

  const handleSetDefaultCard = (id: string) => {
    setSavedCards(
      savedCards.map(c => ({
        ...c,
        isDefault: c.id === id,
      }))
    )
    addNotification('Default Card Updated', 'Your default payment method has been changed', 'success')
  }

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User size={20} />
            Profile Information
          </CardTitle>
          <CardDescription>View and manage your account details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Name</label>
              <div className="px-3 py-2 rounded-lg bg-muted text-foreground text-sm">
                {user?.name || 'User'}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Email</label>
              <div className="px-3 py-2 rounded-lg bg-muted text-foreground text-sm">
                {user?.email || 'user@stadium.com'}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Role</label>
              <div className="flex items-center gap-2">
                <div className="px-3 py-2 rounded-lg bg-muted text-foreground text-sm">
                  {user?.role || 'Staff'}
                </div>
                <Badge className="capitalize bg-accent text-accent-foreground">
                  {user?.role || 'Staff'}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell size={20} />
            Notification Preferences
          </CardTitle>
          <CardDescription>Choose how you want to be notified</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive updates via email</p>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={() => handleSettingChange('emailNotifications')}
            />
          </div>
          <div className="border-t border-border pt-6 flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">SMS Notifications</p>
              <p className="text-sm text-muted-foreground">Receive updates via SMS</p>
            </div>
            <Switch
              checked={settings.smsNotifications}
              onCheckedChange={() => handleSettingChange('smsNotifications')}
            />
          </div>
          <div className="border-t border-border pt-6 flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Booking Reminders</p>
              <p className="text-sm text-muted-foreground">Reminders for upcoming events</p>
            </div>
            <Switch
              checked={settings.bookingReminders}
              onCheckedChange={() => handleSettingChange('bookingReminders')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card className="shadow-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CreditCard size={20} />
              Payment Methods
            </CardTitle>
            <CardDescription>Manage your saved cards for quick checkout</CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90">Add Card</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Payment Card</DialogTitle>
                <DialogDescription>Add a new credit or debit card</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Cardholder Name</label>
                  <Input
                    placeholder="John Doe"
                    value={newCard.cardName}
                    onChange={(e) => setNewCard({ ...newCard, cardName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Card Number</label>
                  <Input
                    placeholder="1234 5678 9012 3456"
                    value={newCard.cardNumber}
                    onChange={(e) => setNewCard({ ...newCard, cardNumber: e.target.value.replace(/\D/g, '') })}
                    maxLength={16}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Expiry Date</label>
                    <Input
                      placeholder="MM/YY"
                      value={newCard.expiryDate}
                      onChange={(e) => setNewCard({ ...newCard, expiryDate: e.target.value })}
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">CVV</label>
                    <div className="relative">
                      <Input
                        type={showCVV ? 'text' : 'password'}
                        placeholder="123"
                        value={newCard.cvv}
                        onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value.replace(/\D/g, '') })}
                        maxLength={3}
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
                <Button onClick={handleAddCard} className="w-full bg-accent hover:bg-accent/90">
                  Add Card
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {savedCards.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              No saved cards. Add one to proceed with payments.
            </div>
          ) : (
            <div className="space-y-4">
              {savedCards.map((card) => (
                <div key={card.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                      {card.brand}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{card.brand} ending in {card.lastFour}</p>
                      <p className="text-sm text-muted-foreground">Expires {card.expiryMonth}/{card.expiryYear}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {card.isDefault && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        Default
                      </Badge>
                    )}
                    {!card.isDefault && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetDefaultCard(card.id)}
                        className="text-xs"
                      >
                        Set Default
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteCard(card.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
