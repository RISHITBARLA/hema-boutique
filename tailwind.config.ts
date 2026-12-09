import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#4A0E17',
          hover: '#631521',
          deep: '#33080F',
        },
        gold: {
          DEFAULT: '#C8A24A',
          light: '#E6C981',
          hairline: '#E5D5B5',
        },
        ivory: {
          DEFAULT: '#FAF6F0',
          surface: '#F3E9D8',
        },
        ink: {
          DEFAULT: '#2B1417',
          muted: '#6E5E60',
        },
        whatsapp: {
          emerald: '#23884D',
          'emerald-hover': '#1C6F3E',
          floating: '#25D366',
          'floating-hover': '#20BA5A',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 8px 28px -8px rgba(43, 20, 23, 0.08)',
        'luxury-hover': '0 14px 36px -10px rgba(74, 14, 23, 0.14)',
        pill: '0 8px 24px rgba(37, 211, 102, 0.28)',
      },
      letterSpacing: {
        luxury: '0.16em',
        crest: '0.22em',
      },
    },
  },
  plugins: [],
};

export default config;
