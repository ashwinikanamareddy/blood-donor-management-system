/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                blood: {
                    50: '#ffebee', // Very light red/pink
                    100: '#ffcdd2',
                    200: '#ef9a9a',
                    300: '#e57373',
                    400: '#ef5350',
                    500: '#f44336', // Material Red 500
                    600: '#e53935', // Primary Medical Red
                    700: '#d32f2f',
                    800: '#c62828',
                    900: '#b71c1c',
                    950: '#880e4f', // Dark deep red
                },
                accent: {
                    50: '#fdfbfb',
                    100: '#fdecea', // Light Coral/Pink accent
                    200: '#f8d7da',
                },
                medical: {
                    green: '#4CAF50', // Success green
                    blue: '#2196F3',  // Info blue
                    text: '#333333',  // Primary Text
                    muted: '#6B7280', // Secondary Text
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'], // For Headings
            },
            animation: {
                'blob': 'blob 7s infinite',
                'fade-in': 'fadeIn 0.5s ease-out forwards',
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
