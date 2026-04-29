'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import ScrollReveal from '@/components/ScrollReveal';
import { placeholderProducts } from '@/lib/products';

const categories = ['All', 'Men', 'Women', 'Formal', 'Loungewear', 'Footwear', 'Activewear', 'Accessories'];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? placeholderProducts 
    : placeholderProducts.filter(p => 
        p.categories.some(c => c.name.toLowerCase().includes(activeCategory.toLowerCase()))
      );

  return (
    <main className="min-h-screen pt-0">
      {/* Hero Bar */}
      <section className="bg-forest-deep h-[280px] flex items-center justify-center">
        <div className="text-center px-6">
          <ScrollReveal>
            <h1 className="font-display text-cream text-5xl md:text-7xl font-light italic mb-4">
              The Edit
            </h1>
            <p className="text-cream/60 text-sm tracking-wide">
              Every piece chosen for permanence, not trend.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter Bar - Sticky */}
      <div className="sticky top-[60px] z-30 bg-cream border-b border-gold/20">
        <div className="max-w-[1920px] mx-auto px-6 py-4 overflow-x-auto">
          <div className="flex items-center space-x-6 md:space-x-8 whitespace-nowrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-xs tracking-[0.2em] uppercase transition-colors duration-[0.4s] pb-2 ${
                  activeCategory === category
                    ? 'text-gold border-b border-gold'
                    : 'text-forest/60 hover:text-forest'
                }`}
              >
                {category}
              </button>
            ))}
            
            <div className="ml-auto">
              <select className="bg-transparent text-xs tracking-[0.2em] uppercase text-forest/60 outline-none cursor-pointer">
                <option>Sort By</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="py-12 md:py-20">
        <div className="max-w-[1920px] mx-auto px-6">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-forest-deep border border-forest-deep">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="font-display text-forest-deep text-2xl italic">
                Nothing yet in this chapter.
              </p>
            </div>
          )}

          {/* Load More */}
          {filteredProducts.length > 0 && (
            <div className="text-center mt-12">
              <button className="gold-link text-sm">
                View More Pieces →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-marble py-12 border-t border-gold/10">
        <div className="max-w-[1920px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              'Worldwide Shipping',
              'Sustainable Materials',
              'Fair Trade Certified',
              'Free Returns'
            ].map((item) => (
              <div key={item}>
                <p className="text-forest text-xs tracking-[0.15em] uppercase">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
