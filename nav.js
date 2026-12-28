// Menu comune del sito: bottone in basso a destra con l'elenco delle pagine
(function(){
  const P=[['index.html','Home'],['piantina.html','Piantina Millimetrata'],['cianografie.html','Cianografie'],['3d.html','Modello 3D'],['impianti.html','Impianto Elettrico'],['luci.html','Luci'],['rete.html','Rete e TV'],['condizionatore.html','Condizionatore'],['idraulici.html','Impianto Idraulico'],['riscaldamento.html','Riscaldamento'],['cianografie.html?tutti','Tutti gli Impianti'],['capitolato.html','Capitolato Lavori'],['foto.html','Foto Riferimento']];
  const here=location.pathname.split('/').pop()||'index.html';
  const b=document.createElement('div');
  b.style.cssText='position:fixed;right:10px;bottom:10px;z-index:99;font:14px system-ui,sans-serif';
  b.innerHTML='<button id="nvb" style="font-size:15px;padding:6px 12px;border-radius:18px;border:1px solid #999;background:#fff;cursor:pointer">⌂ Pagine</button><div id="nvl" style="display:none;position:absolute;right:0;bottom:40px;background:#fff;border:1px solid #bbb;border-radius:8px;padding:6px;min-width:230px;box-shadow:0 2px 8px #0003"></div>';
  b.id='nvbox';
  if(here!='index.html')document.body.appendChild(b);
  if(here!='index.html'&&here!==''){const h=document.createElement('a');h.href='index.html';h.id='nvh';h.textContent='⌂ Home';
    h.style.cssText='position:fixed;right:10px;top:8px;z-index:99;font:600 15px system-ui,sans-serif;padding:6px 14px;border-radius:18px;border:1px solid #999;background:#fff;color:#123a8c;text-decoration:none;box-shadow:0 1px 4px #0003';
    document.body.appendChild(h)}
  const st=document.createElement('style');st.textContent=(here=='index.html'?'':'@media(max-width:900px){#nvp,#nvh,#nvb{font-size:14px!important;padding:6px 11px!important}#nvp,#nvh{top:auto!important;bottom:10px}#nvp{right:auto!important;left:10px}#nvh{right:112px!important}}')+'@media print{#nvp,#nvh,#nvbox{display:none!important}}'+(/^(piantina|3d|cianografie)\.html$/.test(here)?'':'@page{size:A4;margin:6mm}');document.head.appendChild(st);
  const pb=document.createElement('button');pb.id='nvp';pb.textContent='\uD83D\uDDA8 Stampa PDF';
  pb.style.cssText='position:fixed;right:'+(here=='index.html'?10:100)+'px;top:8px;z-index:99;font:600 15px system-ui,sans-serif;padding:6px 14px;border-radius:18px;border:1px solid #999;background:#fff;color:#123a8c;cursor:pointer;box-shadow:0 1px 4px #0003';
  pb.onclick=()=>{window.stampaPdf?window.stampaPdf():window.print()};document.body.appendChild(pb);
  const l=b.querySelector('#nvl');
  P.forEach(([h,t])=>{const a=document.createElement('a');a.href=h;a.textContent=t;a.style.cssText='display:block;padding:6px 8px;color:#123a8c;text-decoration:none;'+(h.split('?')[0]==here&&!h.includes('?')?'font-weight:bold':'');l.appendChild(a)});
  b.querySelector('#nvb').onclick=()=>{l.style.display=l.style.display=='none'?'block':'none'};
})();
