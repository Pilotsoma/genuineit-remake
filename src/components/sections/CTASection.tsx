import { LinkButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";

export function CTASection({
  title = "Let’s Build Your Next Success Story.",
  text = "Connect with our team to discuss your technology, workforce and enterprise consulting needs.",
  primary = { label: "Start a Conversation", href: "/contact/business-inquiries/" },
  secondary = { label: "Contact Our Team", href: "/contact/" },
}: {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-950 text-white">
      <div aria-hidden="true" className="photo-layer absolute inset-0 -z-10">
        <Photo media="contact" sizes="100vw" className="object-[72%_50%]" />
        <div className="photo-scrim absolute inset-0" />
      </div>
      <div className="container-x flex items-end pb-16 pt-64 md:min-h-[620px] md:py-24">
        <div className="max-w-2xl" data-reveal>
          <h2 className="h-section text-white">{title}</h2>
          <p className="lead mt-5">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <LinkButton href={primary.href}>{primary.label}</LinkButton>
            <LinkButton href={secondary.href} variant="outline-light" arrow={false}>
              {secondary.label}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
