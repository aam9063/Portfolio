import defaultTheme from "tailwindcss/defaultTheme"

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        "sans": ["Anek Latin", ...defaultTheme.fontFamily.sans],
        "mono": ["JetBrains Mono", ...defaultTheme.fontFamily.mono],
      },
      colors: {
        // The site has a single ink: anything asking for black gets it.
        black: "rgb(27 37 144 / <alpha-value>)",
        bg: "rgb(var(--bg) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--text-muted) / <alpha-value>)",
        faint: "rgb(var(--text-faint) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          strong: "rgb(var(--accent-strong) / <alpha-value>)",
          deep: "rgb(var(--accent-deep) / <alpha-value>)",
        },
      },
      maxWidth: {
        content: "72.5rem",
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "full",
            "--tw-prose-body": "#303b9e",
            "--tw-prose-headings": "#1b2590",
            "--tw-prose-lead": "#303b9e",
            "--tw-prose-links": "#1b2590",
            "--tw-prose-bold": "#1b2590",
            "--tw-prose-counters": "#303b9e",
            "--tw-prose-bullets": "#1b2590",
            "--tw-prose-hr": "#a9d3ff",
            "--tw-prose-quotes": "#1b2590",
            "--tw-prose-quote-borders": "#ffb3c7",
            "--tw-prose-captions": "#303b9e",
            "--tw-prose-code": "#1b2590",
            "--tw-prose-th-borders": "#1b2590",
            "--tw-prose-td-borders": "#a9d3ff",
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
}
