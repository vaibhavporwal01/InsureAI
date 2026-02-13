'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit, Trash2 } from 'lucide-react'

const DEMO_POLICIES = [
  {
    id: 1,
    name: 'Basic Health Insurance',
    type: 'Health',
    coverage: 100000,
    premium: 199,
    active: true,
    customers: 1234,
  },
  {
    id: 2,
    name: 'Comprehensive Auto Insurance',
    type: 'Auto',
    coverage: 250000,
    premium: 149,
    active: true,
    customers: 5678,
  },
  {
    id: 3,
    name: 'Home Owner Protection',
    type: 'Home',
    coverage: 500000,
    premium: 299,
    active: true,
    customers: 2345,
  },
]

export default function PoliciesManagement() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    coverage: '',
    premium: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] New policy submitted:', formData)
    setFormData({ name: '', type: '', coverage: '', premium: '' })
    setShowForm(false)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manage Policies</h1>
          <p className="text-muted-foreground mt-2">Create and manage insurance policies</p>
        </div>
        <Button 
          onClick={() => setShowForm(!showForm)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Policy
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Policy</CardTitle>
            <CardDescription>Add a new insurance policy to the system</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Policy Name</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Premium Health Plus"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border rounded-md bg-card text-foreground focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="Health">Health</option>
                    <option value="Auto">Auto</option>
                    <option value="Home">Home</option>
                    <option value="Life">Life</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Coverage Amount</label>
                  <Input
                    name="coverage"
                    type="number"
                    value={formData.coverage}
                    onChange={handleChange}
                    placeholder="e.g., 100000"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Monthly Premium</label>
                <Input
                  name="premium"
                  type="number"
                  value={formData.premium}
                  onChange={handleChange}
                  placeholder="e.g., 199"
                  required
                />
              </div>

              <div className="flex gap-3 pt-2 border-t border-border">
                <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Create Policy
                </Button>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Active Policies ({DEMO_POLICIES.length})</h2>
        {DEMO_POLICIES.map(policy => (
          <Card key={policy.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">{policy.name}</h3>
                    <Badge variant="outline">{policy.type}</Badge>
                    <Badge className="bg-accent/10 text-accent border-accent">Active</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-8 mt-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Coverage</p>
                      <p className="font-semibold text-foreground">${policy.coverage.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Monthly Premium</p>
                      <p className="font-semibold text-foreground">${policy.premium}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Active Customers</p>
                      <p className="font-semibold text-foreground">{policy.customers.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm" className="border-border">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="border-destructive text-destructive hover:bg-destructive/10">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
