import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { company } from "@/lib/company";
import { images } from "@/lib/images";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About IHVI LLC",
  description:
    "IHVI LLC is a Florida-based flatbed transportation company founded in 2023, built on safety, professionalism, and customer service.",
  path: "/about",
});

const principles = [
  {
    number: "01",
    title: "Safety",
    copy: "Responsible transportation practices and careful load securement on every move.",
  },
  {
    number: "02",
    title: "Reliability",
    copy: "Clear commitments, consistent communication, and dependable delivery.",
  },
  {
    number: "03",
    title: "Responsibility",
    copy: "Accountability to customers and disciplined day-to-day operations.",
  },
  {
    number: "04",
    title: "Customer Relationships",
    copy: "Direct contact and practical service — not layers of process.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="About IHVI LLC"
        title={
          <>
            Built from the
            <br />
            Ground Up.
          </>
        }
        description={`Founded in ${company.founded} with a clear goal: build a dependable transportation company based on safety, professionalism, and customer service.`}
        image={images.intro}
        trustLine={`USDOT #${company.usdot}`}
      />

      {/* 1 — Story + Mission + Vision */}
      <section className="about-story">
        <div className="about-container">
          <div className="about-story__grid">
            <div className="about-story__left">
              <h2 className="about-heading">A Disciplined Start.</h2>
              <div className="about-story__copy">
                <p>
                  IHVI LLC was founded in {company.founded} with the goal of
                  building a dependable transportation company based on safety,
                  professionalism, and customer service.
                </p>
                <p>
                  The company has progressed from its foundational stage into
                  active freight operations. Today it operates its first
                  semi-truck with a flatbed trailer and is building toward the
                  next stage of fleet expansion.
                </p>
                <p>
                  Growth is intentional. Every decision is guided by
                  responsibility to customers, careful operating standards, and a
                  long-term vision for a trusted multi-truck transportation
                  company.
                </p>
              </div>
            </div>

            <div className="about-story__right">
              <article>
                <p className="eyebrow">Mission</p>
                <p className="about-story__mv">
                  To provide safe, reliable, and professional transportation
                  while building long-term relationships with customers through
                  communication, accountability, and consistent service.
                </p>
              </article>

              <div className="about-story__divider" aria-hidden />

              <article>
                <p className="eyebrow">Vision</p>
                <p className="about-story__mv">
                  To grow IHVI LLC into a trusted multi-truck transportation
                  company while preserving the personal attention and operating
                  standards established from the beginning.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — What Guides the Work */}
      <section className="about-guides">
        <div className="about-container about-guides__inner">
          <div className="about-guides__intro">
            <h2 className="about-heading">What Guides the Work</h2>
            <p className="about-guides__subtitle">
              The operating principles behind every shipment.
            </p>
          </div>

          <div className="about-guides__grid">
            {principles.map((item) => (
              <article key={item.title} className="about-guides__item">
                <span className="about-guides__number" aria-hidden>
                  {item.number}
                </span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compact CTA */}
      <section className="about-cta">
        <div className="about-container">
          <div className="about-cta__grid">
            <div className="about-cta__text">
              <p className="about-cta__label">Let&apos;s Work Together</p>
              <h2>Need dependable flatbed transportation?</h2>
              <p className="about-cta__support">
                Tell us about your shipment and we&apos;ll get back to you with
                the next steps.
              </p>
            </div>
            <div className="about-cta__actions">
              <Link href="/contact" className="btn btn-primary">
                Request a Quote
              </Link>
              <Link href="/contact" className="about-cta__link">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
