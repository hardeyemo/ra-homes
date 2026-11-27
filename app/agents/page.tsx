import { ShieldCheck, Users, UserRound } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SITE_NAME } from "@/lib/constants";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  `Our Agents | ${SITE_NAME}`,
  `Meet the local real estate agents at ${SITE_NAME}, serving buyers, sellers, renters, and property owners in Ilorin, Lagos, and Ogun, Nigeria.`,
  "/agents",
);

export const revalidate = 300;

async function getAgents() {
  try {
    const agents = await prisma.user.findMany({
      where: { role: { in: ["AGENT", "ADMIN"] } },
      select: { id: true, name: true, title: true, role: true },
      orderBy: { name: "asc" },
    });
    return agents;
  } catch {
    return [];
  }
}

export default async function AgentsPage() {
  const agents = await getAgents();

  return (
    <div className="container py-8 md:py-12">
      <section className="relative overflow-hidden rounded-3xl border border-ink bg-ink px-6 py-10 text-parchment sm:px-10 md:py-14">
        <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-gold/25" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gold"><Users className="h-3.5 w-3.5" /> Our team</p>
      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Meet your Rahome and Properties team.</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-parchment/70 sm:text-base">
        Every listing on this site is handled directly by a dedicated Rahome and Properties specialist.
      </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-parchment/15 bg-parchment/10 px-5 py-4 backdrop-blur-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-ink"><ShieldCheck className="h-5 w-5" /></span>
            <div><p className="font-display text-xl">{agents.length}</p><p className="font-mono text-[10px] uppercase tracking-widest text-parchment/60">active specialists</p></div>
          </div>
        </div>
      </section>

      {agents.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-line bg-surface p-12 text-center text-ink/60">
          <p className="font-display text-2xl text-ink">Our team is being updated.</p>
          <p className="mt-2 text-sm">Please contact the office and we will connect you with the right person.</p>
        </div>
      ) : (
        <section className="mt-10">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="font-mono text-xs uppercase tracking-widest text-clay">Our specialists</p><h2 className="mt-2 font-display text-3xl">Meet the team</h2></div>
          </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <article key={agent.id} className="group overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-ink/10">
              <div className="flex items-start justify-between gap-4">
                <div aria-label={`${agent.name} initials`} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ink font-display text-xl font-semibold tracking-wide text-gold">
                  {agent.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || <UserRound className="h-7 w-7" />}
                </div>
                <span className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${agent.role === "ADMIN" ? "border-gold/60 bg-gold/10 text-gold-dark" : "border-line text-ink/50"}`}>{agent.role === "ADMIN" ? "Admin" : "Agent"}</span>
              </div>
              <p className="mt-5 font-display text-2xl">{agent.name}</p>
              <p className="mt-1 text-sm text-ink/60">{agent.role === "ADMIN" ? "Administrator" : agent.title && agent.title.toLowerCase() !== "user" ? agent.title : "Property Consultant"}</p>
            </article>
          ))}
        </div>
        </section>
      )}
    </div>
  );
}
