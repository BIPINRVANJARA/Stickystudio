import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage, isFirebaseConfigured } from "./firebase";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface FirestoreSticker {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  imageUrl: string;
  description: string;
  createdAt?: unknown;
}

export interface FirestoreCatalogue {
  id: string;
  name: string;
  price: number;
  description: string;
  stickerIds: string[];
  imageUrl: string;
  createdAt?: unknown;
}

/* ------------------------------------------------------------------ */
/*  Image upload                                                       */
/* ------------------------------------------------------------------ */

export async function uploadImage(file: File): Promise<string> {
  if (!storage) throw new Error("Firebase Storage not configured");
  const ext = file.name.split(".").pop() ?? "png";
  const filename = `stickers/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const storageRef = ref(storage, filename);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

/* ------------------------------------------------------------------ */
/*  Stickers CRUD                                                      */
/* ------------------------------------------------------------------ */

export async function getStickers(): Promise<FirestoreSticker[]> {
  if (!db || !isFirebaseConfigured) return [];
  const q = query(collection(db, "stickers"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as FirestoreSticker);
}

export async function addSticker(
  data: Omit<FirestoreSticker, "id" | "createdAt">,
): Promise<string> {
  if (!db) throw new Error("Firestore not configured");
  const docRef = await addDoc(collection(db, "stickers"), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateSticker(
  id: string,
  data: Partial<Omit<FirestoreSticker, "id" | "createdAt">>,
): Promise<void> {
  if (!db) throw new Error("Firestore not configured");
  await updateDoc(doc(db, "stickers", id), data);
}

export async function deleteSticker(id: string): Promise<void> {
  if (!db) throw new Error("Firestore not configured");
  await deleteDoc(doc(db, "stickers", id));
}

/* ------------------------------------------------------------------ */
/*  Catalogues CRUD                                                    */
/* ------------------------------------------------------------------ */

export async function getCatalogues(): Promise<FirestoreCatalogue[]> {
  if (!db || !isFirebaseConfigured) return [];
  const q = query(collection(db, "catalogues"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as FirestoreCatalogue);
}

export async function addCatalogue(
  data: Omit<FirestoreCatalogue, "id" | "createdAt">,
): Promise<string> {
  if (!db) throw new Error("Firestore not configured");
  const docRef = await addDoc(collection(db, "catalogues"), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateCatalogue(
  id: string,
  data: Partial<Omit<FirestoreCatalogue, "id" | "createdAt">>,
): Promise<void> {
  if (!db) throw new Error("Firestore not configured");
  await updateDoc(doc(db, "catalogues", id), data);
}

export async function deleteCatalogue(id: string): Promise<void> {
  if (!db) throw new Error("Firestore not configured");
  await deleteDoc(doc(db, "catalogues", id));
}
