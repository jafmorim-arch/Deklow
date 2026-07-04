/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B1130',
        'black-blue': '#06070C',
        'off-white': '#F5F6FA',
        'brand-start': '#1B2A8C',
        'brand-end': '#5B7CFF',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #1B2A8C 0%, #5B7CFF 100%)',
        'brand-gradient-radial': 'radial-gradient(circle, #5B7CFF 0%, #1B2A8C 70%, transparent 100%)',
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        xl: '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        glow: '0 0 80px 10px rgba(91, 124, 255, 0.35)',
      },
    },
  },
  plugins: [],
}
