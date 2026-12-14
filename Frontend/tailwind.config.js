/** Design tokens extracted from the Figma file (Ecobazar). See DESIGN_SYSTEM.md */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1320px' } },
    extend: {
      fontFamily: { sans: ['Poppins', 'system-ui', 'sans-serif'], script: ['"Segoe Script"', '"Dancing Script"', 'cursive'] },
      colors: {
        primary: { DEFAULT: '#00b207', dark: '#2c742f', bright: '#83bd38' },
        success: { DEFAULT: '#49b453', dark: '#3c7742', xdark: '#013404' },
        warning: '#ff8a00', error: '#ea4b48',
        gray: { 50: '#f2f2f2', 100: '#e6e6e6', 200: '#cccccc', 300: '#b3b3b3', 400: '#999999', 500: '#808080', 600: '#666666', 700: '#4d4d4d', 800: '#333333', 900: '#1a1a1a' },
        forest: { 50: '#edf2ee', 100: '#dae5da', 200: '#b4ccb4', 300: '#96b297', 400: '#7a997c', 500: '#618062', 600: '#406b42', 700: '#2b572e', 800: '#173b1a', 900: '#002603' },
      },
      fontSize: {
        tiny: ['12px', '1.3'], sm2: ['14px', '1.5'], md2: ['16px', '1.5'], lg2: ['18px', '1.5'], xl2: ['20px', '1.5'], xxl: ['24px', '1.5'],
        h5: ['32px', '1.2'], h4: ['36px', '1.2'], h3: ['40px', '1.2'], h2: ['48px', '1.2'], h1: ['56px', '1.2'], display: ['72px', '1.2'],
      },
      boxShadow: { hover: '0 20px 40px rgba(32,181,38,0.12)', card: '0 0 0 1px #00b207' },
    },
  },
  plugins: [],
};
