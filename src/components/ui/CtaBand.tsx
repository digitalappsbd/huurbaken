import { getTranslations } from "next-intl/server";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/brand/Logo";

export async function CtaBand() {
  const t = await getTranslations("ctaBand");
  const c = await getTranslations("common");
  return (
    <section className="container-x py-20 sm:py-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-linen sm:px-12 sm:py-16 lg:px-16">
        <div aria-hidden className="beacon-glow pointer-events-none absolute -right-24 -top-32 size-[28rem]" />
        <LogoMark
          variant="light"
          className="pointer-events-none absolute -bottom-10 right-6 hidden size-64 opacity-[0.08] md:block"
        />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">{t("title")}</h2>
          <p className="mt-4 text-lg text-linen/75">{t("text")}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/get-an-offer" className="btn btn-primary">
              {t("button")}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a href={`tel:${c("phoneHref")}`} className="inline-flex items-center gap-2 font-semibold text-linen/90 hover:text-amber">
              <Phone aria-hidden className="size-4" />
              {t("orCall")}: {c("phone")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
