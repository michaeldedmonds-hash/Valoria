
(function(){const root=document.getElementById('political-atlas'),scroll=document.getElementById('political-scroll'),zoom=document.getElementById('political-zoom'),selection=document.getElementById('political-selection');
zoom.addEventListener('click',()=>{const enlarged=scroll.classList.toggle('enlarged');zoom.setAttribute('aria-pressed',String(enlarged));zoom.textContent=enlarged?'Fit map':'Enlarge map';});
function pick(el){const d=el.dataset;selection.textContent=d.politicHouse?d.politicName+' — '+d.politicKind+' in '+d.politicHouse+'.':d.politicName+' — '+(d.politicName==='Valorn'?'independent kingdom':'Great House')+'.';if(d.politicProfile)openProfile(d.politicProfile);}
root.querySelectorAll('[data-politic-name]').forEach(el=>{el.addEventListener('click',()=>pick(el));if(el.tagName.toLowerCase()!=='button')el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(el);}});});})();
