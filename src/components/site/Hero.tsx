import { GlassPanel } from "./GlassPanel";
import starry from "@/assets/stickers/starry-night.png";
import am from "@/assets/stickers/am.png";
import pikachu from "@/assets/stickers/pikachu.png";
import f1 from "@/assets/stickers/f1-car.png";
import mainChar from "@/assets/stickers/main-character.png";
import coffee from "@/assets/stickers/coffee.png";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

const ticker = [
  "Starry Night",
  "AM Tracklist",
  "Verstappen 33",
  "Gojo Satoru",
  "Peaky Blinders",
  "Pikachu",
  "Main Character Energy",
  "Dodge Charger '69",
  "Spider-Man",
  "Stranger Things",
  "Boring things deserve better",
];

const peripherals = [
  { src: starry, alt: "Starry Night sticker", className: "top-[8%] left-[6%] w-28 md:w-40", r: -12 },
  { src: am, alt: "Arctic Monkeys AM sticker", className: "top-[14%] right-[8%] w-24 md:w-32", r: 8 },
  { src: pikachu, alt: "Pikachu sticker", className: "bottom-[14%] left-[10%] w-24 md:w-32", r: -6 },
  { src: f1, alt: "F1 car sticker", className: "bottom-[6%] right-[6%] w-36 md:w-56", r: 4 },
  { src: mainChar, alt: "Main character energy sticker", className: "top-[42%] left-[2%] w-20 md:w-28 hidden md:block", r: 10 },
  { src: coffee, alt: "Coffee sticker", className: "top-[44%] right-[3%] w-20 md:w-28 hidden md:block", r: -10 },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center px-4 pt-24 pb-12">
      {peripherals.map((p, i) => (
        <img
          key={i}
          src={p.src}
          alt={p.alt}
          loading="eager"
          className={`pointer-events-none absolute z-0 drop-shadow-[0_18px_25px_rgba(20,18,12,0.25)] float-slow ${p.className}`}
          style={{ ["--r" as never]: `${p.r}deg`, transform: `rotate(${p.r}deg)` }}
        />
      ))}

      <GlassPanel className="z-10 mx-auto w-full max-w-4xl text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60">
          est. somewhere between 2 am and a coffee refill
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance font-display text-5xl leading-[0.95] md:text-7xl lg:text-[5.5rem]">
          Boring things deserve{" "}
          <span className="marker-circle italic">better.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base text-ink/70 md:text-lg">
          Vinyl stickers, wall posters, and custom anything — printed in small batches,
          shipped from a tiny studio that cares maybe too much.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-background transition hover:bg-ink/90"
          >
            Shop stickers
            <ArrowUpRight className="size-4" />
          </Link>
          <Link
            to="/custom"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/40 px-6 py-3 text-sm font-medium text-ink backdrop-blur transition hover:bg-white/60"
          >
            Customize yours →
          </Link>
        </div>

        <div className="mt-10 overflow-hidden rounded-full border border-ink/10 bg-white/30 py-2">
          <div className="flex w-max gap-8 whitespace-nowrap ticker font-mono text-[11px] uppercase tracking-widest text-ink/60">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="flex items-center gap-8">
                {t} <span className="text-tomato">●</span>
              </span>
            ))}
          </div>
        </div>
      </GlassPanel>
    </section>
  );
}
