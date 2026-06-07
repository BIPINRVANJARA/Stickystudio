import laptop from "@/assets/lookbook/laptop.jpg";
import bottle from "@/assets/lookbook/bottle.jpg";
import wall from "@/assets/lookbook/wall.jpg";
import { GlassPanel } from "./GlassPanel";

const shots = [
  {
    img: laptop,
    caption: "@arjun's MacBook, 17 stickers deep",
    span: "md:col-span-8 md:row-span-2",
    h: "h-[480px] md:h-full",
  },
  {
    img: bottle,
    caption: "Hydroflask, Bandra",
    span: "md:col-span-4",
    h: "h-[280px]",
  },
  {
    img: wall,
    caption: "Dorm wall, IIT-B '24",
    span: "md:col-span-4",
    h: "h-[280px]",
  },
];

export function Lookbook() {
  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60">
              003 — in the wild
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Where they end up.</h2>
          </div>
          <p className="hidden max-w-xs text-sm text-ink/60 md:block">
            Tag <span className="font-mono text-tomato">@sticky.studio.co</span> and we'll
            reshare. Maybe send you a freebie.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:grid-rows-2 md:gap-5">
          {shots.map((s, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-3xl ${s.span} ${s.h}`}
            >
              <img
                src={s.img}
                alt={s.caption}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-3 left-3 right-3">
                <GlassPanel variant="pill" className="inline-flex items-center gap-2 !py-1.5">
                  <span className="size-1.5 rounded-full bg-tomato" />
                  <span className="font-mono text-xs text-ink/80">{s.caption}</span>
                </GlassPanel>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
