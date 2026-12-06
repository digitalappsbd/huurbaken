"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Lock } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { PROPERTY_TYPES, propertyStep } from "@/lib/lead-schema";
import { writeDraft } from "@/lib/draft";

const miniSchema = propertyStep.pick({ propertyType: true, postcode: true, houseNumber: true });

/** Hero entry point: first three answers, then hand off to the full form. */
export function MiniForm() {
  const t = useTranslations("miniForm");
  const tf = useTranslations("form");
  const tp = useTranslations("propertyTypes");
  const router = useRouter();
  const [values, setValues] = useState({ postcode: "", houseNumber: "", propertyType: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = miniSchema.safeParse(values);
    if (!res.success) {
      const errs: Record<string, string> = {};
      for (const issue of res.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      document.getElementById(`mini-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    writeDraft(values);
    router.push("/get-an-offer");
  }

  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((e) => { const next = { ...e }; delete next[k]; return next; });
  };

  return (
    <form onSubmit={onSubmit} noValidate className="card p-5 sm:p-6" aria-labelledby="mini-title">
      <h2 id="mini-title" className="font-display text-xl font-medium leading-snug sm:text-[1.35rem]">
        {t("title")}
      </h2>
      <p className="mt-1 text-sm text-slate">{t("subtitle")}</p>

      <div className="mt-5 grid grid-cols-[1fr_6.5rem] gap-3">
        <div>
          <label htmlFor="mini-postcode" className="field-label">{t("postcode")}</label>
          <input
            id="mini-postcode"
            className="input uppercase placeholder:normal-case"
            autoComplete="postal-code"
            placeholder={t("postcodePlaceholder")}
            value={values.postcode}
            onChange={set("postcode")}
            aria-invalid={!!errors.postcode}
            aria-describedby={errors.postcode ? "mini-postcode-err" : undefined}
          />
        </div>
        <div>
          <label htmlFor="mini-houseNumber" className="field-label">{t("houseNumber")}</label>
          <input
            id="mini-houseNumber"
            className="input"
            inputMode="text"
            autoComplete="address-line2"
            placeholder={t("houseNumberPlaceholder")}
            value={values.houseNumber}
            onChange={set("houseNumber")}
            aria-invalid={!!errors.houseNumber}
            aria-describedby={errors.houseNumber ? "mini-houseNumber-err" : undefined}
          />
        </div>
      </div>
      {(errors.postcode || errors.houseNumber) && (
        <p id={errors.postcode ? "mini-postcode-err" : "mini-houseNumber-err"} className="field-error" role="alert">
          {tf(`errors.${errors.postcode ?? errors.houseNumber}`)}
        </p>
      )}

      <div className="mt-3">
        <label htmlFor="mini-propertyType" className="field-label">{t("propertyType")}</label>
        <select
          id="mini-propertyType"
          className="input"
          value={values.propertyType}
          onChange={set("propertyType")}
          aria-invalid={!!errors.propertyType}
          aria-describedby={errors.propertyType ? "mini-propertyType-err" : undefined}
        >
          <option value="" disabled>{tf("select")}</option>
          {PROPERTY_TYPES.map((p) => (
            <option key={p} value={p}>{tp(p)}</option>
          ))}
        </select>
        {errors.propertyType && (
          <p id="mini-propertyType-err" className="field-error" role="alert">{tf(`errors.${errors.propertyType}`)}</p>
        )}
      </div>

      <button type="submit" className="btn btn-primary mt-5 w-full">
        {t("submit")}
        <ArrowRight aria-hidden className="size-4" />
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate">
        <Lock aria-hidden className="size-3.5" /> {t("note")}
      </p>
    </form>
  );
}
