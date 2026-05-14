import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { ContactBlock } from "@/components/site/ContactBlock";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({ meta: [{ title: "Contact — Orbit 360 Home Inspections" }, { name: "description", content: "Schedule a Tampa Bay home inspection or talk to an inspector directly." }] }),
});

function ContactPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Contact" title="Talk to a real inspector." intro="Skip the call centers. Reach the team directly — most inquiries get a response within the hour." />
      <ContactBlock />
      <div className="mt-24" />
    </PageShell>
  );
}
