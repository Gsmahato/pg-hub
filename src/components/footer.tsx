import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">About TechHub</h3>
            <p className="text-sm text-primary-foreground/80">
              Your trusted source for premium tech products with exceptional customer service.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent transition">Home</Link></li>
              <li><Link href="/products" className="hover:text-accent transition">Products</Link></li>
              <li><Link href="/deals" className="hover:text-accent transition">Deals</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-accent transition">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-accent transition">Returns</Link></li>
              <li><Link href="#" className="hover:text-accent transition">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 hover:text-accent cursor-pointer transition" />
              <Twitter className="h-5 w-5 hover:text-accent cursor-pointer transition" />
              <Instagram className="h-5 w-5 hover:text-accent cursor-pointer transition" />
              <Linkedin className="h-5 w-5 hover:text-accent cursor-pointer transition" />
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm">
          <p>&copy; 2025 TechHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
