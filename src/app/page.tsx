import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { CapabilityIndex, type Capability } from "@/components/sections/CapabilityIndex";
import { HeroFilm } from "@/components/sections/HeroFilm";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { IndustryCard } from "@/components/sections/Cards";
import { CTASection } from "@/components/sections/CTASection";
import { ClientLogoGrid } from "@/components/sections/ClientLogoGrid";
import { clientLogos, featuredClientIds, clientsDisclaimer } from "@/content/clients";
import { technologyExpertise, whyGenuineIT, companyProfile } from "@/content/company";
import { getIndustry } from "@/content/industries";
import { jobs } from "@/content/careers";
import { corporateDocuments, certificationReferences } from "@/content/resources";
import { site } from "@/content/site";
import { mediaSrc, pageMedia } from "@/content/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "IT Staffing & Consulting Company in Houston, TX | GenuineIT",
  description: site.description,
  path: "/",
});

const capabilities: Capability[] = [
  {
    title: "IT Staffing & Talent Solutions",
    text: "Experienced technology professionals for difficult-to-fill positions, temporary labor spikes and project work — full-time or contract.",
    href: "/services/it-staffing/",
    media: "service-talent",
  },
  {
    title: "Technology Consulting",
    text: "Professional services, enterprise architecture, change management and IT outsourcing aligned to measurable business results.",
    href: "/services/professional-services/",
    media: "service-consulting",
  },
  {
    title: "Application Development & Integration",
    text: "Application development and management, ESB and SOA integration, web applications and quality assurance.",
    href: "/services/application-development/",
    media: "service-engineering",
  },
  {
    title: "Enterprise Applications",
    text: "Oracle E-Business Suite, SAP, Microsoft Dynamics, Salesforce and Siebel implementation, upgrade and support.",
    href: "/solutions/",
    media: "overview-services",
  },
  {
    title: "Cloud Services",
    text: "Cloud expertise and hosted infrastructure that help you consolidate, scale and speed time to market.",
    href: "/services/cloud-services/",
    media: "service-managed",
  },
  {
    title: "Product Development & Engineering",
    text: "From a rough idea to architecture, development, prototyping, testing and sustenance engineering.",
    href: "/services/product-development/",
    media: "solution-erp",
  },
];

const homeIndustries = ["oil-gas", "energy-utilities", "manufacturing", "banking", "defense", "government"]
  .map((s) => getIndustry(s)!)
  .filter(Boolean);

export default function HomePage() {
  const featured = featuredClientIds.map((id) => clientLogos.find((c) => c.id === id)!).filter(Boolean);
  const jobPreview = jobs.slice(0, 4);

  return (
    <>
      {/* Hero: film over a still; the still is all phones and reduced-motion visitors get */}
      <section className="on-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink-950 text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <picture>
            <source media="(max-width: 767px)" srcSet="/media/hero-portrait.webp" width={1080} height={1402} />
            <img
              src={mediaSrc("hero", 1920)}
              width={1920}
              height={1080}
              alt=""
              data-hero-photo=""
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
        </div>
        <HeroFilm src="/media/hero.mp4" />
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0" />
        <div className="container-x relative z-10 pb-[clamp(3rem,9svh,6.5rem)] pt-[calc(var(--header-h)+2rem)]">
          <h1 className="eyebrow leading-[1.65] motion-safe:animate-rise">
            IT Staffing and Consulting for Employers in Houston and Nationwide
          </h1>
          <p className="h-hero mt-4 text-balance font-display">
            <span className="block motion-safe:animate-rise [animation-delay:80ms]">Technology.</span>
            <span className="block motion-safe:animate-rise [animation-delay:160ms]">Talent.</span>
            <span className="block motion-safe:animate-rise [animation-delay:240ms]">Transformation.</span>
          </p>
          <p className="lead mt-6 max-w-xl motion-safe:animate-rise [animation-delay:320ms]">
            Empowering organizations with innovative IT solutions, experienced technology professionals and enterprise
            consulting expertise.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row motion-safe:animate-rise [animation-delay:400ms]">
            <LinkButton href="/services/">Explore Our Services</LinkButton>
            <LinkButton href="/careers/" variant="outline-light">
              Discover Career Opportunities
            </LinkButton>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section aria-labelledby="trust-h" className="bg-white pt-16 md:pt-20">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between" data-reveal>
            <div>
              <h2 id="trust-h" className="font-display text-[clamp(1.6rem,1.3rem+1.2vw,2.25rem)] font-bold tracking-[-0.025em] text-ink-900">
                Relationships Built on Trust
              </h2>
              <p className="mt-3 max-w-2xl text-text-muted">
                We partner with organizations across the public and private sectors to supply IT resources that meet their IT needs.
              </p>
            </div>
            <TextLink href="/company/clients-partners/">View all clients &amp; partners</TextLink>
          </div>
          <ClientLogoGrid logos={featured} className="mt-8" bare />
          <p className="mt-4 text-[0.8rem] text-text-subtle">{clientsDisclaimer}</p>
        </div>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="cap-h" className="bg-white py-[var(--section-y)]">
        <div className="container-x">
          <SectionHeading
            id="cap-h"
            title="Our IT Staffing and Consulting Services"
            text="Talent, consulting and engineering services that integrate seamlessly with your existing IT infrastructure."
            action={<TextLink href="/services/">All services</TextLink>}
          />
          <div className="mt-12" data-reveal>
            <CapabilityIndex items={capabilities} />
          </div>
        </div>
      </section>

      {/* About */}
      <section aria-labelledby="about-h" className="on-dark relative isolate overflow-hidden bg-ink-950 text-white">
        <div aria-hidden="true" className="photo-layer absolute inset-0 -z-10">
          <Photo media="about" sizes="100vw" className="object-[72%_50%]" />
          <div className="photo-scrim absolute inset-0" />
        </div>
        <div className="container-x flex min-h-[min(100svh,860px)] items-end pb-[var(--section-y)] pt-64 md:pt-[var(--section-y)]">
          <div className="max-w-2xl" data-reveal>
            <h2 id="about-h" className="h-section text-white">
              <span className="block">The Right People.</span> <span className="block">The Right Technology.</span>{" "}
              <span className="block">The Right Results.</span>
            </h2>
            <p className="lead mt-6">{companyProfile.overview}</p>
            <p className="mt-6 font-display text-[1.2rem] font-semibold leading-snug text-white">“{companyProfile.promise}”</p>
            <div className="mt-9">
              <LinkButton href="/company/about/" variant="light">
                Discover GenuineIT
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="ind-h" className="bg-white py-[var(--section-y)]">
        <div className="container-x">
          <SectionHeading
            id="ind-h"
            title="Industries We Staff and Support"
            text="Domain practices that understand the regulations, value chains and pressures of each sector."
            action={<TextLink href="/industries/">All industries</TextLink>}
          />
        </div>
        {/* phones: a swipeable row; larger screens: two wide pictures, then four */}
        <div className="industry-rail mt-12">
          {homeIndustries.map((p, i) => (
            <IndustryCard
              key={p.slug}
              href={`/industries/${p.slug}/`}
              title={p.title}
              summary={p.summary}
              media={pageMedia("industries", p.slug, p.group)}
              index={i}
              sizes={i < 2 ? "(min-width: 640px) 50vw, 82vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 82vw"}
              className={i < 2 ? "sm:min-h-[460px] lg:col-span-2" : "lg:min-h-[480px]"}
            />
          ))}
        </div>
      </section>

      {/* Technology expertise */}
      <section aria-labelledby="tech-h" className="bg-platinum py-[var(--section-y)]">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
            <h2 id="tech-h" className="h-section text-ink-900">
              Deep benches across the enterprise technology stack.
            </h2>
            <p className="lead mt-5">
              GenuineIT specializes in ERP and Microsoft technologies, with consultants across application development, cloud, data,
              quality assurance and integration.
            </p>
            <div className="mt-7">
              <TextLink href="/company/technology-expertise/">Full technology expertise</TextLink>
            </div>
          </div>
          <div data-reveal>
            <dl className="divide-y divide-line-strong border-y border-line-strong">
              {technologyExpertise.map((t) => (
                <div key={t.category} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[230px_minmax(0,1fr)] sm:items-baseline">
                  <dt className="font-display text-[1.05rem] font-bold text-ink-900">{t.category}</dt>
                  <dd className="text-[0.95rem] leading-relaxed text-text-muted">{t.items.slice(0, 6).join(", ")}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[0.8rem] text-text-subtle">
              Technology names describe skills our consultants work with and do not imply formal vendor partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Why */}
      <section aria-labelledby="why-h" className="bg-white py-[var(--section-y)]">
        <div className="container-x">
          <SectionHeading
            id="why-h"
            title="Why Employers Choose GenuineIT"
            text="Clients don’t pay us for hard work; they pay us for results. Here is what our clients can expect from every engagement."
            action={<TextLink href="/company/why-genuineit/">Why clients choose GenuineIT</TextLink>}
          />
          <ul className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
            {whyGenuineIT.map((w, i) => (
              <li key={w.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 60}ms` }}>
                <h3 className="font-display text-[1.2rem] font-bold leading-snug text-ink-900">{w.title}</h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers */}
      <section aria-labelledby="car-h" className="grid bg-platinum lg:grid-cols-2">
        <div className="on-dark relative isolate flex min-h-[560px] items-end overflow-hidden bg-ink-950 text-white lg:min-h-[680px]">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Photo media="careers" sizes="(min-width: 1024px) 50vw, 100vw" className="object-[70%_50%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 from-5% via-ink-950/80 via-45% to-transparent to-80%" />
          </div>
          <div className="px-[var(--gutter)] pb-12 pt-60 md:pb-16 lg:pl-[max(var(--gutter),calc((100vw-1320px)/2))]" data-reveal>
            <h2 id="car-h" className="h-section text-white">
              Build Your Future With GenuineIT.
            </h2>
            <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-white/85">
              We welcome new ideas and innovation from all levels. Employees are encouraged to grow with the company and explore a
              wide range of opportunities — and to find fulfilment, pride and fun while they carve their niche.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/careers/" variant="light">
                View opportunities
              </LinkButton>
              <LinkButton href="/compliance/lca/" variant="outline-light" arrow={false}>
                LCA Notices
              </LinkButton>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center px-[var(--gutter)] py-14 md:py-20 lg:pl-16 lg:pr-[max(var(--gutter),calc((100vw-1320px)/2))]">
          <h3 className="font-display text-[1.35rem] font-bold text-ink-900">Recently listed positions</h3>
          <ul className="mt-5 divide-y divide-line-strong border-y border-line-strong">
            {jobPreview.map((j) => (
              <li key={j.id}>
                <Link href={`/careers/${j.id}/`} className="group flex items-center justify-between gap-4 py-5">
                  <span>
                    <span className="block font-display text-[1.1rem] font-semibold text-ink-900 transition-colors group-hover:text-blue-600">{j.title}</span>
                    <span className="mt-1 block text-[0.88rem] text-text-subtle">
                      {j.category} · Houston, TX office · {j.openings} opening
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.85rem] text-text-subtle">
            Positions as listed on our previous careers page. Contact {site.email.careers} to confirm availability.
          </p>
        </div>
      </section>

      {/* Resources */}
      <section aria-labelledby="res-h" className="bg-white py-14 md:py-16">
        <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 id="res-h" className="font-display text-[1.5rem] font-bold text-ink-900">
              Company information &amp; compliance.
            </h2>
            <ul className="mt-3 flex flex-col gap-x-7 sm:flex-row sm:flex-wrap">
              {corporateDocuments.map((d) => (
                <li key={d.href}>
                  <a href={d.href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-600">
                    <Download aria-hidden="true" className="size-4" />
                    <span className="link-u">
                      {d.title} ({d.type})
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <TextLink href="/compliance/lca/" className="min-h-11">Labor Condition Applications</TextLink>
              </li>
              <li>
                <TextLink href="/resources/" className="min-h-11">All resources</TextLink>
              </li>
            </ul>
          </div>
          <div>
            <ul className="flex flex-wrap items-center gap-5">
              {certificationReferences.map((c) => (
                <li key={c.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={c.title} width={c.width} height={c.height} loading="lazy" className="h-12 w-auto" />
                </li>
              ))}
            </ul>
            <Link href="/resources/#certifications" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-blue-600">
              <span className="link-u">About these references</span>
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
