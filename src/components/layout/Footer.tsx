import { getTranslations } from "next-intl/server";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const meta = await getTranslations("meta");
  const c = await getTranslations("common");
  const imp = await getTranslations("imprint");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-linen">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <Logo variant="light" className="h-10 w-auto" />
          <p className="mt-5 text-linen/75 leading-relaxed">{t("tagline")}</p>
          <LanguageSwitcher tone="dark" className="mt-6" />
        </div>

        <FooterCol title={t("company")}>
          <FooterLink href="/how-it-works">{nav("howItWorks")}</FooterLink>
          <FooterLink href="/for-owners">{nav("forOwners")}</FooterLink>
          <FooterLink href="/about">{nav("about")}</FooterLink>
          <FooterLink href="/faq">{nav("faq")}</FooterLink>
          <FooterLink href="/get-an-offer">{nav("cta")}</FooterLink>
        </FooterCol>

        <FooterCol title={t("legal")}>
          <FooterLink href="/privacy">{meta("privacy.title")}</FooterLink>
          <FooterLink href="/cookies">{meta("cookies.title")}</FooterLink>
          <FooterLink href="/terms">{meta("terms.title")}</FooterLink>
          <FooterLink href="/imprint">{meta("imprint.title")}</FooterLink>
        </FooterCol>

        <FooterCol title={t("contact")}>
          <li>
            <a href={`tel:${c("phoneHref")}`} className="inline-flex items-center gap-2.5 hover:text-amber">
              <Phone aria-hidden className="size-4 text-amber" /> {c("phone")}
            </a>
          </li>
          <li>
            <a href={`mailto:${c("email")}`} className="inline-flex items-center gap-2.5 hover:text-amber">
              <Mail aria-hidden className="size-4 text-amber" /> {c("email")}
            </a>
          </li>
          <li className="inline-flex items-center gap-2.5 text-linen/75">
            <Clock aria-hidden className="size-4 text-amber" /> {c("hours")}
          </li>
          <li className="flex items-start gap-2.5 text-linen/75">
            <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-amber" /> {imp("addressNl")}
          </li>
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-linen/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Huurbaken GmbH. {t("rights")}
          </p>
          <p className="max-w-xl md:text-right">{t("fictional")}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-amber">{title}</h2>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: Parameters<typeof Link>[0]["href"]; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-linen/85 transition-colors hover:text-amber">
        {children}
      </Link>
    </li>
  );
}
