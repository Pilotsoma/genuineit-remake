import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import type { MediaKey } from "@/content/media";

export function ServiceCard({
  href,
  title,
  summary,
  icon,
  index,
  meta,
}: {
  href: string;
  title: string;
  summary: string;
  icon?: string;
  index?: number;
  meta?: string;
}) {
  return (
    <Link
      href={href}
      data-reveal
      style={index !== undefined ? { ["--reveal-delay" as string]: `${(index % 3) * 60}ms` } : undefined}
      className="group relative flex h-full flex-col rounded-[14px] border border-line bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-blue-600/30 hover:shadow-lift md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-12 place-items-center rounded-[12px] bg-blue-50 text-blue-600 ring-1 ring-blue-600/10 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
          <Icon name={icon} className="size-[22px]" />
        </span>
        <ArrowUpRight aria-hidden="true" className="size-5 text-text-subtle transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" />
      </div>
      <h3 className="mt-6 font-display text-[1.2rem] font-bold leading-snug text-ink-900">{title}</h3>
      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-text-muted">{summary}</p>
      {meta && <p className="mt-auto pt-5 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-text-subtle">{meta}</p>}
    </Link>
  );
}

/** Picture card used for industries: the photograph carries it, the text sits on its dark lower edge. */
export function IndustryCard({
  href,
  title,
  summary,
  media,
  index = 0,
  className = "",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  href: string;
  title: string;
  summary: string;
  media: MediaKey;
  index?: number;
  className?: string;
  sizes?: string;
}) {
  return (
    <Link
      href={href}
      data-reveal
      style={{ ["--reveal-delay" as string]: `${(index % 3) * 60}ms` }}
      className={`on-dark group relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[14px] bg-ink-950 p-6 text-white md:p-7 ${className}`}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Photo media={media} sizes={sizes} className="object-[72%_50%] transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 from-5% via-ink-950/75 via-45% to-transparent to-75%" />
      </div>
      <h3 className="font-display text-[1.45rem] font-bold leading-tight">{title}</h3>
      <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-white/80">{summary}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400">
        Explore <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
