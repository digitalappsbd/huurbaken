import { z } from "zod";

/**
 * Single source of truth for the lead form. Used by the client (per-step
 * validation) and by the API route (full validation). Error messages are
 * i18n keys under `form.errors.*`.
 */
export const PROPERTY_TYPES = ["apartment", "house", "building", "portfolio", "mixed"] as const;
export const RENTAL_STATUS = ["fully", "partly", "vacant"] as const;
export const RENT_SEGMENTS = ["social", "mid", "free", "unknown"] as const;
export const CONDITIONS = ["good", "average", "needsWork"] as const;
export const REASONS = ["regulation", "retirement", "inheritance", "portfolio", "liquidity", "other"] as const;
export const TIMELINES = ["asap", "3m", "6m", "explore"] as const;
export const CONTACT_PREFS = ["phone", "email"] as const;

// NL: 1234 AB  ·  DE: 12345
const POSTCODE = /^(?:[1-9]\d{3}\s?[A-Za-z]{2}|\d{5})$/;
const HOUSE_NUMBER = /^\d{1,5}(?:\s?[-/]?\s?[A-Za-z0-9]{1,6})?$/;
const PHONE = /^\+?\d[\d\s\-().]{7,19}$/;
const MONEY = /^\s*(?:\d{1,3}(?:[.,\s]?\d{3})*|\d+)(?:[.,]\d{1,2})?\s*$/;

const req = (max = 120) => z.string().trim().min(1, "required").max(max, "tooLong");
const optionalMoney = z
  .string()
  .trim()
  .max(16, "tooLong")
  .refine((v) => v === "" || MONEY.test(v), "number");
const choice = <T extends readonly [string, ...string[]]>(values: T) =>
  z.enum(values, { message: "required" });

export const propertyStep = z.object({
  propertyType: choice(PROPERTY_TYPES),
  postcode: req(10).regex(POSTCODE, "postcode"),
  houseNumber: req(12).regex(HOUSE_NUMBER, "houseNumber"),
  city: req(80),
  units: req(4)
    .regex(/^\d+$/, "units")
    .refine((v) => Number(v) >= 1 && Number(v) <= 500, "units"),
});

export const rentalStep = z.object({
  rentalStatus: choice(RENTAL_STATUS),
  rentSegment: choice(RENT_SEGMENTS),
  monthlyRent: optionalMoney,
  condition: choice(CONDITIONS),
});

export const situationStep = z.object({
  reason: choice(REASONS),
  timeline: choice(TIMELINES),
  askingPrice: optionalMoney,
  notes: z.string().trim().max(1000, "tooLong"),
});

export const contactStep = z.object({
  firstName: req(60),
  lastName: req(80),
  email: req(160).pipe(z.email("email")),
  phone: req(24).regex(PHONE, "phone"),
  contactPreference: choice(CONTACT_PREFS),
  consent: z.literal(true, { message: "consent" }),
});

export const STEPS = [
  { id: "property", schema: propertyStep },
  { id: "rental", schema: rentalStep },
  { id: "situation", schema: situationStep },
  { id: "contact", schema: contactStep },
] as const;

export type StepId = (typeof STEPS)[number]["id"];

export const leadSchema = z.object({
  ...propertyStep.shape,
  ...rentalStep.shape,
  ...situationStep.shape,
  ...contactStep.shape,
  locale: z.enum(["nl", "en"]),
  // Anti-spam: honeypot must stay empty, startedAt is when the form mounted.
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().int().positive(),
});

export type Lead = z.infer<typeof leadSchema>;

export type LeadDraft = {
  [K in keyof Omit<Lead, "consent" | "locale" | "startedAt" | "website">]: string;
} & { consent: boolean };

export const EMPTY_DRAFT: LeadDraft = {
  propertyType: "",
  postcode: "",
  houseNumber: "",
  city: "",
  units: "1",
  rentalStatus: "",
  rentSegment: "",
  monthlyRent: "",
  condition: "",
  reason: "",
  timeline: "",
  askingPrice: "",
  notes: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  contactPreference: "phone",
  consent: false,
} as unknown as LeadDraft;

export const contactSchema = z.object({
  name: req(120),
  email: req(160).pipe(z.email("email")),
  phone: z
    .string()
    .trim()
    .max(24, "tooLong")
    .refine((v) => v === "" || PHONE.test(v), "phone"),
  message: req(2000),
  locale: z.enum(["nl", "en"]),
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().int().positive(),
});

export const DRAFT_KEY = "hb-lead-draft";
export const THANKS_KEY = "hb-lead-thanks";

const ERROR_CODES = new Set(["required", "postcode", "houseNumber", "email", "phone", "number", "units", "consent", "tooLong"]);
/** Collapse zod issues into { field: i18nErrorCode } so the client can always translate them. */
export function issuesToFields(issues: { path: PropertyKey[]; message: string }[]) {
  const fields: Record<string, string> = {};
  for (const i of issues) {
    const key = String(i.path[0]);
    fields[key] ??= ERROR_CODES.has(i.message) ? i.message : "required";
  }
  return fields;
}
