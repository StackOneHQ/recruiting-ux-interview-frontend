/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00AF66',
          dark: '#027A42',
          light: '#76D6AE',
          bright: '#05C168'
        },
        blue: {
          DEFAULT: '#3E77FF',
          dark: '#0C58AE',
          light: '#92B2FF'
        },
        success: {
          DEFAULT: '#00AF66',
          foreground: '#027A42',
          background: 'rgba(0, 175, 102, 0.08)'
        },
        warning: {
          DEFAULT: '#F18B0A',
          foreground: '#96580A',
          background: 'rgba(241, 139, 10, 0.08)'
        },
        error: {
          DEFAULT: '#C53F3F',
          foreground: '#ED3536',
          background: 'rgba(197, 63, 63, 0.08)'
        },
        production: { background: '#ECF9F4', primary: '#047B43' },
        sandbox: { background: '#FDF3E6', primary: '#96580A', badge: '#DB5B02' },
        linked: { background: '#F0F4FF', primary: '#0C58AE' },
        ink: {
          DEFAULT: '#0A0A0A',
          900: '#0F0F0F',
          800: '#303030',
          700: '#3B3B3B',
          600: '#7B7B7B',
          500: '#737373',
          450: '#757575',
          400: '#A1A1A1',
          300: '#BBBBBB',
          200: '#E8E8E8',
          100: '#F1F1F1',
          50: '#F7F7F7',
          foreground: '#FAFAFA'
        }
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        lg: '12px',
        xl: '20px'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', 'monospace']
      },
      boxShadow: {
        button: '0px 1px 0px 0px rgba(0,0,0,0.15)',
        card: '0px 2px 4px 0px rgba(0, 0, 0, 0.1)',
        tooltip: '0px 0px 10px 0px rgba(0, 0, 0, 0.2)',
        'active-focus': '0px 0px 0px 2px rgba(0, 175, 102, 0.10), 0px 1px 0px 0px rgba(0, 175, 102, 0.80)'
      }
    }
  },
  plugins: []
};
