'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart } from 'lucide-react'

const SAMPLE_POLICIES = [
  {
    id: 1,
    name: 'Basic Health Insurance',
    type: 'Health',
    premium: 199,
    coverage: 100000,
    description: 'Essential health coverage with hospital and doctor visits',
    risk: 'Low',
  },
  {
    id: 2,
    name: 'Comprehensive Auto Insurance',
    type: 'Auto',
    premium: 149,
    coverage: 250000,
    description: 'Full coverage including collision, theft, and liability',
    risk: 'Low',
  },
  {
    id: 3,
    name: 'Home Owner Protection',
    type: 'Home',
    premium: 299,
    coverage: 500000,
    description: 'Complete home and property protection',
    risk: 'Medium',
  },
  {
    id: 4,
    name: 'Life Security Plan',
    type: 'Life',
    premium: 99,
    coverage: 1000000,
    description: 'Term life insurance for your family protection',
    risk: 'Low',
  },
]

export default function BrowsePolicies() {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Browse Policies</h1>
        <p className="text-muted-foreground mt-2">Find the perfect insurance plan for your needs</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {SAMPLE_POLICIES.map(policy => (
          <Card key={policy.id} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-foreground">{policy.name}</CardTitle>
                  <CardDescription>{policy.description}</CardDescription>
                </div>
                <button 
                  onClick={() => toggleFavorite(policy.id)}
                  className="p-2"
                >
                  <Heart 
                    className={`w-5 h-5 ${favorites.includes(policy.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`}
                  />
                </button>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="space-y-4 flex-1">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Monthly Premium</span>
                  <span className="text-2xl font-bold text-primary">${policy.premium}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Coverage Amount</span>
                  <span className="font-semibold text-foreground">${policy.coverage.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Risk Level</span>
                  <Badge 
                    variant={policy.risk === 'Low' ? 'outline' : 'secondary'}
                    className={policy.risk === 'Low' ? 'bg-accent/10 text-accent border-accent' : ''}
                  >
                    {policy.risk}
                  </Badge>
                </div>
              </div>
              <Button className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground">
                Buy Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
