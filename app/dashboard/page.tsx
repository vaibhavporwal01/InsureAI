'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, FileText, Shield, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function Dashboard() {
  const { user } = useAuth()
  const [policies, setPolicies] = useState([])
  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(false)
      } catch (error) {
        console.log('[v0] Error loading dashboard data:', error)
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) {
    return <div className="text-muted-foreground">Loading dashboard...</div>
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome, {user?.firstName || 'User'}</h1>
        <p className="text-muted-foreground mt-2">Manage your insurance policies and claims</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Policies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">No active policies</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Claims</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">0</div>
            <p className="text-xs text-muted-foreground mt-1">All clear</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Coverage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">$0</div>
            <p className="text-xs text-muted-foreground mt-1">No coverage yet</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Premium Saved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">$0</div>
            <p className="text-xs text-muted-foreground mt-1">This year</p>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <Shield className="w-8 h-8 text-primary mb-2" />
            <CardTitle>Get Personalized Recommendations</CardTitle>
            <CardDescription>Let AI analyze your needs and recommend policies</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-full">
              Get Started
            </Button>
          </CardContent>
        </Card>

        <Card className="border-2 border-secondary/20">
          <CardHeader>
            <FileText className="w-8 h-8 text-secondary mb-2" />
            <CardTitle>Browse All Policies</CardTitle>
            <CardDescription>Explore available insurance plans</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/browse-policies">
              <Button variant="outline" className="w-full border-secondary text-secondary hover:bg-secondary/10">
                Browse Policies
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Policies Section */}
      <Card>
        <CardHeader>
          <CardTitle>Your Policies</CardTitle>
          <CardDescription>Manage your active insurance policies</CardDescription>
        </CardHeader>
        <CardContent>
          {policies.length === 0 ? (
            <div className="text-center py-12">
              <Shield className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">You don't have any policies yet</p>
              <Link href="/dashboard/browse-policies">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Buy Your First Policy
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Policy items would go here */}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
