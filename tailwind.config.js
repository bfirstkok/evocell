/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#020617',
        abyss: '#071426',
        plasma: '#10f4d2',
        biogreen: '#39ff88',
        hazard: '#ff6b6b'
      },
      boxShadow: {
        glow: '0 0 32px rgba(16, 244, 210, 0.28)',
        cell: '0 0 48px rgba(57, 255, 136, 0.38)'
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
