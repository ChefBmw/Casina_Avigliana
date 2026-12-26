// Menu comune del sito: bottone in basso a destra con l'elenco delle pagine
(function(){
  const P=[['index.html','Home'],['piantina.html','Piantina Millimetrata'],['3d.html','Modello 3D'],['impianti.html','Impianti Elettrici'],['idraulici.html','Impianti Idraulici (Under Construction)'],['riscaldamento.html','Riscaldamento caldaia principale'],['foto.html','Foto Riferimento']];
  const here=location.pathname.split('/').pop()||'index.html';
  const b=document.createElement('div');
  b.style.cssText='position:fixed;right:10px;bottom:10px;z-index:99;font:14px system-ui,sans-serif';
  b.innerHTML='<button id="nvb" style="font-size:15px;padding:6px 12px;border-radius:18px;border:1px solid #999;background:#fff;cursor:pointer">⌂ Pagine</button><div id="nvl" style="display:none;position:absolute;right:0;bottom:40px;background:#fff;border:1px solid #bbb;border-radius:8px;padding:6px;min-width:230px;box-shadow:0 2px 8px #0003"></div>';
  document.body.appendChild(b);
  if(here!='index.html'&&here!==''){const h=document.createElement('a');h.href='index.html';h.id='nvh';h.textContent='⌂ Home';
    h.style.cssText='position:fixed;right:10px;top:8px;z-index:99;font:600 15px system-ui,sans-serif;padding:6px 14px;border-radius:18px;border:1px solid #999;background:#fff;color:#123a8c;text-decoration:none;box-shadow:0 1px 4px #0003';
    document.body.appendChild(h)}
  const l=b.querySelector('#nvl');
  P.forEach(([h,t])=>{const a=document.createElement('a');a.href=h;a.textContent=t;a.style.cssText='display:block;padding:6px 8px;color:#123a8c;text-decoration:none;'+(h.split('?')[0]==here&&!h.includes('?')?'font-weight:bold':'');l.appendChild(a)});
  b.querySelector('#nvb').onclick=()=>{l.style.display=l.style.display=='none'?'block':'none'};
})();
