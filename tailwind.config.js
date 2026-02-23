import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Renombrado para evitar bg-bg-primary
                background: {
                    primary: '#000000',
                    secondary: '#09090B',
                    tertiary: '#18181B',
                },
                copy: {
                    primary: '#FFFFFF',
                    secondary: '#E4E4E7',
                    tertiary: '#A1A1AA',
                    quaternary: '#71717A',
                },
                success: '#22C55E',
                info: '#3B82F6',
                warning: '#F59E0B',
                // Mantengo tu escala primaria
                primary: {
                    50: '#eff6ff', 500: '#3b82f6', 900: '#1e3a8a',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Plus Jakarta Sans', 'sans-serif'],
            },
            // ... tus animaciones y keyframes se quedan igual
        },
    },
    plugins: [
        typography,
    ],
}
