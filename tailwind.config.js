/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {

      colors: {
        brand: {
          primary: '#E63946',
          secondary: '#1D3557',
          accent: '#F4A261',
          light: '#F1FAEE',
          dark: '#1D3557',
        },
        appointments: {
          primary: '#2A9D8F',
          light: '#E6F5F3',
        },
        events: {
          primary: '#E76F51',
          light: '#FDF0ED',
        },
        meals: {
          primary: '#E9C46A',
          light: '#FDF8E8',
        },
        fashion: {
          primary: '#9B5DE5',
          light: '#F5EEFB',
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],   // added for your footer
      },

      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      borderRadius: {
        '4xl': '2rem',
      },

      boxShadow: {
        soft: '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        card: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
      },

      animation: {
        "spin-slow": "spin 18s linear infinite"
      }

    },
  },
  plugins: [],
}