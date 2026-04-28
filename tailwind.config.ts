import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-cn)', 'Microsoft YaHei', 'PingFang SC', 'Noto Sans SC', 'system-ui', 'sans-serif']
      },
      colors: {
        xbox: {
          bg: '#050805',
          panel: '#171917',
          line: '#303430',
          green: '#27d33f',
          green2: '#119b26',
          muted: '#8d968d'
        }
      },
      boxShadow: {
        greenGlow: '0 0 44px rgba(39, 211, 63, .22)',
        card: '0 24px 70px rgba(0, 0, 0, .42)'
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)'
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseGreen: {
          '0%, 100%': { opacity: '.55', boxShadow: '0 0 0 0 rgba(39, 211, 63, .28)' },
          '50%': { opacity: '1', boxShadow: '0 0 0 8px rgba(39, 211, 63, 0)' }
        }
      },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
        pulseGreen: 'pulseGreen 1.7s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
