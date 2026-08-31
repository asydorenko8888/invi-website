import Link from "next/link";

type SectionHeaderProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeaderProps) {
  const centered = align === "center";
  const muted = tone === "dark" ? "text-white/70" : "text-muted";
  const titleColor = tone === "dark" ? "text-white" : "text-text";

  return (
    <div
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow ? (
        <p
          className={`eyebrow mb-4 ${tone === "dark" ? "text-white/70" : ""}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`${titleColor} text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl`}
        style={{ lineHeight: 1.08 }}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${muted}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`btn btn-primary ${className}`}>
      {children}
    </Link>
  );
}
