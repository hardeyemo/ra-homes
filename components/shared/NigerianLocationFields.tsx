"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CITIES_BY_STATE, NIGERIAN_STATES } from "@/lib/nigeriaLocations";
import { textOnly } from "@/lib/inputValidation";

export function NigerianLocationFields({
  state,
  city,
  onChange,
}: {
  state: string;
  city: string;
  onChange: (state: string, city: string) => void;
}) {
  const stateKey = state.replace(/\s+State$/i, "");
  const cities = CITIES_BY_STATE[stateKey] || [];
  const [customCity, setCustomCity] = useState(Boolean(city) && !cities.includes(city));

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <Label htmlFor="state">State</Label>
        <select
          id="state"
          required
          value={state}
          onChange={(event) => {
            setCustomCity(false);
            onChange(event.target.value, "");
          }}
          className="mt-1.5 h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
        >
          {!state && <option value="">Select state</option>}
          {state && !NIGERIAN_STATES.includes(state as (typeof NIGERIAN_STATES)[number]) && <option value={state}>{state}</option>}
          {NIGERIAN_STATES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div>
        <Label htmlFor="city">City / town</Label>
        {customCity ? (
          <div className="mt-1.5 flex gap-2">
            <Input id="city" required autoComplete="address-level2" value={city} onChange={(event) => onChange(state, textOnly(event.target.value))} placeholder="Enter city or town" />
            <button type="button" aria-label="Choose a listed city" onClick={() => { setCustomCity(false); onChange(state, ""); }} className="shrink-0 border border-line px-3 text-xs font-semibold text-ink/60 hover:border-ink hover:text-ink">Choose</button>
          </div>
        ) : (
          <select
            id="city"
            required
            value={city}
            disabled={!state}
            onChange={(event) => {
              if (event.target.value === "__other__") {
                setCustomCity(true);
                onChange(state, "");
              } else {
                onChange(state, event.target.value);
              }
            }}
            className="mt-1.5 h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 disabled:cursor-not-allowed disabled:opacity-55"
          >
            <option value="">{state ? "Select city / town" : "Select state first"}</option>
            {city && !cities.includes(city) && <option value={city}>{city}</option>}
            {cities.map((item) => <option key={item} value={item}>{item}</option>)}
            <option value="__other__">Other city / town...</option>
          </select>
        )}
      </div>
    </div>
  );
}
