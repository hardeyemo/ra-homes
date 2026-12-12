import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { Hero } from "@/components/property/Hero";
import { PropertyBrowseSections } from "@/components/property/PropertyBrowseSections";
import { RegionSelectionPanel } from "@/components/property/RegionSelectionPanel";
import { prisma } from "@/lib/prisma";
import { propertyCardSelect } from "@/lib/propertyCardSelect";
import { curatePropertyOrder } from "@/lib/curatedPropertyOrder";
import type { Property } from "@/types/property";
import {
  AGENCY_EMAIL,
  AGENCY_PHONE_INTL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/constants";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(SITE_TITLE, SITE_DESCRIPTION, "/");

const realEstateAgentJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${SITE_URL}/#real-estate-agent`,
  name: SITE_NAME,
  alternateName: ["RA Homes and Properties", "RA Homes", "Rahomes Properties"],
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/ra-homes-logo.jpg`,
  image: `${SITE_URL}/images/brand/ra-homes-social.jpg`,
  telephone: `+${AGENCY_PHONE_INTL}`,
  email: AGENCY_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Space 12, City Plaza, Emir's Road",
    addressLocality: "Ilorin",
    addressRegion: "Kwara State",
    addressCountry: "NG",
  },
  sameAs: Object.values(SOCIAL_LINKS),
};

export const revalidate = 60;
const HOMEPAGE_PROPERTY_PAGE_SIZE = 9;

async function getHomepageProperties(requestedPage: number, selectedState?: string): Promise<{ properties: Property[]; page: number; totalPages: number; totalProperties: number }> {
  try {
    const where = { status: "ACTIVE" as const, ...(selectedState ? { state: { contains: selectedState.replace(/\s+State$/i, ""), mode: "insensitive" as const } } : {}) };
    const total = await prisma.property.count({ where });
    const totalPages = Math.max(1, Math.ceil(total / HOMEPAGE_PROPERTY_PAGE_SIZE));
    const page = Math.min(Math.max(requestedPage, 1), totalPages);
    const properties = page > 1
      ? curatePropertyOrder(await prisma.property.findMany({
        where,
        orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }, { id: "asc" }],
        select: { ...propertyCardSelect, displayOrder: true, views: true },
      }), HOMEPAGE_PROPERTY_PAGE_SIZE)
        .slice((page - 1) * HOMEPAGE_PROPERTY_PAGE_SIZE, page * HOMEPAGE_PROPERTY_PAGE_SIZE)
        .map(({ displayOrder: _displayOrder, views: _views, ...property }) => property)
      : await prisma.property.findMany({ where, orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }, { id: "asc" }], skip: 0, take: HOMEPAGE_PROPERTY_PAGE_SIZE, select: propertyCardSelect });
    return { properties: JSON.parse(JSON.stringify(properties)), page, totalPages, totalProperties: total };
  } catch {
    return { properties: [], page: 1, totalPages: 1, totalProperties: 0 };
  }
}

export default async function HomePage({ searchParams }: { searchParams?: { propertyPage?: string; state?: string } }) {
  const requestedPage = Number(searchParams?.propertyPage);
  const selectedState = ["Kwara State", "Lagos State", "Ogun State"].includes(searchParams?.state || "") ? searchParams?.state : undefined;
  const { properties, page, totalPages, totalProperties } = await getHomepageProperties(Number.isSafeInteger(requestedPage) ? requestedPage : 1, selectedState);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateAgentJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero selectedState={selectedState} />
      <RegionSelectionPanel selectedState={selectedState} />
      <PropertyBrowseSections properties={properties} page={page} totalPages={totalPages} totalProperties={totalProperties} selectedState={selectedState} />

      <section className="container py-8 md:py-16">
        <div className="grid overflow-hidden rounded-3xl border border-line bg-ink text-parchment lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 sm:p-12">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gold"><MapPin className="h-3.5 w-3.5" /> Local, considered, connected</p>
            <h2 className="mt-3 max-w-md font-display text-2xl leading-tight sm:mt-4 sm:text-4xl">A better way to find your next address.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-parchment/65 sm:mt-4">Search by neighbourhood, compare the details, save the homes you love, and speak directly with Rahome and Properties when you are ready.</p>
            <Link href="/properties" className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-gold px-4 text-xs font-mono uppercase tracking-widest text-ink transition-colors hover:bg-parchment sm:mt-7 sm:h-11 sm:px-5"><Search className="h-4 w-4" /> Start exploring</Link>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm sm:mt-6">
              <Link href="/houses-for-sale-in-ilorin" className="font-semibold text-parchment/80 underline decoration-gold/70 underline-offset-4 hover:text-gold">Houses for sale in Ilorin</Link>
              <Link href="/land-for-sale-in-ilorin" className="font-semibold text-parchment/80 underline decoration-gold/70 underline-offset-4 hover:text-gold">Land for sale in Ilorin</Link>
              <Link href="/property-in-ilorin" className="font-semibold text-parchment/80 underline decoration-gold/70 underline-offset-4 hover:text-gold">Property in Ilorin</Link>
            </div>
          </div>
          <div className="border-t border-parchment/10 bg-parchment/5 p-6 sm:p-12 lg:border-l lg:border-t-0">
            <p className="font-display text-xl sm:text-2xl">Ready to sell?</p>
            <p className="mt-2 text-sm leading-relaxed text-parchment/65 sm:mt-3">Share your property details and our team will help you take the next step.</p>
            <Link href="/sell" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-parchment sm:mt-7">List your property <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

