import type { Metadata } from "next";
import Image from "next/image";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { images } from "@/lib/images";
import { services } from "@/lib/services";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Flatbed Freight Services",
  description:
    "IHVI LLC provides flatbed transportation for building materials, steel and pipe, equipment, and general open-deck freight.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Services"
        title={
          <>
            Flatbed Freight,
            <br />
            Done Right.
          </>
        }
        description="Open-deck transportation focused on safety, securement, and dependable service."
        image={images.services.flatbed}
        primaryCta={{ href: "/contact", label: "Request a Quote" }}
      />

      <section className="services-intro">
        <div className="services-container">
          <h2 className="services-heading">What We Haul</h2>
          <p className="services-intro__copy">
            IHVI LLC provides professional flatbed and open-deck transportation
            for building materials, steel, equipment, and other freight suited to
            flatbed service.
          </p>
        </div>
      </section>

      <section className="services-grid-section" aria-label="Services">
        <div className="services-container">
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.id} id={service.id} className="services-card">
                <div className="services-card__media">
                  {service.image ? (
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      sizes="(max-width: 899px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="services-card__body">
                  <span className="services-card__number" aria-hidden>
                    {service.number}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title={
          <>
            Ready to Discuss
            <br />
            Your Shipment?
          </>
        }
      />
    </>
  );
}
