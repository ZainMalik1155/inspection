import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { Stats } from "@/components/site/Stats";
import { Comparison } from "@/components/site/Comparison";
import { Showcase } from "@/components/site/Showcase";
import { Reviews } from "@/components/site/Reviews";
import { FAQ } from "@/components/site/FAQ";
import { ContactBlock } from "@/components/site/ContactBlock";
import { HomeCalculator } from "@/components/site/HomeCalculator";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Orbit 360 Home Inspections — Tampa's Premium Inspection Studio" },
      { name: "description", content: "Experience-first home inspections across Tampa Bay. Built on three decades of construction expertise and modern reporting." },
      { property: "og:title", content: "Orbit 360 Home Inspections" },
      { property: "og:description", content: "Premium home inspections, modern reporting, calm confidence." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-surface pb-10">
      <Nav variant="dark" />
      <Hero />
      <ServicesGrid />
      <Stats />
      <HomeCalculator />
      <Comparison />
      <Showcase />
      <Reviews />
      <FAQ />
      <ContactBlock />
      <div className="mt-24" />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
