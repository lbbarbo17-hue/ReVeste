/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        reveste: {
          primary: '#421927',         // Bordô Profundo / Wine
          'primary-dark': '#2D101A',  // Bordô Escuro
          bg: '#FAF6F0',              // Creme Baunilha / Linho Claro
          surface: '#FFFFFF',         // Branco Puro
          border: '#E8DFD6',          // Areia / Bordas suaves
          accent: '#F8C3CD',          // Rosinha Claro / Blush Pastel
          'accent-hover': '#F4A6B5',  // Rosinha médio hover
          'accent-light': '#FDF0F2',  // Rosa bem clarinho
          text: '#261118',            // Grafite Bordô Escuro
          'text-muted': '#6B555C',    // Bordô Acinzentado
          'text-on-accent': '#33101C',// Bordô escuro sobre rosinha
          success: '#2D4A3E',         // Verde Floresta
          'success-bg': '#EAF0EC',    // Fundo verde eco
          warning: '#8A3B53',         // Vinho Berry
          'warning-bg': '#F8E8EC',    // Fundo alerta reserva
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(66, 25, 39, 0.08)',
        'card': '0 8px 30px rgba(66, 25, 39, 0.12)',
        'modal': '0 20px 40px -15px rgba(38, 17, 24, 0.25)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      }
    },
  },
  plugins: [],
}
