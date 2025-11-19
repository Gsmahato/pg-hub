'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useState } from 'react'
import Link from 'next/link'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({ email, password, name, isLogin })
  }

  return (
    <>
      <Navbar />
      <main className="bg-background min-h-screen flex items-center justify-center py-12">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-lg shadow-lg p-8">
            <h1 className="text-2xl font-bold mb-2 text-center">
              {isLogin ? 'Sign In' : 'Create Account'}
            </h1>
            <p className="text-center text-muted-foreground mb-6">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-accent hover:text-accent/80 font-semibold transition"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                    placeholder="John Doe"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                  placeholder="••••••••"
                />
              </div>

              {isLogin && (
                <div className="text-right">
                  <Link href="#" className="text-sm text-accent hover:text-accent/80">
                    Forgot password?
                  </Link>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-2 rounded-lg font-semibold transition mt-6"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-center text-sm text-muted-foreground mb-4">Or continue with</p>
              <div className="grid grid-cols-2 gap-3">
                <button className="border border-border rounded-lg py-2 hover:bg-muted transition">
                  Google
                </button>
                <button className="border border-border rounded-lg py-2 hover:bg-muted transition">
                  Apple
                </button>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            By signing in, you agree to our{' '}
            <Link href="#" className="text-accent hover:text-accent/80">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="text-accent hover:text-accent/80">
              Privacy Policy
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
