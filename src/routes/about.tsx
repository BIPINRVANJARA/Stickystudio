import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Background } from "@/components/site/Background";
import { Beliefs } from "@/components/site/Beliefs";
import { Footer } from "@/components/site/Footer";
import { GlassPanel } from "@/components/site/GlassPanel";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sticky Studio" },
      { name: "description", content: "A tiny sticker studio out of Ahmedabad, India." },
      { property: "og:title", content: "About — Sticky Studio" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="relative">
      <Background />
      <Nav />
      <section className="px-4 pb-12 pt-32">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60">
            about
          </p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl">
            It started with a printer that <span className="marker-circle italic">jammed.</span>
          </h1>

          <GlassPanel className="mt-10 space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              Sticky Studio is a one-room operation in Ahmedabad. We started in 2022
              after a college Instagram post went unexpectedly viral — 800 DMs in a
              weekend, all asking for the same Arctic Monkeys sticker.
            </p>
            <p>
              Three years later we're still cutting most orders by hand, still
              answering every DM ourselves, and still surprised when someone sends
              us a photo of their water bottle. We make stickers because the world
              is full of beige laptops and undecorated water bottles, and that
              feels like a problem worth solving.
            </p>
            <p className="font-marker text-2xl text-tomato">— Rajvi, founder</p>
          </GlassPanel>
        </div>
      </section>
      <Beliefs />
      <Footer />
    </main>
  );
}
