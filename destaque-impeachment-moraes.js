(function(){
  function addSpotlight(){
    if(document.getElementById('hub-feature-20261110-moraes'))return;
    var main=document.querySelector('main')||document.querySelector('[role="main"]')||document.body;
    var s=document.createElement('section');
    s.id='hub-feature-20261110-moraes';
    s.setAttribute('aria-label','Acervo editorial — Política');
    s.innerHTML='<a href="./artigos/impeachment-moraes-senado-2027.html" style="display:grid;grid-template-columns:minmax(180px,39%) 1fr;gap:0;text-decoration:none;background:#fff;color:#132e44;overflow:hidden;border:1px solid #dce7ee;border-radius:14px;box-shadow:0 8px 26px rgba(17,47,76,.08)"><img src="./assets/capa-congresso-moraes.avif" alt="Imagem cinematográfica ilustrativa do Congresso e da discussão sobre impeachment no Senado" style="display:block;width:100%;height:auto;max-width:100%;max-height:none;min-height:0;aspect-ratio:4/3;object-fit:contain;object-position:center;align-self:center;background:#e9f2f8" loading="lazy"><span style="padding:clamp(17px,3vw,32px);display:flex;flex-direction:column;justify-content:center"><span style="font:800 12px system-ui,Arial,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#ba6020;margin-bottom:10px">POLÍTICA | PUBLICADO EM 10/11/2026</span><span style="font:800 clamp(21px,2.7vw,33px)/1.2 system-ui,Arial,sans-serif;color:#103656">Saiba quem são os 10 senadores apontados na linha de frente pela articulação do impeachment de Alexandre de Moraes em 2027</span><span style="font:400 15px/1.5 system-ui,Arial,sans-serif;color:#556b7a;margin-top:12px">Veja quem integra a lista divulgada e por que o comando do Senado está no centro da discussão.</span><span style="color:#0a6298;font:800 14px system-ui,Arial,sans-serif;margin-top:15px">LER MATÉRIA COMPLETA →</span></span></a>';
    var st=document.createElement('style');
    st.textContent='@media(max-width:570px){#hub-feature-20261110-moraes>a{grid-template-columns:1fr !important}#hub-feature-20261110-moraes img{height:auto !important;max-height:none !important;object-fit:contain !important;aspect-ratio:4/3 !important}}';
    document.head.appendChild(st);
    s.style.cssText='max-width:1200px;margin:18px auto 30px;padding:0 16px;width:100%;box-sizing:border-box;display:block';
    // As notícias atuais ficam no topo; este destaque histórico permanece mais abaixo.
    var archiveAfter=document.querySelector('#outras-noticias')||document.querySelector('#editorial-sections');
    if(archiveAfter)archiveAfter.insertAdjacentElement('afterend',s);
    else main.appendChild(s);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addSpotlight);else addSpotlight();
})();