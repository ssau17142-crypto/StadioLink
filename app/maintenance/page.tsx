'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MaintenanceModal } from '@/components/modals/maintenance-modal'
import { Edit2, Trash2 } from 'lucide-react'

interface MaintenanceTask {
  id: number
  task: string
  assignedTo: string
  status: 'Pending' | 'In Progress' | 'Completed'
}

const mockTasks: MaintenanceTask[] = [
  {
    id: 1,
    task: 'Fix broken seat in section B',
    assignedTo: 'John Doe',
    status: 'Pending',
  },
  {
    id: 2,
    task: 'Replace scoreboard light',
    assignedTo: 'Jane Smith',
    status: 'In Progress',
  },
  {
    id: 3,
    task: 'Repair emergency exit door',
    assignedTo: 'Mike Johnson',
    status: 'Pending',
  },
  {
    id: 4,
    task: 'Paint stadium corridors',
    assignedTo: 'Sarah Williams',
    status: 'Completed',
  },
]

export default function MaintenancePage() {
  const [tasks, setTasks] = useState<MaintenanceTask[]>(mockTasks)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<MaintenanceTask | null>(null)

  const handleAddTask = (data: Omit<MaintenanceTask, 'id'>) => {
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? { ...editingTask, ...data } : t))
      setEditingTask(null)
    } else {
      const newTask: MaintenanceTask = {
        id: Math.max(...tasks.map(t => t.id), 0) + 1,
        ...data,
      }
      setTasks([...tasks, newTask])
    }
    setIsModalOpen(false)
  }

  const handleEdit = (task: MaintenanceTask) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleDelete = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300'
      case 'In Progress':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
      case 'Completed':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Maintenance</h1>
          <p className="mt-2 text-muted-foreground">Manage stadium maintenance tasks</p>
        </div>
        <Button
          onClick={() => {
            setEditingTask(null)
            setIsModalOpen(true)
          }}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          Add Task
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Tasks', value: tasks.length, color: 'text-foreground' },
          { label: 'Pending', value: tasks.filter(t => t.status === 'Pending').length, color: 'text-yellow-600' },
          { label: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length, color: 'text-blue-600' },
          { label: 'Completed', value: tasks.filter(t => t.status === 'Completed').length, color: 'text-emerald-600' },
        ].map((stat, idx) => (
          <Card key={idx} className="shadow-md p-4">
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <p className={`mt-2 text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Tasks Table */}
      <Card className="shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Task</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Assigned To</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b border-border hover:bg-muted/50">
                  <td className="px-6 py-4 text-foreground font-medium">{task.task}</td>
                  <td className="px-6 py-4 text-muted-foreground">{task.assignedTo}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(task)}
                        className="text-foreground hover:bg-secondary"
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(task.id)}
                        className="text-destructive hover:bg-red-50 dark:hover:bg-red-950"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <MaintenanceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTask(null)
        }}
        onSave={handleAddTask}
        initialTask={editingTask}
      />
    </div>
  )
}
