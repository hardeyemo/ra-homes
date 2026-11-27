"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PROPERTY_TYPES, LISTING_TYPES, AMENITY_GROUPS } from "@/lib/constants";
import { ImageUploader } from "@/components/shared/ImageUploader";
import { VideoUploader } from "@/components/shared/VideoUploader";
import type { Property } from "@/types/property";
import { numericOnly, textOnly } from "@/lib/inputValidation";
import { Building2, Image as ImageIcon, MapPin, Ruler, Sparkles } from "lucide-react";
import { FormSectionHeading } from "@/components/shared/FormSectionHeading";
import { NigerianLocationFields } from "@/components/shared/NigerianLocationFields";
import { formatNairaInput, parseNairaInput } from "@/lib/currencyInput";

interface Props {
  agentId: string;
  initialData?: Partial<Property>;
  propertyId?: string;
}

export const PropertyForm = ({ agentId, initialData, propertyId }: Props) => {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [form, setForm] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    listingType: initialData?.listingType || "SALE",
    propertyType: initialData?.propertyType || "HOUSE",
    status: initialData?.status === "ACTIVE" ? "ACTIVE" : "PENDING",
    price: initialData?.price?.toString() || "",
    address: initialData?.address || "",
    city: initialData?.city || "",
    neighborhood: initialData?.neighborhood || "",
    state: initialData?.state || "Kwara State",
    bedrooms: initialData?.bedrooms?.toString() || "",
    bathrooms: initialData?.bathrooms?.toString() || "",
    sqft: initialData?.sqft?.toString() || "",
    landSize: initialData?.landSize || (initialData?.lotSqft ? `${initialData.lotSqft.toLocaleString()} SQFT` : ""),
    yearBuilt: initialData?.yearBuilt?.toString() || "",
    images: initialData?.images || ([] as string[]),
    videos: initialData?.videos || ([] as string[]),
    amenities: initialData?.amenities || ([] as string[]),
  });

  const toggleAmenity = (a: string) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a],
    }));
  };

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredPrice = parseNairaInput(form.price);
    if (!Number.isFinite(enteredPrice) || enteredPrice <= 0) {
      setErrorMessage("Enter a price greater than zero.");
      setStatus("error");
      return;
    }
    if (form.images.length === 0) {
      setErrorMessage("Add at least one photo before saving.");
      setStatus("error");
      return;
    }
    setStatus("saving");
    setErrorMessage(null);

    const payload = {
      ...form,
      agentId,
      price: enteredPrice,
      bedrooms: Number(form.bedrooms),
      bathrooms: form.bathrooms ? Number(form.bathrooms) : 0,
      sqft: form.sqft ? Number(form.sqft) : 0,
      landSize: form.landSize.trim() || undefined,
      yearBuilt: form.yearBuilt ? Number(form.yearBuilt) : undefined,
      images: form.images,
      videos: form.videos,
    };

    try {
      const res = await fetch(propertyId ? `/api/properties/${propertyId}` : "/api/properties", {
        method: propertyId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const message = Array.isArray(data.error)
          ? data.error.map((e: { path: string[]; message: string }) => `${e.path?.join(".")}: ${e.message}`).join("; ")
          : typeof data.error === "string"
          ? data.error
          : "Something went wrong. Please try again.";
        throw new Error(message);
      }
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_50px_hsl(var(--ink)/0.06)]">
      <section className="space-y-5 border-b border-line p-5 sm:p-7">
        <FormSectionHeading title="Listing overview" icon={Building2} />
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" required className="mt-1.5" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" required className="mt-1.5 min-h-[160px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="listingType">Listing type</Label>
          <select id="listingType" className="mt-1.5 w-full h-11 border border-line bg-surface px-3 text-sm" value={form.listingType} onChange={(e) => setForm({ ...form, listingType: e.target.value as any })}>
            {LISTING_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
        <div>
          <Label htmlFor="propertyType">Property type</Label>
          <select id="propertyType" className="mt-1.5 w-full h-11 border border-line bg-surface px-3 text-sm" value={form.propertyType} onChange={(e) => setForm({ ...form, propertyType: e.target.value as any })}>
            {PROPERTY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <select id="status" className="mt-1.5 w-full h-11 border border-line bg-surface px-3 text-sm" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })}>
            <option value="PENDING">Pending</option>
            <option value="ACTIVE">Active</option>
          </select>
        </div>
      </div>

      <div>
        <Label htmlFor="price">Price {form.listingType === "RENT" ? "(per month)" : ""}</Label>
        <div className="relative mt-1.5">
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-semibold text-ink/45">₦</span>
          <Input id="price" type="text" inputMode="numeric" required className="pl-8 tabular-nums" placeholder="0" value={form.price ? formatNairaInput(form.price) : ""} onChange={(e) => setForm({ ...form, price: formatNairaInput(e.target.value) })} />
        </div>
      </div>
      </section>

      <section className="space-y-5 border-b border-line p-5 sm:p-7">
      <FormSectionHeading title="Property location" icon={MapPin} />
      <div>
        <Label htmlFor="address">Address</Label>
        <Input id="address" required className="mt-1.5" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
      </div>

      <div>
        <Label htmlFor="neighborhood">Neighborhood / Area (optional)</Label>
        <Input id="neighborhood" placeholder="e.g. GRA, Tanke, GRA Extension" className="mt-1.5" value={form.neighborhood} onChange={(e) => setForm({ ...form, neighborhood: textOnly(e.target.value) })} />
      </div>

      <NigerianLocationFields state={form.state} city={form.city} onChange={(state, city) => setForm({ ...form, state, city })} />
      </section>

      <section className="space-y-5 border-b border-line p-5 sm:p-7">
      <FormSectionHeading title="Property details" icon={Ruler} />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <div>
          <Label htmlFor="bedrooms">Beds</Label>
          <Input id="bedrooms" type="number" inputMode="numeric" min="0" step="1" required className="mt-1.5" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: numericOnly(e.target.value) })} />
        </div>
        <div>
          <Label htmlFor="bathrooms">Baths (optional)</Label>
          <Input id="bathrooms" type="number" inputMode="decimal" min="0" step="0.5" className="mt-1.5" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: numericOnly(e.target.value, true) })} />
        </div>
        <div>
          <Label htmlFor="sqft">Sqft (optional)</Label>
          <Input id="sqft" type="number" inputMode="numeric" min="0" className="mt-1.5" value={form.sqft} onChange={(e) => setForm({ ...form, sqft: numericOnly(e.target.value) })} />
        </div>
        <div>
          <Label htmlFor="landSize">LAND SIZE (SQFT / PLOTS) (optional)</Label>
          <Input id="landSize" type="text" className="mt-1.5" placeholder="e.g. 2 Plots or 5,000 SQFT" value={form.landSize} onChange={(e) => setForm({ ...form, landSize: e.target.value })} />
        </div>
        <div>
          <Label htmlFor="yearBuilt">Year built (optional)</Label>
          <Input id="yearBuilt" type="number" inputMode="numeric" min="1800" max={new Date().getFullYear()} className="mt-1.5" value={form.yearBuilt} onChange={(e) => setForm({ ...form, yearBuilt: numericOnly(e.target.value) })} />
        </div>
      </div>
      </section>

      <section className="space-y-5 border-b border-line p-5 sm:p-7">
      <FormSectionHeading title="Photos and video" icon={ImageIcon} />
      <div>
        <Label>Photos</Label>
        <div className="mt-1.5">
          <ImageUploader images={form.images} onChange={(images) => setForm({ ...form, images })} maxImages={12} />
        </div>
        {form.images.length === 0 && (
          <p className="mt-2 text-xs text-clay-dark">Add at least one photo before saving.</p>
        )}
      </div>

      <div>
        <Label>Property videos</Label>
        <div className="mt-1.5">
          <VideoUploader videos={form.videos} onChange={(videos) => setForm({ ...form, videos })} maxVideos={3} />
        </div>
      </div>
      </section>

      <section className="space-y-5 border-b border-line p-5 sm:p-7">
      <FormSectionHeading title="Amenities" icon={Sparkles} />
      <div>
        <Label>Amenities</Label>
        <div className="mt-4 space-y-4">
          {AMENITY_GROUPS.map((group) => (
            <section key={group.label}>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-clay">{group.label}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.items.map((amenity) => (
                  <button
                    type="button"
                    key={amenity}
                    aria-pressed={form.amenities.includes(amenity)}
                    onClick={() => toggleAmenity(amenity)}
                    className={`px-3 py-1.5 text-xs border ${
                      form.amenities.includes(amenity) ? "bg-ink text-parchment border-ink" : "border-line text-ink/70"
                    }`}
                  >
                    {amenity}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      </section>

      <div className="flex flex-col gap-3 bg-parchment/35 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        {status === "error" && <p role="alert" className="text-sm font-medium text-clay-dark">{errorMessage || "Something went wrong. Please try again."}</p>}
        <Button type="submit" disabled={status === "saving"} className="w-full rounded-lg sm:w-auto sm:min-w-48">
          {status === "saving" ? "Saving listing..." : propertyId ? "Save Changes" : "Create Listing"}
        </Button>
      </div>
    </form>
  );
};
