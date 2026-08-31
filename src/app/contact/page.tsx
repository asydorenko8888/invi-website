import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { company } from "@/lib/company";
import { images } from "@/lib/images";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact & Request a Quote",
  description:
    "Contact IHVI LLC for flatbed freight quotes. Call +1 (786) 299-7727 or email ihvillc@gmail.com.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Contact"
        title={
          <>
            Request a
            <br />
            Quote.
          </>
        }
        description="Tell us about your shipment — pickup, delivery, and freight details — and we will follow up."
        image={images.fleetBobtail}
      />

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-section__grid">
            <div className="contact-info">
              <p className="contact-info__label">Company Information</p>
              <h2 className="contact-info__name">{company.name}</h2>
              <address className="contact-info__details">
                <p>
                  {company.address.street}
                  <br />
                  {company.address.city}, {company.address.state}{" "}
                  {company.address.zip}
                </p>
                <p>
                  <a href={company.phoneHref}>{company.phone}</a>
                </p>
                <p>
                  <a href={company.emailHref}>{company.email}</a>
                </p>
                <p className="contact-info__usdot">USDOT #{company.usdot}</p>
              </address>
            </div>

            <div className="contact-form-panel">
              <h2 className="contact-form-panel__heading">Quote Request</h2>
              <p className="contact-form-panel__subtext">
                Tell us about your shipment and we&apos;ll get back to you.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
