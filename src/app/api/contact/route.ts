import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/lead-schema";
import { clientIp, isRateLimited, looksLikeBot } from "@/lib/spam";

export async function POST(req: Request) {
  if (isRateLimited(`contact:${clientIp(req)}`)) {
    return NextResponse.json({ ok: false, error: "rateLimit" }, { status: 429 });
  }
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return NextResponse.json({ ok: false, error: "validation", fields }, { status: 422 });
  }
  const msg = parsed.data;
  if (looksLikeBot(msg.website, msg.startedAt)) return NextResponse.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_NOTIFY_EMAIL;
  if (key && to) {
    try {
      await new Resend(key).emails.send({
        from: process.env.LEADS_FROM_EMAIL ?? "Huurbaken <onboarding@resend.dev>",
        to,
        replyTo: msg.email,
        subject: `Contactformulier: ${msg.name}`,
        text: `${msg.name} <${msg.email}> ${msg.phone}\n\n${msg.message}`,
      });
    } catch (err) {
      console.error("[contact] email failed", err);
      return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
    }
  } else {
    console.info("[contact] Resend not configured, message from", msg.email);
  }
  return NextResponse.json({ ok: true });
}
