import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/contexts/I18nContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Clock | Turismo e Eventos",
  description:
    "A The Clock é a sincronia perfeita para sua viagem ou evento. Somos especialistas em turismo corporativo, eventos e gestão de destinos.",
  keywords: [
    "turismo",
    "eventos",
    "viagem corporativa",
    "DMC",
    "destination management",
    "The Clock",
  ],
  authors: [{ name: "The Clock" }],
  openGraph: {
    title: "The Clock | Turismo e Eventos",
    description:
      "A The Clock é a sincronia perfeita para sua viagem ou evento.",
    url: "https://theclock.com.br",
    siteName: "The Clock",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={montserrat.variable} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
