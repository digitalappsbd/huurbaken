import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead-schema";
import { makeReference, notifyLead, storeLead } from "@/lib/leads";
import { clientIp, isRateLimited, looksLikeBot } from "@/lib/spam";

export async function POST(req: Request) {
  if (isRateLimited(`lead:${clientIp(req)}`)) {
    return NextResponse.json({ ok: false, error: "rateLimit" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return NextResponse.json({ ok: false, error: "validation", fields }, { status: 422 });
  }

  const lead = parsed.data;
  const reference = makeReference();

  // Pretend success to bots so they don't retry, but store nothing.
  if (looksLikeBot(lead.website, lead.startedAt)) {
    return NextResponse.json({ ok: true, reference });
  }

  try {
    await storeLead(lead, reference);
  } catch (err) {
    console.error("[leads] store failed", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
  await notifyLead(lead, reference);

  return NextResponse.json({ ok: true, reference });
}
