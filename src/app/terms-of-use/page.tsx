import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/company";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms of Use",
  description: `Terms of Use for the ${company.name} website.`,
  path: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <section className="bg-bg pt-32 pb-20">
      <div className="container-site max-w-3xl">
        <p className="eyebrow mb-4">Legal</p>
        <h1 className="text-4xl font-semibold tracking-tight text-text">
          Terms of Use
        </h1>
        <p className="mt-4 text-sm text-muted">Last updated: August 30, 2026</p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-muted">
          <p>
            By accessing the {company.name} website at{" "}
            {company.siteUrl.replace("https://", "")}, you agree to these Terms
            of Use. If you do not agree, please do not use the site.
          </p>

          <section>
            <h2 className="text-xl font-semibold text-text">
              Informational Purpose
            </h2>
            <p className="mt-3">
              This website provides general information about {company.name} and
              its flatbed transportation services. Website content does not
              constitute a binding transportation contract. Service terms,
              rates, and availability are confirmed through direct communication
              and applicable shipping documents.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">Quote Requests</h2>
            <p className="mt-3">
              Submitting a quote request through the website is an inquiry only.
              It does not create a commitment by either party until terms are
              expressly agreed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">
              Accuracy of Information
            </h2>
            <p className="mt-3">
              We aim to keep website information accurate and current. Company
              details such as contact information and USDOT number are provided
              for identification and communication. Descriptions of future
              growth plans are forward-looking objectives and should not be
              interpreted as statements of current fleet size or capacity.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">
              Intellectual Property
            </h2>
            <p className="mt-3">
              Website text, design, and company-provided photographs are owned
              by {company.name} or used with permission. You may not copy,
              republish, or commercially reuse site content without prior written
              consent, except for ordinary personal viewing and fair use as
              permitted by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">
              Limitation of Liability
            </h2>
            <p className="mt-3">
              To the fullest extent permitted by law, {company.name} is not
              liable for damages arising from use of, or inability to use, this
              website, including reliance on website content. Transportation
              services, when engaged, are governed by separate agreements and
              applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">
              Third-Party Links
            </h2>
            <p className="mt-3">
              If this site links to third-party websites, those sites are
              outside our control. We are not responsible for their content or
              practices.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">Governing Law</h2>
            <p className="mt-3">
              These Terms are governed by the laws of the State of Florida,
              without regard to conflict-of-law principles.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-text">Contact</h2>
            <p className="mt-3">
              Questions about these Terms may be directed to{" "}
              <a href={company.emailHref} className="text-burgundy">
                {company.email}
              </a>{" "}
              or {company.phone}.
            </p>
            <p className="mt-3">
              {company.name}
              <br />
              {company.addressLine}
              <br />
              USDOT #{company.usdot}
            </p>
          </section>

          <p className="pt-4">
            <Link href="/" className="text-burgundy hover:underline">
              Return to Home
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
