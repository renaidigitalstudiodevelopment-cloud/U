
(()=>{
 const $=id=>document.getElementById(id);
 const button=$("clearDeviceData");
 button?.addEventListener("click",async()=>{
   const ok=window.confirm("Hapus semua data RENAI Identity Studio yang tersimpan di perangkat ini? Nama, alamat, kontak, foto, tanda tangan, logo, background unggahan, dan pengaturan akan dihapus. Aplikasi akan kembali kosong.");
   if(!ok)return;
   button.disabled=true;button.textContent="MENGHAPUS DATA…";
   try{
     ["renai-gvtl-identity-studio-v104","renai-gvtl-identity-studio-v105","renai-gvtl-identity-studio-v106"].forEach(k=>localStorage.removeItem(k));
     await new Promise(resolve=>{
       try{
         const req=indexedDB.open("renai-gvtl-studio-assets-v106");
         req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("assets"))req.result.createObjectStore("assets");};
         req.onsuccess=()=>{const db=req.result;if(!db.objectStoreNames.contains("assets")){db.close();resolve();return;}const tx=db.transaction("assets","readwrite");tx.objectStore("assets").clear();tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();resolve();};};
         req.onerror=()=>resolve();
       }catch(e){resolve();}
     });
     try{const legacy=indexedDB.deleteDatabase("renai-gvtl-studio-assets-v104");legacy.onerror=()=>{};}catch(e){}
     location.reload();
   }catch(e){button.disabled=false;button.textContent="HAPUS SEMUA DATA DI PERANGKAT";alert("Sebagian data tidak dapat dihapus. Coba tutup dan buka kembali aplikasi, lalu ulangi.");}
 });
})();

