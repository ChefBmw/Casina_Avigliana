// Menu comune del sito: bottone in basso a destra con l'elenco delle pagine
(function(){
  const P=[['index.html','Home'],['','VISTA COMPLETA'],['piantina.html','Piantina a livelli'],['piantina.html?tutti=1',"Tutto l'appartamento"],['cianografie.html','Sovrapponi impianti'],['cianografie.html?tutti','Tutti gli impianti'],['3d.html','Modello 3D'],['3d.html?bagno','Bagno 3D'],['','IMPIANTI, UNO PER UNO'],['impianti.html','Elettrico'],['luci.html','Luci'],['rete.html','Rete e TV'],['condizionatore.html','Condizionatore'],['idraulici.html','Idraulico'],['riscaldamento.html','Riscaldamento'],['','DOCUMENTI'],['capitolato.html','Capitolato lavori'],['capitolato_tecnico.html',' Tecnico'],['capitolato_muratore.html',' Muratore'],['capitolato_idraulico.html',' Idraulico'],['capitolato_elettricista.html',' Elettricista'],['capitolato_condizionatore.html',' Condizionatore'],['capitolato_serramentista.html',' Serramentista'],['capitolato_posatore.html',' Posatore'],['capitolato_imbianchino.html',' Imbianchino'],['capitolato_cucina.html',' Montatore cucina'],['foto.html','Foto di riferimento']];
  const here=location.pathname.split('/').pop()||'index.html';
  const b=document.createElement('div');
  b.style.cssText='position:fixed;right:10px;bottom:10px;z-index:99;font:14px system-ui,sans-serif';
  b.innerHTML='<button id="nvb" style="font-size:15px;padding:6px 12px;border-radius:18px;border:1px solid #999;background:#fff;cursor:pointer">⌂ Pagine</button><div id="nvl" style="display:none;position:absolute;right:0;bottom:40px;background:#fff;border:1px solid #bbb;border-radius:8px;padding:6px;min-width:230px;box-shadow:0 2px 8px #0003"></div>';
  b.id='nvbox';
  if(here!='index.html')document.body.appendChild(b);
  if(here!='index.html'&&here!==''){const h=document.createElement('a');h.href='index.html';h.id='nvh';h.textContent='⌂ Home';
    h.style.cssText='position:fixed;right:10px;top:8px;z-index:99;font:600 15px system-ui,sans-serif;padding:6px 14px;border-radius:18px;border:1px solid #999;background:#fff;color:#123a8c;text-decoration:none;box-shadow:0 1px 4px #0003';
    document.body.appendChild(h)}
  const st=document.createElement('style');st.textContent=(here=='index.html'?'':'@media(max-width:900px){#nvp,#nvh,#nvb{font-size:14px!important;padding:6px 11px!important}#nvp,#nvh{top:auto!important;bottom:10px}#nvp{right:auto!important;left:10px}#nvh{right:112px!important}}')+'@media print{#nvp,#nvh,#nvbox{display:none!important}}'+(/^(piantina|3d|cianografie|index)\.html$/.test(here)?'':'@media(max-width:900px){body{padding-bottom:64px}body::after{content:"";position:fixed;left:0;right:0;bottom:0;height:54px;background:#f3f1ec;border-top:1px solid #ccc;z-index:98;pointer-events:none}}@media print{body::after{display:none!important}}')+(/^(piantina|3d|cianografie)\.html$/.test(here)?'':'@page{size:A4;margin:6mm}');document.head.appendChild(st);
  const pb=document.createElement('button');pb.id='nvp';pb.textContent='\uD83D\uDDA8 Stampa PDF';
  pb.style.cssText='position:fixed;right:'+(here=='index.html'?10:100)+'px;top:8px;z-index:99;font:600 15px system-ui,sans-serif;padding:6px 14px;border-radius:18px;border:1px solid #999;background:#fff;color:#123a8c;cursor:pointer;box-shadow:0 1px 4px #0003';
  pb.onclick=()=>{window.stampaPdf?window.stampaPdf():window.print()};document.body.appendChild(pb);
  const l=b.querySelector('#nvl');
  P.forEach(([h,t])=>{if(!h){const d=document.createElement('div');d.textContent=t;d.style.cssText='padding:8px 8px 2px;font-size:12px;font-weight:700;color:#666;letter-spacing:.04em';l.appendChild(d);return}const a=document.createElement('a');a.href=h;a.textContent=t;a.style.cssText='display:block;padding:6px 8px;color:#123a8c;text-decoration:none;'+(h.split('?')[0]==here&&!h.includes('?')?'font-weight:bold':'');l.appendChild(a)});
  b.querySelector('#nvb').onclick=()=>{l.style.display=l.style.display=='none'?'block':'none'};
})();
