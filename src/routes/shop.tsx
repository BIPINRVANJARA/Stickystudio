import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Background } from "@/components/site/Background";
import { ShopPreview } from "@/components/site/ShopPreview";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop stickers — Sticky Studio" },
      { name: "description", content: "Browse 200+ vinyl stickers — anime, F1, music, code, quotes." },
      { property: "og:title", content: "Shop — Sticky Studio" },
    ],
  }),
  component: Shop,
});

function Shop() {
  return (
    <main className="relative">
      <Background />
      <Nav />
      <div className="pt-28">
        <ShopPreview />
      </div>
      <Footer />
    </main>
  );
}
