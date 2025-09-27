'use client'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirect') || '/report'
  const [email, setEmail] = useState('')

  useEffect(() => {
    const existing = typeof window !== 'undefined' ? localStorage.getItem('userEmail') : null
    if (existing) {
      router.replace(redirectTo)
    }
  }, [router, redirectTo])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    localStorage.setItem('userEmail', email)
    router.replace(redirectTo)
  }

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      <p className="text-sm text-gray-600 mb-6">
        You can either use the Login button in the header (Web3Auth) or enter an email
        below to continue.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="you@example.com"
          />
        </div>
        <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">Continue</Button>
      </form>
    </div>
  )
}


