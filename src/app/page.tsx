import Image from "next/image";
import Link from "next/link";
import { BenefitCard } from "@/components/ServiceCard";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { company } from "@/lib/company";
import { images } from "@/lib/images";
import { services } from "@/lib/services";

const benefits = [
  {
    number: "01",
    title: "Safety First",
    description:
      "Proper load securement and responsible transportation practices are central to every shipment.",
  },
  {
    number: "02",
    title: "Direct Communication",
    description: "Clear communication from pickup through delivery.",
  },
  {
    number: "03",
    title: "Attention to Detail",
    description:
      "Every load receives individual attention rather than being treated as another number.",
  },
  {
    number: "04",
    title: "Flexible Service",
    description:
      "A focused company structure allows quick decisions and responsive customer service.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Flatbed Freight Transportation"
        title={
          <>
            Reliability
            <br />
            in Every Mile.
          </>
        }
        description="Professional flatbed transportation built on safety, precision, and dependable service."
        image={{
          src: "/images/hero-ihvi-five-trucks-headquarters.jpg",
          alt: "Five IHVI LLC semi-trucks parked in front of the IHVI LLC headquarters",
        }}
        imageClassName="object-cover object-[58%_42%] sm:object-[60%_40%] lg:object-[62%_center]"
        homeOverlay
        primaryCta={{ href: "/contact", label: "Request a Quote" }}
        secondaryCta={{ href: "/services", label: "Our Services" }}
        trustLine={`USDOT #${company.usdot} • Florida-Based Carrier`}
      />

      <section className="home-about">
        <div className="home-container">
          <div className="home-about__grid">
            <div className="home-about__content">
              <h2 className="home-heading">
                Built on Reliability.
                <br />
                Driven by Responsibility.
              </h2>
              <p className="home-about__lead">
                Founded in {company.founded}, IHVI LLC is a Florida-based
                transportation company specializing in reliable flatbed freight
                services.
              </p>
              <p className="home-about__copy">
                From its first truck, the company has been built around a simple
                principle: every shipment deserves professional handling, clear
                communication, and dependable delivery.
              </p>
            </div>

            <div className="home-about__media">
              <Image
                src={images.intro.src}
                alt={images.intro.alt}
                fill
                sizes="(max-width: 899px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            <Link href="/about" className="btn btn-secondary-dark home-about__cta">
              About IHVI
            </Link>
          </div>
        </div>
      </section>

      <section className="home-services">
        <div className="home-container">
          <h2 className="home-heading home-section-title">What We Move</h2>
          <div className="home-services__grid">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.copy}
                image={service.image}
                href={`/services#${service.id}`}
                index={index}
                aspectClass="aspect-[3/2]"
                stretch={false}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home-benefits">
        <div className="home-container">
          <h2 className="home-heading home-section-title">
            Why Shippers Choose IHVI
          </h2>
          <div className="home-benefits__grid">
            {benefits.map((benefit, index) => (
              <BenefitCard key={benefit.number} {...benefit} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-equipment">
        <div className="home-container">
          <div className="home-equipment__grid">
            <div className="home-equipment__media">
              <Image
                src={images.fleetBobtail.src}
                alt={images.fleetBobtail.alt}
                fill
                sizes="(max-width: 899px) 100vw, 50vw"
                className="object-cover object-[center_30%]"
              />
            </div>

            <div className="home-equipment__content">
              <p className="eyebrow">Our Equipment</p>
              <h2 className="home-heading">
                One Truck.
                <br />
                One Standard:
                <br />
                Reliability.
              </h2>
              <p className="home-equipment__copy">
                {company.currentFleet.description} The equipment and operating
                approach are focused on safe cargo handling, secure transportation,
                and dependable service.
              </p>
              <Link href="/fleet" className="btn btn-secondary-dark home-equipment__cta">
                View Fleet
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-growth">
        <div className="home-container">
          <div className="home-growth__grid">
            <div>
              <p className="home-growth__eyebrow">The Road Ahead</p>
              <h2 className="home-growth__heading">Built to Grow.</h2>
            </div>
            <div>
              <p className="home-growth__copy">
                IHVI LLC is entering its next stage of development with a clear
                objective: expand the fleet to approximately five modern trucks,
                increase transportation capacity, and serve a broader customer base
                while maintaining the personal attention and operational discipline
                on which the company was built.
              </p>
              <p className="home-growth__note">
                This is a future development objective — not the current fleet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
