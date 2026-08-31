import Image from "next/image";
import Link from "next/link";

type HeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  image: { src: string; alt: string };
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  trustLine?: string;
  compact?: boolean;
  imageClassName?: string;
  homeOverlay?: boolean;
};

export function Hero({
  eyebrow,
  title,
  description,
  image,
  primaryCta,
  secondaryCta,
  trustLine,
  compact = false,
  imageClassName = "object-cover object-center",
  homeOverlay = false,
}: HeroProps) {
  return (
    <section
      className={`relative flex items-end overflow-hidden bg-graphite ${
        compact ? "min-h-[58vh]" : "min-h-[100svh]"
      }`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className={imageClassName}
      />
      {homeOverlay ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(0,0,0,0.60) 0%, rgba(0,0,0,0.30) 52%, rgba(0,0,0,0.15) 100%)",
            }}
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20"
            aria-hidden
          />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
            aria-hidden
          />
        </>
      )}

      <div
        className={`container-site relative z-10 w-full ${
          compact ? "pb-16 pt-32 sm:pb-20" : "pb-20 pt-36 sm:pb-24 lg:pb-28"
        }`}
      >
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="mb-5 text-xs font-semibold tracking-[0.18em] text-white/75 uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-7xl"
            style={{ lineHeight: 1.02 }}
          >
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {description}
            </p>
          ) : null}
          {(primaryCta || secondaryCta) && (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              {primaryCta ? (
                <Link href={primaryCta.href} className="btn btn-primary">
                  {primaryCta.label}
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link href={secondaryCta.href} className="btn btn-secondary">
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          )}
          {trustLine ? (
            <p className="mt-8 text-xs tracking-[0.12em] text-white/55 uppercase">
              {trustLine}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
