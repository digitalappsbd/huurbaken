"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { THANKS_KEY } from "@/lib/lead-schema";

export function ThankYouHeading() {
  const t = useTranslations("thankYou");
  const [data, setData] = useState<{ name?: string; reference?: string } | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(THANKS_KEY);
      if (raw) setData(JSON.parse(raw));
    } catch {}
  }, []);

  return (
    <>
      <h1 className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
        {data?.name ? t("title", { name: data.name }) : t("titleFallback")}
      </h1>
      <p className="mt-5 text-lg text-slate">{t("text")}</p>
      {data?.reference && (
        <p className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-[var(--shadow-card)]">
          <span className="text-slate">{t("reference")}:</span>
          <strong className="font-mono tracking-wide">{data.reference}</strong>
        </p>
      )}
    </>
  );
}
