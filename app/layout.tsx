import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-inter" });
const tight = localFont({ src: "./fonts/inter-tight-latin-wght-normal.woff2", weight: "100 900", variable: "--font-tight" });

const description =
  "Senior UX/UI and product designer. Websites, mobile apps and dashboards, designed around the people who use them and built faster with Claude AI. See 12 projects and live prototypes.";

export const metadata: Metadata = {
  title: "Mondher Hentati, Senior UX/UI & Product Designer",
  description,
  // Shared links need the full address of the preview image.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mondher-portfolio.wasmer.app"),
  openGraph: { title: "Mondher Hentati, Senior UX/UI & Product Designer", description, type: "website", images: [`/og.jpg?v=${process.env.NEXT_PUBLIC_ART_VERSION}`] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f4f1ea", width: "device-width", initialScale: 1, minimumScale: 1 };

/**
 * The host lets browsers keep the page for a day. Load a fresh page, at most once a minute, when a kept page is
 * older than the one on the server or asks for files that are gone.
 */
const recover = `(function(){function fresh(){try{var n=Date.now();if(n-(+sessionStorage.getItem("fresh")||0)<6e4)return;
sessionStorage.setItem("fresh",n);location.reload()}catch(_){}}
addEventListener("error",function(e){var t=e.target;if(t&&/^(SCRIPT|LINK)$/.test(t.tagName))fresh()},true);
fetch(location.pathname,{method:"HEAD",cache:"no-store"}).then(function(r){var m=Date.parse(r.headers.get("last-modified"));
if(r.ok&&m-Date.parse(document.lastModified)>1500)fresh()}).catch(function(){})})()`;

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
