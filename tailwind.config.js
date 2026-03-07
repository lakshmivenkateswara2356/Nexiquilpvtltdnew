/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors for Calor'ye Hive
        brand: {
          primary: '#E63946',    // Vibrant red - main brand color
          secondary: '#1D3557',  // Deep blue - secondary
          accent: '#F4A261',     // Warm orange - accent
          light: '#F1FAEE',      // Light mint - backgrounds
          dark: '#1D3557',       // Dark blue - text
        },
        // Service-specific colors
        appointments: {
          primary: '#2A9D8F',    // Teal
          light: '#E6F5F3',
        },
        events: {
          primary: '#E76F51',    // Coral
          light: '#FDF0ED',
        },
        meals: {
          primary: '#E9C46A',    // Golden
          light: '#FDF8E8',
        },
        fashion: {
          primary: '#9B5DE5',    // Purple
          light: '#F5EEFB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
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
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}

