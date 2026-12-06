import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(locale, "about", "/about");
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("aboutPage");
  const story = t.raw("story") as string[];
  const values = t.raw("values") as { title: string; text: string }[];
  const team = t.raw("team") as { name: string; role: string }[];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} image="/images/canal-dusk.jpg" imageAlt={t("imageAlt")} />

      <section className="container-x grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
        <SectionHeading title={t("storyTitle")} />
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-slate">
          {story.map((p, i) => (
            <p key={i} className={i === 0 ? "font-display text-2xl leading-snug text-ink" : undefined}>{p}</p>
          ))}
        </div>
      </section>

      <section className="bg-ink text-linen">
        <div className="container-x py-20 sm:py-24">
          <SectionHeading title={t("valuesTitle")} tone="dark" />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="bg-ink p-7">
                <span className="font-display text-sm font-semibold text-amber">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-medium">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-linen/70">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading title={t("teamTitle")} />
          <p className="text-sm text-slate">{t("teamNote")}</p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {team.map((m, i) => (
            <li key={m.name}>
              <div className="relative aspect-square overflow-hidden rounded-[1.25rem] bg-sand">
                <Image
                  src={`/images/person-${[4, 2, 3, 1][i]}.jpg`}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 20vw, 45vw"
                  className="object-cover grayscale-[30%]"
                />
              </div>
              <p className="mt-3 font-display text-lg font-medium">{m.name}</p>
              <p className="text-sm text-slate">{m.role}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
