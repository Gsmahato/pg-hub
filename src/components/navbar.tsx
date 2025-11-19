'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/lib/cart-context'
import { Menu, X, Search, User, ShoppingCart } from 'lucide-react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { items } = useCart()
  const cartCount = items.length

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 font-bold text-xl">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-primary font-bold">
              TH
            </div>
            <span>TechHub</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-sm mx-8">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-lg bg-primary-foreground text-primary placeholder-muted-foreground outline-none focus:ring-2 focus:ring-accent"
              />
              <Search className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/products" className="hover:text-accent transition">
              Products
            </Link>
            <Link href="/deals" className="hover:text-accent transition">
              Deals
            </Link>
            <Link href="/login" className="flex items-center space-x-1 hover:text-accent transition">
              <User className="h-5 w-5" />
              <span>Account</span>
            </Link>
            <Link href="/cart" className="flex items-center space-x-1 relative hover:text-accent transition">
              <ShoppingCart className="h-5 w-5" />
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-primary rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 rounded-lg bg-primary-foreground text-primary outline-none"
            />
            <Link href="/products" className="block py-2 hover:text-accent transition">
              Products
            </Link>
            <Link href="/deals" className="block py-2 hover:text-accent transition">
              Deals
            </Link>
            <Link href="/login" className="block py-2 hover:text-accent transition">
              Account
            </Link>
            <Link href="/cart" className="block py-2 hover:text-accent transition">
              Cart ({cartCount})
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
