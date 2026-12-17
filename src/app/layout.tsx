import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { site } from "@/lib/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: {
    default: site.fullTitle,
    template: "%s | Dr. Pritesh Junagade, Nashik",
  },
  description:
    "Dr. Pritesh Junagade is a UK-trained haematologist, haemato-oncologist and bone marrow transplant specialist in Nashik, offering specialised care for blood disorders, blood cancers and bone marrow conditions.",
  keywords: [
    "Dr. Pritesh Junagade",
    "haematologist Nashik",
    "haemato-oncologist Nashik",
    "bone marrow transplant Nashik",
    "blood cancer treatment Nashik",
    "thalassaemia treatment",
    "blood disorders specialist",
    "Lotus Hospital Nashik",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: site.fullTitle,
    description: site.brandLine,
    images: [{ url: "/images/consultation.jpg", width: 1600, height: 900, alt: "Dr. Pritesh Junagade consulting a patient" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.fullTitle,
    description: site.brandLine,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#C22D2D",
};

const physicianSchema = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "Dr. Pritesh Junagade",
  medicalSpecialty: ["Hematology", "MedicalOncology"],
  description: site.brandLine,
  telephone: site.phone,
  email: site.email,
  url: `https://${site.domain}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Hospital",
    name: site.address.hospital,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
