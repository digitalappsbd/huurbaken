"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, Building, Building2, Home, Layers, Store, LoaderCircle, Lock } from "lucide-react";
import { track } from "@vercel/analytics";
import clsx from "clsx";
import { Link, useRouter } from "@/i18n/navigation";
import {
  CONDITIONS,
  CONTACT_PREFS,
  PROPERTY_TYPES,
  REASONS,
  RENTAL_STATUS,
  RENT_SEGMENTS,
  STEPS,
  THANKS_KEY,
  TIMELINES,
  EMPTY_DRAFT,
  type LeadDraft,
} from "@/lib/lead-schema";
import { clearDraft, readDraft, writeDraft } from "@/lib/draft";

type Errors = Partial<Record<keyof LeadDraft | "form", string>>;

const PROPERTY_ICONS = {
  apartment: Building,
  house: Home,
  building: Building2,
  portfolio: Layers,
  mixed: Store,
} as const;

export function LeadForm() {
  const t = useTranslations("form");
  const tp = useTranslations("propertyTypes");
  const locale = useLocale();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [values, setValues] = useState<LeadDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(Date.now());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Hydrate from sessionStorage after mount (also picks up the hero mini form).
  useEffect(() => {
    setValues(readDraft());
  }, []);

  // Move focus to the step heading when the step changes (screen readers + keyboard).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
    headingRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [step]);

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  function set<K extends keyof LeadDraft>(key: K, value: LeadDraft[K]) {
    setValues((v) => {
      const next = { ...v, [key]: value };
      writeDraft(next);
      return next;
    });
    if (errors[key]) setErrors(({ [key]: _omit, ...rest }) => rest);
  }

  function validate(index: number) {
    const { schema } = STEPS[index];
    const res = schema.safeParse(values);
    if (res.success) return true;
    const errs: Errors = {};
    for (const issue of res.error.issues) {
      const k = String(issue.path[0]) as keyof LeadDraft;
      errs[k] ??= issue.message;
    }
    setErrors(errs);
    const first = Object.keys(errs)[0];
    requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.focus();
    });
    return false;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate(step)) return;
    if (!isLast) {
      setStep((s) => s + 1);
      track("lead_step", { step: STEPS[step + 1].id });
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale, website: honeypot, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.error === "validation" && data.fields) {
          setErrors(data.fields);
          const idx = STEPS.findIndex((s) => Object.keys(data.fields).some((f) => f in s.schema.shape));
          if (idx >= 0) setStep(idx);
        } else {
          setErrors({ form: res.status === 429 ? "rateLimit" : "server" });
        }
        return;
      }
      try {
        sessionStorage.setItem(THANKS_KEY, JSON.stringify({ name: values.firstName, reference: data.reference }));
      } catch {}
      clearDraft();
      track("lead_submitted", { propertyType: values.propertyType, locale });
      router.push("/thank-you");
    } catch {
      setErrors({ form: "server" });
    } finally {
      setSubmitting(false);
    }
  }

  const err = (k: keyof LeadDraft) => (errors[k] ? t(`errors.${errors[k]}`) : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="card overflow-hidden" aria-labelledby="lead-step-title">
      {/* Progress */}
      <div className="border-b border-line bg-linen/60 px-5 py-4 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-wider text-slate" aria-live="polite">
          {t("stepOf", { current: step + 1, total: STEPS.length })}
        </p>
        <ol className="mt-3 grid grid-cols-4 gap-2">
          {STEPS.map((s, i) => (
            <li key={s.id} className="min-w-0">
              <span
                className={clsx(
                  "block h-1.5 rounded-full transition-colors duration-500",
                  i < step ? "bg-canal" : i === step ? "bg-amber" : "bg-line",
                )}
              />
              <span
                className={clsx(
                  "mt-2 hidden items-center gap-1 truncate text-xs font-semibold sm:flex",
                  i <= step ? "text-ink" : "text-slate/70",
                )}
                aria-current={i === step ? "step" : undefined}
              >
                {i < step && <Check aria-hidden className="size-3 text-canal" strokeWidth={3} />}
                {t(`steps.${s.id}`)}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="px-5 py-7 sm:px-8 sm:py-9">
        <h2
          id="lead-step-title"
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-2xl font-medium outline-none sm:text-3xl"
        >
          {t(`stepTitles.${current.id}`)}
        </h2>

        <div className="mt-7 grid gap-5" key={current.id}>
          {current.id === "property" && (
            <>
              <Fieldset legend={t("fields.propertyType")} error={err("propertyType")} name="propertyType">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {PROPERTY_TYPES.map((p, i) => {
                    const Icon = PROPERTY_ICONS[p];
                    return (
                      <label key={p} className="choice">
                        <input
                          type="radio"
                          name="propertyType"
                          value={p}
                          checked={values.propertyType === p}
                          onChange={() => set("propertyType", p)}
                          data-field={i === 0 ? "propertyType" : undefined}
                          className="sr-only"
                        />
                        <Icon aria-hidden className="size-5 shrink-0 text-canal" />
                        {tp(p)}
                      </label>
                    );
                  })}
                </div>
              </Fieldset>
              <div className="grid gap-5 sm:grid-cols-[1fr_1fr]">
                <TextField
                  name="postcode"
                  label={t("fields.postcode")}
                  value={values.postcode}
                  onChange={(v) => set("postcode", v)}
                  error={err("postcode")}
                  autoComplete="postal-code"
                  placeholder="1234 AB"
                  className="uppercase placeholder:normal-case"
                />
                <TextField
                  name="houseNumber"
                  label={t("fields.houseNumber")}
                  value={values.houseNumber}
                  onChange={(v) => set("houseNumber", v)}
                  error={err("houseNumber")}
                  placeholder="12A"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-[1fr_1fr]">
                <TextField
                  name="city"
                  label={t("fields.city")}
                  value={values.city}
                  onChange={(v) => set("city", v)}
                  error={err("city")}
                  autoComplete="address-level2"
                />
                <TextField
                  name="units"
                  label={t("fields.units")}
                  hint={t("fields.unitsHint")}
                  value={values.units}
                  onChange={(v) => set("units", v.replace(/[^\d]/g, ""))}
                  error={err("units")}
                  inputMode="numeric"
                />
              </div>
            </>
          )}

          {current.id === "rental" && (
            <>
              <ChoiceGroup
                name="rentalStatus"
                legend={t("fields.rentalStatus")}
                options={RENTAL_STATUS.map((o) => ({ value: o, label: t(`options.rentalStatus.${o}`) }))}
                value={values.rentalStatus}
                onChange={(v) => set("rentalStatus", v)}
                error={err("rentalStatus")}
                cols={3}
              />
              <SelectField
                name="rentSegment"
                label={t("fields.rentSegment")}
                placeholder={t("select")}
                options={RENT_SEGMENTS.map((o) => ({ value: o, label: t(`options.rentSegment.${o}`) }))}
                value={values.rentSegment}
                onChange={(v) => set("rentSegment", v)}
                error={err("rentSegment")}
              />
              <TextField
                name="monthlyRent"
                label={t("fields.monthlyRent")}
                hint={t("fields.monthlyRentHint")}
                value={values.monthlyRent}
                onChange={(v) => set("monthlyRent", v)}
                error={err("monthlyRent")}
                inputMode="decimal"
                prefix="€"
              />
              <ChoiceGroup
                name="condition"
                legend={t("fields.condition")}
                options={CONDITIONS.map((o) => ({ value: o, label: t(`options.condition.${o}`) }))}
                value={values.condition}
                onChange={(v) => set("condition", v)}
                error={err("condition")}
                cols={3}
              />
            </>
          )}

          {current.id === "situation" && (
            <>
              <SelectField
                name="reason"
                label={t("fields.reason")}
                placeholder={t("select")}
                options={REASONS.map((o) => ({ value: o, label: t(`options.reason.${o}`) }))}
                value={values.reason}
                onChange={(v) => set("reason", v)}
                error={err("reason")}
              />
              <ChoiceGroup
                name="timeline"
                legend={t("fields.timeline")}
                options={TIMELINES.map((o) => ({ value: o, label: t(`options.timeline.${o}`) }))}
                value={values.timeline}
                onChange={(v) => set("timeline", v)}
                error={err("timeline")}
                cols={2}
              />
              <TextField
                name="askingPrice"
                label={t("fields.askingPrice")}
                hint={t("fields.askingPriceHint")}
                value={values.askingPrice}
                onChange={(v) => set("askingPrice", v)}
                error={err("askingPrice")}
                inputMode="decimal"
                prefix="€"
              />
              <div>
                <label htmlFor="f-notes" className="field-label">{t("fields.notes")}</label>
                <textarea
                  id="f-notes"
                  data-field="notes"
                  rows={3}
                  maxLength={1000}
                  className="input resize-y"
                  placeholder={t("fields.notesPlaceholder")}
                  value={values.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  aria-invalid={!!errors.notes}
                />
              </div>
            </>
          )}

          {current.id === "contact" && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  name="firstName"
                  label={t("fields.firstName")}
                  value={values.firstName}
                  onChange={(v) => set("firstName", v)}
                  error={err("firstName")}
                  autoComplete="given-name"
                />
                <TextField
                  name="lastName"
                  label={t("fields.lastName")}
                  value={values.lastName}
                  onChange={(v) => set("lastName", v)}
                  error={err("lastName")}
                  autoComplete="family-name"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  name="email"
                  type="email"
                  label={t("fields.email")}
                  value={values.email}
                  onChange={(v) => set("email", v)}
                  error={err("email")}
                  autoComplete="email"
                  inputMode="email"
                />
                <TextField
                  name="phone"
                  type="tel"
                  label={t("fields.phone")}
                  value={values.phone}
                  onChange={(v) => set("phone", v)}
                  error={err("phone")}
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="06 12345678"
                />
              </div>
              <ChoiceGroup
                name="contactPreference"
                legend={t("fields.contactPreference")}
                options={CONTACT_PREFS.map((o) => ({ value: o, label: t(`options.contactPreference.${o}`) }))}
                value={values.contactPreference}
                onChange={(v) => set("contactPreference", v)}
                error={err("contactPreference")}
                cols={2}
              />
              {/* Honeypot: hidden from humans and assistive tech */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="f-website">{t("fields.website")}</label>
                <input
                  id="f-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div>
                <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-relaxed">
                  <input
                    type="checkbox"
                    data-field="consent"
                    checked={values.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? "f-consent-err" : undefined}
                    className="mt-1 size-5 shrink-0 accent-ink"
                  />
                  <span>
                    {t("fields.consent")}{" "}
                    <Link href="/privacy" target="_blank" className="font-semibold underline decoration-amber decoration-2 underline-offset-4">
                      {t("fields.consentLink")}
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p id="f-consent-err" className="field-error" role="alert">{err("consent")}</p>
                )}
              </div>
            </>
          )}
        </div>

        {errors.form && (
          <p role="alert" className="mt-6 rounded-xl bg-[#fef3f2] px-4 py-3 text-sm font-semibold text-[#b42318]">
            {t(`errors.${errors.form}`)}
          </p>
        )}

        <div className="mt-9 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button type="button" className="btn btn-ghost" onClick={() => setStep((s) => s - 1)} disabled={submitting}>
              <ArrowLeft aria-hidden className="size-4" />
              {t("back")}
            </button>
          ) : (
            <span className="hidden items-center gap-1.5 text-sm text-slate sm:inline-flex">
              <Lock aria-hidden className="size-3.5" /> {t("privacyNote")}
            </span>
          )}
          <button type="submit" className={clsx("btn", isLast ? "btn-primary" : "btn-dark")} disabled={submitting}>
            {submitting ? (
              <>
                <LoaderCircle aria-hidden className="size-4 animate-spin" />
                {t("submitting")}
              </>
            ) : (
              <>
                {isLast ? t("submit") : t("next")}
                <ArrowRight aria-hidden className="size-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

/* ───────────── Field primitives ───────────── */

function TextField({
  name,
  label,
  value,
  onChange,
  error,
  hint,
  type = "text",
  prefix,
  className,
  ...rest
}: {
  name: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  type?: string;
  prefix?: string;
  className?: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "decimal" | "email" | "tel";
  placeholder?: string;
}) {
  const id = `f-${name}`;
  const describedBy = [error && `${id}-err`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <div className="relative">
        {prefix && (
          <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate">
            {prefix}
          </span>
        )}
        <input
          id={id}
          name={name}
          data-field={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={clsx("input", prefix && "pl-9", className)}
          {...rest}
        />
      </div>
      {hint && !error && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-err`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

function SelectField({
  name,
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  label: string;
  placeholder: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <select
        id={id}
        data-field={name}
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <p id={`${id}-err`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

function Fieldset({ legend, error, name, children }: { legend: string; error?: string; name: string; children: ReactNode }) {
  return (
    <fieldset aria-describedby={error ? `f-${name}-err` : undefined}>
      <legend className="field-label">{legend}</legend>
      {children}
      {error && <p id={`f-${name}-err`} className="field-error" role="alert">{error}</p>}
    </fieldset>
  );
}

function ChoiceGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  cols = 2,
}: {
  name: string;
  legend: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  cols?: 2 | 3;
}) {
  return (
    <Fieldset legend={legend} error={error} name={name}>
      <div className={clsx("grid gap-2.5", cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {options.map((o, i) => (
          <label key={o.value} className="choice">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              data-field={i === 0 ? name : undefined}
            />
            {o.label}
          </label>
        ))}
      </div>
    </Fieldset>
  );
}
