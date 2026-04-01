/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0f",
        surface: "rgba(255,255,255,0.03)",
        "surface-hover": "rgba(255,255,255,0.06)",
        border: "rgba(255,255,255,0.07)",
        "border-glow": "rgba(96,165,250,0.3)",
        accent: "#60a5fa",
        accent2: "#a78bfa",
        accent3: "#34d399",
        muted: "rgba(200,210,240,0.5)",
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      backgroundImage: {
        "grad-1": "linear-gradient(135deg, #60a5fa, #a78bfa)",
        "grad-2": "linear-gradient(135deg, #a78bfa, #f472b6)",
        "grad-3": "linear-gradient(135deg, #34d399, #60a5fa)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        "scroll-line": "scrollLine 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        scrollLine: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top", opacity: 1 },
          "50%": { transform: "scaleY(1)", transformOrigin: "top", opacity: 1 },
          "51%": { transform: "scaleY(1)", transformOrigin: "bottom", opacity: 1 },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom", opacity: 0 },
        },
      },
      backdropBlur: { glass: "20px" },
    },
  },
  plugins: [],
};
