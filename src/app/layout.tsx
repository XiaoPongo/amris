import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amri's — Every Thread Has A Story",
  description:
    "Amri's is the creative identity of Amritha — a personal luxury house celebrating handpicked heirloom textiles, transformed into one-of-a-kind creations. Discover the Houses of Drupati Vasthra and Crochet.",
  keywords: [
    "Amri's",
    "Drupati Vasthra",
    "Amritha",
    "luxury sarees",
    "Kanchipuram silk",
    "Banarasi",
    "Chikankari",
    "handcrafted sarees",
    "Indian textiles",
    "custom sarees",
    "slow luxury",
    "atelier",
  ],
  authors: [{ name: "Amri's — House of Amritha" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Amri's — Every Thread Has A Story",
    description:
      "Handpicked heirloom textiles transformed into one-of-a-kind creations, crafted exclusively for you.",
    siteName: "Amri's",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amri's — Every Thread Has A Story",
    description:
      "Handpicked heirloom textiles transformed into one-of-a-kind creations, crafted exclusively for you.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cormorant.variable} ${playfair.variable} antialiased silk-texture film-grain`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
