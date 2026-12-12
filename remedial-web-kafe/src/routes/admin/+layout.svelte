<script lang="ts">
  import { goto } from "$app/navigation";
  import { sesi, logout } from "$lib/auth.svelte";
  import { onMount } from "svelte";
  onMount(() => { if (!sesi.token) goto("/login"); });
</script>
{#if sesi.token}
  <div class="admin-head"><div><b>Dashboard Admin</b><span>{sesi.user?.email ?? "Admin"}</span></div><button onclick={logout}>Keluar</button></div>
  <slot />
{:else}<p>Mengalihkan ke halaman login...</p>{/if}
<style>
.admin-head{display:flex;justify-content:space-between;align-items:center;background:white;padding:17px 20px;border-radius:12px;margin-bottom:22px;border:1px solid #e5eaf1}.admin-head div{display:grid;gap:4px}.admin-head span{font-size:12px;color:#778397}.admin-head button{background:#142b4a;color:white;border:0;border-radius:8px;padding:10px 16px;cursor:pointer}
</style>
