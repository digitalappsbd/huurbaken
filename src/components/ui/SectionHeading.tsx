import clsx from "clsx";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
  as: H = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={clsx("eyebrow", tone === "dark" && "!text-amber")}>{eyebrow}</p>
      )}
      <H
        className={clsx(
          "mt-4 font-display font-medium",
          H === "h1" ? "text-4xl sm:text-5xl lg:text-6xl leading-[1.05]" : "text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]",
          tone === "dark" ? "text-linen" : "text-ink",
        )}
      >
        {title}
      </H>
      {subtitle && (
        <p className={clsx("mt-5 text-lg leading-relaxed", tone === "dark" ? "text-linen/75" : "text-slate")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
