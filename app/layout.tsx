import "./globals.css";

import type { Metadata } from "next";
import { Epilogue } from "next/font/google";

import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

import { Analytics } from "./_components/analytics";
import { SiteHeader } from "./_components/site-header";

const epilogue = Epilogue({ subsets: ["latin"], variable: "--font-epilogue" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={epilogue.variable}>
      <body className="mx-auto flex min-h-dvh max-w-[86rem] flex-col bg-slate-50 px-5 font-sans text-ink">
        <SiteHeader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
