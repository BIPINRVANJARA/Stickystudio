import { useState, useEffect } from "react";
import { GlassPanel } from "./GlassPanel";
import { Minus, Plus, ShoppingBag, X, Layers } from "lucide-react";
import { useCart } from "@/hooks/cart-context";
import { toast } from "sonner";
import type { Product } from "@/lib/products";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export function StickerModal({ product, onClose }: Props) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [includedStickers, setIncludedStickers] = useState<{ name: string; img: string }[]>([]);

  // Reset quantity and load included stickers when product changes
  useEffect(() => {
    setQuantity(1);
    setAdded(false);
    setIncludedStickers([]);

    const currentProduct = product;
    if (!currentProduct || !currentProduct.isCatalogue || !currentProduct.stickerIds) return;

    const stickerIds = currentProduct.stickerIds;

    async function loadIncludedStickers() {
      try {
        const { isFirebaseConfigured } = await import("@/lib/firebase");
        let list: { id: string; name: string; img: string }[] = [];
        
        if (isFirebaseConfigured) {
          const { getStickers } = await import("@/lib/firestore");
          const dbStickers = await getStickers();
          list = dbStickers.map((s) => ({
            id: s.id,
            name: s.name,
            img: s.imageUrl,
          }));
        } else {
          const demoStickersRaw = localStorage.getItem("demo-stickers");
          if (demoStickersRaw) {
            list = JSON.parse(demoStickersRaw).map((s: any) => ({
              id: s.id,
              name: s.name,
              img: s.imageUrl,
            }));
          }
        }

        const filtered = list.filter((item) => stickerIds.includes(item.id));
        setIncludedStickers(filtered);
      } catch (err) {
        console.error("Error loading catalogue bundle items", err);
      }
    }

    loadIncludedStickers();
  }, [product]);

  if (!product) return null;

  function handleAdd() {
    for (let i = 0; i < quantity; i++) {
      addToCart(product!);
    }
    setAdded(true);
    toast.success(`${product!.name} added to cart`, {
      description: `${quantity} × ${product!.price}`,
      duration: 2000,
    });
    setTimeout(() => {
      setAdded(false);
      setQuantity(1);
      onClose();
    }, 800);
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-md backdrop-enter"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[85] flex items-center justify-center px-4 overflow-y-auto">
        <GlassPanel
          variant="slab"
          className="relative w-full max-w-lg !bg-[var(--glass-bg-strong)] modal-enter my-8 p-6 md:p-8 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 rounded-full bg-ink/5 p-2 text-ink/50 transition hover:bg-ink/10 hover:text-ink"
            aria-label="Close preview"
          >
            <X className="size-4" />
          </button>

          {/* Tag badge */}
          {product.isCatalogue ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-indigo-700 dark:text-indigo-400 font-semibold border border-indigo-500/20">
              <Layers className="size-3" />
              Catalogue Pack
            </span>
          ) : (
            <span className="inline-block rounded-full bg-ink/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/70">
              {product.tag}
            </span>
          )}

          {/* Image */}
          <div className="my-6 flex items-center justify-center">
            <div className="relative rounded-2xl bg-ink/[0.03] p-8">
              <img
                src={product.img}
                alt={product.name}
                className="max-h-48 w-auto object-contain drop-shadow-[0_16px_24px_rgba(20,18,12,0.25)] md:max-h-56"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = product.isCatalogue
                    ? "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=300&auto=format&fit=crop"
                    : "https://images.unsplash.com/photo-1572375995301-3b989d0e6d59?w=300&auto=format&fit=crop";
                }}
              />
            </div>
          </div>

          {/* Info */}
          <div className="border-t border-dashed border-ink/15 pt-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl leading-tight md:text-3xl">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-ink/50">
                  {product.isCatalogue
                    ? "Special sticker pack bundle · Collector's catalog"
                    : "Vinyl matte laminate · Weatherproof · ~3 inch"}
                </p>
              </div>
              <span className="shrink-0 font-display text-2xl text-ink/90">
                {product.price}
              </span>
            </div>

            {/* List of included stickers in catalogue pack */}
            {product.isCatalogue && includedStickers.length > 0 && (
              <div className="mt-4 bg-ink/5 rounded-xl p-3.5">
                <h4 className="font-mono text-[10px] uppercase tracking-wider text-ink/60 mb-2">
                  Includes {includedStickers.length} Premium Stickers:
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {includedStickers.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-white/60 p-1.5 rounded-lg border border-ink/5">
                      <div className="size-6 bg-ink/5 rounded overflow-hidden flex items-center justify-center p-0.5 shrink-0">
                        <img src={item.img} alt="" className="max-h-full max-w-full object-contain" />
                      </div>
                      <span className="text-xs truncate font-medium text-ink/80">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="mt-6 flex items-center gap-3">
              {/* Quantity selector */}
              <div className="flex items-center gap-1 rounded-full border border-ink/15 bg-white/60 px-2 py-1.5">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="rounded-full p-1 text-ink/60 transition hover:bg-ink/5 hover:text-ink disabled:opacity-30"
                  aria-label="Decrease quantity"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center font-mono text-sm font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="rounded-full p-1 text-ink/60 transition hover:bg-ink/5 hover:text-ink"
                  aria-label="Increase quantity"
                >
                  <Plus className="size-4" />
                </button>
              </div>

              {/* Add to cart button */}
              <button
                onClick={handleAdd}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
                  added
                    ? "bg-emerald-500 text-white"
                    : "bg-ink text-background hover:bg-ink/90"
                }`}
              >
                {added ? (
                  "Added to cart ✓"
                ) : (
                  <>
                    <ShoppingBag className="size-4" />
                    Add to cart · ₹{product.priceNum * quantity}
                  </>
                )}
              </button>
            </div>
          </div>
        </GlassPanel>
      </div>
    </>
  );
}
