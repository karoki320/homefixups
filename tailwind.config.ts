import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0a0a0a',
          light:   '#111111',
          mid:     '#1a1a1a',
          border:  '#2a2a2a',
        },
        navy: {
          DEFAULT: '#0d1b3e',
          dark:    '#070f24',
          light:   '#162852',
        },
        green: {
          DEFAULT: '#00c896',
          dark:    '#00a07a',
          light:   '#00e8b0',
        },
        ocean: {
          DEFAULT: '#0077b6',
          dark:    '#005f8e',
          light:   '#0096d6',
        },
        gold: '#c9a84c',
        cream: '#f0ece4',
        'gray-luxury': '#8a8a8a',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        luxury:      '0 4px 40px rgba(0,0,0,0.5)',
        'luxury-lg': '0 8px 60px rgba(0,0,0,0.7)',
        glow:        '0 0 30px rgba(0,200,150,0.2)',
        'glow-lg':   '0 0 60px rgba(0,200,150,0.3)',
      },
    },
  },
  plugins: [],
}
export default config
