import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/cart-context";

const links = [
  { to: "/shop", label: "Shop" },
  { to: "/posters", label: "Posters" },
  { to: "/custom", label: "Custom" },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/about", label: "About" },
] as const;

export function Nav() {
  const { cartCount, setIsOpen } = useCart();

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <nav className="glass flex h-14 w-full max-w-5xl items-center justify-between rounded-full px-3 pl-5">
        <Link to="/" className="flex items-center gap-2 font-display text-xl">
          <span className="font-medium tracking-tight">Sticky</span>
          <span className="inline-block size-1.5 rounded-full bg-tomato" />
          <span className="font-medium tracking-tight">Studio</span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="rounded-full px-3 py-1.5 text-sm text-ink/70 transition hover:bg-ink/5 hover:text-ink"
                activeProps={{ className: "bg-ink/10 text-ink" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-background transition hover:bg-ink/90"
        >
          <ShoppingBag className="size-4" />
          <span className="hidden sm:inline">Cart</span>
          <span
            key={cartCount}
            className="cart-badge rounded-full bg-tomato px-1.5 text-[10px] font-mono leading-4 text-background"
          >
            {cartCount}
          </span>
        </button>
      </nav>
    </header>
  );
}
