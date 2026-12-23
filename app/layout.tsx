import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-inter" });
const tight = localFont({ src: "./fonts/inter-tight-latin-wght-normal.woff2", weight: "100 900", variable: "--font-tight" });

const description =
  "Senior UX/UI and product designer. Websites, mobile apps and dashboards, designed around the people who use them and built faster with Claude AI. See 13 projects and live prototypes.";

export const metadata: Metadata = {
  title: "Mondher Hentati, Senior UX/UI & Product Designer",
  description,
  // Set NEXT_PUBLIC_SITE_URL at build time so shared links show the preview image.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: { title: "Mondher Hentati, Senior UX/UI & Product Designer", description, type: "website", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f4f1ea", width: "device-width", initialScale: 1, minimumScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${tight.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{"[data-m]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
