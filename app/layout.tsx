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
import { MetricoolPixel } from "@/components/MetricoolPixel";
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

const GA_ID = "G-WCGM8PM2EQ";
/* Set NEXT_PUBLIC_LINKEDIN_PARTNER_ID in Vercel to turn on the LinkedIn Insight
   Tag. next.config.ts opens the CSP for LinkedIn only when it is set. */
const LINKEDIN_PARTNER_ID = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID?.replace(/\D/g, "");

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
        {/* lazyOnload: analytics waits until the page is idle, which took ~750 ms of
            third-party work off the mobile main thread during load. gtag is defined
            up front so events fired before the library arrives are queued, not lost. */}
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
        {LINKEDIN_PARTNER_ID ? (
          <Script id="linkedin-insight" strategy="lazyOnload">
            {`
              window._linkedin_partner_id = "${LINKEDIN_PARTNER_ID}";
              window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
              window._linkedin_data_partner_ids.push(window._linkedin_partner_id);
              (function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}
              var s=document.getElementsByTagName("script")[0];var b=document.createElement("script");
              b.type="text/javascript";b.async=true;b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";
              s.parentNode.insertBefore(b,s);})(window.lintrk);
            `}
          </Script>
        ) : null}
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
        <MetricoolPixel />
      </body>
    </html>
  );
}
