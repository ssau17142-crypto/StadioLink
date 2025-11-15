'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useNotification } from '@/lib/notification-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Trash2, Edit2, Plus, Shield } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface AdminUser {
  id: string
  email: string
  name: string
  role: 'admin' | 'manager' | 'staff'
  createdAt: Date
  status: 'active' | 'inactive'
}

export default function AdminPage() {
  const { user } = useAuth()
  const { addNotification } = useNotification()
  const [users, setUsers] = useState<AdminUser[]>([
    {
      id: '1',
      email: 'admin@stadium.com',
      name: 'Admin User',
      role: 'admin',
      createdAt: new Date('2025-01-01'),
      status: 'active',
    },
    {
      id: '2',
      email: 'manager@stadium.com',
      name: 'Manager User',
      role: 'manager',
      createdAt: new Date('2025-01-05'),
      status: 'active',
    },
  ])

  const [newUser, setNewUser] = useState({ email: '', name: '', role: 'staff' as const })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  if (user?.role !== 'admin') {
    return (
      <div className="p-8">
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Shield className="text-destructive" size={24} />
              <div>
                <h3 className="font-semibold text-foreground">Access Denied</h3>
                <p className="text-sm text-muted-foreground">Only admins can access this page.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const addUser = () => {
    if (!newUser.email || !newUser.name) {
      addNotification('Validation Error', 'Please fill in all fields', 'error')
      return
    }

    const user: AdminUser = {
      id: Math.random().toString(),
      email: newUser.email,
      name: newUser.name,
      role: newUser.role as 'admin' | 'manager' | 'staff',
      createdAt: new Date(),
      status: 'active',
    }

    setUsers([...users, user])
    setNewUser({ email: '', name: '', role: 'staff' })
    setDialogOpen(false)
    addNotification('User Added', `${newUser.name} has been added successfully`, 'success')
  }

  const deleteUser = (id: string) => {
    const userName = users.find((u) => u.id === id)?.name
    setUsers(users.filter((u) => u.id !== id))
    addNotification('User Deleted', `${userName} has been removed`, 'success')
  }

  const updateUserRole = (id: string, newRole: 'admin' | 'manager' | 'staff') => {
    setUsers(
      users.map((u) => (u.id === id ? { ...u, role: newRole } : u))
    )
    addNotification('Role Updated', 'User role has been changed', 'success')
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
      case 'manager':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
    }
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Manage users and system settings</p>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-muted-foreground text-sm">Total Users</p>
              <p className="text-3xl font-bold text-foreground mt-2">{users.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-muted-foreground text-sm">Admins</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {users.filter((u) => u.role === 'admin').length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-muted-foreground text-sm">Active Users</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {users.filter((u) => u.status === 'active').length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Users Management */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>User Management</CardTitle>
            <CardDescription>Add, edit, and manage system users</CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-accent hover:bg-accent/90">
                <Plus size={16} />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>Create a new user account</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    placeholder="John Doe"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    placeholder="john@stadium.com"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Role</label>
                  <Select value={newUser.role} onValueChange={(value: any) => setNewUser({ ...newUser, role: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="manager">Manager</SelectItem>
                      <SelectItem value="staff">Staff</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={addUser} className="w-full bg-accent hover:bg-accent/90">
                  Create User
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Role</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Joined</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="px-6 py-4 text-foreground font-medium">{u.name}</td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{u.email}</td>
                    <td className="px-6 py-4">
                      <Select value={u.role} onValueChange={(newRole: any) => updateUserRole(u.id, newRole)}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="staff">Staff</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={u.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'}>
                        {u.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">
                      {u.createdAt.toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteUser(u.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
