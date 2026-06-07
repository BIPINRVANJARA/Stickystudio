import { useState, useEffect } from "react";
import { GlassPanel } from "./GlassPanel";
import { fetchDynamicProducts, filters } from "@/lib/products";
import { StickerModal } from "./StickerModal";
import type { Product } from "@/lib/products";

export function ShopPreview() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productList, setProductList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Load products dynamically on mount
  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const data = await fetchDynamicProducts();
        setProductList(data);
      } catch (err) {
        console.error("Failed to load shop products", err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const displayed =
    activeFilter === "All"
      ? productList
      : productList.filter((p) => p.tag === activeFilter);

  return (
    <section className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60">
              002 — the catalog
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Picked off the cutting mat.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                  activeFilter === f
                    ? "bg-ink text-background"
                    : "border border-ink/15 bg-white/40 text-ink/70 hover:bg-white/70"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="text-center">
              <div className="size-8 animate-spin rounded-full border-3 border-ink border-t-transparent mx-auto" />
              <p className="mt-3 font-mono text-[10px] text-ink/50 tracking-wider">LOADING CATALOG...</p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {displayed.map((p) => (
                <GlassPanel
                  key={p.id}
                  variant="card"
                  className="group flex aspect-[4/5] cursor-pointer flex-col justify-between transition hover:-translate-y-1"
                  style={{ transform: `rotate(${p.r}deg)` }}
                  onClick={() => setSelectedProduct(p)}
                >
                  <div className="flex items-start justify-between">
                    {p.isCatalogue ? (
                      <span className="rounded-full bg-indigo-500/10 border border-indigo-500/25 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-indigo-700 dark:text-indigo-400 font-semibold">
                        Catalogue Pack
                      </span>
                    ) : (
                      <span className="rounded-full bg-ink/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/70">
                        {p.tag}
                      </span>
                    )}
                    <span className="font-mono text-xs text-ink/70">{p.price}</span>
                  </div>
                  <div className="my-2 flex flex-1 items-center justify-center overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="max-h-32 w-auto object-contain drop-shadow-[0_10px_15px_rgba(20,18,12,0.2)] transition duration-500 group-hover:rotate-6 group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = p.isCatalogue
                          ? "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=300&auto=format&fit=crop"
                          : "https://images.unsplash.com/photo-1572375995301-3b989d0e6d59?w=300&auto=format&fit=crop";
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-dashed border-ink/15 pt-3">
                    <p className="text-sm font-medium leading-tight truncate pr-2">{p.name}</p>
                    <span className="rounded-full bg-ink/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink/80 transition group-hover:bg-ink group-hover:text-background shrink-0">
                      View
                    </span>
                  </div>
                </GlassPanel>
              ))}
            </div>

            {displayed.length === 0 && (
              <div className="py-20 text-center">
                <p className="font-display text-2xl text-ink/40">
                  No items in this category yet.
                </p>
                <button
                  onClick={() => setActiveFilter("All")}
                  className="mt-4 rounded-full border border-ink/20 bg-white/50 px-5 py-2 text-sm text-ink/70 transition hover:bg-white/80"
                >
                  Show all items
                </button>
              </div>
            )}
          </>
        )}

        <div className="mt-10 text-center">
          <a
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/50 px-6 py-3 text-sm font-medium text-ink backdrop-blur hover:bg-white/80"
          >
            See all 200+ stickers →
          </a>
        </div>
      </div>

      {/* Sticker / Catalogue preview modal */}
      <StickerModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
