'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/store/cartStore';
import { useCartStore } from '@/store/cartStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const lowStock = product.manage_stock && product.stock_quantity < 5;

  return (
    <div className="group relative bg-forest-deep overflow-hidden cursor-pointer">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={product.images[0]?.src || '/placeholder-product.jpg'}
          alt={product.images[0]?.alt || product.name}
          fill
          className="product-card-image object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-transparent to-transparent opacity-90" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        {/* Category */}
        <span className="eyebrow-label block mb-2">
          {product.categories[0]?.name || 'Collection'}
        </span>

        {/* Product Name */}
        <h3 className="font-display text-cream text-xl md:text-2xl font-light italic mb-2">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-cream/60 text-sm font-light tracking-wide">
          ${product.price.toLocaleString()}
        </p>

        {/* Low Stock Whisper */}
        {lowStock && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold-light text-xs italic mt-2"
          >
            Only {product.stock_quantity} remaining
          </motion.p>
        )}

        {/* Add to Collection - Hover Only */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="mt-4"
        >
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem(product, 1);
            }}
            className="text-gold text-xs tracking-[0.2em] uppercase hover:text-cream transition-colors duration-[0.4s]"
          >
            Add to Collection →
          </button>
        </motion.div>
      </div>

      {/* Link Wrapper */}
      <Link href={`/product/${product.slug}`} className="absolute inset-0 z-10" />
    </div>
  );
}
