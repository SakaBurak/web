import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          0: "#000000",
          50: "#0A0A0A",
          100: "#111111",
          200: "#1A1A1A",
          300: "#222222",
          400: "#2A2A2A",
        },
        steel: {
          50: "#F4F6FB",
          100: "#E8ECF3",
          200: "#C7CFDD",
          300: "#9AA5BC",
          400: "#6B7691",
          500: "#4A5568",
          600: "#36405A",
          700: "#1F2937",
          800: "#111827",
          900: "#0B1220",
        },
        silver: {
          DEFAULT: "#C0C0C0",
          50: "#F8F8F8",
          100: "#E8E8E8",
          200: "#D4D4D4",
          300: "#B5B5B5",
          400: "#9CA3AF",
          500: "#6B7280",
        },
        accent: {
          blue: "#3B82F6",
          deep: "#1E3A8A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Orbitron", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "metal-gradient":
          "linear-gradient(135deg, #FFFFFF 0%, #E8E8E8 35%, #9CA3AF 65%, #4A5568 100%)",
        "radial-glow":
          "radial-gradient(60% 60% at 50% 40%, rgba(232,232,232,0.18) 0%, rgba(0,0,0,0) 70%)",
        "grid-fade":
          "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 80%), radial-gradient(circle at top, rgba(59,130,246,0.08), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(232,232,232,0.08), 0 20px 60px -20px rgba(59,130,246,0.18)",
        "glow-soft": "0 0 0 1px rgba(232,232,232,0.06), 0 10px 40px -20px rgba(232,232,232,0.18)",
      },
      keyframes: {
        sheen: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        gridScroll: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 60px" },
        },
      },
      animation: {
        sheen: "sheen 2.4s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        gridScroll: "gridScroll 20s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
