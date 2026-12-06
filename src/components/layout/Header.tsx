"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import clsx from "clsx";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV: { href: AppPathname; key: "howItWorks" | "forOwners" | "about" | "faq" | "contact" }[] = [
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/for-owners", key: "forOwners" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
];

export function Header() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-[background-color,box-shadow] duration-300",
        scrolled || open
          ? "bg-linen/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
          : "bg-linen/0",
      )}
    >
      <div className="container-x flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" className="shrink-0" aria-label="Huurbaken home">
          <Logo className="h-9 w-auto sm:h-10" />
        </Link>

        <nav aria-label={t("mainNav")} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "whitespace-nowrap rounded-full px-3.5 py-2 text-[0.95rem] font-semibold transition-colors",
                      active ? "bg-sand text-ink" : "text-ink/75 hover:text-ink",
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <Link href="/get-an-offer" className="btn btn-primary hidden md:inline-flex">
            {t("cta")}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-sand xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-linen xl:hidden"
      >
        <nav aria-label={t("mainNav")} className="container-x flex flex-col gap-1 pt-4 pb-10">
          {[{ href: "/" as AppPathname, key: "home" as const }, ...NAV].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex items-center justify-between border-b border-line py-4 font-display text-2xl"
            >
              {t(item.key)}
              <ArrowRight aria-hidden className="size-5 text-slate" />
            </Link>
          ))}
          <div className="mt-6 flex items-center justify-between">
            <LanguageSwitcher />
            <a href={`tel:${tc("phoneHref")}`} className="inline-flex items-center gap-2 font-semibold">
              <Phone aria-hidden className="size-4" /> {tc("phone")}
            </a>
          </div>
          <Link href="/get-an-offer" className="btn btn-primary mt-6 w-full">
            {t("cta")}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
