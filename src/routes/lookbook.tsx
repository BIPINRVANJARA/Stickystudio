import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Background } from "@/components/site/Background";
import { Lookbook } from "@/components/site/Lookbook";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/lookbook")({
  head: () => ({
    meta: [
      { title: "Lookbook — Sticky Studio" },
      { name: "description", content: "Where Sticky Studio prints end up — laptops, bottles, walls." },
      { property: "og:title", content: "Lookbook — Sticky Studio" },
    ],
  }),
  component: () => (
    <main className="relative">
      <Background />
      <Nav />
      <div className="pt-28">
        <Lookbook />
      </div>
      <Footer />
    </main>
  ),
});
