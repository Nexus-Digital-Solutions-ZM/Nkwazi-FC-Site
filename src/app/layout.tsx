import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Kanit } from "next/font/google";

import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { TabBar } from "@/components/site-nav";
import { CLUB, SITE_URL } from "@/content/club";

import "./globals.css";

const kanit = Kanit({ variable: "--font-kanit", subsets: ["latin"], weight: "800", style: "italic" });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

const description = `The home of ${CLUB.name}, the High Flying side from Lusaka: next match, results, league table, news and the squad.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${CLUB.name}, Lusaka`, template: `%s | Nkwazi FC` },
  description,
  openGraph: { siteName: CLUB.name, locale: "en_ZM", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a2a9c", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${kanit.variable} ${hanken.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#content" className="sr-only z-50 bg-white px-4 py-3 font-bold text-royal focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <TabBar />
      </body>
    </html>
  );
}
