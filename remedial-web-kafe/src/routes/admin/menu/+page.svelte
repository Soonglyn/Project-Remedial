<script lang="ts">
  import { onMount } from "svelte";
  import { listMenu, createMenu, updateMenu, deleteMenu, ApiError, type Menu, type KategoriMenu } from "$lib/api";
  let daftar = $state<Menu[]>([]), memuat = $state(true), mengirim = $state(false);
  let pesan = $state(""), galat = $state<{field:string;message:string}[]>([]);
  let editId = $state<number|null>(null), nama = $state(""), kategori = $state<KategoriMenu>("Kopi"), harga = $state(15000), stok = $state(10);
  async function muat() { memuat=true; try { daftar=await listMenu(); } catch(e) { pesan=e instanceof Error?e.message:"Gagal memuat menu."; } finally {memuat=false;} }
  onMount(muat);
  function reset(){editId=null;nama="";kategori="Kopi";harga=15000;stok=10;galat=[];}
  function edit(m:Menu){editId=m.id;nama=m.nama;kategori=m.kategori;harga=m.harga;stok=m.stok;pesan="";galat=[];}
  async function simpan(event:SubmitEvent){
    event.preventDefault();mengirim=true;pesan="";galat=[];
    const payload={nama,kategori,harga:Number(harga),stok:Number(stok)};
    try { if(editId!==null){await updateMenu(editId,payload);pesan="Menu berhasil diperbarui.";}else{await createMenu(payload);pesan="Menu berhasil ditambahkan.";} reset();await muat(); }
    catch(e){if(e instanceof ApiError){pesan=e.message;galat=e.errors;}else{pesan="Terjadi kesalahan.";} }
    finally{mengirim=false;}
  }
  async function hapus(id:number){if(!confirm("Yakin ingin menghapus menu ini?"))return;try{await deleteMenu(id);if(editId===id)reset();pesan="Menu berhasil dihapus.";await muat();}catch(e){pesan=e instanceof Error?e.message:"Gagal menghapus.";}}
  function error(field:string){return galat.find(x=>x.field===field)?.message;}
</script>
<div class="heading"><div><span class="eyebrow">PENGELOLAAN KAFE</span><h1>Manajemen Menu</h1><p>Kelola katalog dan jumlah stok produk.</p></div><a href="/menu">Lihat katalog ↗</a></div>
<div class="layout">
<section class="panel"><h2>{editId!==null?`Edit Menu #${editId}`:"Tambah Menu"}</h2><form onsubmit={simpan} novalidate>
<label>Nama Menu<input bind:value={nama} placeholder="Contoh: Es Kopi Susu" />{#if error("nama")}<small>{error("nama")}</small>{/if}</label>
<label>Kategori<select bind:value={kategori}><option>Kopi</option><option>Non-Kopi</option><option>Makanan</option></select>{#if error("kategori")}<small>{error("kategori")}</small>{/if}</label>
<div class="row"><label>Harga (Rp)<input type="number" bind:value={harga} />{#if error("harga")}<small>{error("harga")}</small>{/if}</label><label>Stok<input type="number" bind:value={stok} />{#if error("stok")}<small>{error("stok")}</small>{/if}</label></div>
<div class="actions"><button disabled={mengirim}>{mengirim?"Menyimpan...":editId!==null?"Simpan Perubahan":"Tambah Menu"}</button>{#if editId!==null}<button type="button" class="cancel" onclick={reset}>Batal</button>{/if}</div>
</form>{#if pesan}<p class="message">{pesan}</p>{/if}</section>
<section class="panel"><div class="table-title"><h2>Daftar Menu</h2><span>{daftar.length} item</span></div>
{#if memuat}<p>Memuat data menu...</p>{:else if !daftar.length}<p>Belum ada menu di database.</p>{:else}
<div class="table-wrap"><table><thead><tr><th>Menu</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead><tbody>{#each daftar as item (item.id)}<tr><td><b>{item.nama}</b><small class="cat">{item.kategori}</small></td><td>Rp {item.harga.toLocaleString("id-ID")}</td><td><span class:zero={item.stok===0} class="stock">{item.stok}</span></td><td><div class="row-actions"><button class="edit" onclick={()=>edit(item)}>Edit</button><button class="delete" onclick={()=>hapus(item.id)}>Hapus</button></div></td></tr>{/each}</tbody></table></div>{/if}
</section></div>
<style>
.eyebrow{font-size:11px;letter-spacing:2px;color:#d17b27;font-weight:800}.heading{display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap;margin-bottom:23px}.heading h1{margin:5px 0}.heading p{color:#788397;margin:0}.heading a{color:#315779;text-decoration:none;font-weight:700}.layout{display:grid;grid-template-columns:minmax(270px,.8fr) minmax(400px,1.4fr);gap:20px}.panel{background:white;border:1px solid #e4e9f0;border-radius:15px;padding:22px;min-width:0}.panel h2{font-size:18px;margin:0 0 20px}.panel form{display:grid;gap:15px}.panel label{display:grid;gap:7px;font-weight:700;font-size:13px}.panel input,.panel select{width:100%;padding:11px;border:1px solid #dce2eb;border-radius:8px}.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.panel small{font-size:11px;color:#b42318}.actions,.row-actions{display:flex;gap:8px}.actions button,.row-actions button{border:0;border-radius:7px;padding:10px 13px;background:#e98b32;font-weight:800;cursor:pointer}.actions .cancel{background:#e8edf3}.message{background:#eef8f2;color:#187448;padding:10px;border-radius:8px;font-size:13px}.table-title{display:flex;justify-content:space-between}.table-title span{color:#788397;font-size:13px}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:13px 9px;border-bottom:1px solid #edf0f4;white-space:nowrap}th{color:#768397;font-size:11px;text-transform:uppercase}.cat{display:block;color:#8893a3;margin-top:4px}.stock{background:#e7f7ee;color:#187448;border-radius:20px;padding:5px 10px}.stock.zero{background:#fff0e9;color:#b24d20}.row-actions button{padding:7px 9px;font-size:11px}.row-actions .edit{background:#eaf2fc;color:#285b91}.row-actions .delete{background:#fff0ef;color:#b42318}
@media(max-width:850px){.layout{grid-template-columns:1fr}}@media(max-width:500px){.row{grid-template-columns:1fr}}
</style>
