import { getTranslations } from "next-intl/server";

export async function LegalPage({ kind }: { kind: "privacy" | "cookies" | "terms" }) {
  const t = await getTranslations("legal");
  const meta = await getTranslations("meta");
  const sections = t.raw(kind) as { h: string; p: string }[];
  return (
    <section className="container-x py-12 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-medium sm:text-5xl">{meta(`${kind}.title`)}</h1>
        <p className="mt-3 text-sm text-slate">{t("updated")}</p>
        <p className="mt-6 rounded-xl border border-amber/50 bg-amber-soft/50 px-4 py-3 text-sm">{t("notice")}</p>
        <div className="prose-legal mt-4">
          {sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
