'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, CheckCircle, Clock, FileText, TrendingUp } from 'lucide-react'

export default function AdminDashboard() {
  const stats = {
    totalClaims: 156,
    pendingClaims: 23,
    approvedClaims: 112,
    rejectedClaims: 21,
    fraudDetections: 8,
    avgProcessingTime: '2.5 days',
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-2">Manage claims, policies, and platform analytics</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Total Claims
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.totalClaims}</div>
            <p className="text-xs text-muted-foreground mt-1">All-time claims</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Pending Review
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">{stats.pendingClaims}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting action</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Fraud Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">{stats.fraudDetections}</div>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent" />
              Approved Claims
            </CardTitle>
            <CardDescription>Claims successfully processed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{stats.approvedClaims}</div>
            <div className="mt-4 w-full h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-accent" style={{ width: `${(stats.approvedClaims / stats.totalClaims) * 100}%` }}></div>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {((stats.approvedClaims / stats.totalClaims) * 100).toFixed(1)}% approval rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Processing Metrics
            </CardTitle>
            <CardDescription>Average processing time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{stats.avgProcessingTime}</div>
            <p className="text-sm text-muted-foreground mt-4">
              Last 30 days average from submission to decision
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Navigate to key admin functions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <a href="/admin/claims-review" className="p-4 border border-border rounded-lg hover:bg-muted transition-colors">
              <p className="font-medium text-foreground">Review Pending Claims</p>
              <p className="text-sm text-muted-foreground mt-1">{stats.pendingClaims} claims waiting</p>
            </a>
            <a href="/admin/policies-management" className="p-4 border border-border rounded-lg hover:bg-muted transition-colors">
              <p className="font-medium text-foreground">Manage Policies</p>
              <p className="text-sm text-muted-foreground mt-1">Create, edit, delete policies</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
