import { GlassPanel } from "./GlassPanel";
import { ArrowUpRight, Upload } from "lucide-react";

const samples = [
  { caption: "for @arjun's RX100", r: -4, top: "5%", left: "8%" },
  { caption: "wedding favors · 200 pcs", r: 3, top: "12%", left: "55%" },
  { caption: "dev team laptop set", r: -2, top: "44%", left: "30%" },
  { caption: "@nidhi's scooter", r: 5, top: "58%", left: "62%" },
  { caption: "cricket club kit", r: -3, top: "72%", left: "10%" },
];

export function Custom() {
  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        {/* Form */}
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60">
            004 — customize
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">
            Tell us what you want made.
          </h2>
          <p className="mt-4 max-w-md text-ink/70">
            Quote in under 12 hours. MOQ 10 pieces. We'll redraw your reference in
            vector before printing — no pixelated nonsense.
          </p>

          <GlassPanel className="mt-8">
            <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
              <Field label="Your name">
                <input
                  type="text"
                  placeholder="e.g. Rajvi"
                  className="w-full rounded-xl border border-ink/15 bg-white/60 px-4 py-2.5 text-sm outline-none focus:border-tomato"
                />
              </Field>
              <Field label="What should we make?">
                <textarea
                  rows={3}
                  placeholder="e.g. 50 die-cut stickers of our college fest logo, 3 inch, glossy"
                  className="w-full resize-none rounded-xl border border-ink/15 bg-white/60 px-4 py-2.5 text-sm outline-none focus:border-tomato"
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Quantity">
                  <input
                    type="text"
                    defaultValue="50"
                    className="w-full rounded-xl border border-ink/15 bg-white/60 px-4 py-2.5 text-sm outline-none focus:border-tomato"
                  />
                </Field>
                <Field label="Need by">
                  <input
                    type="text"
                    placeholder="any time"
                    className="w-full rounded-xl border border-ink/15 bg-white/60 px-4 py-2.5 text-sm outline-none focus:border-tomato"
                  />
                </Field>
              </div>
              <Field label="Reference (drop file, optional)">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink/20 bg-white/30 px-4 py-6 text-sm text-ink/70 transition hover:border-tomato hover:bg-white/50">
                  <Upload className="size-4" />
                  Drop an image or click to upload
                  <input type="file" className="hidden" />
                </label>
              </Field>
              <Field label="Instagram or email">
                <input
                  type="text"
                  placeholder="@yourhandle"
                  className="w-full rounded-xl border border-ink/15 bg-white/60 px-4 py-2.5 text-sm outline-none focus:border-tomato"
                />
              </Field>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-background hover:bg-ink/90"
              >
                Send it
                <ArrowUpRight className="size-4" />
              </button>
            </form>
          </GlassPanel>
        </div>

        {/* Moodboard */}
        <div className="relative hidden min-h-[640px] md:block">
          {samples.map((s, i) => (
            <div
              key={i}
              className="absolute"
              style={{ top: s.top, left: s.left, transform: `rotate(${s.r}deg)` }}
            >
              <div className="glass-strong w-44 rounded-lg p-3 pb-8">
                <div
                  className="h-28 w-full rounded-sm"
                  style={{
                    background: `linear-gradient(135deg, oklch(${0.7 + i * 0.04} 0.12 ${i * 60}), oklch(${0.85 - i * 0.03} 0.1 ${(i + 2) * 70}))`,
                  }}
                />
                <p className="mt-3 text-center font-marker text-base leading-none text-ink/80">
                  {s.caption}
                </p>
              </div>
              <span
                className="tape"
                style={{ top: -8, left: "30%", transform: "rotate(-6deg)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="font-mono text-[10px] uppercase tracking-wider text-ink/60">
        {label}
      </span>
      {children}
    </label>
  );
}
