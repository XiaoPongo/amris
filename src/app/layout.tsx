import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { BRAND } from "@/lib/brand";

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

const SITE_URL = "https://amris.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Amri's — Every Thread Has A Story",
    template: "%s · Amri's",
  },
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
    "Pochampally",
    "Kasavu",
    "handcrafted sarees",
    "Indian textiles",
    "custom sarees",
    "slow luxury",
    "atelier",
    "bespoke sarees",
  ],
  authors: [{ name: "Amri's — House of Amritha" }],
  creator: BRAND.founderName,
  publisher: "Amri's",
  applicationName: "Amri's",
  category: "Luxury Fashion",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  manifest: undefined,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Amri's",
    title: "Amri's — Every Thread Has A Story",
    description:
      "Handpicked heirloom textiles transformed into one-of-a-kind creations, crafted exclusively for you. The personal luxury house of Amritha.",
    images: [
      {
        url: "/images/hero-silk.jpg",
        width: 1344,
        height: 768,
        alt: "Draped emerald silk with antique gold zari embroidery — Amri's",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amri's — Every Thread Has A Story",
    description:
      "Handpicked heirloom textiles transformed into one-of-a-kind creations, crafted exclusively for you.",
    images: ["/images/hero-silk.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
  other: {
    "theme-color": "#0f2e22",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0f2e22" },
    { media: "(prefers-color-scheme: dark)", color: "#0f2e22" },
  ],
  colorScheme: "dark",
};

// JSON-LD structured data for rich search results
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Amri's",
  alternateName: "House of Amritha",
  description:
    "Amri's is the creative identity of Amritha — a personal luxury house celebrating handpicked heirloom textiles, transformed into one-of-a-kind creations.",
  founder: {
    "@type": "Person",
    name: BRAND.founderName,
  },
  email: BRAND.email,
  telephone: `+91${BRAND.phone}`,
  url: SITE_URL,
  logo: `${SITE_URL}/logo-amris.svg`,
  sameAs: [BRAND.instagram],
  department: [
    {
      "@type": "Organization",
      name: "Drupati Vasthra",
      description:
        "One-of-a-kind handcrafted customized sarees — each a singular heirloom, woven for one owner alone.",
    },
    {
      "@type": "Organization",
      name: "House of Crochet",
      description:
        "Contemporary handcrafted crochet wear. Coming soon.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${cormorant.variable} ${playfair.variable} antialiased silk-texture film-grain`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
