import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Background } from "@/components/site/Background";
import { Hero } from "@/components/site/Hero";
import { Categories } from "@/components/site/Categories";
import { ShopPreview } from "@/components/site/ShopPreview";
import { Lookbook } from "@/components/site/Lookbook";
import { Custom } from "@/components/site/Custom";
import { Beliefs } from "@/components/site/Beliefs";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sticky Studio — Boring things deserve better" },
      {
        name: "description",
        content:
          "Vinyl stickers, wall posters, and custom prints. Printed in small batches in Ahmedabad.",
      },
      { property: "og:title", content: "Sticky Studio" },
      {
        property: "og:description",
        content: "Boring things deserve better. Stickers, posters, and custom anything.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="relative">
      <Background />
      <Nav />
      <Hero />
      <Categories />
      <ShopPreview />
      <Lookbook />
      <Custom />
      <Beliefs />
      <Footer />
    </main>
  );
}
