import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Serif, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCTABar } from "@/components/MobileCTABar";
import { BookingDialog } from "@/components/BookingDialog";
import { MotionObserver } from "@/components/MotionObserver";
import { pageMetadata } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

/* Self-hosted at build time by next/font, so there is no render-blocking
   request to fonts.googleapis.com and no third-party font host on the
   critical path. Bricolage is the variable build: one file covers every weight
   plus the width axis the condensed headlines use. */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-display",
});

const serifAccent = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["italic"],
  variable: "--font-serif-accent",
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

export const metadata: Metadata = createMetadata(pageMetadata.home);

export const viewport: Viewport = {
  themeColor: "#0f2c4c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${serifAccent.variable} ${inter.variable} ${plexMono.variable}`}>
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
        <MotionObserver />
        <Analytics />
      </body>
    </html>
  );
}
