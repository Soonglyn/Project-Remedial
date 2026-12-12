<script lang="ts">
  import { goto } from "$app/navigation";
  import { login } from "$lib/api";
  let email = $state("admin@kafe.com");
  let password = $state("");
  let pesan = $state("");
  let loading = $state(false);
  async function submit(event: SubmitEvent) {
    event.preventDefault(); pesan = ""; loading = true;
    try { await login(email, password); goto("/admin/menu"); }
    catch (e) { pesan = e instanceof Error ? e.message : "Login gagal."; }
    finally { loading = false; }
  }
</script>
<div class="auth"><div class="auth-card"><span class="icon">☕</span><h1>Masuk Admin</h1><p>Login untuk mengelola menu dan stok kafe.</p><form onsubmit={submit}><label>Email<input type="email" bind:value={email} required placeholder="admin@kafe.com" /></label><label>Password<input type="password" bind:value={password} required placeholder="Minimal 6 karakter" /></label><button disabled={loading}>{loading ? "Memproses..." : "Masuk ke Dashboard"}</button></form>{#if pesan}<div class="error">{pesan}</div>{/if}<a href="/menu">← Kembali ke katalog</a></div></div>
<style>
.auth{display:grid;place-items:center;min-height:65vh}.auth-card{width:min(440px,100%);background:white;border:1px solid #e5eaf1;border-radius:20px;padding:34px;box-shadow:0 15px 45px #17203312}.icon{font-size:34px}.auth-card h1{margin:10px 0}.auth-card p{color:#7a8799}.auth-card form{display:grid;gap:16px;margin:24px 0}.auth-card label{display:grid;gap:7px;font-weight:700;font-size:13px}.auth-card input{padding:13px;border:1px solid #d9e0e9;border-radius:9px}.auth-card button{padding:14px;border:0;border-radius:9px;background:#e98b32;color:#18263a;font-weight:800;cursor:pointer}.auth-card a{color:#49627e;text-decoration:none;font-size:13px}.error{background:#ffeded;color:#a22;padding:11px;border-radius:8px;margin-bottom:15px}
</style>
