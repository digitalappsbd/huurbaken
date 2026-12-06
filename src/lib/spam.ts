/** Lightweight, dependency-free spam protection for the public forms. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = Number(process.env.FORM_RATE_LIMIT ?? 5);
const hits = new Map<string, number[]>();

export function clientIp(req: Request) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

/** In-memory sliding window. Per serverless instance, good enough as a first line. */
export function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_PER_WINDOW;
}

/** Bots fill hidden fields and submit within milliseconds of page load. */
export function looksLikeBot(honeypot: string | undefined, startedAt: number) {
  return Boolean(honeypot) || Date.now() - startedAt < 2500;
}
