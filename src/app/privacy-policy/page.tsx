import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/company";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${company.name}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-bg pt-32 pb-20">
      <div className="container-site max-w-3xl">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="text-4xl font-semibold tracking-tight text-text">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-muted">Last updated: August 30, 2026</p>

        <div className="prose-legal mt-10 space-y-8 text-base leading-relaxed text-muted">
          <p>
            This Privacy Policy describes how {company.name} (“we,” “us,” or
            “our”) collects, uses, and protects information when you visit{" "}
            {company.siteUrl.replace("https://", "")} or contact us through this
            website.
          </p>

          <section>
            <h2 className="text-xl font-semibold text-text">
              Information We Collect
            </h2>
            <p className="mt-3">
              When you submit a quote request or contact us, we may collect
              information you provide, such as your name, company name, email
              address, phone number, shipment details, and message content.
            </p>
            <p className="mt-3">
              We may also collect standard technical information automatically,
              such as browser type, device information, and pages visited,
              through ordinary website hosting and analytics tools if enabled.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">
              How We Use Information
            </h2>
            <p className="mt-3">We use the information you provide to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Respond to quote requests and inquiries</li>
              <li>Communicate about potential or active transportation services</li>
              <li>Maintain business records related to customer communications</li>
              <li>Improve the website and our service responsiveness</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">
              Sharing of Information
            </h2>
            <p className="mt-3">
              We do not sell personal information. We may share information with
              service providers who assist with website hosting, email delivery,
              or business operations, solely as needed to provide those
              services, or when required by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">Data Retention</h2>
            <p className="mt-3">
              We retain contact and inquiry information as long as reasonably
              necessary for business communication, recordkeeping, and legal
              obligations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">Your Choices</h2>
            <p className="mt-3">
              You may contact us to request updates to or deletion of personal
              information you have provided, subject to applicable law and
              legitimate business retention requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">Contact</h2>
            <p className="mt-3">
              For privacy-related questions, contact {company.name} at{" "}
              <a href={company.emailHref} className="text-burgundy">
                {company.email}
              </a>{" "}
              or {company.phone}.
            </p>
            <p className="mt-3">
              {company.addressLine}
              <br />
              USDOT #{company.usdot}
            </p>
          </section>

          <p className="pt-4">
            <Link href="/contact" className="text-burgundy hover:underline">
              Return to Contact
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
