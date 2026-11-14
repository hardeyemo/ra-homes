import type { Metadata } from "next";
import { IlorinPropertyLanding } from "@/components/property/IlorinPropertyLanding";
import { prisma } from "@/lib/prisma";
import { propertyCardSelect } from "@/lib/propertyCardSelect";
import { SITE_NAME } from "@/lib/constants";
import { createPageMetadata } from "@/lib/seo";
import type { Property } from "@/types/property";

const title = `Property in Ilorin | ${SITE_NAME}`;
const description = "Browse property in Ilorin, Kwara State, for sale and rent. Explore current homes, land and commercial listings, then contact Rahome and Properties to enquire.";

export const metadata: Metadata = createPageMetadata(title, description, "/property-in-ilorin");
export const revalidate = 60;

async function getIlorinListings(): Promise<Property[]> {
  try {
    const listings = await prisma.property.findMany({
      where: {
        status: "ACTIVE",
        city: { equals: "Ilorin", mode: "insensitive" },
      },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }, { id: "asc" }],
      select: propertyCardSelect,
    });
    return JSON.parse(JSON.stringify(listings)) as Property[];
  } catch {
    console.error("Could not load Ilorin property listings.");
    return [];
  }
}

export default async function PropertyInIlorinPage() {
  const properties = await getIlorinListings();
  return <IlorinPropertyLanding properties={properties} />;
}
