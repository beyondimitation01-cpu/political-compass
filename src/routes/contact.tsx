import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Statesmen Archive" },
      { name: "description", content: "Submit a correction, suggest a political leader for inclusion, or contact the archive's editorial team." },
      { property: "og:title", content: "Contact the Statesmen Archive" },
      { property: "og:description", content: "Corrections, submissions and editorial enquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/public/contact/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Unable to send your message. Please try again.");
      }
      setSent(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PageShell
      eyebrow="Platform"
      title="Contact"
      intro="Corrections, submissions and editorial enquiries are reviewed by the archive team."
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        {sent ? (
          <div className="rounded-md border border-border bg-card p-6">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Message sent
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Thank you for getting in touch. Your enquiry has been emailed to the editorial team.
            </p>
            <button
              onClick={() => setSent(false)}
              className="mt-4 text-sm font-semibold text-accent hover:underline"
            >
              Send another
            </button>
          </div>
        ) : (
          <form
            onSubmit={submitEnquiry}
            className="space-y-4 rounded-md border border-border bg-card p-6"
          >
            <Field label="Your name" id="name">
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground"
                placeholder="Jane Okafor"
              />
            </Field>
            <Field label="Email" id="email">
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground"
                placeholder="you@example.com"
              />
            </Field>
            <Field label="Subject" id="subject">
              <select
                id="subject"
                name="subject"
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground"
              >
                <option>Correction to a profile</option>
                <option>Suggest a leader</option>
                <option>Source enquiry</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Message" id="message">
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground"
                placeholder="Describe the correction or request, with a source where possible."
              />
            </Field>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {submitting ? "Sending…" : "Send message"}
            </button>
          </form>
        )}

        <aside className="rounded-md border border-border bg-card p-6">
          <h2 className="eyebrow text-muted-foreground">Editorial desk</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/85">
            Corrections are prioritised when accompanied by a citation to a
            primary or published secondary source.
          </p>
          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="eyebrow text-muted-foreground">Response time</dt>
              <dd className="mt-1 text-foreground/85">Within five working days</dd>
            </div>
            <div>
              <dt className="eyebrow text-muted-foreground">Scope</dt>
              <dd className="mt-1 text-foreground/85">
                Heads of state, heads of government and party leaders
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </PageShell>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-muted-foreground">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
