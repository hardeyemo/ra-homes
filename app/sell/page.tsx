"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PROPERTY_TYPES, LISTING_TYPES, PREFERRED_CONTACT_METHODS } from "@/lib/constants";
import Link from "next/link";
import { ImageUploader } from "@/components/shared/ImageUploader";
import { VideoUploader } from "@/components/shared/VideoUploader";
import { CheckCircle2, ShieldCheck, Users, UserRound, MapPin, Building2, Images, MessageSquareText } from "lucide-react";
import { textOnly } from "@/lib/inputValidation";
import { FormSectionHeading } from "@/components/shared/FormSectionHeading";
import { NigerianLocationFields } from "@/components/shared/NigerianLocationFields";
import { formatNairaInput, parseNairaInput } from "@/lib/currencyInput";

const initialForm = {
  ownerName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  neighborhood: "",
  state: "Kwara State",
  propertyType: "HOUSE",
  listingType: "SALE",
  askingPrice: "",
  bedrooms: "",
  bathrooms: "",
  sqft: "",
  notes: "",
  preferredContact: "PHONE",
};

const MAX_PHOTOS = 8;
const MAX_VIDEOS = 3;

export default function SellPage() {
  const { data: session, status: sessionStatus } = useSession();
  const [form, setForm] = useState(initialForm);
  const [photos, setPhotos] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [prefilled, setPrefilled] = useState(false);

  // Once signed in, prefill the owner's name/email from their account —
  // still editable, since the best contact for this property might differ.
  useEffect(() => {
    if (session?.user && !prefilled) {
      setForm((f) => ({ ...f, ownerName: session.user!.name || f.ownerName, email: session.user!.email || f.email }));
      setPrefilled(true);
    }
  }, [session, prefilled]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const askingPrice = form.askingPrice ? parseNairaInput(form.askingPrice) : undefined;
    if (askingPrice !== undefined && (!Number.isFinite(askingPrice) || askingPrice <= 0)) {
      setErrorMessage("Enter an asking price greater than zero, or leave it blank.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMessage(null);
    try {
      const res = await fetch("/api/property-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          askingPrice,
          bedrooms: form.bedrooms ? Number(form.bedrooms) : undefined,
          bathrooms: form.bathrooms ? Number(form.bathrooms) : undefined,
          sqft: form.sqft ? Number(form.sqft) : undefined,
          images: photos,
          videos,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : "Couldn't reach the database. If you're the developer: check that DATABASE_URL is set and MongoDB is connected."
        );
      }
      setStatus("sent");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <div className="container max-w-6xl py-8 md:py-14">
      <section className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-8 shadow-[0_20px_60px_hsl(var(--ink)/0.07)] sm:px-10 sm:py-11">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-gold/20 sm:h-96 sm:w-96" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-3 -top-10 h-52 w-52 rounded-full border border-gold/10 sm:h-72 sm:w-72" />
      <div className="relative max-w-3xl">
      <p className="text-sm font-semibold text-gold-dark">Sell with Rahome and Properties</p>
      <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">Let&apos;s get your property seen.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/65 sm:text-base">
        Tell us about the property and an agent will follow up with a market valuation within one business day.
        Rahome and Properties handles viewings and the transaction from there — this form is just to get your listing started.
      </p>
      </div>
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
      <section aria-label="Our selling services" className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
        {[
          { icon: Users, title: "Local support", body: "Our Ilorin, Lagos, and Ogun agents handle your listing." },
          { icon: ShieldCheck, title: "Verified process", body: "We review every property before it goes live." },
          { icon: CheckCircle2, title: "Clear next steps", body: "Expect a response within one business day." },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold-dark"><item.icon className="h-5 w-5" /></span>
            <p className="mt-4 text-sm font-semibold">{item.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/60">{item.body}</p>
          </div>
        ))}
      </section>

      {sessionStatus === "loading" ? (
        <div className="h-40 rounded-2xl bg-line/40 animate-pulse" />
      ) : status === "sent" ? (
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm md:p-8">
          <p className="text-xl font-bold tracking-tight">Submission received.</p>
          <p className="mt-2 text-ink/60">We'll be in touch using your preferred contact method.</p>
        </div>
      ) : sessionStatus !== "authenticated" ? (
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm md:p-8">
          <p className="text-xl font-bold tracking-tight">Sign in to continue</p>
          <p className="mt-2 text-ink/60">
            Create a quick account (or sign in) to submit your property — this lets you track its status and
            lets our team follow up with you.
          </p>
          <Button asChild className="mt-5 rounded-lg">
            <Link href="/login">Sign In / Create Account</Link>
          </Button>
        </div>
      ) : (
        <>
          <p className="mt-6 text-xs text-ink/50">
            Signed in as {session?.user?.email} ·{" "}
            <button
              onClick={async () => {
                await signOut({ redirect: false });
                window.location.assign("/sell");
              }}
              className="underline hover:text-clay"
            >
              Sign out
            </button>
          </p>
          <form onSubmit={handleSubmit} className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_50px_hsl(var(--ink)/0.06)]">
          <section className="space-y-5 border-b border-line p-5 sm:p-6">
          <FormSectionHeading title="Your contact details" icon={UserRound} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="ownerName">Your name</Label>
              <Input id="ownerName" required className="mt-1.5" value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: textOnly(e.target.value) })} />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required className="mt-1.5" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>

          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" type="tel" required className="mt-1.5" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          </section>

          <section className="space-y-5 border-b border-line p-5 sm:p-6">
          <FormSectionHeading title="Property location" icon={MapPin} />
          <div>
            <Label htmlFor="address">Property address / location</Label>
            <Input id="address" required placeholder="e.g. GRA, off Ahmadu Bello Way" className="mt-1.5" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>

          <NigerianLocationFields state={form.state} city={form.city} onChange={(state, city) => setForm({ ...form, state, city })} />

          <div>
            <Label htmlFor="neighborhood">Neighborhood / area</Label>
            <Input id="neighborhood" placeholder={form.state === "Lagos State" ? "e.g. Lekki, Ikoyi, Ikeja, Ajah" : form.state === "Ogun State" ? "e.g. Abeokuta GRA, Ota, Sagamu" : "e.g. GRA, Tanke"} className="mt-1.5" value={form.neighborhood} onChange={(e) => setForm({ ...form, neighborhood: textOnly(e.target.value) })} />
          </div>
          </section>

          <section className="space-y-5 border-b border-line p-5 sm:p-6">
          <FormSectionHeading title="Property details" icon={Building2} />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="propertyType">Property type</Label>
              <select
                id="propertyType"
                className="mt-1.5 w-full h-11 border border-line bg-surface px-3 text-sm"
                value={form.propertyType}
                onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="listingType">Listing type</Label>
              <select
                id="listingType"
                className="mt-1.5 w-full h-11 border border-line bg-surface px-3 text-sm"
                value={form.listingType}
                onChange={(e) => setForm({ ...form, listingType: e.target.value })}
              >
                {LISTING_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="askingPrice">Asking price</Label>
              <div className="relative mt-1.5">
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-semibold text-ink/45">₦</span>
                <Input id="askingPrice" type="text" inputMode="numeric" className="pl-8 tabular-nums" placeholder="0" value={form.askingPrice ? formatNairaInput(form.askingPrice) : ""} onChange={(e) => setForm({ ...form, askingPrice: formatNairaInput(e.target.value) })} />
              </div>
            </div>
            <div>
              <Label htmlFor="bedrooms">Beds</Label>
              <Input id="bedrooms" type="number" min="0" step="1" className="mt-1.5" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="bathrooms">Baths</Label>
              <Input id="bathrooms" type="number" min="0" step="0.5" className="mt-1.5" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="sqft">Sqft</Label>
              <Input id="sqft" type="number" min="1" step="1" className="mt-1.5" value={form.sqft} onChange={(e) => setForm({ ...form, sqft: e.target.value })} />
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Description / notes</Label>
            <Textarea id="notes" className="mt-1.5" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
          </section>

          <section className="space-y-5 border-b border-line p-5 sm:p-6">
          <FormSectionHeading title="Photos and video" icon={Images} />
          <div>
            <Label>Photos (up to {MAX_PHOTOS})</Label>
            <div className="mt-1.5">
              <ImageUploader images={photos} onChange={setPhotos} maxImages={MAX_PHOTOS} />
            </div>
          </div>

          <div>
            <Label>Property videos (up to {MAX_VIDEOS})</Label>
            <div className="mt-1.5">
              <VideoUploader videos={videos} onChange={setVideos} maxVideos={MAX_VIDEOS} />
            </div>
          </div>
          </section>

          <section className="space-y-5 border-b border-line p-5 sm:p-6">
          <FormSectionHeading title="Follow-up preference" icon={MessageSquareText} />
          <div>
            <Label>Preferred contact method</Label>
            <div className="mt-2 flex gap-2">
              {PREFERRED_CONTACT_METHODS.map((m) => (
                <button
                  type="button"
                  key={m.value}
                  onClick={() => setForm({ ...form, preferredContact: m.value })}
                  className={`flex-1 py-2 text-xs font-mono uppercase tracking-widest border ${
                    form.preferredContact === m.value
                      ? "bg-ink text-parchment border-ink"
                      : "border-line text-ink/70 hover:border-ink"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          </section>

          <div className="bg-parchment/35 p-5 sm:flex sm:items-center sm:justify-between sm:gap-5 sm:px-6">
            <div>
              {status === "error" && <p role="alert" className="mb-2 text-sm font-medium text-clay-dark">{errorMessage || "Something went wrong. Please try again."}</p>}
            </div>
            <Button type="submit" className="mt-3 w-full rounded-lg sm:mt-0 sm:w-auto sm:min-w-56" disabled={status === "sending"}>
              {status === "sending" ? "Submitting property..." : "Submit property for review"}
            </Button>
          </div>
        </form>
        </>
      )}
      </div>
    </div>
  );
}
