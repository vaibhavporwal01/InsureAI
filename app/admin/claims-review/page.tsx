'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, CheckCircle, XCircle, Eye } from 'lucide-react'

const DEMO_CLAIMS = [
  {
    id: 'CLM001',
    policyHolder: 'John Doe',
    policyType: 'Health',
    amount: 5000,
    status: 'pending',
    date: '2024-02-10',
    fraudScore: 0.15,
    description: 'Medical treatment claim for hospitalization',
  },
  {
    id: 'CLM002',
    policyHolder: 'Jane Smith',
    policyType: 'Auto',
    amount: 8500,
    status: 'pending',
    date: '2024-02-09',
    fraudScore: 0.72,
    description: 'Car accident claim with multiple red flags',
  },
  {
    id: 'CLM003',
    policyHolder: 'Bob Johnson',
    policyType: 'Home',
    amount: 15000,
    status: 'pending',
    date: '2024-02-08',
    fraudScore: 0.25,
    description: 'Property damage from fire incident',
  },
]

export default function ClaimsReview() {
  const [selectedClaim, setSelectedClaim] = useState<typeof DEMO_CLAIMS[0] | null>(null)
  const [actionTaken, setActionTaken] = useState(false)

  const handleApprove = () => {
    setActionTaken(true)
    setTimeout(() => setActionTaken(false), 2000)
  }

  const handleReject = () => {
    setActionTaken(true)
    setTimeout(() => setActionTaken(false), 2000)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Review Claims</h1>
        <p className="text-muted-foreground mt-2">Assess and process pending insurance claims</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Pending Claims ({DEMO_CLAIMS.length})</h2>
          {DEMO_CLAIMS.map(claim => (
            <Card 
              key={claim.id}
              className={`cursor-pointer transition-colors ${selectedClaim?.id === claim.id ? 'border-primary' : ''}`}
              onClick={() => setSelectedClaim(claim)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">{claim.policyHolder}</h3>
                      <Badge variant="outline">{claim.policyType}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{claim.description}</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Claim ID: {claim.id}</span>
                      <span className="text-muted-foreground">{claim.date}</span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-foreground">${claim.amount.toLocaleString()}</div>
                    <div className="flex items-center gap-1 mt-2 justify-end">
                      <AlertCircle className="w-4 h-4 text-destructive" />
                      <span className="text-sm font-medium text-destructive">Fraud Risk: {(claim.fraudScore * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          {selectedClaim ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Claim Details</CardTitle>
                <CardDescription>{selectedClaim.id}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Policy Holder</p>
                  <p className="font-medium text-foreground">{selectedClaim.policyHolder}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Claim Amount</p>
                  <p className="text-2xl font-bold text-foreground">${selectedClaim.amount.toLocaleString()}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Fraud Risk Score</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-destructive" 
                        style={{ width: `${selectedClaim.fraudScore * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-destructive">{(selectedClaim.fraudScore * 100).toFixed(0)}%</span>
                  </div>
                </div>

                <div className="bg-muted p-3 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground mb-2">Description</p>
                  <p className="text-sm text-foreground">{selectedClaim.description}</p>
                </div>

                {actionTaken && (
                  <div className="p-3 bg-accent/10 border border-accent rounded-lg">
                    <p className="text-sm text-accent font-medium">Action recorded successfully</p>
                  </div>
                )}

                <div className="space-y-2 pt-2 border-t border-border">
                  <Button 
                    onClick={handleApprove}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve Claim
                  </Button>
                  <Button 
                    onClick={handleReject}
                    variant="outline"
                    className="w-full border-destructive text-destructive hover:bg-destructive/10"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject Claim
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <Eye className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Select a claim to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
