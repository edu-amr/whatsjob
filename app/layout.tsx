import "./globals.css";

import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";

import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

import { Analytics } from "./_components/analytics";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-face" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${display.variable} motion-safe:scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-dvh flex-col font-sans">
        <SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
