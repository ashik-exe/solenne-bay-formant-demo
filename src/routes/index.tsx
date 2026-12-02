import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Dining, Experiences, Footer, Press, Rooms, Spa, Story, Testimonial, useReveal } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Solenne Bay — Cliffside Resort, Amalfi Coast" },
      { name: "description", content: "Twenty-four suites and villas carved into the cliffs above Positano, with a Michelin-starred kitchen and seawater spa." },
      { property: "og:title", content: "Solenne Bay — Where the cliff meets the sea" },
      { property: "og:description", content: "Twenty-four suites and villas carved into the cliffs above Positano." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <main>
      <Hero />
      <Story />
      <Rooms />
      <Spa />
      <Dining />
      <Press />
      <Experiences />
      <Testimonial />
      <Footer />
    </main>
  );
}
