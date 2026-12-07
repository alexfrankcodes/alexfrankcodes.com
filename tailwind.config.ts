import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        "border-strong": "rgb(var(--border-strong) / <alpha-value>)",
        control: "rgb(var(--control-border) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        body: "rgb(var(--body) / <alpha-value>)",
        muted: "rgb(var(--muted-foreground) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-foreground": "rgb(var(--accent-foreground) / <alpha-value>)",
        danger: "rgb(var(--danger) / <alpha-value>)",
      },
      maxWidth: {
        page: "72rem",
        column: "42rem",
      },
      screens: {
        // The identity column only pins when the viewport is both wide enough
        // for two columns and tall enough to show the whole column at once.
        pinned: { raw: "(min-width: 1024px) and (min-height: 600px)" },
      },
      typography: {
        // Wired to the same CSS variables as the rest of the site so prose
        // recolors automatically when .dark toggles — no prose-invert.
        DEFAULT: {
          css: {
            "--tw-prose-body": "rgb(var(--body))",
            "--tw-prose-headings": "rgb(var(--foreground))",
            "--tw-prose-links": "rgb(var(--accent))",
            "--tw-prose-bold": "rgb(var(--foreground))",
            "--tw-prose-counters": "rgb(var(--muted-foreground))",
            "--tw-prose-bullets": "rgb(var(--border-strong))",
            "--tw-prose-hr": "rgb(var(--border))",
            "--tw-prose-quotes": "rgb(var(--foreground))",
            "--tw-prose-quote-borders": "rgb(var(--border-strong))",
            "--tw-prose-captions": "rgb(var(--muted-foreground))",
            "--tw-prose-code": "rgb(var(--foreground))",
            "--tw-prose-th-borders": "rgb(var(--border-strong))",
            "--tw-prose-td-borders": "rgb(var(--border))",
            maxWidth: "none",
            a: {
              fontWeight: "500",
              textDecorationColor: "rgb(var(--accent) / 0.4)",
              textDecorationThickness: "1px",
              textUnderlineOffset: "3px",
            },
            "a:hover": { textDecorationColor: "rgb(var(--accent))" },
            "h1, h2, h3, h4": { letterSpacing: "-0.025em", fontWeight: "600" },
            "code::before": { content: '""' },
            "code::after": { content: '""' },
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
