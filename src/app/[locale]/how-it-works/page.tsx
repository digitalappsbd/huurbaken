import { getTranslations, setRequestLocale } from "next-intl/server";
import { FileText, MessageSquare, Scale, CalendarCheck } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { Steps, Comparison } from "@/components/home/sections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ locale: Locale }> };
const ICONS = [FileText, MessageSquare, Scale, CalendarCheck];

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(locale, "howItWorks", "/how-it-works");
}

export default async function HowItWorksPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("howItWorksPage");
  const details = t.raw("details") as { title: string; text: string }[];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} image="/images/handshake.jpg" imageAlt={t("imageAlt")} />
      <Steps />
      <section className="container-x py-20 sm:py-28">
        <SectionHeading title={t("detailsTitle")} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {details.map((d, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={d.title} delay={i * 0.06} className="card flex gap-5 p-6 sm:p-7">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-canal-soft text-canal">
                  <Icon aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium">{d.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{d.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </section>
      <Comparison />
      <CtaBand />
    </>
  );
}
