import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Background } from "@/components/site/Background";
import { Lookbook } from "@/components/site/Lookbook";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/posters")({
  head: () => ({
    meta: [
      { title: "Wall posters — Sticky Studio" },
      { name: "description", content: "Heavy 250gsm matte wall posters. A4 and A3." },
      { property: "og:title", content: "Wall posters — Sticky Studio" },
    ],
  }),
  component: Posters,
});

function Posters() {
  return (
    <main className="relative">
      <Background />
      <Nav />
      <section className="px-4 pb-8 pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60">
            wall posters
          </p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl">
            For the wall above your <span className="marker-circle italic">desk.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-ink/70">
            Heavy 250gsm matte stock. A4 and A3. Ships rolled in a kraft tube,
            never folded.
          </p>
        </div>
      </section>
      <Lookbook />
      <Footer />
    </main>
  );
}
