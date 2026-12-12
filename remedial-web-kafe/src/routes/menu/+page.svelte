<script lang="ts">
  import MenuCard from "$lib/MenuCard.svelte";
  let { data } = $props();
  let kataKunci = $state("");
  let kategoriDipilih = $state("Semua");
  const tersaring = $derived(data.menu.filter((m) =>
    m.nama.toLowerCase().includes(kataKunci.trim().toLowerCase()) &&
    (kategoriDipilih === "Semua" || m.kategori === kategoriDipilih)
  ));
</script>
<div class="page-head"><div><span class="eyebrow">MENU KAMI</span><h1>Katalog Menu</h1><p>Pilihan sajian kafe untuk menemani aktivitasmu.</p></div><span class:online={data.dariApi} class="status">{data.dariApi ? "● Terhubung ke API" : "● Mode Offline (Data Cadangan)"}</span></div>
<div class="filters"><input aria-label="Cari menu" bind:value={kataKunci} placeholder="⌕  Cari nama menu..." /><select aria-label="Filter kategori" bind:value={kategoriDipilih}><option>Semua</option><option>Kopi</option><option>Non-Kopi</option><option>Makanan</option></select></div>
<p class="count">Menampilkan <b>{tersaring.length}</b> menu</p>
{#if tersaring.length}<div class="grid">{#each tersaring as menu (menu.id)}<MenuCard {menu} />{/each}</div>{:else}<div class="empty">Tidak ada menu yang cocok dengan pencarianmu.</div>{/if}
<style>
.eyebrow{font-size:11px;letter-spacing:2px;color:#d17b27;font-weight:800}.page-head{display:flex;justify-content:space-between;align-items:end;gap:18px;flex-wrap:wrap}.page-head h1{font-size:36px;margin:7px 0}.page-head p{color:#778397;margin:0}.status{background:#fff0e2;color:#a75c14;padding:10px 13px;border-radius:30px;font-size:12px;font-weight:800}.status.online{background:#e3f7ed;color:#188453}.filters{display:flex;gap:12px;margin:28px 0 12px;flex-wrap:wrap}.filters input,.filters select{background:white;border:1px solid #dce2eb;border-radius:10px;padding:13px 15px}.filters input{flex:1;min-width:220px}.count{color:#788397;font-size:13px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px;margin-top:20px}.empty{padding:50px;text-align:center;background:white;border-radius:15px;color:#778397}
</style>
