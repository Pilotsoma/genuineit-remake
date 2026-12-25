import { mediaSrc, type MediaKey } from "@/content/media";

/**
 * Decorative picture that fills its positioned parent. `hero` marks the page's header image:
 * it loads straight away; everything else waits until it is near the viewport.
 */
export function Photo({ media, sizes, hero = false, className = "" }: { media: MediaKey; sizes: string; hero?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={mediaSrc(media, 1920)}
      srcSet={`${mediaSrc(media, 960)} 960w, ${mediaSrc(media, 1920)} 1920w`}
      sizes={sizes}
      width={1920}
      height={1080}
      alt=""
      decoding="async"
      {...(hero ? { "data-hero-photo": "", fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
