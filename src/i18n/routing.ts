import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["nl", "en"],
  defaultLocale: "nl",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/how-it-works": { nl: "/hoe-het-werkt", en: "/how-it-works" },
    "/for-owners": { nl: "/voor-eigenaren", en: "/for-owners" },
    "/get-an-offer": { nl: "/bod-aanvragen", en: "/get-an-offer" },
    "/about": { nl: "/over-ons", en: "/about" },
    "/faq": { nl: "/veelgestelde-vragen", en: "/faq" },
    "/contact": "/contact",
    "/thank-you": { nl: "/bedankt", en: "/thank-you" },
    "/privacy": "/privacy",
    "/cookies": "/cookies",
    "/terms": { nl: "/voorwaarden", en: "/terms" },
    "/imprint": { nl: "/impressum", en: "/imprint" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
