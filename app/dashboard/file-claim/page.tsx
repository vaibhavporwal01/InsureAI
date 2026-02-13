'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AlertCircle, FileText } from 'lucide-react'

export default function FileClaim() {
  const [formData, setFormData] = useState({
    policyId: '',
    claimType: '',
    description: '',
    amount: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground">File a Claim</h1>
        <p className="text-muted-foreground mt-2">Submit a new insurance claim</p>
      </div>

      <Card>
        <CardHeader>
          <AlertCircle className="w-8 h-8 text-secondary mb-2" />
          <CardTitle>No Active Policies</CardTitle>
          <CardDescription>You need an active policy to file a claim</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            You don't have any active insurance policies yet. Please purchase a policy first before filing a claim.
          </p>
          <div className="bg-muted p-4 rounded-lg border border-border">
            <p className="text-sm text-muted-foreground mb-3">To file a claim:</p>
            <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
              <li>Purchase an insurance policy</li>
              <li>Ensure the policy is active</li>
              <li>Submit your claim with supporting documents</li>
              <li>Our team will review and process your claim</li>
            </ol>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-full">
            Browse Policies
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Claim Process</CardTitle>
          <CardDescription>How we handle your insurance claims</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">1</div>
              <div>
                <p className="font-medium text-foreground">Submit Claim</p>
                <p className="text-sm text-muted-foreground">File your claim with required documents</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">2</div>
              <div>
                <p className="font-medium text-foreground">Verification</p>
                <p className="text-sm text-muted-foreground">We verify your claim details</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">3</div>
              <div>
                <p className="font-medium text-foreground">Review</p>
                <p className="text-sm text-muted-foreground">Our team reviews for fraud detection</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">4</div>
              <div>
                <p className="font-medium text-foreground">Approval & Payment</p>
                <p className="text-sm text-muted-foreground">Approved claims are processed and paid</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
