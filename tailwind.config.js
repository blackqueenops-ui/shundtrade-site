/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./**/*.{html,js}', '!./node_modules/**'],
  theme: {
    extend: {
      colors: {
        abyss: '#060B14',
        'navy-900': '#0B1828',
        'navy-800': '#102338',
        'navy-700': '#1A2E4A',
        'steel-600': '#2E6DA4',
        'steel-500': '#5B9FD0',
        'steel-400': '#7AADD4',
        gold: '#C9A227',
        'ink-50': '#F5F8FC',
        'ink-200': '#C7D2E0',
        'ink-400': '#7B8AA0',
        hairline: '#1E2C42',
        'hairline-soft': '#162035',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', '"SF Mono"', '"Roboto Mono"', '"JetBrains Mono"', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        content: '1200px',
        prose: '760px',
        'hero-sub': '640px',
        'hero-content': '1100px',
      },
    },
  },
  plugins: [],
};
