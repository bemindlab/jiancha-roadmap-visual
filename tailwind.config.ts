import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Jian Cha Tea brand colors
        jianchatea: {
          green: {
            50: '#f0f9f4',
            100: '#e6f4ea',
            200: '#c3e6d0',
            300: '#8fcd9f',
            400: '#5cb175',
            500: '#2e8b57', // Main brand green
            600: '#257047',
            700: '#1e5a39',
            800: '#18452c',
            900: '#143625',
          },
          brown: {
            50: '#faf8f6',
            100: '#f3ede7',
            200: '#e6d5c4',
            300: '#d4b499',
            400: '#c19372',
            500: '#8b6331', // Tea brown
            600: '#6d4e28',
            700: '#553d20',
            800: '#3e2d18',
            900: '#2a1f11',
          },
          cream: {
            50: '#fefdfb',
            100: '#fdf9f3',
            200: '#fbf3e6',
            300: '#f8e8d3',
            400: '#f5dbb8',
            500: '#f2ce9e', // Milk tea cream
            600: '#e6b77e',
            700: '#d49d5f',
            800: '#b88245',
            900: '#976937',
          },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;