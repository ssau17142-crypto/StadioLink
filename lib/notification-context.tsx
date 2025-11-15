'use client'

import React, { createContext, useContext, useCallback, useState } from 'react'
import { toast } from 'sonner'

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'error' | 'warning'
  timestamp: Date
  read: boolean
}

interface NotificationContextType {
  notifications: Notification[]
  addNotification: (title: string, message: string, type: Notification['type']) => void
  clearNotifications: () => void
  markAsRead: (id: string) => void
  removeNotification: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const addNotification = useCallback((title: string, message: string, type: Notification['type']) => {
    const id = Math.random().toString()
    const notification: Notification = {
      id,
      title,
      message,
      type,
      timestamp: new Date(),
      read: false,
    }

    setNotifications((prev) => [notification, ...prev])

    // Show toast notification
    if (type === 'success') {
      toast.success(title, { description: message })
    } else if (type === 'error') {
      toast.error(title, { description: message })
    } else if (type === 'warning') {
      toast.warning(title, { description: message })
    } else {
      toast.info(title, { description: message })
    }

    // Auto-remove after 5 seconds
    setTimeout(() => {
      removeNotification(id)
    }, 5000)
  }, [])

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  const clearNotifications = useCallback(() => {
    setNotifications([])
  }, [])

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        markAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotification() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotification must be used within NotificationProvider')
  }
  return context
}
