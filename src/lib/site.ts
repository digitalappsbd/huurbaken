import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type AppPathname, type Locale } from "@/i18n/routing";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://huurbaken-nl.vercel.app"
).replace(/\/$/, "");

export function absoluteUrl(locale: Locale, href: AppPathname) {
  return SITE_URL + getPathname({ locale, href });
}

type MetaKey =
  | "home" | "howItWorks" | "forOwners" | "getAnOffer" | "about" | "faq" | "contact"
  | "thankYou" | "privacy" | "cookies" | "terms" | "imprint";

/** Builds localized metadata incl. canonical + hreflang alternates for a page. */
export async function pageMetadata(
  locale: Locale,
  key: MetaKey,
  href: AppPathname,
  opts: { noindex?: boolean } = {},
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l === "nl" ? "nl-NL" : "en", absoluteUrl(l, href)]),
  );
  return {
    title: key === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: absoluteUrl(locale, href),
      languages: { ...languages, "x-default": absoluteUrl(routing.defaultLocale, href) },
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(locale, href),
      siteName: "Huurbaken",
      locale: locale === "nl" ? "nl_NL" : "en_GB",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Huurbaken" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
  };
}
