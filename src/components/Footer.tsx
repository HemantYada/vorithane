import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-cream pt-20 pb-10">
      <div className="max-w-[1920px] mx-auto px-6 md:px-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <h3 className="font-display text-2xl tracking-[0.35em] uppercase mb-4">
              Vorithane
            </h3>
            <p className="text-cream/40 text-sm font-light leading-relaxed max-w-md">
              Old Money clothing for those who don&apos;t chase attention.
            </p>
          </div>

          {/* Collections Column */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">
              Collections
            </h4>
            <ul className="space-y-3 text-sm font-light">
              <li>
                <Link href="/mens-wear" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
                  Menswear
                </Link>
              </li>
              <li>
                <Link href="/womens-wear" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
                  Womenswear
                </Link>
              </li>
              <li>
                <Link href="/formal-workwear" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
                  Formal
                </Link>
              </li>
              <li>
                <Link href="/accessories" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand Column */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase mb-6 text-gold">
              Brand
            </h4>
            <ul className="space-y-3 text-sm font-light">
              <li>
                <Link href="/about-us" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/newsletter" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
                  Inner Circle
                </Link>
              </li>
              <li>
                <Link href="/the-vorithane-minute" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
                  Journal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gold/15 mb-10" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs font-light">
          <p className="text-cream/40 mb-4 md:mb-0">
            © 2026 VORITHANE. Worn by the discerning.
          </p>
          
          <div className="flex space-x-8">
            <a href="#" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
              Instagram
            </a>
            <a href="#" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
              Pinterest
            </a>
            <a href="#" className="text-cream/60 hover:text-gold transition-colors duration-[0.4s]">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
