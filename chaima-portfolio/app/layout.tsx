import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chaima-ghouili-portfolio.vercel.app"),
  title: "Chaima Ghouili | Ingénieure en Systèmes Embarqués & IoT",
  description:
    "Portfolio professionnel de Chaima Ghouili, ingénieure en systèmes embarqués et IoT. Projets en intelligence artificielle embarquée, robotique, systèmes connectés et développement temps réel.",
  keywords: [
    "Chaima Ghouili",
    "Systèmes embarqués",
    "IoT",
    "Ingénieure embarquée",
    "IA embarquée",
    "STM32",
    "ESP32",
    "Raspberry Pi",
    "Portfolio",
    "Robotique",
  ],
  authors: [{ name: "Chaima Ghouili" }],
  openGraph: {
    title: "Chaima Ghouili | Ingénieure en Systèmes Embarqués & IoT",
    description:
      "Découvrez les projets, compétences et expériences de Chaima Ghouili en systèmes embarqués, IoT et intelligence artificielle embarquée.",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630, alt: "Portfolio de Chaima Ghouili" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chaima Ghouili | Portfolio",
    description:
      "Portfolio professionnel en systèmes embarqués, IoT et intelligence artificielle embarquée.",
    images: ["/images/og-cover.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${manrope.variable} ${playfair.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#F6F4FA] text-[#262235] antialiased">
        {children}
      </body>
    </html>
  );
}
