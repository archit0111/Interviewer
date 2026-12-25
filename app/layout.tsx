import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "OratoAI",
  description: "Interview Prepration Platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en" suppressHydrationWarning
    >
      <body>
        <Script id="orato-theme-init" strategy="beforeInteractive">
          {`
            (function () {
              try {
                var saved = localStorage.getItem("orato_theme") || "system";
                var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                var isDark = saved === "dark" || (saved === "system" && prefersDark);
                var root = document.documentElement;
                root.classList.toggle("dark", isDark);
                root.style.colorScheme = isDark ? "dark" : "light";
              } catch (_) {}
            })();
          `}
        </Script>
        {children}</body>
    </html>
  );
}

