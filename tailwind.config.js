/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8EE',
        blush: '#F4C7B5',
        coral: '#E8896F',
        rose: '#D96C6C',
        sage: '#8AA27A',
        deepgreen: '#4F6B45',
        gold: '#C9A24B',
        brown: '#5A3E36',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 20px 50px -15px rgba(90, 62, 54, 0.14), 0 4px 16px -4px rgba(201, 162, 75, 0.15)',
        seal: '0 10px 24px -4px rgba(217, 108, 108, 0.45), inset 0 2px 4px rgba(255, 248, 238, 0.35)',
        phone: '0 0 90px rgba(90, 62, 54, 0.14)',
      },
    },
  },
  plugins: [],
};
