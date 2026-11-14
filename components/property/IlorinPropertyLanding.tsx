import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { AGENCY_PHONE_LOCAL, SITE_NAME, whatsappLink } from "@/lib/constants";
import type { Property } from "@/types/property";

const FAQS = [
  {
    question: "How can I verify a property's documents?",
    answer: "Ask for copies of the available title and survey documents, then have a qualified property lawyer or relevant professional review them independently before you commit.",
  },
  {
    question: "How do I arrange a viewing?",
    answer: "Send us the listing you are interested in on WhatsApp. We can help coordinate a visit and confirm the arrangements with you.",
  },
  {
    question: "How do I confirm the price and payment terms?",
    answer: "Prices and terms can vary by property and may change. Contact us to confirm the current details directly before making a decision.",
  },
];

export function IlorinPropertyLanding({ properties }: { properties: Property[] }) {
  const whatsappHref = whatsappLink(`Hello ${SITE_NAME}, I'm looking for a property in Ilorin. Could you help me explore the available listings?`);

  return (
    <main>
      <section className="bg-ink py-16 text-parchment md:py-20">
        <div className="container">
          <p className="font-mono text-xs uppercase tracking-widest text-gold">Buy or rent in Ilorin</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight sm:text-5xl">Property in Ilorin, Kwara State</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-parchment/75">
            Looking for a place to buy or rent in Ilorin? Explore the current property listings shown here, from homes and apartments to land and commercial spaces. Each listing includes the details and images available at the time it was added, so please contact us to confirm availability, location, price and terms before making plans. You can compare options for sale and rent, then arrange a viewing or ask questions about a specific property. Review documents and other important details independently before committing. If nothing suits your needs today, check back as listings change.
          </p>
        </div>
      </section>

      <section className="container py-8 md:py-10" aria-label="Browse property categories">
        <div className="flex flex-wrap gap-3">
          <Link href="/houses-for-sale-in-ilorin" className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink hover:border-gold">Houses for sale in Ilorin <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/land-for-sale-in-ilorin" className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink hover:border-gold">Land for sale in Ilorin <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/properties?listingType=SALE" className="inline-flex h-10 items-center rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:bg-parchment">Buy</Link>
          <Link href="/properties?listingType=RENT" className="inline-flex h-10 items-center rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:bg-parchment">Rent</Link>
        </div>
      </section>

      <section className="container pb-12 md:pb-16" aria-labelledby="available-listings">
        <div className="mb-7">
          <h2 id="available-listings" className="font-display text-2xl text-ink sm:text-3xl">Current property listings in Ilorin</h2>
          <p className="mt-2 text-sm text-ink/60">Browse homes, land and other properties currently listed for sale or rent.</p>
        </div>
        {properties.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {properties.map((property, index) => <PropertyCard key={property.id} property={property} priority={index < 3} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-surface p-8 text-center sm:p-12">
            <h3 className="font-display text-2xl text-ink">No property listings are available right now.</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink/60">Message us with what you are looking for, or check back later as listings are updated.</p>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-[#25D366] px-4 text-sm font-semibold text-white hover:opacity-90"><MessageCircle className="h-4 w-4" /> WhatsApp {AGENCY_PHONE_LOCAL}</a>
          </div>
        )}
      </section>

      <section className="border-y border-line bg-surface/60 py-12 md:py-14">
        <div className="container">
          <h2 className="font-display text-2xl text-ink sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {FAQS.map((faq) => (
              <article key={faq.question} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="font-semibold text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="flex flex-col gap-5 rounded-2xl bg-ink p-6 text-parchment sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-display text-2xl">Looking for property in Ilorin?</h2>
            <p className="mt-2 text-sm text-parchment/70">Ask us about a listing or share what you need.</p>
          </div>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-fit items-center gap-2 rounded-lg bg-[#25D366] px-4 text-sm font-semibold text-white hover:opacity-90"><MessageCircle className="h-4 w-4" /> WhatsApp {AGENCY_PHONE_LOCAL}</a>
        </div>
      </section>
    </main>
  );
}
