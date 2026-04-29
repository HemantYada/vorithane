export default function MarqueeStrip() {
  const items = [
    'Quiet Luxury',
    'Disciplined Presence',
    'Old Money Clothing',
    'Built to Frame the Room',
    'Sustainable Craft',
    'Effortless Elegance',
  ];

  return (
    <div className="bg-gold overflow-hidden py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Duplicate content for seamless loop */}
        {[...items, ...items, ...items].map((item, index) => (
          <span
            key={index}
            className="mx-8 text-forest-deep text-[10px] tracking-[0.5em] uppercase font-normal"
          >
            {item}
            {index < items.length * 3 - 1 && ' · '}
          </span>
        ))}
      </div>
    </div>
  );
}
