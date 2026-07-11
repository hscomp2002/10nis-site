export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-white px-4 py-1.5 text-sm text-body">
      {children}
    </span>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Badge>{eyebrow}</Badge>
      <h2
        className={`mt-6 text-[32px] font-semibold leading-[1.15] tracking-tight sm:text-[40px] lg:text-[56px] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base ${light ? "text-white/70" : "text-body"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
