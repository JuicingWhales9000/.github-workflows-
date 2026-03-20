/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ice-blue': '#87CEEB',
        'light-ice': '#B8E4F0',
        'arctic-white': '#F0F8FF',
        'frosty-teal': '#5BC0CE',
        'navy': '#2C3E6B',
        'soft-gray': '#4A5568',
      },
      fontFamily: {
        heading: ['"Baloo 2"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      animation: {
        'snowfall': 'snowfall 10s linear infinite',
        'snowfall-slow': 'snowfall 15s linear infinite',
        'snowfall-fast': 'snowfall 7s linear infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        snowfall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0.3' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
