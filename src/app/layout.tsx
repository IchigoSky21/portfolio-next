import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/profile";
import "./globals.css";

// Self-hosted variable fonts (one file per family covers every weight)
const fredoka = localFont({ src: "./fonts/fredoka.woff2", variable: "--font-fredoka", weight: "300 700", display: "swap" });
const figtree = localFont({ src: "./fonts/figtree.woff2", variable: "--font-figtree", weight: "300 900", display: "swap" });
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
  preload: false,
});

const description =
  "Portfolio of IchigoSky21 (Emmanuel), a Software Engineering student building web apps and machine learning projects.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "IchigoSky21 — Portfolio",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "IchigoSky21",
    title: "IchigoSky21 — Portfolio",
    description,
    url: "/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "IchigoSky21 portfolio: building software piece by piece, next to a grid of colorful bricks",
      },
    ],
  },
  twitter: { card: "summary_large_image", title: "IchigoSky21 — Portfolio", description, images: ["/og-image.png"] },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f6fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1424" },
  ],
};

// Applies the saved theme before the first paint, so there is no light/dark flash
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: "Software Engineering Student",
  url: site.url,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Binus University" },
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${figtree.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Without JavaScript nothing can animate in, so show everything */}
        <noscript>
          <style>{`.wi,.project,.timeline-item{transform:none!important;opacity:1!important}.plate{clip-path:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
