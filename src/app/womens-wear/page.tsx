'use client';

import ProductCard from '@/components/ProductCard';
import ScrollReveal from '@/components/ScrollReveal';
import { getCategoryProducts } from '@/lib/products';

const womensProducts = getCategoryProducts('womens-wear');

export default function WomensWearPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Bar */}
      <section className="bg-forest-deep h-[280px] flex items-center justify-center">
        <div className="text-center px-6">
          <ScrollReveal>
            <h1 className="font-display text-cream text-5xl md:text-7xl font-light italic mb-4">
              The Women&apos;s Edit
            </h1>
            <p className="text-cream/60 text-sm tracking-wide max-w-md mx-auto">
              For the woman who owns every room she walks into.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 md:py-20">
        <div className="max-w-[1920px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-forest-deep border border-forest-deep">
            {womensProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-marble">
        <div className="relative h-[400px] lg:h-[600px]">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80"
            alt="Women's Campaign"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex items-center p-8 md:p-12 lg:p-20">
          <div>
            <span className="eyebrow-label block mb-4">Philosophy</span>
            <h2 className="font-display text-forest-deep text-3xl md:text-4xl font-light italic mb-6">
              Unapologetic Presence
            </h2>
            <p className="text-forest/70 text-sm leading-relaxed mb-6">
              Femininity redefined through restraint. Our womenswear speaks in whispers that echo 
              louder than shouts. Designed for women who understand that true power requires no 
              introduction.
            </p>
            <a href="/shop" className="gold-link text-sm">Explore All →</a>
          </div>
        </div>
      </section>
    </main>
  );
}
