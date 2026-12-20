// Menu comune del sito: bottone in basso a destra con l'elenco delle pagine
(function(){
  const P=[['index.html','Home'],['piantina.html','Piantina Millimetrata'],['piantina.html?tutti=1','Tutto insieme'],['3d.html','Modello 3D'],['impianti.html','Impianti Elettrici'],['idraulici.html','Impianti Idraulici (Under Construction)'],['foto.html','Foto Riferimento']];
  const here=location.pathname.split('/').pop()||'index.html';
  const b=document.createElement('div');
  b.style.cssText='position:fixed;right:10px;bottom:10px;z-index:99;font:14px system-ui,sans-serif';
  b.innerHTML='<a href="index.html" id="nvh" style="font-size:15px;padding:6px 12px;border-radius:18px;border:1px solid #999;background:#fff;color:#123a8c;text-decoration:none;margin-right:6px;display:inline-block">⌂ Home</a><button id="nvb" style="font-size:15px;padding:6px 12px;border-radius:18px;border:1px solid #999;background:#fff;cursor:pointer">⌂ Pagine</button><div id="nvl" style="display:none;position:absolute;right:0;bottom:40px;background:#fff;border:1px solid #bbb;border-radius:8px;padding:6px;min-width:230px;box-shadow:0 2px 8px #0003"></div>';
  document.body.appendChild(b);
  const l=b.querySelector('#nvl');
  P.forEach(([h,t])=>{const a=document.createElement('a');a.href=h;a.textContent=t;a.style.cssText='display:block;padding:6px 8px;color:#123a8c;text-decoration:none;'+(h.split('?')[0]==here&&!h.includes('?')?'font-weight:bold':'');l.appendChild(a)});
  b.querySelector('#nvb').onclick=()=>{l.style.display=l.style.display=='none'?'block':'none'};
})();
