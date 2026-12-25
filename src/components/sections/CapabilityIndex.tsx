"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { MediaKey } from "@/content/media";

export type Capability = { title: string; text: string; href: string; media: MediaKey };

/**
 * List of core capabilities beside one large picture. Pointing at or tabbing to a row brings
 * up its picture; on small screens the list stands alone under the first picture.
 */
export function CapabilityIndex({ items }: { items: Capability[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:gap-16">
      <div aria-hidden="true" className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-ink-950 lg:aspect-auto lg:min-h-[640px]">
        {items.map((c, i) => (
          <Photo
            key={c.href}
            media={c.media}
            sizes="(min-width: 1024px) 54vw, 100vw"
            className={`object-[72%_50%] transition-opacity duration-300 ease-out ${i === active ? "opacity-100" : "opacity-0"} ${i > 0 ? "max-lg:hidden" : ""}`}
          />
        ))}
      </div>
      <ul className="flex flex-col divide-y divide-line border-y border-line">
        {items.map((c, i) => (
          <li key={c.href} className="flex flex-1">
            <Link
              href={c.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group flex w-full items-center justify-between gap-6 py-5"
            >
              <span>
                <span className="block font-display text-[1.3rem] font-bold leading-snug tracking-[-0.02em] text-ink-900 transition-colors duration-150 group-hover:text-blue-600">
                  {c.title}
                </span>
                <span className="mt-1.5 block max-w-md text-[0.95rem] leading-relaxed text-text-muted">{c.text}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-5 shrink-0 text-text-subtle transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-blue-600"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
