import { useCart, buildWhatsAppUrl } from "@/hooks/cart-context";
import { GlassPanel } from "./GlassPanel";
import { Minus, Plus, Trash2, X, ShoppingBag, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, clearCart, cartTotal } =
    useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-ink/30 backdrop-blur-sm transition-opacity ${
          isOpen
            ? "opacity-100 duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
            : "pointer-events-none opacity-0 duration-200 ease-[cubic-bezier(0.55,0.06,0.68,0.19)]"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col ${
          isOpen
            ? "translate-x-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            : "translate-x-full transition-transform duration-300 ease-[cubic-bezier(0.55,0.06,0.68,0.19)]"
        }`}
        style={{ willChange: "transform", backfaceVisibility: "hidden" }}
      >
        <div className="flex h-full flex-col overflow-hidden border-l border-ink/10 bg-[var(--background)]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="size-5 text-ink/70" />
              <h2 className="font-display text-xl">Your Cart</h2>
              {items.length > 0 && (
                <span className="rounded-full bg-tomato px-2 py-0.5 font-mono text-[10px] text-background">
                  {items.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 text-ink/60 transition hover:bg-ink/5 hover:text-ink"
              aria-label="Close cart"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <div className="rounded-full bg-ink/5 p-6">
                  <ShoppingBag className="size-10 text-ink/30" />
                </div>
                <div>
                  <p className="font-display text-lg text-ink/80">Nothing here yet</p>
                  <p className="mt-1 text-sm text-ink/50">
                    Go browse some stickers — your laptop's looking bare.
                  </p>
                </div>
                <Link
                  to="/shop"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-background transition hover:bg-ink/90"
                >
                  Browse stickers →
                </Link>
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.id}>
                    <GlassPanel variant="card" className="flex gap-4 !p-3">
                      {/* Thumbnail */}
                      <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-ink/5 p-2">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="max-h-16 w-auto object-contain"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium leading-tight">{item.name}</p>
                            <span className="mt-0.5 inline-block rounded-full bg-ink/8 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ink/60">
                              {item.tag}
                            </span>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="shrink-0 rounded-full p-1 text-ink/40 transition hover:bg-red-50 hover:text-red-500"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          {/* Quantity controls */}
                          <div className="flex items-center gap-1 rounded-full border border-ink/15 bg-white/60 px-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="rounded-full p-1 text-ink/60 transition hover:text-ink disabled:opacity-30"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="size-3" />
                            </button>
                            <span className="w-6 text-center font-mono text-xs">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="rounded-full p-1 text-ink/60 transition hover:text-ink"
                              aria-label="Increase quantity"
                            >
                              <Plus className="size-3" />
                            </button>
                          </div>

                          {/* Price */}
                          <span className="font-mono text-sm font-medium text-ink/90">
                            ₹{item.priceNum * item.quantity}
                          </span>
                        </div>
                      </div>
                    </GlassPanel>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer — only when cart has items */}
          {items.length > 0 && (
            <div className="border-t border-ink/10 px-6 py-5">
              {/* Total */}
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-ink/60">
                  Subtotal
                </span>
                <span className="font-display text-2xl">₹{cartTotal}</span>
              </div>

              {/* WhatsApp checkout */}
              <a
                href={buildWhatsAppUrl(items, cartTotal)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#25D366]/25 transition hover:bg-[#20BD5A] hover:shadow-[#25D366]/40"
              >
                <MessageCircle className="size-4" />
                Order on WhatsApp
              </a>

              {/* Clear cart */}
              <button
                onClick={clearCart}
                className="mt-3 w-full rounded-full py-2 text-center font-mono text-[11px] uppercase tracking-wider text-ink/40 transition hover:text-red-500"
              >
                Clear cart
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
