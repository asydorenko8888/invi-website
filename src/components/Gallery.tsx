import Image from "next/image";
import { FadeIn } from "./FadeIn";

type GalleryItem = {
  src: string;
  alt: string;
  label: string;
};

export function Gallery({ items }: { items: readonly GalleryItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <FadeIn key={`${item.src}-${index}`} delayMs={(index % 4) * 60}>
          <figure className="group relative aspect-[4/3] overflow-hidden bg-bg-soft">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
              <span className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
                {item.label}
              </span>
            </figcaption>
          </figure>
        </FadeIn>
      ))}
    </div>
  );
}
