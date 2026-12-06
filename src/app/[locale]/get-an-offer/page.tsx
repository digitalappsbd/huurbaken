import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check, Phone } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/site";
import { LeadForm } from "@/components/forms/LeadForm";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(locale, "getAnOffer", "/get-an-offer");
}

export default async function GetAnOfferPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("form");
  const c = await getTranslations("common");
  const asideItems = t.raw("aside.items") as string[];

  return (
    <section className="container-x pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-medium leading-[1.05] sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-lg text-slate">{t("subtitle")}</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
        <LeadForm />

        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[var(--radius-card)] bg-ink p-7 text-linen">
            <h2 className="font-display text-2xl font-medium">{t("aside.title")}</h2>
            <ul className="mt-5 flex flex-col gap-4">
              {asideItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-amber text-ink">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a href={`tel:${c("phoneHref")}`} className="mt-7 inline-flex items-center gap-2 font-semibold text-amber hover:underline">
              <Phone aria-hidden className="size-4" /> {c("phone")}
            </a>
          </div>
          <figure className="card flex items-center gap-4 p-5">
            <Image src="/images/person-1.jpg" alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
            <div>
              <blockquote className="font-display text-[1.05rem] leading-snug">“{t("aside.quote")}”</blockquote>
              <figcaption className="mt-1 text-sm text-slate">{t("aside.quoteBy")}</figcaption>
            </div>
          </figure>
        </aside>
      </div>
    </section>
  );
}
