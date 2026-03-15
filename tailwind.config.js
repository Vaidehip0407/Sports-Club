/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#10b981',
        secondary: '#059669',
        accent: '#14b8a6',
        success: '#10b981',
        danger: '#ef4444',
        warning: '#f59e0b',
        dark: '#0f172a',
        light: '#f8fafc',
        'emerald-primary': '#10b981',
        'emerald-secondary': '#059669',
        'teal-primary': '#14b8a6',
        'teal-secondary': '#0d9488',
        'mint-light': '#f0fdfa'
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
        'gradient-accent': 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
        'gradient-soft': 'linear-gradient(135deg, #f0fdfa 0%, #ecfdf5 100%)',
        'hero-pattern': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.1\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"4\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
      },
      fontFamily: {
        'sports': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s infinite',
        'ping-slow': 'ping 3s infinite',
      },
      animationDelay: {
        '0': '0s',
        '500': '0.5s',
        '1000': '1s',
        '1500': '1.5s',
        '2000': '2s',
        '3000': '3s',
      }
    },
  },
  plugins: [],
}