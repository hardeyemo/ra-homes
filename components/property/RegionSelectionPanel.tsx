"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { REGIONS } from "@/lib/constants";

const REGION_IMAGES: Record<string, { src: string; alt: string }> = {
  "Lagos State": { src: "/images/regions/lagos-house.jpg", alt: "Modern two-storey house exterior" },
  "Kwara State": { src: "/images/regions/ilorin-house.jpg", alt: "Contemporary family house with a lawn" },
  "Ogun State": { src: "/images/regions/ogun-local.jpg", alt: "View across Ogun State from a local rooftop" },
};
const DISPLAY_REGIONS = [...REGIONS].sort((a, b) => {
  const displayOrder = ["Kwara State", "Lagos State", "Ogun State"];
  return displayOrder.indexOf(a.state) - displayOrder.indexOf(b.state);
});

export function RegionSelectionPanel({ selectedState }: { selectedState?: string }) {
  const router = useRouter();
  const choose = (state: string) => {
    const query = state ? `?state=${encodeURIComponent(state)}` : "";
    router.push(`/${query}#properties`);
  };

  return (
    <section aria-label="Choose a property location" className="container py-2 sm:py-3">
      <div className="rounded-2xl border border-line bg-surface p-2 shadow-[0_12px_32px_hsl(var(--ink)/0.06)] sm:p-3">
        <div className="mb-2 flex items-center gap-2">
          <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sage/10 text-sage">
            <MapPin className="h-4 w-4" fill="currentColor" />
          </span>
          <span aria-hidden="true" className="hidden h-12 w-px bg-line sm:block" />
          <div>
            <h2 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">Where would you like to find your next property?</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 xl:grid-cols-4" role="group" aria-label="Property region">
          <button
            type="button"
            onClick={() => choose("")}
            aria-pressed={!selectedState}
            className={`group flex h-[122px] flex-col items-center justify-center rounded-xl border p-2 text-center text-white transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:h-[132px] ${!selectedState ? "border-sage bg-sage" : "border-ink bg-ink hover:bg-sage hover:border-sage"}`}
          >
            <span aria-hidden="true" className="relative mb-1 flex h-7 w-9 items-center justify-center text-white">
              <MapPin className="absolute left-1 top-0 h-4 w-4" />
              <span className="absolute bottom-0 left-1/2 h-5 w-12 -translate-x-1/2 -skew-x-12 border-b-2 border-l-2 border-white/80" />
              <span className="absolute bottom-0 left-1/2 h-5 w-12 translate-x-[-45%] skew-x-12 border-b-2 border-r-2 border-white/80" />
            </span>
            <span className="font-display text-sm font-bold">Any Location</span>
            <span aria-hidden="true" className="mt-1 grid h-7 w-7 place-items-center rounded-full bg-white/15 transition-colors group-hover:bg-white/25"><ArrowRight className="h-4 w-4" /></span>
          </button>

          {DISPLAY_REGIONS.map((region) => {
            const active = selectedState === region.state;
            const photo = REGION_IMAGES[region.state];
            return <button
              key={region.state}
              type="button"
              onClick={() => choose(region.state)}
              aria-pressed={active}
              className={`group overflow-hidden rounded-xl border text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${active ? "border-sage ring-2 ring-sage/25" : "border-line hover:border-sage/50"}`}
            >
              <span className="relative block h-[72px] overflow-hidden bg-parchment sm:h-[84px]">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className={`object-cover transition duration-500 group-hover:scale-[1.03] ${region.state === "Ogun State" ? "object-[center_78%]" : "object-center"}`} />
              </span>
              <span className="flex h-[46px] items-center gap-2 bg-white px-2">
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1 text-sm font-bold text-ink"><MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-sage" fill="currentColor" />{region.label}</span>
                </span>
                <span aria-hidden="true" className={`grid h-6 w-6 shrink-0 place-items-center rounded-full transition-colors ${active ? "bg-sage text-white" : "bg-sage/10 text-sage group-hover:bg-sage group-hover:text-white"}`}>
                  {active ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </span>
              </span>
            </button>;
          })}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-ink px-3 py-2 text-parchment shadow-sm sm:flex-nowrap sm:px-4">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-gold"><MapPin className="h-4 w-4" /></span>
          <p className="text-xs font-semibold leading-snug sm:text-sm">The same trusted services, with strong local real estate agents in Lagos.</p>
        </div>
        <button type="button" onClick={() => choose("Lagos State")} className="inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-full border border-gold px-3 text-xs font-bold text-parchment transition hover:bg-gold hover:text-ink sm:text-sm">
          Explore Lagos <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}


