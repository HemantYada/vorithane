'use client';

import { useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <main className="min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left - Brand Statement */}
        <section className="bg-forest-deep flex items-center p-8 md:p-12 lg:p-20">
          <div>
            <ScrollReveal>
              <h1 className="font-display text-cream text-4xl md:text-6xl font-light mb-8">
                Let&apos;s Talk.
              </h1>
              
              <div className="space-y-4 mb-12">
                <p className="text-cream/60 text-sm">We are available.</p>
                <p className="text-cream/60 text-sm">We are attentive.</p>
                <p className="text-cream/60 text-sm">We are unhurried.</p>
              </div>

              <div className="space-y-4">
                <a href="#" className="block text-gold text-xs tracking-[0.2em] uppercase hover:text-cream transition-colors">
                  Instagram
                </a>
                <a href="#" className="block text-gold text-xs tracking-[0.2em] uppercase hover:text-cream transition-colors">
                  Threads
                </a>
                <a href="#" className="block text-gold text-xs tracking-[0.2em] uppercase hover:text-cream transition-colors">
                  Pinterest
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Right - Form */}
        <section className="bg-cream flex items-center p-8 md:p-12 lg:p-20">
          <ScrollReveal delay={0.2}>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto w-full space-y-8">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="luxury-input"
                  required
                />
              </div>
              
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="luxury-input"
                  required
                />
              </div>
              
              <div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="luxury-input"
                  required
                />
              </div>
              
              <div>
                <textarea
                  placeholder="Message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="luxury-input resize-none min-h-[120px]"
                  rows={4}
                  required
                />
              </div>

              <button type="submit" className="gold-button w-full mt-8">
                Send →
              </button>
            </form>
          </ScrollReveal>
        </section>
      </div>
    </main>
  );
}
