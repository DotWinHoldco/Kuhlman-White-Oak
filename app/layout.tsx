import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel, Hanken_Grotesk, Pinyon_Script } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});
const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "White Oak Pet Memorials · A gentle goodbye for your pet",
    template: "%s · White Oak Pet Memorials",
  },
  description:
    "A gentle place for goodbyes. Tender, dignified pet cremation and memorial care, with a portal that walks you through every step.",
  openGraph: {
    title: "White Oak Pet Memorials",
    description: "A gentle place for goodbyes.",
    images: ["/Logos/og-image.png"],
    type: "website",
  },
  icons: { icon: "/Logos/oak-mark-charcoal.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${hanken.variable} ${pinyon.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
