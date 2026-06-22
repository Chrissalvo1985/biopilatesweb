import { AnimateIn } from "./AnimateIn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  variant = "light",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  variant?: "light" | "dark";
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const isDark = variant === "dark";

  return (
    <AnimateIn className={`max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${
            isDark ? "text-bio-green-light" : "text-bio-green"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl ${
          isDark ? "text-white" : "text-bio-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            isDark ? "text-white/70" : "text-bio-grey"
          }`}
        >
          {description}
        </p>
      )}
    </AnimateIn>
  );
}
