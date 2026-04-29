'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import ScrollReveal from '@/components/ScrollReveal';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-cream flex items-center justify-center p-8">
        <ScrollReveal>
          <div className="text-center">
            <p className="font-display text-forest-deep text-3xl md:text-4xl italic mb-8">
              Your collection awaits.
            </p>
            <Link href="/shop" className="gold-button inline-block">
              Explore the Collection
            </Link>
          </div>
        </ScrollReveal>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream py-12 md:py-20">
      <div className="max-w-[1920px] mx-auto px-6">
        <ScrollReveal>
          <h1 className="font-display text-forest-deep text-4xl md:text-5xl font-light italic mb-12">
            Your Collection
          </h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Cart Items - 60% */}
          <div className="lg:col-span-3 space-y-8">
            {items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 pb-8 border-b border-gold/10">
                <div className="relative w-24 h-32 flex-shrink-0 bg-forest-deep">
                  <Image
                    src={item.images[0]?.src || '/placeholder.jpg'}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-display text-forest-deep text-xl font-light italic mb-1">
                    {item.name}
                  </h3>
                  {item.selectedSize && (
                    <p className="text-forest/50 text-xs tracking-wide mb-2">
                      Size: {item.selectedSize}
                    </p>
                  )}
                  <p className="text-forest text-sm mb-4">
                    ${item.price.toLocaleString()}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gold/20">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 text-forest hover:bg-gold/10 transition-colors"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 text-forest text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 text-forest hover:bg-gold/10 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-forest/40 text-xs tracking-wide hover:text-forest transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary - 40% */}
          <div className="lg:col-span-2">
            <div className="bg-marble p-8 sticky top-24">
              <h2 className="font-display text-forest-deep text-xl font-light italic mb-6">
                Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-forest/60">Subtotal</span>
                  <span className="text-forest">${totalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-forest/60">Shipping</span>
                  <span className="text-forest">Calculated at checkout</span>
                </div>
              </div>
              
              <div className="border-t border-gold/20 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-display text-forest-deep text-lg">Total</span>
                  <span className="font-display text-forest-deep text-2xl">
                    ${totalPrice().toLocaleString()}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full bg-forest-deep text-cream text-center py-4 text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-forest-deep transition-all duration-[0.5s]"
              >
                Proceed to Checkout
              </Link>
              
              <Link
                href="/shop"
                className="block text-center mt-4 gold-link text-sm"
              >
                Continue Browsing →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
