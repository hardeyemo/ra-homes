import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import {
  SITE_NAME,
  AGENCY_PHONE_LOCAL,
  AGENCY_PHONE_INTL,
  AGENCY_EMAIL,
  AGENCY_OFFICE,
  whatsappLink,
} from "@/lib/constants";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { Logo } from "@/components/layout/Logo";
import { CookieSettingsButton } from "@/components/layout/CookieSettingsButton";

export const Footer = () => (
  <footer className="mt-8 bg-ink text-parchment md:mt-12">
    <div className="container grid grid-cols-1 gap-5 py-5 md:grid-cols-[1.4fr_1fr_auto] md:items-start md:gap-6 md:py-6">
      <div>
        <Logo variant="light" />
        <p className="mt-1 flex items-center justify-center gap-2 text-center text-xs text-parchment/70 sm:mt-2">
          <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <span className="max-w-sm">
            {AGENCY_OFFICE.line1}, {AGENCY_OFFICE.line2}, {AGENCY_OFFICE.city}, {AGENCY_OFFICE.state}
          </span>
        </p>
        <p className="mt-1.5 hidden max-w-md text-sm text-parchment/60 sm:block">
          Buying, selling, renting, and property management with local guidance across Ilorin, Lagos, and Ogun.
        </p>
      </div>

      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-gold mb-2">Browse</p>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-parchment/70">
          <li><Link href="/properties?listingType=SALE" className="hover:text-parchment">Homes for Sale</Link></li>
          <li><Link href="/properties?listingType=RENT" className="hover:text-parchment">Homes for Rent</Link></li>
          <li><Link href="/houses-for-sale-in-ilorin" className="hover:text-parchment">Houses in Ilorin</Link></li>
          <li><Link href="/land-for-sale-in-ilorin" className="hover:text-parchment">Land in Ilorin</Link></li>
          <li><Link href="/property-in-ilorin" className="hover:text-parchment">Property in Ilorin</Link></li>
          <li><Link href="/properties?state=Lagos%20State&propertyType=HOUSE&listingType=SALE" className="hover:text-parchment">Houses in Lagos</Link></li>
          <li><Link href="/properties?state=Lagos%20State&propertyType=LAND&listingType=SALE" className="hover:text-parchment">Land in Lagos</Link></li>
          <li><Link href="/properties?state=Lagos%20State" className="hover:text-parchment">Property in Lagos</Link></li>
          <li className="hidden sm:list-item"><Link href="/sell" className="hover:text-parchment">List Your Property</Link></li>
          <li className="hidden sm:list-item"><Link href="/property-management" className="hover:text-parchment">Property Management</Link></li>
        </ul>
        <div className="mt-4">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-parchment/45">Follow Rahome and Properties</p>
          <SocialLinks dark />
        </div>
      </div>

      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-gold mb-2">Contact</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-parchment/70 md:flex-col md:gap-1.5">
          <li>
            <a href={`tel:+${AGENCY_PHONE_INTL}`} className="flex items-center gap-2 hover:text-parchment">
              <Phone className="w-4 h-4 text-gold" /> {AGENCY_PHONE_LOCAL}
            </a>
          </li>
          <li>
            <a
              href={whatsappLink("Hello Rahome and Properties, I'd like to know more about your listings.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-parchment"
            >
              <MessageCircle className="w-4 h-4 text-gold" /> WhatsApp Us
            </a>
          </li>
          <li className="min-w-0">
            <a href={`mailto:${AGENCY_EMAIL}`} className="flex items-center gap-2 hover:text-parchment">
              <Mail className="h-4 w-4 shrink-0 text-gold" /> <span className="break-all">{AGENCY_EMAIL}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="border-t border-parchment/10">
      <div className="container flex flex-col justify-between gap-1.5 py-3 text-[11px] font-mono text-parchment/40 sm:flex-row">
        <span>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <Link href="/terms-and-conditions" className="text-parchment/60 transition-colors hover:text-gold">
            Terms &amp; Conditions
          </Link>
          <CookieSettingsButton />
          <span className="hidden sm:inline">Real Estate in Ilorin, Kwara State</span>
        </div>
      </div>
    </div>
  </footer>
);
