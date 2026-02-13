import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Authentication - InsureAI',
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
