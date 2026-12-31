import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme-provider";
import { Navbar } from "./components/navbar";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-plex-sans",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-plex-mono",
});

const siteUrl = "https://isakfarah.xyz";
const siteName = "Unoptimized";
const description =
  "Notes on backend systems, infrastructure, and endurance — by Isak Farah.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Isak Farah`,
    template: `%s | ${siteName}`,
  },
  description,
  authors: [{ name: "Isak Farah", url: siteUrl }],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: `${siteName} — Isak Farah`,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Isak Farah`,
    description,
  },
};

const currentYear = new Date().getFullYear();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="shell">
            <a href="#main" className="skip-link">
              Skip to content
            </a>
            <Navbar />
            <main id="main">{children}</main>
            <footer className="site-footer">
              <span>© {currentYear} Isak Farah</span>
              <div className="footer-end">
                <a
                  href="https://github.com/kianfarah"
                  data-umami-event="GitHub link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://www.strava.com/athletes/142589576"
                  data-umami-event="Strava link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Strava
                </a>
                <a href="/feed.xml">RSS</a>
              </div>
            </footer>
          </div>
        </ThemeProvider>
        {/* Cookie-free visitor stats. Only counts the live domain, and ignores
            jumps to headings within a page. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="eeaae0eb-5827-44af-aeaf-a2dbf7c3dce5"
          data-domains="isakfarah.xyz"
          data-exclude-hash="true"
        />
      </body>
    </html>
  );
}
