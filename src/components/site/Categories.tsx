import { GlassPanel } from "./GlassPanel";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import starry from "@/assets/stickers/starry-night.png";
import f1 from "@/assets/stickers/f1-car.png";
import boring from "@/assets/stickers/boring-things.png";

const cards = [
  {
    title: "Stickers",
    blurb: "Vinyl. Matte laminate. Survives the dishwasher and your bad decisions.",
    priceFrom: "₹30",
    img: starry,
    rotate: -2,
    span: "md:col-span-5 md:row-span-2",
    tag: "Most loved",
    href: "/shop" as const,
  },
  {
    title: "Wall Posters",
    blurb: "A4 / A3 matte prints. Heavy 250gsm. The dorm-room glow-up.",
    priceFrom: "₹150",
    img: f1,
    rotate: 1.5,
    span: "md:col-span-7",
    tag: "New drop",
    href: "/posters" as const,
  },
  {
    title: "Custom",
    blurb: "Bring a screenshot, a memory, a logo. We'll redraw and print it.",
    priceFrom: "MOQ 10",
    img: boring,
    rotate: -1,
    span: "md:col-span-7",
    tag: "Talk to us",
    href: "/custom" as const,
  },
];

export function Categories() {
  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60">
              001 — what we make
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Three things. Done properly.</h2>
          </div>
          <p className="hidden max-w-sm text-sm text-ink/60 md:block">
            No drop-shipping. No mystery suppliers. Printed, cut, packed and shipped
            from one room in Ahmedabad.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-12 md:grid-rows-2">
          {cards.map((c, i) => (
            <Link
              key={c.title}
              to={c.href}
              className={`block ${c.span}`}
              style={{ transform: `rotate(${c.rotate}deg)` }}
            >
              <GlassPanel
                variant="card"
                className="group relative h-full cursor-pointer overflow-hidden transition hover:-translate-y-1.5"
              >
                <span
                  className="tape"
                  style={{
                    top: -10,
                    left: "50%",
                    transform: `translateX(-50%) rotate(${i % 2 ? -3 : 3}deg)`,
                  }}
                />
                <div className="flex h-full flex-col gap-5 p-2">
                  <div className="flex items-start justify-between">
                    <span className="rounded-full bg-ink/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/70">
                      {c.tag}
                    </span>
                    <span className="font-mono text-xs text-ink/60">from {c.priceFrom}</span>
                  </div>
                  <div className="relative flex flex-1 items-center justify-center overflow-hidden">
                    <img
                      src={c.img}
                      alt=""
                      loading="lazy"
                      className="max-h-44 w-auto object-contain drop-shadow-[0_12px_18px_rgba(20,18,12,0.2)] transition group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-3xl">{c.title}</h3>
                      <p className="mt-1.5 text-sm text-ink/70">{c.blurb}</p>
                    </div>
                    <span className="mb-1 flex shrink-0 items-center gap-1 rounded-full bg-ink/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink/70 opacity-0 transition group-hover:bg-ink group-hover:text-background group-hover:opacity-100">
                      Browse <ArrowUpRight className="size-3" />
                    </span>
                  </div>
                </div>
              </GlassPanel>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
