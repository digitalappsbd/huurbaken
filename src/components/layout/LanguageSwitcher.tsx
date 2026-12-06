"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import clsx from "clsx";

const LABELS: Record<Locale, { short: string; long: string }> = {
  nl: { short: "NL", long: "Nederlands" },
  en: { short: "EN", long: "English" },
};

export function LanguageSwitcher({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    startTransition(() => {
      // Same page, other language: next-intl maps the internal pathname to the localized slug.
      router.replace(pathname as never, { locale: next, scroll: false });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={clsx(
        "inline-flex items-center rounded-full p-1 text-xs font-bold",
        tone === "light" ? "bg-sand/70" : "bg-white/10",
        isPending && "opacity-60",
        className,
      )}
    >
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            onClick={() => switchTo(l)}
            aria-pressed={active}
            className={clsx(
              "min-w-10 rounded-full px-3 py-1.5 transition-colors",
              active
                ? tone === "light"
                  ? "bg-ink text-linen"
                  : "bg-linen text-ink"
                : tone === "light"
                  ? "text-ink/70 hover:text-ink"
                  : "text-linen/70 hover:text-linen",
            )}
          >
            {LABELS[l].short}
            <span className="sr-only"> {LABELS[l].long}</span>
          </button>
        );
      })}
    </div>
  );
}
