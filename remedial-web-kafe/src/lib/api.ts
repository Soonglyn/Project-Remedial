const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
export type KategoriMenu = "Kopi" | "Non-Kopi" | "Makanan";
export interface Menu { id: number; nama: string; kategori: KategoriMenu; harga: number; stok: number; }
export class ApiError extends Error {
  constructor(message: string, public status: number, public errors: { field: string; message: string }[] = []) { super(message); }
}
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof localStorage !== "undefined" ? localStorage.getItem("token") : null;
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
    });
  } catch { throw new ApiError("Server tidak dapat dihubungi. Pastikan API kafe berjalan.", 0); }
  const body = await response.json().catch(() => null);
  if (!response.ok || !body || body.success === false) throw new ApiError(body?.message || `Permintaan gagal (${response.status})`, response.status, body?.errors || []);
  return body.data as T;
}
export const listMenu = () => request<Menu[]>("/menu");
export const createMenu = (input: Omit<Menu, "id">) => request<Menu>("/menu", { method: "POST", body: JSON.stringify(input) });
export const updateMenu = (id: number, input: Omit<Menu, "id">) => request<Menu>(`/menu/${id}`, { method: "PUT", body: JSON.stringify(input) });
export const deleteMenu = (id: number) => request<void>(`/menu/${id}`, { method: "DELETE" });
export async function login(email: string, password: string) {
  const data = await request<{ token: string; user: { id: number; email: string } }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user)); return data;
}
