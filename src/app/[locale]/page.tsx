import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/site";
import { Hero, TrustBar, Usps, Steps, Segments, Comparison, Testimonials, FaqTeaser } from "@/components/home/sections";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import type { FaqItem } from "@/components/ui/FaqList";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(locale, "home", "/");
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tf = await getTranslations("faq");
  const faq = (tf.raw("items") as FaqItem[]).slice(0, 5);

  return (
    <>
      <Hero />
      <TrustBar />
      <Usps />
      <Steps />
      <Segments />
      <Comparison />
      <Testimonials />
      <FaqTeaser />
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
