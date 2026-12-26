"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ClientLogo } from "@/types/content";

const MAX_W = 170;
const MAX_H = 52;
const SECONDS_PER_LOGO = 4.5;

/**
 * Client logos drifting past in two rows, in opposite directions. Each row holds its logos twice
 * so the loop has no seam; the repeat is hidden from assistive tech. It stops on hover and with
 * the button, and with reduced motion the logos are laid out as a plain wrapped list instead.
 * Logos keep their original artwork, colours and proportions.
 */
export function LogoCarousel({ logos, note }: { logos: ClientLogo[]; note: string }) {
  const [paused, setPaused] = useState(false);
  const rows = [logos.filter((_, i) => i % 2 === 0), logos.filter((_, i) => i % 2 === 1)];

  return (
    <div className="mt-8">
      <div data-logo-carousel="" data-paused={paused} className="logo-carousel">
        {rows.map((row, r) => (
          <ul
            key={r}
            data-logo-track=""
            className="logo-track"
            style={{ animationDuration: `${row.length * SECONDS_PER_LOGO}s`, animationDirection: r ? "reverse" : "normal" }}
          >
            {[...row, ...row].map((l, i) => {
              const repeat = i >= row.length;
              // Sized up front, so the row's length never changes while pictures load.
              const scale = Math.min(MAX_W / l.width, MAX_H / l.height, 1);
              return (
                <li key={i} aria-hidden={repeat || undefined} className={`flex h-[88px] shrink-0 items-center px-6 md:px-10 ${repeat ? "motion-reduce:hidden" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={l.src}
                    alt={repeat ? "" : l.name}
                    width={l.width}
                    height={l.height}
                    loading="lazy"
                    decoding="async"
                    className="max-w-none"
                    style={{ width: Math.round(l.width * scale), height: Math.round(l.height * scale) }}
                  />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      <div className="container-x mt-4 flex items-center justify-between gap-6">
        <p className="text-[0.8rem] text-text-subtle">{note}</p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play moving logos" : "Pause moving logos"}
          className="grid size-11 shrink-0 place-items-center rounded-full text-ink-900 ring-1 ring-line-strong transition-[background-color,transform] duration-150 hover:bg-platinum active:scale-[0.97] motion-reduce:hidden"
        >
          {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
        </button>
      </div>
    </div>
  );
}
