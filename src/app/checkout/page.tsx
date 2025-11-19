'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useCart } from '@/lib/cart-context'
import Link from 'next/link'
import { useState } from 'react'

export default function CheckoutPage() {
  const { total, items, clearCart } = useCart()
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirm'>('shipping')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = () => {
    setStep('confirm')
    setTimeout(() => {
      clearCart()
    }, 2000)
  }

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="bg-background min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-4">Your cart is empty</p>
            <Link
              href="/products"
              className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-lg font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  if (step === 'confirm') {
    return (
      <>
        <Navbar />
        <main className="bg-background min-h-screen flex items-center justify-center">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-4">✓</div>
            <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-6">
              Thank you for your order. You will receive a confirmation email shortly.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Order #: {Math.floor(Math.random() * 1000000)}
            </p>
            <Link
              href="/"
              className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-lg font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="bg-background min-h-screen py-8">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="md:col-span-2 space-y-6">
              {/* Step Indicator */}
              <div className="flex gap-4 mb-8">
                {(['shipping', 'payment'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStep(s)}
                    className={`py-2 px-4 rounded-lg font-semibold transition ${
                      step === s
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {s === 'shipping' ? '1. Shipping' : '2. Payment'}
                  </button>
                ))}
              </div>

              {/* Shipping Form */}
              {step === 'shipping' && (
                <div className="bg-card p-6 rounded-lg space-y-4">
                  <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                  />
                  <div className="grid md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                    />
                    <input
                      type="text"
                      name="zipCode"
                      placeholder="ZIP Code"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <button
                    onClick={() => setStep('payment')}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-2 rounded-lg font-semibold transition"
                  >
                    Continue to Payment
                  </button>
                </div>
              )}

              {/* Payment Form */}
              {step === 'payment' && (
                <div className="bg-card p-6 rounded-lg space-y-4">
                  <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className="w-full border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="cardExpiry"
                      placeholder="MM/YY"
                      value={formData.cardExpiry}
                      onChange={handleInputChange}
                      className="border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                    />
                    <input
                      type="text"
                      name="cardCVC"
                      placeholder="CVC"
                      value={formData.cardCVC}
                      onChange={handleInputChange}
                      className="border border-border rounded-lg px-4 py-2 bg-background outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <button
                    onClick={handlePlaceOrder}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-2 rounded-lg font-semibold transition"
                  >
                    Place Order
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-card p-6 rounded-lg sticky top-20 space-y-6">
                <h2 className="text-xl font-bold">Order Summary</h2>

                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.name} x {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping:</span>
                    <span className="text-accent">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax:</span>
                    <span>${(total * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-accent">
                    <span>Total:</span>
                    <span>${(total * 1.1).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
