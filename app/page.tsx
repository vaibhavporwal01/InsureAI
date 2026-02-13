'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Shield, TrendingUp, Lock, Zap } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard')
    }
  }, [user, loading, router])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">InsureAI</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-foreground hover:bg-muted">
                Sign in
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="space-y-8 text-center">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
              Smart Insurance Management
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Get AI-powered insurance recommendations, manage policies, and file claims with ease
            </p>
          </div>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                Start Free
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-border text-primary hover:bg-muted px-8">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border">
        <h3 className="text-3xl font-bold text-foreground text-center mb-12">Why Choose InsureAI?</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h4 className="text-lg font-semibold text-foreground">AI Recommendations</h4>
            <p className="text-muted-foreground">Get personalized insurance policy recommendations based on your profile</p>
          </div>
          <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
              <Lock className="w-6 h-6 text-secondary" />
            </div>
            <h4 className="text-lg font-semibold text-foreground">Secure & Trusted</h4>
            <p className="text-muted-foreground">Enterprise-grade security to protect your sensitive insurance data</p>
          </div>
          <div className="space-y-4 p-6 rounded-lg border border-border bg-card">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <h4 className="text-lg font-semibold text-foreground">Easy Claims</h4>
            <p className="text-muted-foreground">File and track insurance claims with instant fraud detection alerts</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-12 text-center space-y-6">
          <h3 className="text-3xl font-bold text-foreground">Ready to manage your insurance smarter?</h3>
          <p className="text-muted-foreground text-lg">Join thousands of users who trust InsureAI for their insurance needs</p>
          <Link href="/register">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Create Your Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted py-8 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center text-muted-foreground">
          <p>&copy; 2024 InsureAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
