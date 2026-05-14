import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { FAQ } from "@/components/site/FAQ";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: () => ({ meta: [{ title: "FAQ — Orbit 360 Home Inspections" }] }),
});

function FaqPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="FAQ" title="Considered answers." intro="The most common questions we get from buyers, sellers, and realtors." />
      <FAQ />
      <div className="mt-24" />
    </PageShell>
  );
}
