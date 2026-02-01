import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#ffffff",
                foreground: "#1a1a1a",
                brand: {
                    blue: "#0A66C2",
                    green: "#057642",
                    cyan: "#2867B2",
                    purple: "#5865F2",
                    slate: "#f8fafc",
                    card: "#f9fafb",
                    border: "#e5e7eb",
                },
            },
        },
    },
    plugins: [],
};
export default config;
