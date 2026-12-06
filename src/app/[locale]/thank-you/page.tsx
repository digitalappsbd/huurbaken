import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, CircleCheck } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/site";
import { ThankYouHeading } from "./ThankYouContent";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata(locale, "thankYou", "/thank-you", { noindex: true });
}

export default async function ThankYouPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("thankYou");
  const next = t.raw("next") as { title: string; text: string }[];

  return (
    <section className="container-x py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-canal text-linen">
          <CircleCheck aria-hidden className="size-8" />
        </span>
        <p className="eyebrow mt-8 justify-center">{t("eyebrow")}</p>
        <ThankYouHeading />
      </div>

      <div className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-center font-display text-2xl font-medium sm:text-3xl">{t("nextTitle")}</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {next.map((n, i) => (
            <li key={n.title} className="card p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-amber font-display text-lg font-semibold">{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-medium">{n.title}</h3>
              <p className="mt-2 text-slate">{n.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <Link href="/" className="btn btn-ghost">
            {t("back")}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
