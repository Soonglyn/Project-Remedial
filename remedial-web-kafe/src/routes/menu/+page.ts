import type { PageLoad } from "./$types";
import type { Menu } from "$lib/api";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const cadangan: Menu[] = [
  { id: 1, nama: "Cappuccino Dingin", kategori: "Kopi", harga: 22000, stok: 8 },
  { id: 2, nama: "Matcha Latte", kategori: "Non-Kopi", harga: 24000, stok: 0 },
  { id: 3, nama: "Croissant Butter", kategori: "Makanan", harga: 18000, stok: 5 }
];
export const load: PageLoad = async ({ fetch }) => {
  try {
    const response = await fetch(`${API_URL}/menu`);
    if (!response.ok) return { menu: cadangan, dariApi: false };
    const json = await response.json();
    return { menu: json.success ? json.data : cadangan, dariApi: Boolean(json.success) };
  } catch { return { menu: cadangan, dariApi: false }; }
};
