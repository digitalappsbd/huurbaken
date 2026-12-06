import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");
  const c = await getTranslations("common");
  const imp = await getTranslations("imprint");

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <section className="container-x grid gap-8 pb-24 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
        <div className="flex flex-col gap-5">
          <div className="card grid gap-5 p-7">
            <a href={`tel:${c("phoneHref")}`} className="flex items-center gap-4 group">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-soft"><Phone aria-hidden className="size-5" /></span>
              <span>
                <span className="block text-sm text-slate">{c("callUs")}</span>
                <span className="font-display text-xl font-medium group-hover:underline">{c("phone")}</span>
              </span>
            </a>
            <a href={`mailto:${c("email")}`} className="flex items-center gap-4 group">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-soft"><Mail aria-hidden className="size-5" /></span>
              <span>
                <span className="block text-sm text-slate">{c("mailUs")}</span>
                <span className="font-display text-xl font-medium break-all group-hover:underline">{c("email")}</span>
              </span>
            </a>
            <p className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-soft"><Clock aria-hidden className="size-5" /></span>
              <span className="font-semibold">{c("hours")}</span>
            </p>
          </div>
          <div className="card p-7">
            <h2 className="font-display text-xl font-medium">{t("officesTitle")}</h2>
            <dl className="mt-4 grid gap-4">
              <div className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-canal" />
                <div><dt className="font-semibold">{t("officeNl")}</dt><dd className="text-slate">{imp("addressNl")}</dd></div>
              </div>
              <div className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-canal" />
                <div><dt className="font-semibold">{t("officeDe")}</dt><dd className="text-slate">{imp("addressDe")}</dd></div>
              </div>
            </dl>
          </div>
          <div className="rounded-[var(--radius-card)] bg-ink p-7 text-linen">
            <h2 className="font-display text-xl font-medium">{t("offerTitle")}</h2>
            <p className="mt-2 text-linen/75">{t("offerText")}</p>
            <Link href="/get-an-offer" className="btn btn-primary mt-5">
              {t("offerButton")} <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
