"use client";

import { REGIONS, PROPERTY_TYPES, LISTING_TYPES } from "@/lib/constants";
import { Label } from "@/components/ui/label";
import type { PropertyFilters as Filters } from "@/types/property";

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onReset: () => void;
  resultCount: number;
}

const MAX_PRICE = 100_000_000; // ₦100M ceiling for the slider

export const PropertyFilters = ({ filters, onChange, onReset, resultCount }: Props) => {
  const togglePropertyType = (value: string) => {
    const next = filters.propertyTypes.includes(value as any)
      ? filters.propertyTypes.filter((t) => t !== value)
      : [...filters.propertyTypes, value as any];
    onChange({ ...filters, propertyTypes: next });
  };

  return (
    <aside className="h-fit space-y-8 rounded-2xl border border-line bg-surface p-6 shadow-sm lg:sticky lg:top-32">
      <div className="flex items-center justify-between">
        <span className="font-display text-lg">Filters</span>
        <button onClick={onReset} className="px-2 py-1 text-xs font-mono uppercase tracking-widest text-clay hover:bg-clay/10 hover:underline">
          Reset
        </button>
      </div>

      <div>
        <Label>Listing Type</Label>
        <div className="mt-3 flex gap-2">
          {LISTING_TYPES.map((lt) => (
            <button
              key={lt.value}
              onClick={() =>
                onChange({
                  ...filters,
                  listingType: filters.listingType === lt.value ? undefined : (lt.value as any),
                })
              }
              className={`flex-1 rounded-lg py-2 text-xs font-mono uppercase tracking-widest border ${
                filters.listingType === lt.value
                  ? "border-ink bg-ink text-parchment shadow-sm"
                  : "border-line bg-parchment/40 text-ink/70 hover:border-ink hover:bg-parchment"
              }`}
            >
              {lt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label>Location</Label>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block"><span className="sr-only">State</span><select value={filters.state || ""} onChange={(e) => onChange({ ...filters, state: e.target.value || undefined, city: undefined, neighborhood: undefined })} aria-label="State" className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm focus:border-gold focus:outline-none"><option value="">All states</option>{REGIONS.map((region) => <option key={region.state} value={region.state}>{region.state}</option>)}</select></label>
          <label className="block"><span className="sr-only">City or town</span><select value={filters.city || ""} onChange={(e) => onChange({ ...filters, city: e.target.value || undefined })} aria-label="City or town" className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm focus:border-gold focus:outline-none"><option value="">All cities &amp; towns</option>{REGIONS.filter((region) => !filters.state || region.state === filters.state).flatMap((region) => region.cities).map((city) => <option key={city} value={city}>{city}</option>)}</select></label>
          <label className="block sm:col-span-2"><span className="sr-only">Neighborhood</span><select value={filters.neighborhood || ""} onChange={(e) => onChange({ ...filters, neighborhood: e.target.value || undefined })} aria-label="Neighborhood" className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm focus:border-gold focus:outline-none"><option value="">All neighborhoods</option>{REGIONS.filter((region) => !filters.state || region.state === filters.state).flatMap((region) => region.neighborhoods).map((area) => <option key={area} value={area}>{area}</option>)}</select></label>
        </div>
      </div>

      <div>
        <Label>Property Type</Label>
        <div className="mt-3 space-y-2">
          {PROPERTY_TYPES.map((pt) => (
            <label key={pt.value} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={filters.propertyTypes.includes(pt.value as any)}
                onChange={() => togglePropertyType(pt.value)}
                className="accent-clay"
              />
              {pt.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <Label>Max Price</Label>
        <input
          type="range"
          min={1_000_000}
          max={MAX_PRICE}
          step={1_000_000}
          value={filters.priceRange[1]}
          onChange={(e) =>
            onChange({ ...filters, priceRange: [filters.priceRange[0], Number(e.target.value)] })
          }
          className="w-full mt-3 accent-clay"
        />
        <p className="mt-1 font-mono text-xs text-ink/60">
          Up to ₦{filters.priceRange[1].toLocaleString()}
        </p>
      </div>

      <div>
        <Label>Min Bedrooms</Label>
        <div className="mt-3 flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => onChange({ ...filters, minBedrooms: filters.minBedrooms === n ? undefined : n })}
              className={`h-9 w-9 rounded-lg text-sm border ${
                filters.minBedrooms === n
                  ? "border-ink bg-ink text-parchment shadow-sm"
                  : "border-line bg-parchment/40 text-ink/70 hover:border-ink hover:bg-parchment"
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label>Min Bathrooms</Label>
        <div className="mt-3 flex gap-2">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => onChange({ ...filters, minBathrooms: filters.minBathrooms === n ? undefined : n })}
              className={`h-9 w-9 rounded-lg text-sm border ${
                filters.minBathrooms === n
                  ? "border-ink bg-ink text-parchment shadow-sm"
                  : "border-line bg-parchment/40 text-ink/70 hover:border-ink hover:bg-parchment"
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      <p className="hairline pt-4 font-mono text-xs text-ink/50">{resultCount} listings match</p>
    </aside>
  );
};
