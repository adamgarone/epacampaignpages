import { brand } from "@/data/shared";

interface CtaButtonsProps {
  primaryLabel: string;
  secondaryLabel: string;
  variant?: "hero" | "final";
  className?: string;
}

export function CtaButtons({
  primaryLabel,
  secondaryLabel,
  variant = "hero",
  className = "",
}: CtaButtonsProps) {
  return (
    <div className={`flex flex-col gap-4 sm:flex-row ${className}`}>
      <a
        href={brand.startPlanUrl}
        data-testid="button-start-plan"
        className="inline-flex items-center justify-center rounded-md bg-[hsl(var(--gold))] px-8 py-4 text-sm font-bold uppercase tracking-wide text-[hsl(var(--navy-deep))] shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[hsl(var(--gold-deep))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--gold))]"
      >
        {primaryLabel}
      </a>
      <a
        href={brand.bookConsultationUrl}
        data-testid="button-book-consultation"
        className={`inline-flex items-center justify-center rounded-md border px-8 py-4 text-sm font-medium transition-colors duration-150 ${
          variant === "hero"
            ? "border-white/35 text-white hover:bg-white/10"
            : "border-white/35 text-white hover:bg-white/10"
        }`}
      >
        {secondaryLabel}
      </a>
    </div>
  );
}
