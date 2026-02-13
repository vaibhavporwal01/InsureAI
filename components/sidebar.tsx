'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Shield, Home, FileText, Plus, LogOut, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const isAdmin = user?.role === 'ADMIN'

  const handleLogout = async () => {
    await logout()
    router.push('/')
  }

  const customerLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/dashboard/my-policies', label: 'My Policies', icon: FileText },
    { href: '/dashboard/browse-policies', label: 'Browse Policies', icon: Plus },
    { href: '/dashboard/file-claim', label: 'File Claim', icon: FileText },
  ]

  const adminLinks = [
    { href: '/admin/dashboard', label: 'Admin Dashboard', icon: BarChart3 },
    { href: '/admin/claims-review', label: 'Review Claims', icon: FileText },
    { href: '/admin/policies-management', label: 'Manage Policies', icon: FileText },
  ]

  const links = isAdmin ? adminLinks : customerLinks

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-border bg-card overflow-y-auto">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href={isAdmin ? '/admin/dashboard' : '/dashboard'} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-foreground">InsureAI</span>
            <span className="text-xs text-muted-foreground">
              {isAdmin ? 'Admin Panel' : 'Dashboard'}
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
          return (
            <Link key={link.href} href={link.href}>
              <button
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium text-sm">{link.label}</span>
              </button>
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-muted/50 space-y-3">
        <div className="px-4 py-2 rounded-lg bg-card border border-border">
          <p className="text-xs text-muted-foreground">Logged in as</p>
          <p className="text-sm font-semibold text-foreground truncate">
            {user?.firstName} {user?.lastName}
          </p>
          <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full border-border"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  )
}
