import type { Metadata } from "next";
import { site } from "@/content/site";

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = site.url + path;
  // The root layout adds the site name to plain titles. A title that already ends with it is used as is.
  const suffix = ` | ${site.shortName}`;
  const branded = title.endsWith(suffix);
  const socialTitle = branded ? title : title + suffix;
  return {
    title: branded ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: socialTitle,
      description,
      locale: "en_US",
      images: [{ url: "/og/genuineit-og.png", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og/genuineit-og.png"] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
