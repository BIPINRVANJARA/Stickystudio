import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Background } from "@/components/site/Background";
import { Custom } from "@/components/site/Custom";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/custom")({
  head: () => ({
    meta: [
      { title: "Custom orders — Sticky Studio" },
      { name: "description", content: "Custom stickers and posters from MOQ 10. Quote in 12 hours." },
      { property: "og:title", content: "Custom — Sticky Studio" },
    ],
  }),
  component: () => (
    <main className="relative">
      <Background />
      <Nav />
      <div className="pt-20">
        <Custom />
      </div>
      <Footer />
    </main>
  ),
});
