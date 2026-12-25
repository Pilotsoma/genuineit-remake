import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Photo } from "@/components/ui/Photo";
import { CatalogGroups } from "@/components/sections/CatalogGroups";
import { CTASection } from "@/components/sections/CTASection";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/content/services";

export const metadata = pageMetadata({
  title: "IT Services — Staffing, Consulting, Engineering & Cloud",
  description:
    "GenuineIT services span IT staffing and staff augmentation, professional services, application development and integration, cloud and managed services, QA and legacy modernization.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology services, delivered by the right people."
        lead="From technical staffing to application engineering and managed operations, GenuineIT combines technology skills, domain expertise and process focus to deliver measurable business results."
        crumbs={[{ label: "Services" }]}
        media="overview-services"
      >
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-white">
          <div>
            <dt className="text-[0.75rem] uppercase tracking-[0.14em] text-white/50">Service pages</dt>
            <dd className="font-display text-2xl font-bold">{services.length + 1}</dd>
          </div>
          <div>
            <dt className="text-[0.75rem] uppercase tracking-[0.14em] text-white/50">Practice areas</dt>
            <dd className="font-display text-2xl font-bold">5</dd>
          </div>
        </dl>
      </PageHero>

      <section className="bg-white py-[clamp(4rem,3rem+4vw,7.5rem)]">
        <div className="container-x">
          <Link
            href="/services/it-staffing/"
            data-reveal
            className="on-dark group relative isolate mb-20 flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[14px] bg-ink-950 text-white"
          >
            <div aria-hidden="true" className="photo-layer absolute inset-0 -z-10">
              <Photo media="solution-crm" sizes="(min-width: 1440px) 1320px, 100vw" className="object-[72%_50%]" />
              <div className="photo-scrim absolute inset-0" />
            </div>
            <div className="p-7 pt-64 md:p-12">
              <h2 className="h-section text-white">IT Staffing &amp; Staff Augmentation</h2>
              <p className="lead mt-4 max-w-xl">
                Employees for difficult-to-fill positions, support for temporary labor spikes and project work, and the
                flexibility to test technical skills and team compatibility.
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 font-display text-[1.05rem] font-semibold">
                {["Contract staffing", "Full-time talent", "Project-based teams", "Managed sourcing"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <span className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan-400">
                Explore staffing solutions <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          <CatalogGroups
            section="services"
            prepend={{
              talent: [
                {
                  href: "/services/it-staffing/",
                  title: "IT Staffing & Staff Augmentation",
                  summary: "Technology professionals for contract, project-based and full-time needs, through a flexible engagement model.",
                  icon: "Users",
                },
              ],
            }}
          />
        </div>
      </section>
      <CTASection />
    </>
  );
}
