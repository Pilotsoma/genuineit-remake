import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { Photo } from "@/components/ui/Photo";
import type { MediaKey } from "@/content/media";

/**
 * Inner-page header. With `media` it is a full-width picture with the title over its quiet
 * left side; without it, a calm light band for utility pages (forms, compliance, legal).
 * `footer` is a strip along the bottom edge of the picture for supporting facts.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  media,
  footer,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  media?: MediaKey;
  footer?: ReactNode;
  children?: ReactNode;
}) {
  if (!media) {
    return (
      <section className="relative overflow-hidden border-b border-line bg-platinum pt-[calc(var(--header-h)+2.5rem)] text-ink-900">
        <div className="container-x relative pb-16 md:pb-20">
          <Breadcrumbs items={crumbs} dark={false} />
          <div className="mt-8 max-w-3xl motion-safe:animate-rise">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="h-page mt-4">{title}</h1>
            {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
            {children}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="on-dark relative isolate flex min-h-[min(78svh,760px)] flex-col overflow-hidden bg-ink-950 text-white">
      <div aria-hidden="true" className="photo-layer absolute inset-0 -z-10">
        <Photo media={media} sizes="100vw" hero className="object-[72%_50%] motion-safe:animate-settle" />
        <div className="photo-scrim absolute inset-0" />
      </div>
      <div className="container-x flex flex-1 flex-col pt-[calc(var(--header-h)+1.75rem)]">
        {/* phones: the trail sits with the title, on the dark part of the picture */}
        <div className="max-md:mt-auto max-md:pt-52">
          <Breadcrumbs items={crumbs} dark />
        </div>
        <div className="max-w-3xl pb-14 pt-6 motion-safe:animate-rise md:mt-auto md:pb-16 md:pt-24">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="h-page mt-4 text-white">{title}</h1>
          {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
          {children}
        </div>
      </div>
      {footer && (
        <div className="border-t border-white/15 bg-ink-950/60 backdrop-blur-md">
          <div className="container-x">{footer}</div>
        </div>
      )}
    </section>
  );
}
