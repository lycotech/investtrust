import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Updated to match the actual Invest-Trust logo — vivid institutional blue
        sovereign: {
          DEFAULT: "#1565C0",   // Logo text blue
          50:  "#E8F2FF",
          100: "#C5DAFB",
          200: "#9DC0F7",
          300: "#6FA2F0",
          400: "#4285E8",
          500: "#1565C0",       // Primary brand
          600: "#1050A0",
          700: "#0C3D80",
          800: "#082B5E",
          900: "#041A3E",       // Dark nav/footer backgrounds
          950: "#020D20",
        },
        // Shield gradient colours
        brand: {
          light: "#42A5F5",     // Shield top gradient
          mid:   "#1976D2",     // Shield mid
          dark:  "#1A237E",     // Shield bottom gradient / deep indigo
        },
        // Gold accent — kept minimal for trust signals
        gold: {
          DEFAULT: "#C9A84C",
          light:   "#E2C97E",
          dark:    "#A8893A",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT:    "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT:    "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT:    "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT:    "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT:    "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT:    "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT:    "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input:  "hsl(var(--input))",
        ring:   "hsl(var(--ring))",
      },
      fontFamily: {
        sans:    ["var(--font-inter)", "system-ui", "sans-serif"],
        serif:   ["var(--font-playfair)", "Georgia", "serif"],
        display: ["var(--font-barlow)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to:   { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to:   { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
        "fade-up":        "fade-up 0.6s ease-out forwards",
      },
      boxShadow: {
        card:       "0 1px 3px 0 rgba(21,101,192,0.08), 0 1px 2px -1px rgba(21,101,192,0.06)",
        "card-hover":"0 4px 16px 0 rgba(21,101,192,0.14), 0 2px 6px -2px rgba(21,101,192,0.10)",
        sovereign:  "0 4px 24px rgba(21,101,192,0.25)",
        glow:       "0 0 40px rgba(66,165,245,0.15)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
