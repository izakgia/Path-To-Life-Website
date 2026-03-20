/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1c1c84',
          dark: '#141460',
          light: '#2a2a9e',
        },
        accent: {
          DEFAULT: '#c9a84c',
          dark: '#b08f3a',
          light: '#d4b85e',
        },
        background: '#ffffff',
        foreground: '#1a1a1a',
        muted: '#f5f5f5',
        'muted-foreground': '#6b7280',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
