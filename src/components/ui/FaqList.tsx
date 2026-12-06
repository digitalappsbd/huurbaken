import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

/** Native <details> accordion: accessible and works without JavaScript. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details key={i} className="group py-1" name="faq">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg font-medium sm:text-xl [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-linen">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 pr-12 leading-relaxed text-slate">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
