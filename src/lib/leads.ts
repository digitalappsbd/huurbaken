import "server-only";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import type { Lead } from "./lead-schema";

/**
 * Persistence + notifications. Each integration is enabled by its env vars,
 * so the site works locally without any accounts and lights up in production.
 */
export function makeReference() {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `HB-${date}-${rand}`;
}

function supabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
}

function resend() {
  return process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
}

const FROM = process.env.LEADS_FROM_EMAIL ?? "Huurbaken <onboarding@resend.dev>";

export async function storeLead(lead: Lead, reference: string) {
  const db = supabase();
  if (!db) {
    console.info("[leads] Supabase not configured, lead logged only:", reference);
    return;
  }
  const { error } = await db.from("leads").insert({
    reference,
    locale: lead.locale,
    property_type: lead.propertyType,
    postcode: lead.postcode.toUpperCase().replace(/\s+/g, " "),
    house_number: lead.houseNumber,
    city: lead.city,
    units: Number(lead.units),
    rental_status: lead.rentalStatus,
    rent_segment: lead.rentSegment,
    monthly_rent: lead.monthlyRent || null,
    condition: lead.condition,
    reason: lead.reason,
    timeline: lead.timeline,
    asking_price: lead.askingPrice || null,
    notes: lead.notes || null,
    first_name: lead.firstName,
    last_name: lead.lastName,
    email: lead.email.toLowerCase(),
    phone: lead.phone,
    contact_preference: lead.contactPreference,
    consent_at: new Date().toISOString(),
  });
  if (error) throw new Error(`Supabase insert failed: ${error.message}`);
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function notifyLead(lead: Lead, reference: string) {
  const mail = resend();
  if (!mail) {
    console.info("[leads] Resend not configured, skipping emails for", reference);
    return;
  }
  const team = process.env.LEADS_NOTIFY_EMAIL;
  const rows = Object.entries(lead)
    .filter(([k]) => !["website", "startedAt", "consent"].includes(k))
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5A6672">${k}</td><td><b>${esc(String(v ?? ""))}</b></td></tr>`)
    .join("");

  const jobs: Promise<unknown>[] = [];
  if (team) {
    jobs.push(
      mail.emails.send({
        from: FROM,
        to: team,
        replyTo: lead.email,
        subject: `Nieuwe lead ${reference}: ${lead.propertyType}, ${lead.postcode} ${lead.city}`,
        html: `<h2 style="font-family:Georgia,serif;color:#0E2A3B">Nieuwe aanvraag ${reference}</h2><table style="font-family:Arial,sans-serif;font-size:14px">${rows}</table>`,
      }),
    );
  }

  const nl = lead.locale === "nl";
  jobs.push(
    mail.emails.send({
      from: FROM,
      to: lead.email,
      subject: nl
        ? `We hebben uw aanvraag ontvangen (${reference})`
        : `We've received your request (${reference})`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0E2A3B;line-height:1.6;max-width:560px">
        <p>${nl ? "Beste" : "Dear"} ${esc(lead.firstName)},</p>
        <p>${
          nl
            ? "Bedankt voor uw aanvraag bij Huurbaken. Uw persoonlijke adviseur neemt binnen één werkdag contact met u op. Binnen 48 uur ontvangt u een vrijblijvend bod."
            : "Thank you for your request to Huurbaken. Your personal advisor will contact you within one business day. You'll receive a no-obligation offer within 48 hours."
        }</p>
        <p>${nl ? "Referentienummer" : "Reference"}: <b>${reference}</b></p>
        <p>${nl ? "Met vriendelijke groet" : "Kind regards"},<br/>Team Huurbaken</p>
      </div>`,
    }),
  );

  const results = await Promise.allSettled(jobs);
  results
    .filter((r) => r.status === "rejected")
    .forEach((r) => console.error("[leads] email failed", (r as PromiseRejectedResult).reason));
}
