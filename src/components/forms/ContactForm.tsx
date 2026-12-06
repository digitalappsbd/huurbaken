"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LoaderCircle, Send, CircleCheck } from "lucide-react";
import { contactSchema } from "@/lib/lead-schema";

export function ContactForm() {
  const t = useTranslations("contactPage");
  const tf = useTranslations("form");
  const locale = useLocale();
  const startedAt = useRef(Date.now());
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const payload = { ...values, locale, startedAt: startedAt.current };
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
    } catch (err) {
      setErrors({ form: String(err).includes("429") ? "rateLimit" : "server" });
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="card flex items-start gap-4 p-7">
        <CircleCheck aria-hidden className="size-7 shrink-0 text-canal" />
        <p className="text-lg">{t("sent")}</p>
      </div>
    );
  }

  const field = (name: "name" | "email" | "phone", label: string, type = "text", autoComplete?: string) => (
    <div>
      <label htmlFor={`c-${name}`} className="field-label">{label}</label>
      <input
        id={`c-${name}`}
        type={type}
        autoComplete={autoComplete}
        className="input"
        value={values[name]}
        onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `c-${name}-err` : undefined}
      />
      {errors[name] && <p id={`c-${name}-err`} className="field-error" role="alert">{tf(`errors.${errors[name]}`)}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card grid gap-5 p-6 sm:p-8">
      <h2 className="font-display text-2xl font-medium">{t("formTitle")}</h2>
      {field("name", t("name"), "text", "name")}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("email", t("email"), "email", "email")}
        {field("phone", t("phone"), "tel", "tel")}
      </div>
      <div>
        <label htmlFor="c-message" className="field-label">{t("message")}</label>
        <textarea
          id="c-message"
          rows={5}
          className="input resize-y"
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "c-message-err" : undefined}
        />
        {errors.message && <p id="c-message-err" className="field-error" role="alert">{tf(`errors.${errors.message}`)}</p>}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))} />
      </div>
      {errors.form && (
        <p role="alert" className="rounded-xl bg-[#fef3f2] px-4 py-3 text-sm font-semibold text-[#b42318]">{tf(`errors.${errors.form}`)}</p>
      )}
      <button type="submit" className="btn btn-dark justify-self-start" disabled={state === "sending"}>
        {state === "sending" ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : <Send aria-hidden className="size-4" />}
        {state === "sending" ? t("sending") : t("send")}
      </button>
    </form>
  );
}
