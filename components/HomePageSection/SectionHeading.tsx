type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto mb-10 max-w-2xl text-center" : "mb-10 max-w-2xl text-left"}>
      <p className="mb-3 font-label text-[10px] font-semibold tracking-[0.22em] text-[var(--color-primary)]">
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-[var(--color-ink)] max-md:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)]">{description}</p>
      )}
    </div>
  );
}
