'use client';

import { useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';

export default function NewsletterPage() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
  };

  return (
    <main className="min-h-screen bg-forest-deep flex items-center justify-center p-8 relative overflow-hidden">
      {/* Giant V Watermark */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-gold/8 text-[300px] md:text-[400px] font-light select-none pointer-events-none">
        V
      </span>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <ScrollReveal>
          <h1 className="font-display text-cream text-4xl md:text-6xl font-light italic mb-4">
            The Inner Circle
          </h1>
          
          <p className="text-cream/60 text-sm tracking-wide mb-12">
            Not a newsletter. A membership in exclusivity.
          </p>

          {/* Perks List */}
          <div className="space-y-4 mb-12 text-left max-w-md mx-auto">
            {[
              'Free worldwide shipping and 30% off storewide',
              'Early access to sales and limited edition items',
              'Free expedited shipping on all orders'
            ].map((perk, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                <p className="text-cream/70 text-sm">{perk}</p>
              </div>
            ))}
          </div>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col md:flex-row gap-0 md:items-center border-b border-gold pb-2 mb-6">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-cream placeholder-gold/40 text-sm py-3"
                required
              />
              <button
                type="submit"
                className="text-gold text-sm tracking-[0.2em] uppercase hover:text-cream transition-colors duration-[0.4s] whitespace-nowrap mt-4 md:mt-0"
              >
                Join the Circle →
              </button>
            </div>
          </form>

          {/* Fine Print */}
          <p className="text-cream/40 text-[9px] tracking-wide">
            No noise. No spam. Only what matters.
          </p>
        </ScrollReveal>
      </div>
    </main>
  );
}
