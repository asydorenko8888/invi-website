import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";
import { FadeIn } from "./FadeIn";

type CTAProps = {
  title?: React.ReactNode;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function CTA({
  title = (
    <>
      Need a Reliable
      <br />
      Flatbed Carrier?
    </>
  ),
  description = "Tell us about your shipment and we'll get back to you.",
  imageSrc = "/images/fleet-burgundy-freightliner-bobtail.jpg",
  imageAlt = "IHVI LLC Freightliner ready for flatbed transportation",
}: CTAProps) {
  return (
    <section className="relative overflow-hidden bg-graphite text-white">
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-[center_35%] opacity-30"
        />
        <div className="absolute inset-0 bg-graphite/80" aria-hidden />
      </div>

      <div className="container-site relative py-16 sm:py-20">
        <FadeIn>
          <div className="max-w-2xl">
            <h2
              className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem]"
              style={{ lineHeight: 1.08 }}
            >
              {title}
            </h2>
            <p className="mt-4 text-base text-white/75 sm:text-lg">
              {description}
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/contact" className="btn btn-primary">
                Request a Quote
              </Link>
              <a
                href={company.phoneHref}
                className="text-sm tracking-wide text-white/80 hover:text-white"
              >
                {company.phone}
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
