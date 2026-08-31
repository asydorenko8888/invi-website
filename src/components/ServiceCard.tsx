import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./FadeIn";

type ServiceCardProps = {
  title: string;
  description: string;
  image: { src: string; alt: string };
  href?: string;
  index?: number;
  aspectClass?: string;
  stretch?: boolean;
};

export function ServiceCard({
  title,
  description,
  image,
  href = "/services",
  index = 0,
  aspectClass = "aspect-[16/10]",
  stretch = true,
}: ServiceCardProps) {
  return (
    <FadeIn delayMs={index * 80}>
      <Link href={href} className={`group block ${stretch ? "h-full" : ""}`}>
        <article className={`flex flex-col ${stretch ? "h-full" : ""}`}>
          <div className={`relative overflow-hidden bg-bg-soft ${aspectClass}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div
            className={`flex flex-col border-b border-border pt-5 pb-6 ${stretch ? "flex-1" : ""}`}
          >
            <h3 className="text-xl font-semibold tracking-tight text-text">
              {title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {description}
            </p>
          </div>
        </article>
      </Link>
    </FadeIn>
  );
}

type BenefitCardProps = {
  number: string;
  title: string;
  description: string;
  index?: number;
};

export function BenefitCard({
  number,
  title,
  description,
  index = 0,
}: BenefitCardProps) {
  return (
    <FadeIn delayMs={index * 70}>
      <article className="border-t border-border pt-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-burgundy">
          {number}
        </p>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-text">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
      </article>
    </FadeIn>
  );
}
