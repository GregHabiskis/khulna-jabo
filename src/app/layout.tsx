import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const title = site.name + " — Motorbike taxi rides in Khulna";
const description = site.description;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  applicationName: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    locale: "en_BD",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description,
  url: site.url,
  telephone: site.phone.tel,
  priceRange:
    site.fares.currency +
    site.fares.minimum +
    "–" +
    site.fares.currency +
    (site.fares.base + site.fares.perKm * 10),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: "Khulna Division",
    addressCountry: "BD",
  },
  areaServed: site.serviceAreas.map((area) => ({
    "@type": "Place",
    name: area,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}