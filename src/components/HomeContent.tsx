'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import ScrollReveal from '@/components/ScrollReveal';
import MarqueeStrip from '@/components/MarqueeStrip';
import { placeholderProducts } from '@/lib/products';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-screen bg-gradient-to-br from-forest-deep via-forest to-[#0A1A10] overflow-hidden">
        {/* Gold Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #C9A96E 1px, transparent 1px), linear-gradient(to bottom, #C9A96E 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />

        {/* Abstract Dark Panel - Right Side */}
        <div className="absolute right-0 top-0 w-[45%] h-full bg-charcoal/30" />

        {/* Rotating Ring - Left Decorative */}
        <div className="absolute left-[10%] top-[20%] w-[280px] h-[280px] animate-rotate-slow border border-gold/20 rounded-full flex items-center justify-center">
          <span className="font-display text-gold text-[72px] font-light italic">V</span>
        </div>

        {/* Content - Bottom Left */}
        <div className="absolute bottom-0 left-0 p-6 md:p-12 lg:p-20 max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="eyebrow-label mb-6"
          >
            Old Money Clothing · Est. MMXXIV
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.9 }}
            className="font-display text-cream text-6xl md:text-8xl lg:text-[120px] font-light leading-[0.9] mb-6"
          >
            Quiet.<br />
            <span className="text-gold italic">Dominant.</span><br />
            Timeless.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.8 }}
            className="text-cream/60 text-[11px] tracking-[0.35em] uppercase max-w-lg mb-8"
          >
            Clothing for those who don&apos;t chase attention. Disciplined presence. Built to frame the room.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1, duration: 0.8 }}
          >
            <Link href="/shop" className="gold-link text-gold text-sm tracking-[0.2em] uppercase inline-flex items-center">
              Explore the Collection
              <span className="ml-2">→</span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator - Bottom Right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 0.8 }}
          className="absolute bottom-8 right-8 md:right-12 lg:right-20 flex flex-col items-center"
        >
          <span className="text-gold/60 text-[9px] tracking-[0.4em] uppercase mb-2 writing-vertical">SCROLL</span>
          <motion.div
            className="w-[1px] h-12 bg-gold/40"
            animate={{ scaleY: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      {/* MARQUEE STRIP */}
      <MarqueeStrip />

      {/* MANIFESTO SECTION */}
      <section className="bg-charcoal py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <blockquote className="font-display text-cream text-3xl md:text-5xl italic leading-relaxed">
              &ldquo;We don&apos;t dress you for the room. We dress you for the{' '}
              <span className="not-italic text-gold">legacy</span>.&rdquo;
            </blockquote>
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: '60px', opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="h-[1px] bg-gold mt-8 mx-auto"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* FEATURED COLLECTION GRID */}
      <section className="bg-cream py-20 md:py-28">
        <div className="max-w-[1920px] mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="eyebrow-label block mb-3">The Collection</span>
              <h2 className="font-display text-forest-deep text-4xl md:text-5xl font-light italic">
                Archive · 2024
              </h2>
            </div>
            <Link href="/shop" className="hidden md:block gold-link text-sm">
              View All →
            </Link>
          </div>

          {/* Product Grid - 3 columns with 2px gap */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px] bg-forest-deep border border-forest-deep">
            {placeholderProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Mobile View All */}
          <div className="md:hidden mt-8 text-center">
            <Link href="/shop" className="gold-link text-sm">
              View All →
            </Link>
          </div>
        </div>
      </section>

      {/* EDITORIAL FEATURE - Split Screen */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Left - Editorial Image */}
        <div className="relative h-[50vh] lg:h-auto">
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80"
            alt="Editorial Feature"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right - Content */}
        <div className="bg-forest-deep flex items-center justify-center p-8 md:p-12 lg:p-20">
          <div className="max-w-md">
            <ScrollReveal>
              <span className="eyebrow-label block mb-4">Featured · New Arrival</span>
              
              <h2 className="font-display text-cream text-4xl md:text-5xl font-light leading-tight mb-6">
                The <span className="text-gold italic">Quiet</span><br />
                Commands<br />
                the Loudest.
              </h2>

              <p className="text-cream/60 text-sm leading-relaxed mb-8 max-w-sm">
                True presence doesn&apos;t announce itself. It arrives silently and occupies space completely.
              </p>

              <Link href="/shop" className="gold-button inline-block">
                Discover Now
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* THE VORITHANE STANDARD - Pillars */}
      <section className="bg-marble py-20 md:py-28">
        <div className="max-w-[1920px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-gold/20">
            {/* Pillar 01 - CRAFT */}
            <ScrollReveal className="p-8 md:p-12">
              <span className="font-display text-gold/15 text-[80px] font-light block -mb-4">01</span>
              <h3 className="font-display text-forest text-2xl font-light italic mb-4 relative z-10 -mt-8">
                Craft
              </h3>
              <p className="text-forest/70 text-sm leading-relaxed mb-6">
                Every thread is chosen with intention. Every seam earns its place. We build garments that outlive trends.
              </p>
              <div className="w-[30px] h-[1px] bg-gold" />
            </ScrollReveal>

            {/* Pillar 02 - ORIGIN */}
            <ScrollReveal className="p-8 md:p-12" delay={0.2}>
              <span className="font-display text-gold/15 text-[80px] font-light block -mb-4">02</span>
              <h3 className="font-display text-forest text-2xl font-light italic mb-4 relative z-10 -mt-8">
                Origin
              </h3>
              <p className="text-forest/70 text-sm leading-relaxed mb-6">
                Organic, recycled, and sustainable fabrics. Fair labour. Responsible sourcing. We care for people as much as we care for style.
              </p>
              <div className="w-[30px] h-[1px] bg-gold" />
            </ScrollReveal>

            {/* Pillar 03 - ETERNITY */}
            <ScrollReveal className="p-8 md:p-12" delay={0.4}>
              <span className="font-display text-gold/15 text-[80px] font-light block -mb-4">03</span>
              <h3 className="font-display text-forest text-2xl font-light italic mb-4 relative z-10 -mt-8">
                Eternity
              </h3>
              <p className="text-forest/70 text-sm leading-relaxed mb-6">
                Designed beyond the season. A Vorithane wardrobe is not rebuilt every six months. It is built once, worn for decades.
              </p>
              <div className="w-[30px] h-[1px] bg-gold" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY SECTION */}
      <section className="bg-forest py-20 md:py-28">
        <div className="max-w-[1920px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Stats Grid */}
            <ScrollReveal>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: '100%', label: 'Organic Cotton' },
                  { number: '0', label: 'Carbon Offsets Owed' },
                  { number: 'Fair', label: 'Trade Certified' },
                  { number: '∞', label: 'Seasons of Relevance' },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="bg-forest-deep p-6 border-b border-gold/30"
                  >
                    <span className="font-display text-gold text-4xl md:text-5xl font-light block mb-2">
                      {stat.number}
                    </span>
                    <span className="text-cream/50 text-[9px] tracking-[0.3em] uppercase">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Content */}
            <ScrollReveal delay={0.3}>
              <span className="eyebrow-label text-gold-light block mb-4">
                Sustainability
              </span>
              <h2 className="font-display text-cream text-4xl md:text-5xl font-light leading-tight mb-6">
                Luxury<br />
                Without<br />
                Compromise.
              </h2>
              <p className="text-cream/60 text-sm leading-relaxed max-w-md">
                We believe true luxury requires no compromise—not on quality, not on ethics, not on our planet. Every piece is crafted with responsibility woven into its very fabric.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* INNER CIRCLE - Newsletter */}
      <section className="bg-cream py-20 md:py-28 relative overflow-hidden">
        {/* Giant V Watermark */}
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-gold/12 text-[140px] md:text-[200px] font-light select-none pointer-events-none">
          V
        </span>

        <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
          <ScrollReveal>
            <h2 className="font-display text-forest-deep text-4xl md:text-5xl font-light italic mb-4">
              Join the Inner Circle
            </h2>
            
            <p className="text-forest/70 text-sm leading-relaxed mb-10 max-w-md mx-auto">
              Fashion moves. Style stays. Stay in ours. Reserved for those who recognise the difference.
            </p>

            {/* Email Form */}
            <form className="flex flex-col md:flex-row gap-0 md:items-center border-b border-gold pb-2 mb-12">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-transparent border-none outline-none text-forest placeholder-gold/40 text-sm py-3"
              />
              <button
                type="submit"
                className="text-gold text-sm tracking-[0.2em] uppercase hover:text-forest-deep transition-colors duration-[0.4s] whitespace-nowrap mt-4 md:mt-0"
              >
                Enter →
              </button>
            </form>

            {/* Perks */}
            <div className="flex flex-wrap justify-center gap-6 text-[10px] tracking-[0.2em] uppercase text-forest/50">
              {['Early Access', 'Free Shipping', 'Private Sales', 'Limited Editions'].map((perk) => (
                <div key={perk} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gold/40" />
                  {perk}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
