'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

const categories = [
  { name: "Women's Wear", slug: '/womens-wear', size: 'large', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80' },
  { name: "Men's Wear", slug: '/mens-wear', size: 'large', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&q=80' },
  { name: 'Formal & Workwear', slug: '/formal-workwear', size: 'medium', image: 'https://images.unsplash.com/photo-1594938298603-c8148c47e356?w=800&q=80' },
  { name: 'Footwear', slug: '/footwear', size: 'medium', image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=80' },
  { name: 'Loungewear', slug: '/loungewear-sleepwear', size: 'medium', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' },
  { name: 'Activewear', slug: '/activewear', size: 'medium', image: 'https://images.unsplash.com/photo-1518310383802-640c2de396b2?w=800&q=80' },
  { name: 'Accessories', slug: '/accessories', size: 'small', image: 'https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&q=80' },
  { name: 'Bags', slug: '/bags-accessories', size: 'small', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80' },
];

export default function CategoriesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Bar */}
      <section className="bg-forest-deep h-[280px] flex items-center justify-center">
        <div className="text-center px-6">
          <ScrollReveal>
            <h1 className="font-display text-cream text-5xl md:text-7xl font-light italic mb-4">
              All Collections
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Grid - Asymmetric Editorial Layout */}
      <section className="py-12 md:py-20">
        <div className="max-w-[1920px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[300px]">
            {categories.map((category, index) => (
              <ScrollReveal key={category.slug} delay={index * 0.05}>
                <Link
                  href={category.slug}
                  className={`group relative h-full overflow-hidden block ${
                    category.size === 'large' ? 'md:col-span-2' : 
                    category.size === 'medium' ? 'md:col-span-1' : 
                    'md:col-span-1'
                  }`}
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[0.7s] ease-out group-hover:scale-103"
                    style={{ backgroundImage: `url(${category.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="eyebrow-label block mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-[0.4s]">
                      Explore
                    </span>
                    <h2 className="font-display text-cream text-2xl md:text-3xl font-light italic flex items-center gap-3">
                      {category.name}
                      <span className="text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-[0.4s]">→</span>
                    </h2>
                  </div>
                  
                  {/* Gold Border on Hover */}
                  <div className="absolute inset-0 border border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-[0.5s] pointer-events-none m-2" />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
