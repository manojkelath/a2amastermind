import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F8F4EC",
        ink: "#1C1B17",
        rust: "#B4502A",
        olive: "#5F6B4E",
        line: "#E6DFCF",
        muted: "#7A7566",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "42rem",
        content: "72rem",
      },
      typography: () => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": "#332F27",
            "--tw-prose-headings": "#1C1B17",
            "--tw-prose-links": "#B4502A",
            "--tw-prose-bold": "#1C1B17",
            "--tw-prose-quotes": "#5F6B4E",
            "--tw-prose-quote-borders": "#B4502A",
            "--tw-prose-code": "#1C1B17",
            "--tw-prose-pre-bg": "#1C1B17",
            maxWidth: "none",
            fontSize: "1.1875rem",
            lineHeight: "1.85",
            a: {
              textUnderlineOffset: "3px",
              fontWeight: "500",
              transition: "opacity 0.15s ease",
            },
            "a:hover": {
              opacity: "0.75",
            },
            blockquote: {
              fontStyle: "italic",
              fontWeight: "400",
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
};

export default config;
