import "./globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WhatsJob | Vagas de TI",
  description: "Vagas de TI direto no seu WhatsApp.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
