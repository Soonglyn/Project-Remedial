<script lang="ts">
  import { page } from "$app/state";
  import { sesi, logout } from "$lib/auth.svelte";
</script>
<svelte:head><title>Kafe Kampus | Menu & Stok</title><meta name="description" content="Katalog menu dan pengelolaan stok kafe" /></svelte:head>
<header class="navbar">
  <a class="brand" href="/">☕ Kafe Kampus</a>
  <nav><a class:active={page.url.pathname === "/"} href="/">Beranda</a><a class:active={page.url.pathname.startsWith("/menu")} href="/menu">Katalog Menu</a>
  {#if sesi.token}<a href="/admin/menu">Admin</a><button class="link-button" onclick={logout}>Keluar</button>{:else}<a href="/login">Masuk Admin</a>{/if}</nav>
</header>
<main class="container"><slot /></main>
<footer>© 2026 Kafe Kampus · Sistem Manajemen Menu & Stok</footer>
<style>
:global(*){box-sizing:border-box} :global(body){margin:0;background:#f5f7fb;color:#172033;font-family:Inter,Segoe UI,Arial,sans-serif}
.navbar{height:auto;min-height:72px;background:#142b4a;color:white;display:flex;align-items:center;justify-content:space-between;padding:16px max(5vw,20px);gap:20px;flex-wrap:wrap}
.brand{font-size:21px;font-weight:800;color:white;text-decoration:none}.navbar nav{display:flex;gap:22px;align-items:center;flex-wrap:wrap}.navbar nav a,.link-button{color:#dce8f7;text-decoration:none;font-weight:600;background:none;border:0;cursor:pointer;font-size:14px}.navbar nav a.active,.navbar nav a:hover{color:#ffb45c}
.container{max-width:1120px;margin:34px auto;padding:0 22px;min-height:calc(100vh - 160px)}footer{text-align:center;color:#7c8799;padding:28px;font-size:13px}
:global(button),:global(input),:global(select){font:inherit}
</style>
