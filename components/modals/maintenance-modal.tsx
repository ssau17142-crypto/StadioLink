'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface MaintenanceTask {
  id?: number
  task: string
  assignedTo: string
  status: string
}

interface MaintenanceModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: Omit<MaintenanceTask, 'id'>) => void
  initialTask?: MaintenanceTask | null
}

export function MaintenanceModal({ isOpen, onClose, onSave, initialTask }: MaintenanceModalProps) {
  const [formData, setFormData] = useState<Omit<MaintenanceTask, 'id'>>({
    task: '',
    assignedTo: '',
    status: 'Pending',
  })

  useEffect(() => {
    if (initialTask) {
      setFormData({
        task: initialTask.task,
        assignedTo: initialTask.assignedTo,
        status: initialTask.status,
      })
    } else {
      setFormData({
        task: '',
        assignedTo: '',
        status: 'Pending',
      })
    }
  }, [initialTask, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-full max-w-md shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-bold text-foreground">
            {initialTask ? 'Edit Task' : 'Add Task'}
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground">Task Description</label>
              <textarea
                value={formData.task}
                onChange={(e) => setFormData({ ...formData, task: e.target.value })}
                className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                rows={3}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Assigned To</label>
              <input
                type="text"
                value={formData.assignedTo}
                onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                onClick={onClose}
                variant="outline"
                className="flex-1 text-foreground"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Save Task
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
