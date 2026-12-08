import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Inter } from "next/font/google";
import { hero, site } from "@/data/content";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  // Without a URL, Vercel's deployment URL is used to build absolute share-image links.
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: site.name,
  description: hero.line,
  openGraph: {
    title: site.name,
    description: hero.line,
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: hero.line,
  },
};

// Matches the top bar: sage on phones (--color-sage), so a phone's browser bar runs straight into
// it, and cream from md up (--color-cream). The widths are Tailwind's md breakpoint.
export const viewport: Viewport = {
  themeColor: [
    { media: "(width < 48rem)", color: "#e7eddb" },
    { media: "(width >= 48rem)", color: "#fbf4e6" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior keeps in-page anchors smooth but lets route changes (in /v2) jump to the top.
    <html lang="en" data-scroll-behavior="smooth" className={`${fraunces.variable} ${inter.variable} ${caveat.variable}`}>
      <head>
        {/* The Google tag for the site's Tag Manager container, exactly as GTM's "Install manually"
            gives it: at the top of <head>, once per page. Every route renders through this layout. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-T4W8Q624" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
