'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductSlider } from '@/components/product-slider'
import { products, categories } from '@/lib/products-data'
import Link from 'next/link'

export default function Home() {
  const electronics = products.filter((p) => p.category === 'Electronics')
  const accessories = products.filter((p) => p.category === 'Accessories')
  const deals = products.filter((p) => p.originalPrice).slice(0, 6)

  return (
    <>
      <Navbar />
      <main className="bg-background">
        {/* Hero Banner */}
        <div className="bg-linear-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to TechHub</h1>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90">
              Discover premium tech products with unbeatable prices and fast shipping
            </p>
            <Link href="/products" className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition">
              Shop Now
            </Link>
          </div>
        </div>

        {/* Category Grid */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/products?category=${category}`}
                className="p-6 bg-card rounded-lg text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl mb-3">📦</div>
                <p className="font-semibold text-sm">{category}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Products Section */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <ProductSlider title="Hot Deals" products={deals} />
          <ProductSlider title="Electronics" products={electronics} />
          <ProductSlider title="Accessories" products={accessories} />
        </div>

        {/* Featured Banner */}
        <div className="bg-accent/10 border-2 border-accent rounded-lg max-w-7xl mx-auto px-4 py-12 mb-16">
          <h3 className="text-2xl font-bold mb-4">Limited Time Offers</h3>
          <p className="text-lg mb-6">Get up to 50% off on selected premium tech products. Hurry, offers end soon!</p>
          <Link href="/deals" className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-2 rounded-lg font-semibold transition">
            View All Deals
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
