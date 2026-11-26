/**
 * StoreBooks – configuração do Tailwind (tema azul + neutros escuros)
 * Modo navegador (GitHub Pages): carregado depois do Tailwind Play CDN.
 * Modo Node/CLI: npx tailwindcss -i ./css/input.css -o ./css/output.css
 */
const storebooksConfig = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        night: { 950: '#070b14', 900: '#0b1220', 800: '#111a2e', 700: '#1a2540', 600: '#26334f', 500: '#3a4866', 300: '#94a3b8', 100: '#e2e8f0' },
        azul:  { 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
      },
      spacing: { 18: '4.5rem', 22: '5.5rem', 30: '7.5rem' },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['"Work Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        book: '0 10px 25px -8px rgba(0,0,0,.65)',
        glow: '0 25px 50px -12px rgba(59,130,246,.55)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0', transform: 'translateY(-8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideIn: { '0%': { opacity: '0', transform: 'translateX(-60px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        slideInRight: { '0%': { opacity: '0', transform: 'translateX(60px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        shadowPulse: {
          '0%, 100%': { boxShadow: '0 25px 50px -12px rgba(0,0,0,.7)' },
          '50%': { boxShadow: '0 30px 60px -10px rgba(59,130,246,.6)' },
        },
        underlineGrow: { '0%': { width: '0%' }, '100%': { width: '100%' } },
        pulseSocial: { '0%, 100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.3)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      animation: {
        fadeIn: 'fadeIn .8s ease-out both',
        slideIn: 'slideIn .7s cubic-bezier(.22,1,.36,1) forwards',
        slideInRight: 'slideInRight .7s cubic-bezier(.22,1,.36,1) forwards',
        shadowPulse: 'shadowPulse 1.6s ease-in-out infinite',
        underlineGrow: 'underlineGrow .35s ease-out forwards',
        pulseSocial: 'pulseSocial .7s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

if (typeof module !== 'undefined' && module.exports) module.exports = storebooksConfig;
if (typeof window !== 'undefined') {
  window.tailwind = window.tailwind || {};
  window.tailwind.config = storebooksConfig;
}
