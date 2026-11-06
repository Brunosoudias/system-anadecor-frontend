type Props = {
  kicker?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export default function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
}: Props) {
  const alignment =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";

  return (
    <div className={`mb-14 flex max-w-2xl flex-col gap-4 ${alignment}`}>
      {kicker && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {kicker}
        </span>
      )}
      <h2 className="text-balance font-serif text-3xl font-semibold text-ink-900 md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-pretty leading-relaxed text-ink-500">{description}</p>
      )}
    </div>
  );
}
