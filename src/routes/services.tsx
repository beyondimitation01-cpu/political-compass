import { createFileRoute, Link } from "@tanstack/react-router";

import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Statesmen Archive" },
      { name: "description", content: "Every service the Statesmen Archive offers: leader profiles, search, comparisons, quotes, voting records, political connections and more." },
      { property: "og:title", content: "Services — Statesmen Archive" },
      { property: "og:description", content: "What you can do on the Statesmen Archive, with a short description of each service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { to: "/leaders", title: "Leader profiles", body: "Neutral, fact-based biographies with offices held, party affiliation and a dated career timeline." },
  { to: "/search", title: "Search & filters", body: "Find leaders by name or keyword, then narrow results by region, era and office." },
  { to: "/compare", title: "Side-by-side comparison", body: "Put two leaders next to each other and ask a question for a neutral AI comparison grounded in their profiles." },
  { to: "/quotes", title: "Quotes archive", body: "Fact-checked statements with sources, dates and a clear verification status." },
  { to: "/policy-records", title: "Voting & policy records", body: "How leaders voted and where they stood on major policies, each linked to its source." },
  { to: "/relationships", title: "Political connections", body: "Allies, rivals, predecessors, successors and family ties between leaders." },
  { to: "/countries", title: "Browse by country & region", body: "Explore leaders grouped by the country and region they served." },
  { to: "/news", title: "News & activities", body: "A running log of new profiles, updates and notable activity across the archive." },
  { to: "/saved", title: "Saved leaders", body: "Create a free account to bookmark leaders and keep your list across devices." },
  { to: "/feedback", title: "Feedback & complaints", body: "Tell us what to improve or report a problem — every submission is reviewed." },
] as const;

function ServicesPage() {
  return (
    <PageShell
      eyebrow="Platform"
      title="Our services"
      intro="Everything the archive offers, in one place. Pick a service to get started."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.to}>
            <Link
              to={s.to}
              className="flex h-full flex-col rounded-md border border-border bg-card p-6 transition-colors hover:border-accent"
            >
              <h2 className="font-display text-xl font-semibold text-foreground">{s.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/80">{s.body}</p>
              <span className="mt-4 text-xs font-semibold text-accent">Open →</span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
