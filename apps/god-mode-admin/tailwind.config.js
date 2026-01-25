/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "primary": "#2999a3",
                "accent-orange": "#FF6600",
                "background-light": "#f9fafa",
                "background-dark": "#1a1d23",
                "card-dark": "#23282f",
                "danger": "#A03E3E",
                "success": "#4F8C4F",
                "surface": "#28303a",
            },
            fontFamily: {
                "display": ["Space Grotesk", "sans-serif"],
                "mono": ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
}
