import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "var(--bg-primary)",
          secondary: "var(--bg-secondary)",
          card: "var(--bg-card)",
        },
        accent: {
          cyan: "var(--accent-cyan)",
          purple: "var(--accent-purple)",
          mid: "var(--accent-mid)",
        },
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "'Plus Jakarta Sans'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        display: ["var(--font-editorial)", "'Cormorant Garamond'", "'Playfair Display'", "serif"],
        editorial: ["var(--font-editorial)", "'Cormorant Garamond'", "'Playfair Display'", "serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        'gradient-main': "linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-purple) 100%)",
      },
      boxShadow: {
        'glow-cyan': "0 0 15px rgba(255, 159, 28, 0.35)",
        'glow-purple': "0 0 15px rgba(231, 111, 81, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
