import type { Metadata } from "next";
import Image from "next/image";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { images } from "@/lib/images";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Fleet & Equipment",
  description:
    "IHVI LLC currently operates one modern semi-truck with a flatbed trailer, with planned expansion toward approximately five trucks.",
  path: "/fleet",
});

const specifications = [
  { number: "01", label: "Semi-Truck" },
  { number: "02", label: "Flatbed Trailer" },
  { number: "03", label: "Open-Deck Capability" },
  { number: "04", label: "Professional Load Securement" },
] as const;

export default function FleetPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Fleet"
        title={
          <>
            The Equipment
            <br />
            Behind the Work.
          </>
        }
        description="A modern semi-truck and versatile flatbed trailer — operated with a clear standard of reliability."
        image={images.fleetBobtail}
        trustLine="Current fleet: 1 semi-truck + flatbed trailer"
      />

      <section className="fleet-capability">
        <div className="fleet-container">
          <div className="fleet-capability__grid">
            <div className="fleet-capability__media">
              <Image
                src={images.fleetLoaded.src}
                alt={images.fleetLoaded.alt}
                fill
                sizes="(max-width: 899px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="fleet-capability__content">
              <p className="eyebrow">Current Fleet</p>
              <h2 className="fleet-heading">One Truck. One Standard.</h2>
              <p className="fleet-capability__copy">
                IHVI LLC currently operates a modern semi-truck paired with a
                versatile flatbed trailer, providing dependable open-deck
                transportation with a strong focus on safe cargo handling and
                securement.
              </p>

              <div className="fleet-capability__specs">
                {specifications.map((item) => (
                  <div key={item.number} className="fleet-capability__spec">
                    <span className="fleet-capability__spec-number" aria-hidden>
                      {item.number}
                    </span>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="fleet-expansion">
        <div className="fleet-container">
          <div className="fleet-expansion__grid">
            <div className="fleet-expansion__content">
              <p className="fleet-expansion__eyebrow">The Road Ahead</p>
              <h2 className="fleet-expansion__heading">Planned Fleet Expansion</h2>
              <p className="fleet-expansion__copy">
                IHVI LLC plans to expand the fleet to approximately 5 modern
                trucks in the next stage of company development, increasing
                transportation capacity while preserving the personal attention
                and operating discipline established with the first truck.
              </p>
              <p className="fleet-expansion__note">
                This is a growth plan, not a description of current equipment.
              </p>
            </div>

            <div className="fleet-expansion__visual" aria-hidden>
              <Image
                src={images.fleetBobtail.src}
                alt=""
                fill
                sizes="(max-width: 899px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
