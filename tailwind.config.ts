import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A",
        background: "#F8FAFC",
        surface: "#FFFFFF",
        text: "#334155",
        muted: "#CBD5E1",
        accent: "#0EA5E9"
      },
      fontFamily: {
        heading: ["var(--font-heading)", "'Monument Extended'", "sans-serif"],
        body: ["var(--font-body)", "'Satoshi'", "sans-serif"]
      },
      borderRadius: {
        none: "0px"
      },
      spacing: {
        sm: "8px",
        md: "24px",
        lg: "64px",
        xl: "120px"
      }
    }
  },
  plugins: []
};

export default config;
