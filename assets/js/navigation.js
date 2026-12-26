(()=>{
'use strict';
const $=id=>document.getElementById(id);
const nav=$('site-nav'),navbtn=$('v8-nav-toggle');
function closeNav(){nav.classList.remove('v8-open');navbtn.setAttribute('aria-expanded','false')}
navbtn.onclick=()=>{const open=nav.classList.toggle('v8-open');navbtn.setAttribute('aria-expanded',String(open))};
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
if($('v8-search'))$('v8-search').onsubmit=e=>{e.preventDefault();location.href='encyclopedia.html?q='+encodeURIComponent($('v8-search-query').value)+'#lore';};
document.querySelectorAll('[data-region-jump]').forEach(a=>a.addEventListener('click',()=>showLand(a.dataset.regionJump)));
const houseNames=['Redmont','Fieldflower','Westbrook','Eastenburg','Frostwood','Valorn'];
document.querySelectorAll('#world .house').forEach((card,i)=>{
 const b=document.createElement('button');b.type='button';b.className='v7-button';b.textContent='Family record';b.onclick=()=>{const n=$('lineage-select');n.value=houseNames[i];n.dispatchEvent(new Event('change'));location.hash='dynasties'};
 card.querySelector('div').append(document.createElement('br'),b);
});
if($('v8-map-search')){
const pins=[...document.querySelectorAll('#political-atlas svg .political-pin')];
const west=[...document.querySelectorAll('#westorium-political .political-list button[data-west-town]')];
const towns=[...pins.map(p=>({name:p.dataset.politicName,house:p.dataset.politicHouse,p})),...west.map(p=>({name:p.dataset.westTown,house:'Westorium',p}))];
const search=$('v8-map-search'),house=$('v8-map-house'),res=$('v8-map-results');
function find(){
 const q=search.value.trim().toLocaleLowerCase(),h=house.value;res.replaceChildren();
 if(!q&&!h){res.textContent='Search or choose a territory to find a settlement.';return}
 const matched=towns.filter(t=>(!h||t.house===h)&&t.name.toLocaleLowerCase().includes(q));
 if(!matched.length){res.textContent='No mapped settlements match.';return}
 matched.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='v7-button';b.textContent=t.name+' · '+t.house;b.onclick=()=>{showLand(t.house==='Westorium'?'Westorium':'Valorium');window.townExplore(t.name);};res.append(b)});
}
search.oninput=find;house.onchange=find;find();
document.querySelectorAll('[data-v8-town]').forEach(b=>b.onclick=()=>window.townExplore(b.dataset.v8Town));
const tradeCenters=['Marrenport','Westwater','Alderburg','Greenefield'];
pins.forEach(pin=>{if(tradeCenters.includes(pin.dataset.politicName))pin.classList.add('v8-trade-center')});
$('v8-trade-toggle').onclick=()=>{const mode=$('political-scroll').classList.toggle('v8-trade-mode');$('v8-trade-toggle').setAttribute('aria-pressed',String(mode));$('v8-trade-toggle').textContent=mode?'Hide trade centers':'Show trade centers';$('v8-trade-note').hidden=!mode};
$('v8-label-toggle').onclick=()=>{const hidden=$('political-scroll').classList.toggle('v8-hide-labels');$('v8-label-toggle').setAttribute('aria-pressed',String(!hidden))};
}
document.querySelectorAll('[data-v8-town]').forEach(b=>b.onclick=()=>window.townExplore(b.dataset.v8Town));
if($('v8-reader-smaller')){
let size=19;const paper=document.querySelector('.reader-paper');
function scale(delta){size=Math.max(15,Math.min(30,size+delta));paper.style.setProperty('--v8-reading-size',size+'px')}
$('v8-reader-smaller').onclick=()=>scale(-2);$('v8-reader-larger').onclick=()=>scale(2);
$('v8-reader-theme').onclick=()=>{const light=paper.classList.toggle('v8-light');$('v8-reader-theme').setAttribute('aria-pressed',String(light))};
}
})();
