import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#14213d", sea: "#0f766e", sun: "#f59e0b", paper: "#f7f5f0" },
    fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
    keyframes: { float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } } },
    animation: { float: "float 6s ease-in-out infinite" },
  } },
  plugins: [],
} satisfies Config;
