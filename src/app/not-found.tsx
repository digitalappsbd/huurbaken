import Link from "next/link";

// Fallback for requests that never reach a locale (middleware normally redirects).
export default function GlobalNotFound() {
  return (
    <html lang="nl">
      <body style={{ fontFamily: "system-ui", padding: "4rem 1rem", textAlign: "center" }}>
        <h1>404</h1>
        <p>
          <Link href="/nl">Huurbaken (NL)</Link> · <Link href="/en">Huurbaken (EN)</Link>
        </p>
      </body>
    </html>
  );
}
