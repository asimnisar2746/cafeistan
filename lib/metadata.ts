// lib/metadata.ts
import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cafeistan.com";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Cafeistan — Pure Taste, Perfect Moments",
    template: "%s | Cafeistan",
  },
  description:
    "Buy premium Pakistani tea online. Cafeistan offers hand-picked, mountain-grown tea in 250g, 500g, and 1kg packs. Order now for fast doorstep delivery.",
  keywords: [
    "Pakistani tea",
    "premium tea",
    "buy tea online Pakistan",
    "Cafeistan",
    "mountain tea",
    "desi chai",
    "loose leaf tea",
    "tea online",
  ],
  authors: [{ name: "Cafeistan", url: BASE_URL }],
  creator: "Cafeistan",
  publisher: "Cafeistan",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: BASE_URL,
    siteName: "Cafeistan",
    title: "Cafeistan — Pure Taste, Perfect Moments",
    description:
      "Premium Pakistani tea in 250g, 500g & 1kg packs. Mountain-grown, hand-picked, and delivered to your door.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Cafeistan Premium Tea",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cafeistan — Pure Taste, Perfect Moments",
    description: "Premium Pakistani tea delivered to your door.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  alternates: { canonical: BASE_URL },
};

/** JSON-LD structured data for the homepage */
export const homepageJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Cafeistan",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  description:
    "Premium Pakistani tea — hand-picked, mountain-grown, delivered to your door.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: ["English", "Urdu"],
  },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "PKR",
    lowPrice: "650",
    highPrice: "2200",
    offerCount: "3",
  },
};
