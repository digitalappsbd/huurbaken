import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(locale, "imprint", "/imprint");
}

export default async function ImprintPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("imprint");
  const meta = await getTranslations("meta");
  const legal = await getTranslations("legal");
  const c = await getTranslations("common");
  const rows: [string, string][] = [
    [t("representedBy"), t("directors")],
    [t("register"), t("registerValue")],
    [t("vat"), t("vatValue")],
    [t("kvk"), t("kvkValue")],
    [t("contactLabel"), `${c("phone")} · ${c("email")}`],
  ];
  return (
    <section className="container-x py-12 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-medium sm:text-5xl">{meta("imprint.title")}</h1>
        <p className="mt-3 text-slate">{t("intro")}</p>
        <p className="mt-6 rounded-xl border border-amber/50 bg-amber-soft/50 px-4 py-3 text-sm">{legal("notice")}</p>
        <address className="mt-8 not-italic">
          <p className="font-display text-2xl font-medium">{t("company")}</p>
          <p className="mt-2 text-slate">{t("addressDe")}</p>
          <p className="text-slate">{t("addressNl")}</p>
        </address>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr]">
              <dt className="font-semibold">{k}</dt>
              <dd className="text-slate">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
