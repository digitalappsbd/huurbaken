"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import { Link, usePathname } from "@/i18n/navigation";

/** Mobile-only bottom bar that keeps the primary conversion one tap away. */
export function StickyCta() {
  const t = useTranslations("stickyCta");
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hidden = pathname === "/get-an-offer" || pathname === "/thank-you";

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden={!visible}
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-linen/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 md:hidden",
        "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold leading-snug">{t("text")}</p>
        <Link href="/get-an-offer" className="btn btn-primary min-h-11 px-4 text-sm" tabIndex={visible ? 0 : -1}>
          {t("button")}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </div>
  );
}
