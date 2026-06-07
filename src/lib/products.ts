import starry from "@/assets/stickers/starry-night.png";
import am from "@/assets/stickers/am.png";
import pikachu from "@/assets/stickers/pikachu.png";
import gojo from "@/assets/stickers/gojo.png";
import f1 from "@/assets/stickers/f1-car.png";
import mainChar from "@/assets/stickers/main-character.png";
import spider from "@/assets/stickers/spiderman.png";
import coffee from "@/assets/stickers/coffee.png";

export interface Product {
  id: string;
  name: string;
  price: string;
  priceNum: number;
  tag: string;
  img: string;
  r: number;
  isCatalogue?: boolean;
  stickerIds?: string[];
}

export const products: Product[] = [
  { id: "starry-night", name: "Starry Night Stamp", price: "₹40", priceNum: 40, tag: "Art", img: starry, r: -2 },
  { id: "arctic-monkeys-am", name: "Arctic Monkeys — AM", price: "₹35", priceNum: 35, tag: "Music", img: am, r: 1 },
  { id: "pikachu-waving", name: "Pikachu, Waving", price: "₹30", priceNum: 30, tag: "Anime", img: pikachu, r: -1 },
  { id: "gojo-satoru", name: "Gojo Satoru chibi", price: "₹35", priceNum: 35, tag: "Anime", img: gojo, r: 2 },
  { id: "rb-racing-33", name: "RB Racing No. 33", price: "₹45", priceNum: 45, tag: "F1", img: f1, r: -1 },
  { id: "main-character", name: "Main Character Energy", price: "₹30", priceNum: 30, tag: "Y2K", img: mainChar, r: 1.5 },
  { id: "miles-mid-swing", name: "Miles, Mid-Swing", price: "₹40", priceNum: 40, tag: "Marvel", img: spider, r: -2 },
  { id: "pure-coffee", name: "100% Pure Coffee", price: "₹30", priceNum: 30, tag: "Quotes", img: coffee, r: 1 },
];

export const filters = ["All", "Catalogues", "Anime", "F1", "Football", "Code", "Music", "Movies", "Quotes", "Y2K", "Art", "Marvel"];

export async function fetchDynamicProducts(): Promise<Product[]> {
  try {
    const { getStickers, getCatalogues } = await import("./firestore");
    const { isFirebaseConfigured } = await import("./firebase");

    if (isFirebaseConfigured) {
      const [dbStickers, dbCatalogues] = await Promise.all([
        getStickers(),
        getCatalogues()
      ]);
      
      const stickerProducts: Product[] = dbStickers.map((s, index) => ({
        id: s.id,
        name: s.name,
        price: `₹${s.price}`,
        priceNum: s.price,
        tag: s.category,
        img: s.imageUrl,
        r: (index % 4) - 2,
      }));

      const catalogueProducts: Product[] = dbCatalogues.map((c, index) => ({
        id: c.id,
        name: c.name,
        price: `₹${c.price}`,
        priceNum: c.price,
        tag: "Catalogues",
        img: c.imageUrl,
        r: (index % 4) - 1.5,
        isCatalogue: true,
        stickerIds: c.stickerIds,
      }));

      if (stickerProducts.length > 0 || catalogueProducts.length > 0) {
        return [...stickerProducts, ...catalogueProducts];
      }
    }
    
    // DEMO MODE: load from local storage if available
    if (typeof window !== "undefined") {
      const demoStickersRaw = localStorage.getItem("demo-stickers");
      const demoCataloguesRaw = localStorage.getItem("demo-catalogues");
      if (demoStickersRaw || demoCataloguesRaw) {
        const demoStickers = demoStickersRaw ? JSON.parse(demoStickersRaw) : [];
        const demoCatalogues = demoCataloguesRaw ? JSON.parse(demoCataloguesRaw) : [];
        
        const stickerProducts: Product[] = demoStickers.map((s: any, index: number) => ({
          id: s.id,
          name: s.name,
          price: `₹${s.price}`,
          priceNum: s.price,
          tag: s.category,
          img: s.imageUrl,
          r: (index % 4) - 2,
        }));

        const catalogueProducts: Product[] = demoCatalogues.map((c: any, index: number) => ({
          id: c.id,
          name: c.name,
          price: `₹${c.price}`,
          priceNum: c.price,
          tag: "Catalogues",
          img: c.imageUrl,
          r: (index % 4) - 1.5,
          isCatalogue: true,
          stickerIds: c.stickerIds,
        }));

        return [...stickerProducts, ...catalogueProducts];
      }
    }
  } catch (error) {
    console.error("Error fetching dynamic products, falling back to static", error);
  }

  // Fallback to static products
  return products;
}
