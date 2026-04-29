'use client';

import ScrollReveal from '@/components/ScrollReveal';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-forest-deep py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="font-display text-cream text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-8">
              We Were Never Interested<br />
              In Being Loud.
            </h1>
            <p className="text-cream/60 text-sm leading-relaxed max-w-2xl mx-auto">
              Vorithane was born from a single conviction: that the most powerful presence 
              in any room is the one that needed no introduction.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1920px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div className="relative aspect-[3/4] bg-forest-deep">
                <Image
                  src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
                  alt="Atelier"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <div>
                <span className="eyebrow-label block mb-6">Our Story</span>
                <h2 className="font-display text-forest-deep text-3xl md:text-4xl font-light italic mb-8">
                  The Quiet Revolution
                </h2>
                <div className="space-y-6 text-forest/70 text-sm leading-relaxed">
                  <p>
                    In a world shouting for attention, we chose silence. Vorithane emerged not as 
                    a reaction to fashion, but as an alternative to it. We believe clothing should 
                    be felt, not announced.
                  </p>
                  <p>
                    Every piece is crafted with intention—organic fabrics sourced responsibly, 
                    construction that honors the hands that make them, designs that transcend 
                    seasons and trends.
                  </p>
                  <p>
                    This is not fast fashion. This is not slow fashion. This is timeless fashion. 
                    Built for those who understand that true style requires no validation.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-marble py-20 md:py-28">
        <div className="max-w-[1920px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                number: '01',
                title: 'Craft',
                description: 'Every thread is chosen with intention. Every seam earns its place. We build garments that outlive trends.'
              },
              {
                number: '02',
                title: 'Origin',
                description: 'Organic, recycled, and sustainable fabrics. Fair labour. Responsible sourcing. We care for people as much as style.'
              },
              {
                number: '03',
                title: 'Eternity',
                description: 'Designed beyond the season. A Vorithane wardrobe is built once, worn for decades.'
              }
            ].map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.15}>
                <div className="border-t border-gold/20 pt-8">
                  <span className="font-display text-gold/15 text-6xl font-light block mb-4">{value.number}</span>
                  <h3 className="font-display text-forest text-2xl font-light italic mb-4 -mt-12 relative z-10">
                    {value.title}
                  </h3>
                  <p className="text-forest/70 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="bg-forest py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="eyebrow-label text-gold-light block mb-6">Sustainability</span>
            <h2 className="font-display text-cream text-4xl md:text-5xl font-light italic mb-8">
              Not A Strategy.<br />A Standard.
            </h2>
            <p className="text-cream/60 text-sm leading-relaxed max-w-2xl mx-auto mb-12">
              Sustainability is not a marketing strategy. It is a minimum standard. 
              We measure our success not in seasons sold, but in impact reduced.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { num: '100%', label: 'Organic Cotton' },
                { num: '0', label: 'Carbon Debt' },
                { num: 'Fair', label: 'Trade Certified' },
                { num: '∞', label: 'Relevance' }
              ].map((stat, i) => (
                <div key={i} className="bg-forest-deep p-6 border-b border-gold/30">
                  <span className="font-display text-gold text-3xl md:text-4xl font-light block mb-2">{stat.num}</span>
                  <span className="text-cream/50 text-[9px] tracking-[0.3em] uppercase">{stat.label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
