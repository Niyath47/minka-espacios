/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Minka Espacios — derived from their brass sign, ivory storefront and project interiors
        minka: {
          paper: '#F4EEE3',
          paper2: '#ECE3D2',
          ink: '#211D1A',
          noche: '#171310',
          soft: '#6E655A',
          laton: '#A5713D',
          burdeos: '#64262F',
          line: '#D9CCB4',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
