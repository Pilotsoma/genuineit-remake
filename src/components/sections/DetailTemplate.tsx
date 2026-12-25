import { ArrowUpRight, Clock } from "lucide-react";
import type { DetailPage } from "@/types/content";
import { PageHero } from "./PageHero";
import { BlockRenderer } from "./BlockRenderer";
import { CTASection } from "./CTASection";
import { ServiceCard } from "./Cards";
import { SectionHeading } from "./SectionHeading";
import { catalog, groupTitle, resolveRelated, type Section } from "@/lib/catalog";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { pageMedia } from "@/content/media";

export function DetailTemplate({ section, page }: { section: Section; page: DetailPage }) {
  const cat = catalog[section];
  const related = resolveRelated(page);
  const path = `/${section}/${page.slug}/`;
  const group = groupTitle(section, page.group);

  const discuss = (
    <a href="/contact/business-inquiries/" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[0.95rem] font-semibold text-cyan-400 hover:text-white">
      Discuss your requirements <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  );
  const facts = page.technologies?.length ? (
    <div className="flex flex-col gap-x-10 gap-y-3 py-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-x-5 gap-y-2 md:flex-row md:items-baseline">
        <p className="shrink-0 text-[0.85rem] font-semibold text-white/75">Technologies referenced</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {page.technologies.slice(0, 10).map((t) => (
            <li key={t} className="text-[0.95rem] font-medium text-white">
              {t}
            </li>
          ))}
        </ul>
      </div>
      {discuss}
    </div>
  ) : undefined;

  return (
    <>
      <PageHero
        eyebrow={group}
        title={page.title}
        lead={page.lead}
        media={pageMedia(section, page.slug, page.group)}
        crumbs={[{ label: cat.label, href: `/${section}/` }, { label: page.navTitle ?? page.title }]}
        footer={facts}
      >
        {!facts && <div className="mt-6">{discuss}</div>}
      </PageHero>

      {page.legacyPlatform && (
        <div className="border-b border-line bg-blue-50">
          <p className="container-x flex items-start gap-3 py-4 text-[0.92rem] text-ink-800">
            <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-600" />
            This page describes capabilities with platforms from an earlier generation of enterprise and mobile technology.
            Contact us to discuss current equivalents.
          </p>
        </div>
      )}

      <BlockRenderer blocks={page.blocks} />

      {related.length > 0 && (
        <section className="border-t border-line bg-white py-[clamp(4rem,3rem+3vw,6.5rem)]">
          <div className="container-x">
            <SectionHeading eyebrow="Keep exploring" title="Related capabilities" />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {related.map((r, i) => (
                <ServiceCard key={r.href} href={r.href} title={r.title} summary={r.summary} icon={r.icon} index={i} meta={catalog[r.section].singular} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title={section === "industries" ? `Talk to us about ${page.navTitle ?? page.title}.` : `Discuss ${page.navTitle ?? page.title} with GenuineIT.`}
        text="Tell us about your technology, workforce or project needs and our team will follow up."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": section === "industries" ? "WebPage" : "Service",
          name: page.title,
          description: page.summary,
          url: site.url + path,
          ...(section === "industries"
            ? { about: page.title }
            : { serviceType: page.title, provider: { "@type": "Organization", name: site.name, url: site.url }, areaServed: "United States" }),
        }}
      />
    </>
  );
}
