/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // DIU QUEST v2.0 Design System Tokens
        midnight: {
          DEFAULT: '#101B2D', // Primary background
          900: '#0B1320',    // Dark contrast / label text
          800: '#101B2D',    // Primary deep background
          700: '#16243A',
        },
        slateSurface: {
          DEFAULT: '#1E3148', // Elevated surface
          light: '#253B56',
          border: '#2D4563',  // Card and component borders
        },
        questLime: {
          DEFAULT: '#A3F36B', // Primary Accent (Quest completed, XP gains, primary buttons)
          hover: '#90DE56',
          glow: 'rgba(163, 243, 107, 0.35)',
          muted: '#76B54C',
          darkText: '#0B1320', // WCAG AA text on Quest Lime
        },
        discoveryBlue: {
          DEFAULT: '#53B8FF', // Secondary Accent (Available missions, map beacons, GPS)
          hover: '#3AA7F5',
          glow: 'rgba(83, 184, 255, 0.35)',
          muted: '#3B82C4',
        },
        warningAmber: {
          DEFAULT: '#F59E0B', // Demo Mode banner, cooldowns
          glow: 'rgba(245, 158, 11, 0.3)',
        },
        alertCoral: {
          DEFAULT: '#F87171', // Errors, safety alerts
          glow: 'rgba(248, 113, 113, 0.3)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
      },
      borderRadius: {
        'game-sm': '10px',
        'game': '14px',
        'game-lg': '18px',
        'game-xl': '22px',
      },
      boxShadow: {
        'lime-glow': '0 0 20px -2px rgba(163, 243, 107, 0.45)',
        'lime-glow-sm': '0 0 10px 0px rgba(163, 243, 107, 0.35)',
        'blue-glow': '0 0 20px -2px rgba(83, 184, 255, 0.45)',
        'blue-glow-sm': '0 0 10px 0px rgba(83, 184, 255, 0.35)',
        'surface-elevated': '0 8px 30px rgba(7, 13, 23, 0.65)',
        'card-border': '0 0 0 1px #2D4563',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounceSubtle 2s ease-in-out infinite',
      },
      keyframes: {
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        }
      }
    },
  },
  plugins: [],
}
