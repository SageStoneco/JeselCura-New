import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Fraunces, IBM_Plex_Mono, Instrument_Serif, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCTABar } from "@/components/MobileCTABar";
import { BookingDialog } from "@/components/BookingDialog";
import { pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

/* Self-hosted at build time by next/font, so there is no render-blocking
   request to fonts.googleapis.com and no third-party font host on the
   critical path. Weights are limited to the ones the design actually uses. */
/* Variable build: one file covers 600/700/800/900 plus the optical-size axis
   the display face is drawn on. */
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
  variable: "--font-fraunces",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
});

/* Podcast sub-brand faces ("Moonlit Tide"). Used only inside `.pod` areas,
   so they are not preloaded and never compete with the consulting site's
   critical fonts. */
const podDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  preload: false,
  variable: "--font-pod-display",
});

const podSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["italic"],
  preload: false,
  variable: "--font-pod-serif",
});

export const metadata: Metadata = createMetadata(pageMetadata.home);

export const viewport: Viewport = {
  themeColor: "#1f1033",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} ${podDisplay.variable} ${podSerif.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WCGM8PM2EQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WCGM8PM2EQ');
          `}
        </Script>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div aria-hidden className="h-20 lg:hidden" />
        <MobileCTABar />
        <BookingDialog />
        <Analytics />
      </body>
    </html>
  );
}
