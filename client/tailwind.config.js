/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:    '#1a2e5a',
          'navy-dark': '#0f1e3d',
          'navy-light': '#2a4080',
          green:   '#5cb85c',
          'green-dark': '#3d8b3d',
          'green-light': '#76c476',
          cream:   '#f8f6f0',
          gold:    '#c9a84c',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'luxury': '0 4px 40px rgba(26,46,90,0.12)',
        'luxury-lg': '0 8px 60px rgba(26,46,90,0.18)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0f1e3d 0%, #1a2e5a 50%, #2a4080 100%)',
        'green-gradient': 'linear-gradient(135deg, #3d8b3d 0%, #5cb85c 100%)',
      }
    }
  },
  plugins: []
}
