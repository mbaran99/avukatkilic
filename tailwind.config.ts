import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#12161C",
        charcoal: "#1B222B",
        ivory: "#F4F1E9",
        stone: "#C9C2B2",
        steel: "#8A8F98",
        bronze: "#8C6A46",
      },
      fontFamily: {
        display: ["var(--font-marcellus)", "serif"],
        body: ["var(--font-worksans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        vignette:
          "radial-gradient(circle at 50% 0%, rgba(140,106,70,0.08), transparent 55%)",
      },
    },
  },
  plugins: [],
};
export default config;
