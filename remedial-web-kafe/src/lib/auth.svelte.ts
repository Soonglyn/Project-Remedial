import { goto } from "$app/navigation";
const browser = typeof window !== "undefined";
export const sesi = $state<{ token: string | null; user: { email: string } | null }>({
  token: browser ? localStorage.getItem("token") : null,
  user: browser ? JSON.parse(localStorage.getItem("user") || "null") : null
});
export function logout() {
  localStorage.removeItem("token"); localStorage.removeItem("user");
  sesi.token = null; sesi.user = null; goto("/login");
}
