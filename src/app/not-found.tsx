// Fallback for requests that never reach a locale (middleware normally redirects).
export default function GlobalNotFound() {
  return (
    <html lang="nl">
      <body style={{ fontFamily: "system-ui", padding: "4rem 1rem", textAlign: "center" }}>
        <h1>404</h1>
        <p>
          <a href="/nl">Huurbaken (NL)</a> · <a href="/en">Huurbaken (EN)</a>
        </p>
      </body>
    </html>
  );
}
