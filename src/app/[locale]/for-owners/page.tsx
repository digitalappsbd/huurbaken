import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Check } from "lucide-react";
import clsx from "clsx";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ locale: Locale }> };
type Segment = { title: string; text: string; points: string[]; image: string; imageAlt: string };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(locale, "forOwners", "/for-owners");
}

export default async function ForOwnersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("forOwnersPage");
  const nav = await getTranslations("nav");
  const segments = t.raw("segments") as Segment[];
  const properties = t.raw("properties") as string[];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <div className="container-x flex flex-col gap-16 pb-20 sm:gap-24 sm:pb-28">
        {segments.map((s, i) => (
          <Reveal key={s.title}>
            <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={clsx("relative aspect-[4/3] overflow-hidden rounded-[1.75rem]", i % 2 === 1 && "lg:order-2")}>
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <div>
                <p className="font-display text-6xl font-semibold text-amber/70">0{i + 1}</p>
                <h2 className="mt-2 font-display text-3xl font-medium sm:text-4xl">{s.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-slate">{s.text}</p>
                <ul className="mt-6 flex flex-col gap-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 font-semibold">
                      <Check aria-hidden className="size-5 text-canal" strokeWidth={3} /> {p}
                    </li>
                  ))}
                </ul>
                <Link href="/get-an-offer" className="btn btn-dark mt-8">
                  {nav("cta")}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <section className="bg-sand/50">
        <div className="container-x py-20 sm:py-24">
          <SectionHeading title={t("propertiesTitle")} />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 font-semibold">
                <span className="size-2 rounded-full bg-amber" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
