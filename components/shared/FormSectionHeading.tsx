import type { LucideIcon } from "lucide-react";

export function FormSectionHeading({
  title,
  icon: Icon,
}: {
  title: string;
  icon: LucideIcon;
}) {
  return (
    <div className="mb-5 flex items-center gap-3 border-b border-line/80 pb-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold/10 text-gold-dark">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h2 className="text-base font-bold tracking-tight text-ink">{title}</h2>
    </div>
  );
}
