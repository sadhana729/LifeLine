/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#164E45',
          dark: '#0F3731',
          light: '#1E665A'
        },
        primaryTeal: '#0F766E',
        brightTeal: '#14B8A6',
        warmCream: '#FAF8F2',
        ink: '#202A29',
        mutedText: '#64716F',
        softMint: '#E6F4EF',
        softCoral: '#FCE8DF',
        softYellow: '#F8F0D8',
        softBlue: '#E5EFF8',
        borderLight: '#E6E8E4',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      }
    },
  },
  plugins: [],
}
