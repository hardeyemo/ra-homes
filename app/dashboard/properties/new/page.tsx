import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PropertyForm } from "@/components/dashboard/PropertyForm";
import type { Property } from "@/types/property";
import { isValidObjectId } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function NewPropertyPage({
  searchParams,
}: {
  searchParams: { fromSubmission?: string };
}) {
  const session = await getServerSession(authOptions);
  const agent = session?.user?.id ? await prisma.user.findUnique({ where: { id: session.user.id } }) : null;
  if (!agent) redirect("/login");

  // Pre-fill from an approved "List Your Property" submission, if the admin
  // arrived here via the "Create Listing" link on the Submissions page.
  // Explicitly typed as Partial<Property> so literal fields like `status`
  // are checked against Property's specific union types (e.g. PropertyStatus)
  // instead of widening to plain `string`, which is what broke the build.
  let initialData: Partial<Property> | undefined;
  if (searchParams.fromSubmission) {
    // Submissions contain sellers' private contact details. Only an admin may
    // open one, and only after it has passed review.
    if (agent.role !== "ADMIN" || !isValidObjectId(searchParams.fromSubmission)) notFound();
    const submission = await prisma.propertySubmission.findUnique({
      where: { id: searchParams.fromSubmission },
    });
    if (submission?.status === "APPROVED") {
      initialData = {
        title: `${submission.bedrooms ? `${submission.bedrooms}BR ` : ""}${submission.propertyType === "HOUSE" ? "House" : submission.propertyType} in ${submission.city}`,
        description: submission.notes || "Details available on request.",
        listingType: submission.listingType,
        propertyType: submission.propertyType,
        // Leave missing numbers genuinely blank rather than defaulting to 0 —
        // 0 satisfies the browser's "required" check but fails server-side
        // validation (price/sqft must be positive), producing a confusing
        // generic failure. Blank forces the admin to actually fill it in.
        price: submission.askingPrice || undefined,
        address: submission.address,
        city: submission.city,
        neighborhood: submission.neighborhood || "",
        state: submission.state,
        bedrooms: submission.bedrooms ?? undefined,
        bathrooms: submission.bathrooms ?? undefined,
        sqft: submission.sqft || undefined,
        images: submission.images,
        videos: submission.videos,
        amenities: [],
        status: "PENDING",
      };
    } else {
      notFound();
    }
  }

  return (
    <div className="container max-w-4xl py-8 md:py-12">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-ink/55 transition-colors hover:text-ink"><ArrowLeft className="h-4 w-4" /> Back to dashboard</Link>
      <div className="mb-7 mt-6 flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-clay">{agent.role === "ADMIN" ? "Admin workspace" : "Agent workspace"}</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl">New listing</h1>
        </div>
      </div>
      {searchParams.fromSubmission && initialData && (
        <p className="mt-2 text-sm text-sage-dark">
          Pre-filled from the property submission — review and adjust before publishing.
        </p>
      )}
      <div>
        <PropertyForm agentId={agent.id} initialData={initialData} />
      </div>
    </div>
  );
}
