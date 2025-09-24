/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 25%, 98%)',
        accent: 'hsl(180, 70%, 50%)',
        primary: 'hsl(210, 95%, 45%)',
        surface: 'hsl(220, 15%, 100%)',
        'text-primary': 'hsl(220, 15%, 15%)',
        'text-secondary': 'hsl(220, 15%, 45%)',
        dark: {
          bg: 'hsl(220, 20%, 8%)',
          surface: 'hsl(220, 15%, 12%)',
          'text-primary': 'hsl(220, 15%, 95%)',
          'text-secondary': 'hsl(220, 15%, 65%)',
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0px 4px 16px rgba(0, 0, 0, 0.08)',
        'modal': '0px 16px 48px rgba(0, 0, 0, 0.16)',
        'dark-card': '0px 4px 16px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}