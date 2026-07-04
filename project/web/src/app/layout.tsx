import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MHC Trust",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{__html:`
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#633683", "on-primary": "#fff",
        "primary-container": "#daa6fc", "on-primary-container": "#2f004d",
        secondary: "#8c3c9f", tertiary: "#be5436",
        background: "#fff7fa", "on-background": "#231823",
        surface: "#fff7fa", "on-surface": "#231823",
        "surface-variant": "#f0dded", "on-surface-variant": "#4c444f",
        outline: "#7d7480", "outline-variant": "#cec3d0",
        "surface-container-lowest": "#fff", "surface-container-low": "#ffeffb",
        "surface-container": "#fce8f9", "surface-container-high": "#f6e2f3",
        "surface-container-highest": "#f0dded",
        "error-container": "#ffdad6", error: "#ba1a1a",
        "primary-fixed": "#f3daff", "primary-fixed-dim": "#e2b5ff",
        "secondary-fixed": "#fdd6ff", "secondary-fixed-dim": "#f4aeff",
        "tertiary-fixed": "#ffdbd1", "tertiary-fixed-dim": "#ffb5a0",
        "on-primary-fixed": "#2f004d", "on-secondary-fixed": "#340042",
        "on-tertiary-fixed": "#3b0900",
        "inverse-surface": "#392c39", "inverse-on-surface": "#ffebfc",
        "inverse-primary": "#e2b5ff",
      },
      borderRadius: { DEFAULT: "0.125rem", lg: "0.25rem", xl: "0.5rem", full: "0.75rem" },
      spacing: {
        xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px", xxl: "64px",
        "margin-mobile": "16px", "margin-desktop": "80px",
        gutter: "24px", "container-max": "1280px", "section-gap": "160px",
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        "body-md": ["Manrope"], "body-lg": ["Manrope"],
        "headline-xl": ["Manrope"], "headline-lg": ["Manrope"], "headline-lg-mobile": ["Manrope"],
        "headline-md": ["Manrope"], "headline-sm": ["Manrope"],
        "label-sm": ["Manrope"], "label-md": ["Manrope"], "label-caps": ["Manrope"],
        "display-lg": ["Manrope"], "display-lg-mobile": ["Manrope"],
      },
      fontSize: {
        "headline-xl": ["40px", { lineHeight: "48px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "700" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "headline-sm": ["24px", { lineHeight: "1.4", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.04em", fontWeight: "500" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "600" }],
        "label-caps": ["12px", { lineHeight: "1.0", letterSpacing: "0.1em", fontWeight: "700" }],
        "display-lg": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-lg-mobile": ["36px", { lineHeight: "1.2", fontWeight: "700" }],
      },
    }
  }
}
        `}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
