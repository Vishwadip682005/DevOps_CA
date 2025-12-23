/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'khatabook-red': '#E53935',
        'khatabook-light': '#F5F5F5',
        'text-primary': '#212121',
        'text-secondary': '#757575',
      },
      borderRadius: {
        'card': '12px',
      },
      fontFamily: {
        'sans': ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

