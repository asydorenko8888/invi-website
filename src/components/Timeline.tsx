import { FadeIn } from "./FadeIn";

type TimelineItem = {
  period: string;
  title: string;
  description: string;
};

export function Timeline({ items }: { items: readonly TimelineItem[] }) {
  return (
    <ol className="relative space-y-0 border-l border-border">
      {items.map((item, index) => (
        <li key={item.period} className="relative pb-10 pl-8 last:pb-0">
          <span
            className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-burgundy"
            aria-hidden
          />
          <FadeIn delayMs={index * 80}>
            <p className="text-xs font-semibold tracking-[0.16em] text-burgundy uppercase">
              {item.period}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-text">{item.title}</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              {item.description}
            </p>
          </FadeIn>
        </li>
      ))}
    </ol>
  );
}
