import type { Metadata } from "next";
import { defaultMetadata } from "@/lib/metadata";
import ClientShell from "@/app/components/ClientShell";
import HeroSection from "@/app/sections/HeroSection";
import FeaturesStrip from "@/app/sections/FeaturesStrip";
import ProductsSection from "@/app/sections/ProductsSection";
import QuoteBand from "@/app/sections/QuoteBand";
import ContactSection from "@/app/sections/ContactSection";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata: Metadata = defaultMetadata;

export default function HomePage() {
  return (
    <ClientShell>
      <HeroSection />
      <FeaturesStrip />
      <div className="h-154 w-fit mx-auto mt-5">
        <Image
          src="/cafeistan-ad.webp"
          alt="Cafeistan Ad"
          width={200}
          height={200}
          className="w-full h-full object-fit"
        />
      </div>
      <ProductsSection />
      <QuoteBand />
      <ContactSection />
      <Footer />
    </ClientShell>
  );
}
