import type { ClientLogo } from "@/types/content";

/**
 * Third-party logos are displayed with their original artwork and colours (no filters or
 * recolouring) inside uniform containers, preserving each image's aspect ratio.
 * Each cell draws its own hairline, so an unfinished last row stays white.
 */
export function ClientLogoGrid({ logos }: { logos: ClientLogo[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-white sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {logos.map((l) => (
        <li key={l.id} className="group relative flex min-h-32 items-center justify-center overflow-hidden bg-white shadow-[0_0_0_1px_var(--color-line)] p-5 sm:p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={l.src}
            alt={l.name}
            width={l.width}
            height={l.height}
            loading="lazy"
            decoding="async"
            className="max-h-[64px] w-auto max-w-[78%] object-contain"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-ink-900/90 opacity-0 px-3 py-1.5 text-center text-[0.72rem] font-medium text-white transition-[transform,opacity] duration-200 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden="true">
            {l.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
