import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  ArrowRight,
  Check,
  Users,
  Timer,
  Euro,
  Handshake,
  KeyRound,
  Landmark,
  Building2,
  Briefcase,
  X as XIcon,
  Quote,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { MiniForm } from "@/components/forms/MiniForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { FaqList, type FaqItem } from "@/components/ui/FaqList";

type Item = { title: string; text: string };

/* ───────────────────────── Hero ───────────────────────── */
export async function Hero() {
  const t = await getTranslations("hero");
  const bullets = t.raw("bullets") as string[];

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="beacon-glow pointer-events-none absolute -left-40 -top-40 size-[36rem] opacity-60" />
      <div className="container-x relative grid gap-10 pt-8 pb-16 sm:pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-14 lg:pb-24">
        <div className="flex flex-col justify-center">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="mt-5 font-display text-[2.6rem] font-medium leading-[1.02] sm:text-6xl lg:text-[4.25rem]">
            {t("titleStart")}{" "}
            <span className="relative whitespace-nowrap italic text-canal">
              {t("titleHighlight")}
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-3 w-full text-amber"
              >
                <path d="M2 9C60 3 140 2 298 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate sm:text-xl">{t("subtitle")}</p>
          <ul className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 font-semibold">
                <span className="flex size-6 items-center justify-center rounded-full bg-canal text-linen">
                  <Check aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[var(--shadow-lift)] lg:block">
            <Image
              src="/images/hero-canal.jpg"
              alt={t("imageAlt")}
              fill
              priority
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <div className="absolute right-5 top-5 rounded-2xl bg-linen/95 px-4 py-3 shadow-lg backdrop-blur">
              <p className="font-display text-lg font-semibold leading-none">{t("badgeTitle")}</p>
              <p className="mt-1 text-xs font-semibold text-slate">{t("badgeText")}</p>
            </div>
          </div>
          <div className="relative lg:absolute lg:-bottom-8 lg:-left-16 lg:w-[23rem]">
            <MiniForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Trust bar ───────────────────────── */
export async function TrustBar() {
  const t = await getTranslations("trust");
  const c = await getTranslations("common");
  const items = t.raw("items") as { value: string; label: string }[];
  return (
    <section aria-label={t("label")} className="border-y border-line bg-sand/50">
      <div className="container-x py-8">
        <dl className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
          {items.map((s, i) => (
            <div key={i} className="px-2 text-center md:border-l md:border-line md:first:border-l-0">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-3xl font-semibold sm:text-4xl">{s.value}</span>
                <span className="mt-1 block text-sm font-medium text-slate">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-center text-[0.7rem] uppercase tracking-widest text-slate/70">{c("testData")}</p>
      </div>
    </section>
  );
}

/* ───────────────────────── USPs ───────────────────────── */
const USP_ICONS = [Users, Timer, Euro, Handshake];

export async function Usps() {
  const t = await getTranslations("usp");
  const items = t.raw("items") as Item[];
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} className="lg:sticky lg:top-28 lg:self-start" />
        <ul className="grid gap-5 sm:grid-cols-2">
          {items.map((item, i) => {
            const Icon = USP_ICONS[i];
            return (
              <Reveal as="li" key={item.title} delay={i * 0.06} className="card p-6 sm:p-7">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-soft text-ink">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{item.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── Steps ───────────────────────── */
export async function Steps({ withCta = true }: { withCta?: boolean }) {
  const t = await getTranslations("steps");
  const items = t.raw("items") as (Item & { time: string })[];
  return (
    <section className="bg-ink text-linen">
      <div className="container-x py-20 sm:py-28">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} tone="dark" />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="absolute top-7 right-8 left-8 hidden h-px bg-gradient-to-r from-amber/60 via-linen/20 to-linen/5 lg:block" />
          {items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative">
              <span className="relative z-10 flex size-14 items-center justify-center rounded-full bg-amber font-display text-2xl font-semibold text-ink ring-8 ring-ink">
                {i + 1}
              </span>
              <p className="mt-6 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber">
                {s.time}
              </p>
              <h3 className="mt-3 font-display text-2xl font-medium">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-linen/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        {withCta && (
          <div className="mt-14">
            <Link href="/get-an-offer" className="btn btn-primary">
              {t("cta")}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Segments ───────────────────────── */
const SEGMENT_ICONS = [KeyRound, Landmark, Briefcase, Building2];

export async function Segments() {
  const t = await getTranslations("segments");
  const items = t.raw("items") as Item[];
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[1.75rem]">
            <Image src="/images/house-keys.jpg" alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-end">
          <ul className="grid gap-4 sm:grid-cols-2">
            {items.map((item, i) => {
              const Icon = SEGMENT_ICONS[i];
              return (
                <Reveal as="li" key={item.title} delay={i * 0.06} className="rounded-[var(--radius-card)] border border-line p-6 transition-colors hover:bg-white">
                  <Icon aria-hidden className="size-7 text-canal" />
                  <h3 className="mt-4 font-display text-xl font-medium">{item.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">{item.text}</p>
                </Reveal>
              );
            })}
          </ul>
          <Link href="/for-owners" className="mt-8 inline-flex items-center gap-2 self-start font-bold text-ink underline decoration-amber decoration-2 underline-offset-8 hover:decoration-ink">
            {t("cta")}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Comparison ───────────────────────── */
export async function Comparison() {
  const t = await getTranslations("comparison");
  const rows = t.raw("rows") as { feature: string; us: string; market: string }[];
  return (
    <section className="bg-sand/50">
      <div className="container-x py-20 sm:py-28">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} align="center" />
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-[var(--shadow-card)]">
          <table className="w-full text-left">
            <caption className="sr-only">{t("title")}</caption>
            <thead>
              <tr className="border-b border-line text-sm">
                <th scope="col" className="w-[34%] p-4 sm:p-5"><span className="sr-only">—</span></th>
                <th scope="col" className="bg-ink p-4 font-display text-lg font-medium text-linen sm:p-5">{t("colUs")}</th>
                <th scope="col" className="p-4 font-display text-lg font-medium text-slate sm:p-5">{t("colMarket")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature} className="border-b border-line last:border-0">
                  <th scope="row" className="p-4 text-sm font-semibold sm:p-5 sm:text-base">{r.feature}</th>
                  <td className="bg-ink/[0.03] p-4 sm:p-5">
                    <span className="flex items-start gap-2 text-sm font-bold sm:text-base">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-canal" strokeWidth={3} />
                      {r.us}
                    </span>
                  </td>
                  <td className="p-4 sm:p-5">
                    <span className="flex items-start gap-2 text-sm text-slate sm:text-base">
                      <XIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-[#c0533a]" strokeWidth={3} />
                      {r.market}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Testimonials ───────────────────────── */
export async function Testimonials() {
  const t = await getTranslations("testimonials");
  const items = t.raw("items") as { quote: string; name: string; role: string }[];
  return (
    <section className="container-x py-20 sm:py-28">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal as="li" key={item.name} delay={i * 0.08} className="card flex flex-col p-7">
            <Quote aria-hidden className="size-8 text-amber" />
            <blockquote className="mt-4 flex-1 font-display text-lg leading-relaxed">“{item.quote}”</blockquote>
            <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <Image
                src={`/images/person-${i + 1}.jpg`}
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold">{item.name}</p>
                <p className="text-sm text-slate">{item.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
      <p className="mt-6 text-sm text-slate/80">{t("disclaimer")}</p>
    </section>
  );
}

/* ───────────────────────── FAQ teaser ───────────────────────── */
export async function FaqTeaser() {
  const t = await getTranslations("faqTeaser");
  const tf = await getTranslations("faq");
  const items = (tf.raw("items") as FaqItem[]).slice(0, 5);
  return (
    <section className="container-x pb-4">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={tf("intro")} />
          <Link href="/faq" className="btn btn-ghost mt-8">
            {t("more")}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <FaqList items={items} />
      </div>
    </section>
  );
}
