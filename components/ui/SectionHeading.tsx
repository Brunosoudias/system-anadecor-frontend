type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`mb-12 max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl text-brand-text md:text-4xl lg:text-[2.5rem] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 font-sans text-base leading-relaxed text-brand-text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
