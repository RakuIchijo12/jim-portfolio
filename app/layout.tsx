import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/app/providers";
import { siteUrl } from "@/app/lib/data";

/* Three faces, all served from the app itself (no third-party request at
   runtime, and builds never depend on reaching a font CDN):
   - Archivo (SIL OFL), variable in weight and width: squeezed to 62% and set
     at 900 it is the game-title lettering; at 100% it is the text face.
   - Yellowtail (Apache 2.0), the neon-sign script.
   - Geist Mono (SIL OFL), for HUD read-outs and small data labels. */
const sans = localFont({
  src: "./fonts/archivo-latin-variable.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const script = localFont({
  src: "./fonts/yellowtail-latin.woff2",
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/geist-mono-latin-variable.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
});

const shareTitle = "Jimuel Dave Rodado | Software Engineer";
const shareDescription =
  "Enterprise software for healthcare and operations teams: hospital management systems, ERP platforms, and mission-critical applications.";

/* The card a link shows when it is shared: the title screen, made from the
   site's own parts by scripts/og-images.mjs. */
const shareImage = {
  url: "/og/home.jpg",
  width: 1200,
  height: 630,
  alt: "Jimuel Dave Rodado, Software Engineer and Computer Engineer in Davao City, on the title screen of his portfolio",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: shareTitle,
  description:
    "Portfolio of Jimuel Dave Rodado, Software Engineer with a Computer Engineering background, building healthcare, ERP and operational systems with Laravel, FilamentPHP, React, Next.js and TypeScript.",
  applicationName: "Jimuel Dave Rodado",
  authors: [{ name: "Jimuel Dave Rodado", url: siteUrl }],
  creator: "Jimuel Dave Rodado",
  // No `icons` override: app/icon.svg and app/apple-icon.png are picked up by
  // the file convention, which emits type/sizes and a content hash for cache busting.
  keywords: [
    "Jimuel Dave Rodado",
    "Software Engineer",
    "Computer Engineer",
    "Full-Stack Developer",
    "Laravel Developer",
    "FilamentPHP",
    "React Developer",
    "Next.js Developer",
    "Healthcare Systems",
    "Enterprise Software",
    "Davao Philippines",
  ],
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    url: "/",
    type: "website",
    locale: "en_PH",
    siteName: "Jimuel Dave Rodado",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
};

/* Paints the browser chrome to match whichever sky is showing. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF4E8" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0619" },
  ],
};

/* Runs before first paint: marks that scripts run (entrance animations may
   start hidden), restores the theme, skips the loading screen when it
   already played this session or the visitor prefers reduced motion, and
   keeps the HUD off for a visitor who turned it off. */
const bootScript = [
  "(function(){var d=document.documentElement;d.classList.add('js');",
  "try{var t=localStorage.getItem('theme');if(t==='light')d.classList.remove('dark');else d.classList.add('dark');}catch(e){}",
  "try{if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('intro-seen');}catch(e){d.classList.add('intro-seen');}",
  "try{if(localStorage.getItem('hud')==='off')d.classList.add('hud-off');}catch(e){}",
  "})();",
].join("");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${script.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript dangerouslySetInnerHTML={{ __html: "<style>.load{display:none!important}</style>" }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
