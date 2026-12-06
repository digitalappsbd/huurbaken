import { notFound } from "next/navigation";

// Catch unknown localized paths so they render the branded [locale]/not-found page.
export default function CatchAll() {
  notFound();
}
