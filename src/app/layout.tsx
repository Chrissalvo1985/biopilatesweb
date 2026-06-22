import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Metadata } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BioPilates | Kinesiología y Pilates Reformer en La Reina",
    template: "%s | BioPilates",
  },
  description:
    "Centro de Pilates Reformer en La Reina, Santiago. Clases supervisadas por kinesiólogos, grupos reducidos y enfoque terapéutico. Agenda tu evaluación.",
  keywords: [
    "pilates",
    "reformer",
    "kinesiología",
    "la reina",
    "santiago",
    "biopilates",
    "rehabilitación",
  ],
  openGraph: {
    title: "BioPilates | Kinesiología y Pilates",
    description:
      "Pilates Reformer con supervisión kinesiológica en un ambiente sereno. La Reina, Santiago.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${sourceSans.variable} min-h-full bg-white font-sans text-bio-charcoal antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
