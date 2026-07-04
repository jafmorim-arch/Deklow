/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B0F19',
        'black-blue': '#05060B',
        'off-white': '#F6F5F1',
        accent: {
          DEFAULT: '#2E5EFF',
          light: '#6C8CFF',
          dark: '#1B2FBF',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #1B2FBF 0%, #2E5EFF 55%, #6C8CFF 100%)',
        'glow-radial': 'radial-gradient(circle, rgba(46,94,255,0.35) 0%, rgba(46,94,255,0) 70%)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
