import { GlassPanel } from "./GlassPanel";
import { Instagram, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative px-4 pb-6 pt-12">
      <div className="mx-auto max-w-6xl">
        <GlassPanel variant="dark" className="overflow-hidden !p-0">
          <div className="grid gap-10 p-10 md:grid-cols-3 md:p-14">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 font-display text-2xl text-background">
                Sticky <span className="inline-block size-1.5 rounded-full bg-tomato" /> Studio
              </div>
              <p className="mt-4 max-w-xs text-sm text-background/70">
                A tiny sticker & poster studio. Ahmedabad, India. Made with vinyl,
                ink, and a permanent caffeine headache.
              </p>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-6 text-sm text-background/80">
              <ul className="space-y-2">
                <li className="font-mono text-[10px] uppercase tracking-widest text-background/50">Shop</li>
                <li><a href="/shop" className="hover:text-background">All stickers</a></li>
                <li><a href="/posters" className="hover:text-background">Wall posters</a></li>
                <li><a href="/custom" className="hover:text-background">Custom orders</a></li>
              </ul>
              <ul className="space-y-2">
                <li className="font-mono text-[10px] uppercase tracking-widest text-background/50">Studio</li>
                <li><a href="/about" className="hover:text-background">About</a></li>
                <li><a href="/lookbook" className="hover:text-background">Lookbook</a></li>
                <li><a href="#" className="hover:text-background">Shipping & returns</a></li>
              </ul>
            </div>

            {/* Subscribe */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-background/50">
                — 10% off your first order
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-4 flex overflow-hidden rounded-full border border-background/20 bg-background/10"
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm text-background placeholder:text-background/40 focus:outline-none"
                />
                <button className="bg-tomato px-4 text-sm font-medium text-background">
                  Subscribe
                </button>
              </form>
              <div className="mt-6 flex items-center gap-3 text-background/70">
                <a href="#" aria-label="Instagram" className="rounded-full border border-background/15 p-2 hover:bg-background/10">
                  <Instagram className="size-4" />
                </a>
                <a href="#" aria-label="Email" className="rounded-full border border-background/15 p-2 hover:bg-background/10">
                  <Mail className="size-4" />
                </a>
                <a href="#" aria-label="WhatsApp" className="rounded-full border border-background/15 p-2 hover:bg-background/10">
                  <MessageCircle className="size-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="overflow-hidden border-t border-background/10 py-3">
            <div className="ticker flex w-max gap-8 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-background/40">
              {Array.from({ length: 14 }).map((_, i) => (
                <span key={i}>@sticky.studio.co ●</span>
              ))}
            </div>
          </div>
        </GlassPanel>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-ink/5 pt-6 font-mono text-[10px] uppercase tracking-widest text-ink/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Sticky Studio · Made in Ahmedabad</p>
          <div className="flex gap-6">
            <a href="/admin" className="hover:text-ink/80 transition-colors font-semibold">Admin Panel</a>
            <a 
              href="https://instagram.com/kyvraone" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-ink/80 transition-colors"
            >
              developed by ig-@kyvraone
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
