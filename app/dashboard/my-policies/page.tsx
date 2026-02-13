'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, Download, Shield } from 'lucide-react'

export default function MyPolicies() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Policies</h1>
        <p className="text-muted-foreground mt-2">View and manage your active policies</p>
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-primary" />
                <div>
                  <CardTitle>No Active Policies</CardTitle>
                  <CardDescription>You haven't purchased any policies yet</CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Start by browsing available insurance plans and purchase one that suits your needs.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Browse Policies
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Policy Management Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Keep Your Information Updated</p>
              <p className="text-sm text-muted-foreground">Update your personal details to ensure smooth claims processing</p>
            </div>
          </div>
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Review Coverage Regularly</p>
              <p className="text-sm text-muted-foreground">Check your coverage annually to ensure it meets your current needs</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
