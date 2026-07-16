type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div
        className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-fg-subtle ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-border" />
        <span>{label}</span>
      </div>
      <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 max-w-xl text-base text-fg-muted sm:text-lg ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
