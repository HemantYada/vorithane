/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'forest-deep': '#0D2018',
        'forest': '#1A3A2A',
        'forest-light': '#2A5A3A',
        'gold': '#C9A96E',
        'gold-light': '#E8D5A3',
        'cream': '#F5F0E8',
        'marble': '#F8F6F2',
        'charcoal': '#1C1C1C',
        'ink': '#0A0A0A',
      },
      fontFamily: {
        'display': ['Cormorant Garamond', 'serif'],
        'ui': ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(80px, 10vw, 140px)', '0.9'],
        'section': ['clamp(36px, 5vw, 60px)', '1.0'],
        'eyebrow': ['10px', '1.0'],
        'body': ['13px', '2.2'],
      },
      letterSpacing: {
        'eyebrow': '0.5em',
        'label': '0.35em',
      },
      animation: {
        'marquee': 'marquee 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'rotate-slow': 'rotate 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        rotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      transitionDuration: {
        'luxury': '0.8s',
        'hover': '0.5s',
        'image': '0.7s',
      },
    },
  },
  plugins: [],
}
