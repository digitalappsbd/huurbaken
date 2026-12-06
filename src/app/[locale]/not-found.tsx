import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/brand/Logo";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <LogoMark className="size-24" />
      <p className="eyebrow mt-8">{t("eyebrow")}</p>
      <h1 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight sm:text-5xl">{t("title")}</h1>
      <p className="mt-4 text-lg text-slate">{t("text")}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-dark">{t("home")}</Link>
        <Link href="/get-an-offer" className="btn btn-primary">
          {t("offer")} <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}
