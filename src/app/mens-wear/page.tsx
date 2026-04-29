'use client';

import ProductCard from '@/components/ProductCard';
import ScrollReveal from '@/components/ScrollReveal';
import { getCategoryProducts } from '@/lib/products';

const mensProducts = getCategoryProducts('mens-wear');

export default function MensWearPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Bar */}
      <section className="bg-forest-deep h-[280px] flex items-center justify-center">
        <div className="text-center px-6">
          <ScrollReveal>
            <h1 className="font-display text-cream text-5xl md:text-7xl font-light italic mb-4">
              The Men&apos;s Edit
            </h1>
            <p className="text-cream/60 text-sm tracking-wide max-w-md mx-auto">
              For the man who commands the room without raising his voice.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 md:py-20">
        <div className="max-w-[1920px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-forest-deep border border-forest-deep">
            {mensProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-marble">
        <div className="relative h-[400px] lg:h-[600px]">
          <img
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=80"
            alt="Men's Campaign"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex items-center p-8 md:p-12 lg:p-20">
          <div>
            <span className="eyebrow-label block mb-4">Philosophy</span>
            <h2 className="font-display text-forest-deep text-3xl md:text-4xl font-light italic mb-6">
              Quiet Authority
            </h2>
            <p className="text-forest/70 text-sm leading-relaxed mb-6">
              True masculinity doesn&apos;t need to announce itself. It exists in the cut of a jacket, 
              the drape of trousers, the confidence of restraint. Our menswear is built for those 
              who understand that power whispers.
            </p>
            <a href="/shop" className="gold-link text-sm">Explore All →</a>
          </div>
        </div>
      </section>
    </main>
  );
}
