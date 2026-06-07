import { GlassPanel } from "./GlassPanel";

const items = [
  { n: "01", t: "Printed in small batches.", d: "If we run out, you wait two days. Sorry not sorry." },
  { n: "02", t: "Vinyl + matte laminate, always.", d: "Waterproof. Scratch-proof. Dishwasher-tested by us." },
  { n: "03", t: "We answer DMs ourselves.", d: "No bots. No copy-paste. Real human, slightly caffeinated." },
  { n: "04", t: "Free freebies in every order.", d: "1–3 surprise stickers based on what you bought." },
  { n: "05", t: "If you don't love it, send it back.", d: "Refund or replace, your call. Within 14 days." },
];

export function Beliefs() {
  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60">
          005 — things we believe
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl md:text-5xl">
          Small studio rules. Mostly enforced.
        </h2>

        <GlassPanel className="mt-10 !p-0">
          <ul className="divide-y divide-ink/10">
            {items.map((i) => (
              <li
                key={i.n}
                className="grid grid-cols-[60px_1fr] items-baseline gap-6 px-6 py-6 md:grid-cols-[80px_1fr_2fr] md:px-10 md:py-7"
              >
                <span className="font-mono text-xs text-tomato">{i.n}</span>
                <h3 className="font-display text-xl md:text-2xl">{i.t}</h3>
                <p className="col-span-2 text-sm text-ink/70 md:col-span-1">{i.d}</p>
              </li>
            ))}
          </ul>
        </GlassPanel>
      </div>
    </section>
  );
}
