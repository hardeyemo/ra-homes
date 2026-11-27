"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight, Check, Globe2, MapPin } from "lucide-react";
import { REGIONS } from "@/lib/constants";

export function RegionSelectionPanel({ selectedState }: { selectedState?: string }) {
  const router = useRouter();
  const choose = (state: string) => {
    const query = state ? `?state=${encodeURIComponent(state)}` : "";
    router.push(`/${query}#properties`);
  };

  return (
    <section aria-label="Choose a region" className="container py-6 md:py-9">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_50px_hsl(var(--ink)/0.06)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full border border-gold/15 sm:-right-10 sm:-top-36 sm:h-80 sm:w-80" />
        <div className="relative grid gap-5 p-4 sm:p-6 lg:grid-cols-[0.8fr_2fr] lg:items-center lg:gap-8 lg:p-7">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-gold"><MapPin className="h-5 w-5" /></span>
            <div>
              <h2 className="font-display text-xl font-bold leading-tight sm:text-2xl">Choose a location</h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3" role="group" aria-label="Property region">
            <button type="button" onClick={() => choose("")} aria-pressed={!selectedState} className={`group relative min-h-[78px] rounded-xl border p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-md ${!selectedState ? "border-ink bg-ink text-parchment shadow-sm" : "border-line bg-parchment/35 text-ink hover:border-gold"}`}>
              <span className={`mb-2 flex h-7 w-7 items-center justify-center rounded-lg ${!selectedState ? "bg-gold/15 text-gold" : "bg-gold/15 text-gold-dark"}`}><Globe2 className="h-4 w-4" /></span>
              <span className="block text-sm font-bold">Any Location</span>
              {!selectedState && <Check className="absolute right-3 top-3 h-4 w-4 text-gold" />}
            </button>
            {REGIONS.map((region) => {
              const active = selectedState === region.state;
              return <button key={region.state} type="button" onClick={() => choose(region.state)} aria-pressed={active} className={`group relative min-h-[78px] rounded-xl border p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-md ${active ? "border-ink bg-ink text-parchment shadow-sm" : "border-line bg-parchment/35 text-ink hover:border-gold"}`}>
                <span className={`mb-2 flex h-7 w-7 items-center justify-center rounded-lg ${active ? "bg-gold/15 text-gold" : "bg-surface text-clay"}`}><MapPin className="h-4 w-4" /></span>
                <span className="block text-sm font-bold">{region.label}</span>
                {active ? <Check className="absolute right-3 top-3 h-4 w-4 text-gold" /> : <ArrowUpRight className="absolute right-3 top-3 h-3.5 w-3.5 text-ink/25 transition-colors group-hover:text-clay" />}
              </button>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
