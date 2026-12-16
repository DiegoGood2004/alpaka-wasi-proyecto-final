
/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './*.html',
    './assets/js/**/*.js'
  ],

  theme: {
    extend: {
      colors: {
        wine: '#7A1F3D',
        lake: '#1D5E73',
        mustard: '#D9A12B',
        wool: '#FAF5EF',
        cacao: '#2D1E22'
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans: ['Nunito', 'sans-serif']
      }
    }
  },

  plugins: []
};
