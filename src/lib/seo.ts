import type { Metadata } from "next";
import { company } from "./company";

const siteName = company.name;
const defaultDescription =
  "IHVI LLC provides professional flatbed freight transportation focused on safety, reliability, and dependable service.";

export function createMetadata({
  title,
  description = defaultDescription,
  path = "/",
}: {
  title: string;
  description?: string;
  path?: string;
}): Metadata {
  const url = `${company.siteUrl}${path === "/" ? "" : path}`;
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    verification: { google: "KJ8mXjoexJEYMtbd-hZ9_vbLNgLV-8RuVwVOGFR0DG4" },
    metadataBase: new URL(company.siteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/images/cargo-steel-pipes-burgundy-truck.jpg",
          width: 2048,
          height: 1536,
          alt: "IHVI LLC flatbed freight transportation",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/images/cargo-steel-pipes-burgundy-truck.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    legalName: company.legalName,
    url: company.siteUrl,
    telephone: company.phone,
    email: company.email,
    foundingDate: String(company.founded),
    description: defaultDescription,
    image: `${company.siteUrl}/images/fleet-burgundy-freightliner-bobtail.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.zip,
      addressCountry: company.address.country,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    identifier: {
      "@type": "PropertyValue",
      name: "USDOT",
      value: company.usdot,
    },
    additionalType: "https://schema.org/TruckTransportation",
  };
}
verification: { google: verification: { google: 
