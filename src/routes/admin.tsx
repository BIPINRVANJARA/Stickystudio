import { useState, useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/hooks/auth-context";
import { isFirebaseConfigured } from "@/lib/firebase";
import {
  getStickers,
  addSticker,
  updateSticker,
  deleteSticker,
  getCatalogues,
  addCatalogue,
  updateCatalogue,
  deleteCatalogue,
  uploadImage,
  type FirestoreSticker,
  type FirestoreCatalogue,
} from "@/lib/firestore";
import { products as initialLocalProducts, filters as categoryFilters } from "@/lib/products";
import { GlassPanel } from "@/components/site/GlassPanel";
import { Background } from "@/components/site/Background";
import { Nav } from "@/components/site/Nav";
import {
  Plus,
  Trash2,
  Edit2,
  LogOut,
  FolderOpen,
  Tag,
  Package,
  Layers,
  Upload,
  Save,
  X,
  FileText,
  AlertCircle,
  Check,
  PlusCircle,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Sticky Studio" },
      { name: "description", content: "Manage the stickers and catalogues collection." },
    ],
  }),
  component: AdminRoute,
});

function AdminRoute() {
  const { user, loading, signIn, signOut, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // If loading auth state, show a clean loader
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Background />
        <div className="text-center">
          <div className="size-10 animate-spin rounded-full border-4 border-ink border-t-transparent" />
          <p className="mt-4 font-mono text-xs tracking-widest text-ink/60 uppercase">Loading admin session...</p>
        </div>
      </div>
    );
  }

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }
    setLoggingIn(true);
    try {
      if (!isFirebaseConfigured) {
        // Mock Login in Demo Mode
        toast.success("Logged in successfully (Demo Mode)");
        // Force authentication by storing mock user in local storage
        localStorage.setItem("mock-admin-logged", "true");
        window.location.reload();
      } else {
        await signIn(email, password);
        toast.success("Welcome back, Admin!");
      }
    } catch (err) {
      toast.error(error || "Login failed");
    } finally {
      setLoggingIn(false);
    }
  };

  // If not logged in (check Firebase Auth or local storage mock auth)
  const isMockLoggedIn = typeof window !== "undefined" && localStorage.getItem("mock-admin-logged") === "true";
  const isAuthenticated = !!user || (!isFirebaseConfigured && isMockLoggedIn);

  if (!isAuthenticated) {
    return (
      <main className="relative flex min-h-screen items-center justify-center px-4 py-20">
        <Background />
        <div className="absolute top-6 left-6 font-display text-xl font-bold tracking-tight">
          Sticky <span className="font-sans font-light">Studio.</span>
        </div>

        <GlassPanel variant="slab" className="w-full max-w-md p-8 md:p-10">
          <div className="mb-6 text-center">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
              Admin Portal
            </h1>
            <p className="mt-2 text-sm text-ink/60">
              Sign in to manage the shop collection
            </p>
          </div>

          {!isFirebaseConfigured && (
            <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs text-amber-700 dark:text-amber-400">
              <div className="flex gap-2">
                <AlertCircle className="size-4 shrink-0" />
                <div>
                  <span className="font-semibold">Demo Mode:</span> Firebase credentials are not configured. You can log in using any email and password to test the CRUD panel. Your changes will persist in local storage.
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/75 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@stickystudio.com"
                className="w-full rounded-xl border border-ink/15 bg-white/40 px-4 py-3 text-sm text-ink outline-none transition focus:border-ink/40 focus:bg-white/60"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/75 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-ink/15 bg-white/40 px-4 py-3 text-sm text-ink outline-none transition focus:border-ink/40 focus:bg-white/60"
              />
            </div>

            {error && (
              <p className="text-xs text-red-500 font-medium">{error}</p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-ink py-3 text-sm font-medium text-background transition hover:bg-ink/90 disabled:opacity-50"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </GlassPanel>
      </main>
    );
  }

  return <AdminDashboard onLogout={() => {
    if (!isFirebaseConfigured) {
      localStorage.removeItem("mock-admin-logged");
      window.location.reload();
    } else {
      signOut();
    }
  }} />;
}

/* ------------------------------------------------------------------ */
/*  Admin Dashboard Sub-Component                                      */
/* ------------------------------------------------------------------ */

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<"stickers" | "catalogues">("stickers");
  
  // Data lists
  const [stickers, setStickers] = useState<FirestoreSticker[]>([]);
  const [catalogues, setCatalogues] = useState<FirestoreCatalogue[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [isStickerFormOpen, setIsStickerFormOpen] = useState(false);
  const [isCatalogueFormOpen, setIsCatalogueFormOpen] = useState(false);
  const [editingSticker, setEditingSticker] = useState<FirestoreSticker | null>(null);
  const [editingCatalogue, setEditingCatalogue] = useState<FirestoreCatalogue | null>(null);

  // Sticker Form fields
  const [stickerName, setStickerName] = useState("");
  const [stickerPrice, setStickerPrice] = useState("");
  const [stickerCategory, setStickerCategory] = useState("Anime");
  const [stickerStock, setStickerStock] = useState("100");
  const [stickerDescription, setStickerDescription] = useState("");
  const [stickerImageFile, setStickerImageFile] = useState<File | null>(null);
  const [stickerImageUrl, setStickerImageUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

  // Catalogue Form fields
  const [catalogueName, setCatalogueName] = useState("");
  const [cataloguePrice, setCataloguePrice] = useState("");
  const [catalogueDescription, setCatalogueDescription] = useState("");
  const [catalogueImageFile, setCatalogueImageFile] = useState<File | null>(null);
  const [catalogueImageUrl, setCatalogueImageUrl] = useState("");
  const [catalogueStickers, setCatalogueStickers] = useState<string[]>([]);

  // Load initial data
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        if (!isFirebaseConfigured) {
          // DEMO MODE: Load from local storage or fall back to products.ts
          const localStickersRaw = localStorage.getItem("demo-stickers");
          let loadedStickers: FirestoreSticker[] = [];
          if (localStickersRaw) {
            loadedStickers = JSON.parse(localStickersRaw);
          } else {
            loadedStickers = initialLocalProducts.map((p) => ({
              id: p.id,
              name: p.name,
              price: p.priceNum,
              category: p.tag,
              stock: 100,
              imageUrl: p.img,
              description: `${p.name} is a high-quality matte vinyl sticker designed for laptops, phone cases, notebooks, and water bottles.`,
            }));
            localStorage.setItem("demo-stickers", JSON.stringify(loadedStickers));
          }
          setStickers(loadedStickers);

          const localCataloguesRaw = localStorage.getItem("demo-catalogues");
          let loadedCatalogues: FirestoreCatalogue[] = [];
          if (localCataloguesRaw) {
            loadedCatalogues = JSON.parse(localCataloguesRaw);
          } else {
            loadedCatalogues = [
              {
                id: "pack-anime-essentials",
                name: "Anime Essentials Pack",
                price: 99,
                description: "A specially curated catalogue featuring Gojo, Pikachu, and other essential anime characters. Includes 3 premium stickers.",
                stickerIds: ["gojo-satoru", "pikachu-waving"],
                imageUrl: loadedStickers.find((s) => s.id === "gojo-satoru")?.imageUrl || "",
              },
              {
                id: "pack-speed-racing",
                name: "F1 Speed & Racing Pack",
                price: 79,
                description: "Fuel your racing passion with our RB Racing elements and track-ready designs.",
                stickerIds: ["rb-racing-33"],
                imageUrl: loadedStickers.find((s) => s.id === "rb-racing-33")?.imageUrl || "",
              }
            ];
            localStorage.setItem("demo-catalogues", JSON.stringify(loadedCatalogues));
          }
          setCatalogues(loadedCatalogues);
        } else {
          // FIREBASE MODE
          const [sList, cList] = await Promise.all([getStickers(), getCatalogues()]);
          setStickers(sList);
          setCatalogues(cList);
        }
      } catch (err) {
        toast.error("Failed to load collection data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Save stickers helper (local storage or Firebase)
  const saveStickersList = (updated: FirestoreSticker[]) => {
    setStickers(updated);
    if (!isFirebaseConfigured) {
      localStorage.setItem("demo-stickers", JSON.stringify(updated));
    }
  };

  // Save catalogues helper
  const saveCataloguesList = (updated: FirestoreCatalogue[]) => {
    setCatalogues(updated);
    if (!isFirebaseConfigured) {
      localStorage.setItem("demo-catalogues", JSON.stringify(updated));
    }
  };

  // Open sticker form for creation
  const handleOpenStickerCreate = () => {
    setEditingSticker(null);
    setStickerName("");
    setStickerPrice("");
    setStickerCategory("Anime");
    setStickerStock("100");
    setStickerDescription("");
    setStickerImageFile(null);
    setStickerImageUrl("");
    setIsStickerFormOpen(true);
  };

  // Open sticker form for editing
  const handleOpenStickerEdit = (sticker: FirestoreSticker) => {
    setEditingSticker(sticker);
    setStickerName(sticker.name);
    setStickerPrice(sticker.price.toString());
    setStickerCategory(sticker.category);
    setStickerStock(sticker.stock.toString());
    setStickerDescription(sticker.description || "");
    setStickerImageFile(null);
    setStickerImageUrl(sticker.imageUrl);
    setIsStickerFormOpen(true);
  };

  // Open catalogue form for creation
  const handleOpenCatalogueCreate = () => {
    setEditingCatalogue(null);
    setCatalogueName("");
    setCataloguePrice("");
    setCatalogueDescription("");
    setCatalogueImageFile(null);
    setCatalogueImageUrl("");
    setCatalogueStickers([]);
    setIsCatalogueFormOpen(true);
  };

  // Open catalogue form for editing
  const handleOpenCatalogueEdit = (cat: FirestoreCatalogue) => {
    setEditingCatalogue(cat);
    setCatalogueName(cat.name);
    setCataloguePrice(cat.price.toString());
    setCatalogueDescription(cat.description || "");
    setCatalogueImageFile(null);
    setCatalogueImageUrl(cat.imageUrl);
    setCatalogueStickers(cat.stickerIds || []);
    setIsCatalogueFormOpen(true);
  };

  // Convert file to Base64 string for database storage fallback
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  // Handle image upload helper
  const handleImageFileChange = async (file: File, setUrl: (url: string) => void) => {
    if (!file) return;
    setUploadingImage(true);
    
    // 8-second timeout to prevent UI hang if bucket is not initialized
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Firebase Storage upload timed out.")), 8000)
    );

    try {
      if (!isFirebaseConfigured) {
        // Demo mode: save as base64 so it persists on page refreshes
        const base64 = await fileToBase64(file);
        setUrl(base64);
        toast.success("Image preview loaded and saved!");
      } else {
        const url = await Promise.race([
          uploadImage(file),
          timeoutPromise
        ]);
        setUrl(url);
        toast.success("Image uploaded to Firebase Storage!");
      }
    } catch (err) {
      console.warn("Storage upload failed, falling back to database storage:", err);
      try {
        const base64 = await fileToBase64(file);
        setUrl(base64);
        toast.success("Image processed and saved directly to database!");
      } catch (fallbackErr) {
        toast.error("Failed to process image file.");
      }
    } finally {
      setUploadingImage(false);
    }
  };

  // Submit Sticker
  const handleStickerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stickerName || !stickerPrice || !stickerCategory) {
      toast.error("Required fields are missing");
      return;
    }

    const priceNum = parseFloat(stickerPrice);
    const stockNum = parseInt(stickerStock, 10);
    if (isNaN(priceNum) || priceNum <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    const finalImageUrl = stickerImageUrl || "https://images.unsplash.com/photo-1572375995301-3b989d0e6d59?w=300&auto=format&fit=crop";

    const fields = {
      name: stickerName,
      price: priceNum,
      category: stickerCategory,
      stock: isNaN(stockNum) ? 100 : stockNum,
      description: stickerDescription,
      imageUrl: finalImageUrl,
    };

    setUploadingImage(true);
    try {
      if (editingSticker) {
        if (!isFirebaseConfigured) {
          const updated = stickers.map((s) => (s.id === editingSticker.id ? { ...s, ...fields } : s));
          saveStickersList(updated);
          toast.success("Sticker updated successfully!");
        } else {
          await updateSticker(editingSticker.id, fields);
          setStickers(stickers.map((s) => (s.id === editingSticker.id ? { ...s, ...fields } : s)));
          toast.success("Sticker updated in Firestore!");
        }
      } else {
        if (!isFirebaseConfigured) {
          const newSticker: FirestoreSticker = {
            id: `sticker-${Date.now()}`,
            ...fields,
          };
          saveStickersList([newSticker, ...stickers]);
          toast.success("Sticker added successfully!");
        } else {
          const newId = await addSticker(fields);
          const newSticker: FirestoreSticker = { id: newId, ...fields };
          setStickers([newSticker, ...stickers]);
          toast.success("Sticker added to Firestore!");
        }
      }
      setIsStickerFormOpen(false);
    } catch (err) {
      toast.error("Save failed");
      console.error(err);
    } finally {
      setUploadingImage(false);
    }
  };

  // Delete Sticker
  const handleStickerDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      if (!isFirebaseConfigured) {
        const updated = stickers.filter((s) => s.id !== id);
        saveStickersList(updated);
        toast.success("Sticker deleted");
      } else {
        await deleteSticker(id);
        setStickers(stickers.filter((s) => s.id !== id));
        toast.success("Sticker deleted from Firestore");
      }
    } catch (err) {
      toast.error("Delete failed");
      console.error(err);
    }
  };

  // Submit Catalogue
  const handleCatalogueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catalogueName || !cataloguePrice) {
      toast.error("Required fields are missing");
      return;
    }

    const priceNum = parseFloat(cataloguePrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    const finalImageUrl = catalogueImageUrl || "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=300&auto=format&fit=crop";

    const fields = {
      name: catalogueName,
      price: priceNum,
      description: catalogueDescription,
      imageUrl: finalImageUrl,
      stickerIds: catalogueStickers,
    };

    setUploadingImage(true);
    try {
      if (editingCatalogue) {
        if (!isFirebaseConfigured) {
          const updated = catalogues.map((c) => (c.id === editingCatalogue.id ? { ...c, ...fields } : c));
          saveCataloguesList(updated);
          toast.success("Catalogue updated successfully!");
        } else {
          await updateCatalogue(editingCatalogue.id, fields);
          setCatalogues(catalogues.map((c) => (c.id === editingCatalogue.id ? { ...c, ...fields } : c)));
          toast.success("Catalogue updated in Firestore!");
        }
      } else {
        if (!isFirebaseConfigured) {
          const newCatalogue: FirestoreCatalogue = {
            id: `pack-${Date.now()}`,
            ...fields,
          };
          saveCataloguesList([newCatalogue, ...catalogues]);
          toast.success("Catalogue pack created!");
        } else {
          const newId = await addCatalogue(fields);
          const newCatalogue: FirestoreCatalogue = { id: newId, ...fields };
          setCatalogues([newCatalogue, ...catalogues]);
          toast.success("Catalogue pack added to Firestore!");
        }
      }
      setIsCatalogueFormOpen(false);
    } catch (err) {
      toast.error("Save failed");
      console.error(err);
    } finally {
      setUploadingImage(false);
    }
  };

  // Delete Catalogue
  const handleCatalogueDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete pack "${name}"?`)) return;

    try {
      if (!isFirebaseConfigured) {
        const updated = catalogues.filter((c) => c.id !== id);
        saveCataloguesList(updated);
        toast.success("Catalogue pack deleted");
      } else {
        await deleteCatalogue(id);
        setCatalogues(catalogues.filter((c) => c.id !== id));
        toast.success("Catalogue pack deleted from Firestore");
      }
    } catch (err) {
      toast.error("Delete failed");
      console.error(err);
    }
  };

  // Toggle Sticker in Catalogue
  const handleToggleStickerInCatalogue = (stickerId: string) => {
    setCatalogueStickers((prev) =>
      prev.includes(stickerId) ? prev.filter((id) => id !== stickerId) : [...prev, stickerId],
    );
  };

  return (
    <main className="relative min-h-screen bg-background text-ink pb-20">
      <Background />
      
      {/* Header bar */}
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-bold tracking-tight">
              Sticky <span className="font-sans font-light">Studio.</span>
            </span>
            <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-background">
              Admin
            </span>
            {!isFirebaseConfigured && (
              <span className="rounded-full bg-amber-500/10 border border-amber-500/25 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Demo Mode
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/"
              className="hidden font-mono text-[11px] uppercase tracking-widest text-ink/60 transition hover:text-ink md:block"
            >
              View Site
            </a>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink/80 transition hover:bg-ink/5 hover:text-ink"
            >
              <LogOut className="size-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main panel layout */}
      <div className="mx-auto max-w-6xl px-4 pt-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight">
              Shop Management
            </h1>
            <p className="mt-1 text-sm text-ink/50">
              Add, edit, and categorize items currently available for order.
            </p>
          </div>

          {/* Tab switches */}
          <div className="flex rounded-full border border-ink/10 bg-white/30 p-1 self-start sm:self-auto">
            <button
              onClick={() => setActiveTab("stickers")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
                activeTab === "stickers"
                  ? "bg-ink text-background"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              <Tag className="size-3.5" />
              Single Stickers ({stickers.length})
            </button>
            <button
              onClick={() => setActiveTab("catalogues")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
                activeTab === "catalogues"
                  ? "bg-ink text-background"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              <Package className="size-3.5" />
              Catalogues / Packs ({catalogues.length})
            </button>
          </div>
        </div>

        {/* Contents */}
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="text-center">
              <div className="size-8 animate-spin rounded-full border-3 border-ink border-t-transparent mx-auto" />
              <p className="mt-3 font-mono text-[10px] text-ink/50 tracking-wider">LOADING DATA...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Stickers List */}
            {activeTab === "stickers" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-dashed border-ink/10 pb-4">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-ink/60">
                    Stickers Inventory
                  </h3>
                  <button
                    onClick={handleOpenStickerCreate}
                    className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-medium text-background transition hover:bg-ink/90"
                  >
                    <Plus className="size-4" />
                    Add New Sticker
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {stickers.map((s) => (
                    <GlassPanel
                      key={s.id}
                      variant="card"
                      className="group flex flex-col justify-between p-5"
                    >
                      <div className="flex items-start justify-between">
                        <span className="rounded-full bg-ink/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ink/75">
                          {s.category}
                        </span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleOpenStickerEdit(s)}
                            className="rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink transition"
                            title="Edit Sticker"
                          >
                            <Edit2 className="size-3.5" />
                          </button>
                          <button
                            onClick={() => handleStickerDelete(s.id, s.name)}
                            className="rounded-full p-1.5 text-red-500/50 hover:bg-red-500/10 hover:text-red-600 transition"
                            title="Delete Sticker"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="my-4 flex justify-center bg-ink/[0.02] rounded-xl p-4 aspect-square items-center overflow-hidden">
                        <img
                          src={s.imageUrl}
                          alt={s.name}
                          className="max-h-24 w-auto object-contain drop-shadow-md"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1572375995301-3b989d0e6d59?w=100&auto=format&fit=crop";
                          }}
                        />
                      </div>

                      <div className="border-t border-dashed border-ink/10 pt-3">
                        <h4 className="text-sm font-semibold truncate text-ink">{s.name}</h4>
                        <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-ink/60">
                          <span>Price: ₹{s.price}</span>
                          <span>Stock: {s.stock}</span>
                        </div>
                      </div>
                    </GlassPanel>
                  ))}

                  {stickers.length === 0 && (
                    <div className="col-span-full py-16 text-center text-ink/40">
                      <Tag className="size-12 mx-auto stroke-1 opacity-50 mb-3" />
                      <p className="font-display text-xl">No stickers in inventory.</p>
                      <button
                        onClick={handleOpenStickerCreate}
                        className="mt-3 text-xs underline font-medium hover:text-ink"
                      >
                        Create your first sticker now
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Catalogues List */}
            {activeTab === "catalogues" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-dashed border-ink/10 pb-4">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-ink/60">
                    Sticker Catalogue Packs
                  </h3>
                  <button
                    onClick={handleOpenCatalogueCreate}
                    className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-medium text-background transition hover:bg-ink/90"
                  >
                    <Plus className="size-4" />
                    Create New Catalogue
                  </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {catalogues.map((c) => (
                    <GlassPanel
                      key={c.id}
                      variant="card"
                      className="flex flex-col justify-between p-6"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-indigo-700 dark:text-indigo-400 font-semibold border border-indigo-500/20">
                            Catalogue Pack
                          </span>
                          <div className="flex gap-1">
                            <button
                              onClick={() => handleOpenCatalogueEdit(c)}
                              className="rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink transition"
                              title="Edit Catalogue"
                            >
                              <Edit2 className="size-3.5" />
                            </button>
                            <button
                              onClick={() => handleCatalogueDelete(c.id, c.name)}
                              className="rounded-full p-1.5 text-red-500/50 hover:bg-red-500/10 hover:text-red-600 transition"
                              title="Delete Catalogue"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="size-20 shrink-0 bg-ink/[0.02] rounded-xl flex items-center justify-center p-2 border border-ink/5 overflow-hidden">
                            <img
                              src={c.imageUrl}
                              alt={c.name}
                              className="max-h-full max-w-full object-contain"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=100&auto=format&fit=crop";
                              }}
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-base leading-tight truncate text-ink">{c.name}</h4>
                            <p className="mt-1 font-mono text-xs text-ink/80 font-bold">₹{c.price}</p>
                            <p className="mt-2 text-xs text-ink/50 line-clamp-2">{c.description}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-dashed border-ink/10 pt-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-ink/60">
                          <span>Included Stickers:</span>
                          <span className="font-bold text-ink">{(c.stickerIds || []).length} items</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {(c.stickerIds || []).slice(0, 4).map((sid) => {
                            const found = stickers.find((s) => s.id === sid);
                            return (
                              <span
                                key={sid}
                                className="rounded bg-ink/5 px-1.5 py-0.5 text-[9px] text-ink/80 truncate max-w-[80px]"
                                title={found?.name || sid}
                              >
                                {found?.name || sid}
                              </span>
                            );
                          })}
                          {(c.stickerIds || []).length > 4 && (
                            <span className="rounded bg-ink/5 px-1.5 py-0.5 text-[9px] text-ink/60">
                              +{(c.stickerIds || []).length - 4} more
                            </span>
                          )}
                        </div>
                      </div>
                    </GlassPanel>
                  ))}

                  {catalogues.length === 0 && (
                    <div className="col-span-full py-16 text-center text-ink/40">
                      <Package className="size-12 mx-auto stroke-1 opacity-50 mb-3" />
                      <p className="font-display text-xl">No catalogue packs created.</p>
                      <button
                        onClick={handleOpenCatalogueCreate}
                        className="mt-3 text-xs underline font-medium hover:text-ink"
                      >
                        Create your first sticker bundle pack
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/*  Sticker Form Modal                                                */}
      {/* ------------------------------------------------------------------ */}
      {isStickerFormOpen && (
        <>
          <div
            className="fixed inset-0 z-[100] bg-ink/40 backdrop-blur-md transition-opacity"
            onClick={() => setIsStickerFormOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-[110] flex w-full max-w-lg bg-white p-6 shadow-2xl transition-transform duration-300 md:p-8 overflow-y-auto border-l border-ink/10">
            <div className="flex w-full flex-col">
              <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                <h3 className="font-display text-xl font-semibold">
                  {editingSticker ? "Edit Sticker Details" : "Add New Sticker"}
                </h3>
                <button
                  onClick={() => setIsStickerFormOpen(false)}
                  className="rounded-full bg-ink/5 p-2 text-ink/50 transition hover:bg-ink/10 hover:text-ink"
                >
                  <X className="size-4" />
                </button>
              </div>

              <form onSubmit={handleStickerSubmit} className="mt-6 flex-1 space-y-5">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Sticker Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={stickerName}
                    onChange={(e) => setStickerName(e.target.value)}
                    placeholder="e.g. Retro Space Astronaut"
                    className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-ink/40"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                      Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={stickerPrice}
                      onChange={(e) => setStickerPrice(e.target.value)}
                      placeholder="35"
                      className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-ink/40"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                      Stock / Quantity *
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={stickerStock}
                      onChange={(e) => setStickerStock(e.target.value)}
                      placeholder="100"
                      className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-ink/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Category Tag *
                  </label>
                  <select
                    value={stickerCategory}
                    onChange={(e) => setStickerCategory(e.target.value)}
                    className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-ink/40"
                  >
                    {categoryFilters.filter(c => c !== "All").map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Sticker Description
                  </label>
                  <textarea
                    rows={3}
                    value={stickerDescription}
                    onChange={(e) => setStickerDescription(e.target.value)}
                    placeholder="Matte finish, scratchproof vinyl decal details..."
                    className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-ink/40 resize-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Sticker Image
                  </label>
                  <div className="flex gap-4 items-center">
                    {stickerImageUrl && (
                      <div className="size-16 shrink-0 bg-ink/5 rounded-lg flex items-center justify-center p-1 border border-ink/10 overflow-hidden">
                        <img
                          src={stickerImageUrl}
                          alt="Preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <label className="flex items-center gap-2 rounded-xl border border-dashed border-ink/20 px-4 py-3 text-xs justify-center hover:bg-ink/[0.02] cursor-pointer transition">
                        <Upload className="size-4 text-ink/60" />
                        <span>{uploadingImage ? "Processing Image..." : "Upload New File"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files?.[0]) handleImageFileChange(e.target.files[0], setStickerImageUrl);
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="font-mono text-[9px] text-ink/50 uppercase mb-1">Or Paste Direct Image Link</p>
                    <input
                      type="text"
                      value={stickerImageUrl}
                      onChange={(e) => setStickerImageUrl(e.target.value)}
                      placeholder="https://example.com/sticker-image.png"
                      className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs outline-none transition focus:border-ink/40"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-ink/10 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsStickerFormOpen(false)}
                    className="flex-1 rounded-full border border-ink/10 py-3 text-xs font-semibold text-ink/80 transition hover:bg-ink/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploadingImage}
                    className="flex-2 flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-xs font-semibold text-background transition hover:bg-ink/90 disabled:opacity-50"
                  >
                    <Save className="size-4" />
                    Save Sticker
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

      {/* ------------------------------------------------------------------ */}
      {/*  Catalogue Form Modal                                              */}
      {/* ------------------------------------------------------------------ */}
      {isCatalogueFormOpen && (
        <>
          <div
            className="fixed inset-0 z-[100] bg-ink/40 backdrop-blur-md transition-opacity"
            onClick={() => setIsCatalogueFormOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-[110] flex w-full max-w-lg bg-white p-6 shadow-2xl transition-transform duration-300 md:p-8 overflow-y-auto border-l border-ink/10">
            <div className="flex w-full flex-col">
              <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                <h3 className="font-display text-xl font-semibold">
                  {editingCatalogue ? "Edit Catalogue Details" : "Create New Catalogue Bundle"}
                </h3>
                <button
                  onClick={() => setIsCatalogueFormOpen(false)}
                  className="rounded-full bg-ink/5 p-2 text-ink/50 transition hover:bg-ink/10 hover:text-ink"
                >
                  <X className="size-4" />
                </button>
              </div>

              <form onSubmit={handleCatalogueSubmit} className="mt-6 flex-1 space-y-5">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Catalogue Pack Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={catalogueName}
                    onChange={(e) => setCatalogueName(e.target.value)}
                    placeholder="e.g. F1 Championship Collectors Pack"
                    className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-ink/40"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Bundle Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={cataloguePrice}
                    onChange={(e) => setCataloguePrice(e.target.value)}
                    placeholder="99"
                    className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-ink/40"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Pack Description
                  </label>
                  <textarea
                    rows={3}
                    value={catalogueDescription}
                    onChange={(e) => setCatalogueDescription(e.target.value)}
                    placeholder="Describe what makes this catalogue bundle special..."
                    className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-ink/40 resize-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Cover Image
                  </label>
                  <div className="flex gap-4 items-center">
                    {catalogueImageUrl && (
                      <div className="size-16 shrink-0 bg-ink/5 rounded-lg flex items-center justify-center p-1 border border-ink/10 overflow-hidden">
                        <img
                          src={catalogueImageUrl}
                          alt="Catalogue Preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <label className="flex items-center gap-2 rounded-xl border border-dashed border-ink/20 px-4 py-3 text-xs justify-center hover:bg-ink/[0.02] cursor-pointer transition">
                        <Upload className="size-4 text-ink/60" />
                        <span>{uploadingImage ? "Processing..." : "Upload Cover Image"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files?.[0]) handleImageFileChange(e.target.files[0], setCatalogueImageUrl);
                          }}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="mt-3">
                    <input
                      type="text"
                      value={catalogueImageUrl}
                      onChange={(e) => setCatalogueImageUrl(e.target.value)}
                      placeholder="Or paste direct cover image link..."
                      className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs outline-none transition focus:border-ink/40"
                    />
                  </div>
                </div>

                {/* Sticker Selection */}
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-ink/70 mb-1.5">
                    Select Included Stickers ({catalogueStickers.length} Selected)
                  </label>
                  <div className="max-h-48 overflow-y-auto border border-ink/10 rounded-xl bg-white p-3 space-y-2">
                    {stickers.map((s) => {
                      const isSelected = catalogueStickers.includes(s.id);
                      return (
                        <div
                          key={s.id}
                          onClick={() => handleToggleStickerInCatalogue(s.id)}
                          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition ${
                            isSelected ? "bg-ink/5 border border-ink/10" : "hover:bg-ink/[0.02] border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="size-8 rounded bg-ink/5 shrink-0 flex items-center justify-center p-0.5 overflow-hidden">
                              <img src={s.imageUrl} alt="" className="max-h-full max-w-full object-contain" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-medium truncate text-ink">{s.name}</p>
                              <p className="font-mono text-[9px] text-ink/50 uppercase">{s.category} · ₹{s.price}</p>
                            </div>
                          </div>
                          
                          <div className={`size-4 rounded flex items-center justify-center border transition ${
                            isSelected ? "bg-ink border-ink text-background" : "border-ink/20"
                          }`}>
                            {isSelected && <Check className="size-3 stroke-[3]" />}
                          </div>
                        </div>
                      );
                    })}

                    {stickers.length === 0 && (
                      <p className="text-xs text-center py-6 text-ink/40">
                        Create individual stickers first before assembling catalogues.
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-6 border-t border-ink/10 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsCatalogueFormOpen(false)}
                    className="flex-1 rounded-full border border-ink/10 py-3 text-xs font-semibold text-ink/80 transition hover:bg-ink/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploadingImage}
                    className="flex-2 flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-xs font-semibold text-background transition hover:bg-ink/90 disabled:opacity-50"
                  >
                    <Save className="size-4" />
                    Save Catalogue Pack
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
