/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#fffae7',
        band: '#f6eed2',
        card: '#ffffff',
        ink: '#2f2d2d',
        sub: 'rgba(47, 45, 45, 0.72)',
        lazyred: {
          DEFAULT: '#d02e2e',
          deep: '#b32323',
          light: '#fdf2f2',
          marker: '#d02e2e26'
        },
        honey: {
          DEFAULT: '#e0a951',
          ink: '#8a5a12',
          bg: '#fdf8ea',
          border: 'rgba(224, 169, 81, 0.35)'
        },
        line: {
          DEFAULT: 'rgba(47, 45, 45, 0.12)',
          dark: 'rgba(47, 45, 45, 0.22)'
        }
      },
      fontFamily: {
        paper: ['Paperlogy', 'Pretendard Variable', 'Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        pen: ['"Nanum Pen Script"', 'cursive'],
        sans: ['Paperlogy', 'Pretendard Variable', 'Pretendard', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace']
      },
      boxShadow: {
        'paper-sm': '0 2px 6px rgba(47, 45, 45, 0.04)',
        'paper-md': '0 4px 16px rgba(47, 45, 45, 0.06)',
        'paper-lg': '0 10px 30px rgba(47, 45, 45, 0.08)',
      }
    },
  },
  plugins: [],
}
