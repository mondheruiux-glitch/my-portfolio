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
  // Shared links need the full address of the preview image.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mondher-portfolio.wasmer.app"),
  openGraph: { title: "Mondher Hentati, Senior UX/UI & Product Designer", description, type: "website", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f4f1ea", width: "device-width", initialScale: 1, minimumScale: 1 };

/**
 * The host lets browsers keep the page for a day. After an update, a kept page asks for files that are gone
 * and stays blank, so load a fresh page, at most once a minute.
 */
const recover = `addEventListener("error",function(e){var t=e.target;if(!t||!/^(SCRIPT|LINK)$/.test(t.tagName))return;
try{var n=Date.now();if(n-(+sessionStorage.getItem("fresh")||0)<6e4)return;sessionStorage.setItem("fresh",n);location.reload()}catch(_){}},true)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${tight.variable}`} data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: recover }} />
      </head>
      <body>
        <noscript>
          <style>{"[data-m]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
