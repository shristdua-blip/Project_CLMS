import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1440px" }
    },
    extend: {
      fontFamily: {
        sans: [
          "Noto Sans",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Helvetica",
          "Arial",
          "sans-serif"
        ]
      },
      colors: {
        // UX4G design tokens
        primary: {
          DEFAULT: "#613AF5",
          hover: "#774BFF",
          50: "#F1ECFE",
          100: "#E0D4FD",
          200: "#C1A9FB",
          300: "#A27EF9",
          400: "#8353F7",
          500: "#613AF5",
          600: "#4E2FC4",
          700: "#3A2393",
          800: "#271762",
          900: "#130C31"
        },
        secondary: { DEFAULT: "#938BB6", soft: "#E7E5F0" },
        success: { DEFAULT: "#3C9718", soft: "#E5F4DD" },
        danger: { DEFAULT: "#B7131A", soft: "#FBE0E2" },
        warning: { DEFAULT: "#B77224", soft: "#FBEBDC" },
        info: { DEFAULT: "#00AAFF", soft: "#DDF4FF" },
        ink: {
          DEFAULT: "#212121",
          muted: "#5C5C6E",
          subtle: "#8A8AA0"
        },
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F7F7FB",
          border: "#E6E6EE"
        }
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem"
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)",
        soft: "0 4px 16px rgba(97, 58, 245, 0.08)",
        pop: "0 12px 32px rgba(16, 24, 40, 0.12)"
      },
      keyframes: {
        "fade-in": { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" }
        }
      },
      animation: {
        "fade-in": "fade-in 220ms ease-out both",
        "slide-up": "slide-up 220ms ease-out both",
        shimmer: "shimmer 1.4s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
