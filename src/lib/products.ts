import { Product } from '@/store/cartStore';

export const placeholderProducts: Product[] = [
  {
    id: 1,
    name: 'The Structured Blazer',
    slug: 'structured-blazer',
    price: 895,
    regular_price: '895',
    sale_price: '',
    images: [{ src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80', alt: 'Structured Blazer' }],
    categories: [{ id: 1, name: "Men's Wear", slug: 'mens-wear' }],
    description: 'A silhouette that commands without asking. Tailored from organic wool with a structured shoulder and clean lines.',
    short_description: 'Organic wool blazer with structured shoulders.',
    stock_quantity: 12,
    manage_stock: true,
  },
  {
    id: 2,
    name: 'Cashmere Crew Neck',
    slug: 'cashmere-crew-neck',
    price: 425,
    regular_price: '425',
    sale_price: '',
    images: [{ src: 'https://images.unsplash.com/photo-1621335829175-95f4372884d1?w=800&q=80', alt: 'Cashmere Crew Neck' }],
    categories: [{ id: 1, name: "Men's Wear", slug: 'mens-wear' }],
    description: 'Pure cashmere that softens with every wear. A wardrobe essential designed to outlive trends.',
    short_description: '100% pure cashmere sweater.',
    stock_quantity: 3,
    manage_stock: true,
  },
  {
    id: 3,
    name: 'Pleated Wool Trousers',
    slug: 'pleated-wool-trousers',
    price: 385,
    regular_price: '385',
    sale_price: '',
    images: [{ src: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80', alt: 'Pleated Wool Trousers' }],
    categories: [{ id: 1, name: "Men's Wear", slug: 'mens-wear' }],
    description: 'High-waisted pleated trousers in Italian wool. Timeless tailoring for the modern gentleman.',
    short_description: 'Italian wool pleated trousers.',
    stock_quantity: 8,
    manage_stock: true,
  },
  {
    id: 4,
    name: 'The Silk Slip Dress',
    slug: 'silk-slip-dress',
    price: 695,
    regular_price: '695',
    sale_price: '',
    images: [{ src: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80', alt: 'Silk Slip Dress' }],
    categories: [{ id: 2, name: "Women's Wear", slug: 'womens-wear' }],
    description: 'Bias-cut silk that drapes like liquid. An evening piece that requires no introduction.',
    short_description: 'Bias-cut silk slip dress.',
    stock_quantity: 5,
    manage_stock: true,
  },
  {
    id: 5,
    name: 'Oversized Cashmere Coat',
    slug: 'oversized-cashmere-coat',
    price: 1895,
    regular_price: '1895',
    sale_price: '',
    images: [{ src: 'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=800&q=80', alt: 'Oversized Cashmere Coat' }],
    categories: [{ id: 2, name: "Women's Wear", slug: 'womens-wear' }],
    description: 'A coat built for decades. Oversized silhouette in pure cashmere blend.',
    short_description: 'Oversized cashmere blend coat.',
    stock_quantity: 4,
    manage_stock: true,
  },
  {
    id: 6,
    name: 'Leather Oxford Shoes',
    slug: 'leather-oxford-shoes',
    price: 525,
    regular_price: '525',
    sale_price: '',
    images: [{ src: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=80', alt: 'Leather Oxford Shoes' }],
    categories: [{ id: 5, name: 'Footwear', slug: 'footwear' }],
    description: 'Hand-lasted Italian leather oxfords. Goodyear welted for a lifetime of wear.',
    short_description: 'Italian leather oxford shoes.',
    stock_quantity: 15,
    manage_stock: true,
  },
  {
    id: 7,
    name: 'The Weekend Bag',
    slug: 'weekend-bag',
    price: 795,
    regular_price: '795',
    sale_price: '',
    images: [{ src: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80', alt: 'Weekend Bag' }],
    categories: [{ id: 8, name: 'Bags & Accessories', slug: 'bags-accessories' }],
    description: 'Full-grain leather weekend bag. Designed for those who travel quietly.',
    short_description: 'Full-grain leather weekend bag.',
    stock_quantity: 6,
    manage_stock: true,
  },
  {
    id: 8,
    name: 'Merino Lounge Set',
    slug: 'merino-lounge-set',
    price: 345,
    regular_price: '345',
    sale_price: '',
    images: [{ src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80', alt: 'Merino Lounge Set' }],
    categories: [{ id: 4, name: 'Loungewear & Sleepwear', slug: 'loungewear-sleepwear' }],
    description: 'Fine-gauge merino wool lounge set. Comfort that doesn't compromise on elegance.',
    short_description: 'Merino wool lounge set.',
    stock_quantity: 10,
    manage_stock: true,
  },
];

export const getCategoryProducts = (categorySlug: string): Product[] => {
  return placeholderProducts.filter((product) =>
    product.categories.some((cat) => cat.slug === categorySlug)
  );
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return placeholderProducts.find((product) => product.slug === slug);
};

export const getRelatedProducts = (productId: number, limit: number = 4): Product[] => {
  const product = placeholderProducts.find((p) => p.id === productId);
  if (!product) return [];
  
  return placeholderProducts
    .filter((p) => p.id !== productId)
    .sort(() => 0.5 - Math.random())
    .slice(0, limit);
};
