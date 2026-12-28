
(function(){
'use strict';
const $=id=>document.getElementById(id);
const mk=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const buttons=(root,callback)=>root.querySelectorAll('button').forEach(b=>b.onclick=()=>callback(b));
if($('lineage-select')){
const houses={
 Redmont:['Highwatch','One of the Five Great Houses.'],
 Fieldflower:['Rosecourt','One of the Five Great Houses.'],
 Westbrook:['Westwater','One of the Five Great Houses.'],
 Eastenburg:['Alderburg','One of the Five Great Houses.'],
 Frostwood:['Silverpine','One of the Five Great Houses.'],
 Valorn:[null,'The surviving kingdom of the former Valorn Empire, outside the Five Great Houses.']
};
function lineage(){
 const n=$('lineage-select').value, h=houses[n], img=[...document.querySelectorAll('.house-banner')].find(x=>(x.alt||'').toLowerCase().includes(n.toLowerCase()));
 $('lineage-name').textContent=n;$('lineage-role').textContent=h[1];$('lineage-house').textContent=n==='Valorn'?'Valorn royal line':'House '+n;
 $('lineage-banner').hidden=!img;if(img){$('lineage-banner').src=img.src;$('lineage-banner').alt=n+' banner';}else{$('lineage-banner').removeAttribute('src');}
 $('lineage-capital').hidden=!h[0];$('lineage-capital').textContent=h[0]?'Explore '+h[0]:'Explore capital';
}
$('lineage-select').onchange=lineage;$('lineage-profile').onclick=()=>openProfile($('lineage-select').value);
$('lineage-capital').onclick=()=>{const n=houses[$('lineage-select').value][0];if(n)window.townExplore(n);};lineage();
}
if($('journey-region')){
const routes={
 'Westorium':['Discovery',"Rob's Crossroads",'Stonegate',"Lumberjack's Square"],
 'Redmont':['Highwatch','Bayguard','Fisherman’s Haven','Ashford','Corntown','Southport','Fort Gardener','Oakmere','Millbrook','Stonefield'],
 'Fieldflower':['Rosecourt','Marrenport','Eastland','World’s Edge'],
 'Eastenburg':['Alderburg','Greenefield','Border Watch','Rivergate'],
 'Westbrook':['Westwater','Ironford'],
 'Frostwood':['Silverpine','Cold Harbor'],
 'Religious centers':['The Fifth City']
};
Object.keys(routes).forEach(n=>{const o=mk('option',n);o.value=n;$('journey-region').append(o)});
let stop=0;
function townDescription(n,region){
 const aliases={'Ashford':'Ashford Keep','Fisherman’s Haven':"Fisherman's Haven",'World’s Edge':"World's Edge"};
 const r=records.find(x=>x[0]===n)||records.find(x=>x[0]===(aliases[n]||n));return r?r[2]:'Explore the illustrative streets and landmarks of this settlement in '+region+'.';
}
function journey(){
 const region=$('journey-region').value,list=routes[region];stop=Math.max(0,Math.min(stop,list.length-1));const n=list[stop];
 $('journey-stops').replaceChildren();list.forEach((name,i)=>{const b=mk('button',undefined,'v7-button');b.type='button';b.setAttribute('aria-pressed',String(i===stop));b.append(mk('span',String(i+1),'step-num'),mk('span',name));b.onclick=()=>{stop=i;journey()};$('journey-stops').append(b)});
 $('journey-count').textContent='Stop '+(stop+1)+' of '+list.length+' · '+region;$('journey-title').textContent=n;$('journey-description').textContent=townDescription(n,region);
 $('journey-prev').disabled=stop===0;$('journey-next').disabled=stop===list.length-1;
}
$('journey-region').onchange=()=>{stop=0;journey()};$('journey-prev').onclick=()=>{stop--;journey()};$('journey-next').onclick=()=>{stop++;journey()};
$('journey-visit').onclick=()=>window.townExplore(routes[$('journey-region').value][stop]);journey();
}
if($('faith-grid')){
const gods=[['Birth','#f2eee2','Beginnings and the start of life.'],['Growth','#76a06b','Life, development and renewal.'],['Love','#df9696','Love and the bonds between people.'],['Struggle','#9b343c','Hardship and the challenges of life.'],['Death','#151516','Endings and the closing stage of life.']];
let god=0;
function faith(){
 const g=gods[god];$('faith-name').textContent=g[0];$('faith-description').textContent=g[2];$('faith-detail').style.borderLeftColor=g[1];
 [...$('faith-grid').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===god)));
}
gods.forEach((g,i)=>{const b=mk('button');const s=mk('span',undefined,'faith-swatch');s.style.background=g[1];b.append(s,mk('strong',g[0]));b.onclick=()=>{god=i;faith()};$('faith-grid').append(b)});$('faith-profile').onclick=()=>openProfile(gods[god][0]);faith();
}
document.querySelectorAll('[data-guide-profile]').forEach(b=>b.onclick=()=>openProfile(b.dataset.guideProfile));
document.querySelectorAll('[data-guide-visit]').forEach(b=>b.onclick=()=>window.townExplore(b.dataset.guideVisit));
if($('atlas-years')){
const history={
 34:{region:'Westorium',title:'The first settlements',description:'Westorium is discovered in Summer 34. Three settlement markers occupy a small northeastern part of the island.',events:['Discovery founded on the coast.','Rob’s Crossroads lies west of Discovery.','Stonegate is the third early settlement.'],note:'Digital reconstruction of your Summer 34 map. Unmarked land has no assigned political borders.'},
 39:{region:'Westorium',title:'The timber frontier',description:'Lumberjack’s Square is founded as a timber-producing settlement.',events:['Discovery, Rob’s Crossroads and Stonegate precede this foundation.','Lumberjack’s Square enters the historical record.'],note:'The map shown is the earlier Summer 34 reference. No Summer 39 boundary map or exact new town coordinates have been supplied.'},
 43:{region:'Westorium',title:'The struggle for Westorium',description:'A conflict between the early settlements changes the political balance of Westorium.',events:['Rob’s Crossroads and Discovery are rival settlements.','Control changes during the conflict.'],note:'The map shown is the Summer 34 reference, not a map of wartime borders. A creator-approved Summer 43 map is still needed.'},
 127:{region:'Valorium',title:'The Five Great Houses and Valorn',description:'The present setting. The Five Great Houses govern their nations alongside independent Valorn.',events:['Six distinct political territories on the existing map.','Major cities, towns and forts are marked.'],note:'Digital reconstruction of the creator’s Summer 127 political map; distances and borders are approximate.'}
};
let year=34;
function atlas(){
 const h=history[year];$('guide-map-kicker').textContent='Summer '+year+' · '+h.region;$('guide-map-title').textContent=h.title;$('guide-map-description').textContent=h.description;$('guide-map-note').textContent=h.note;
 $('guide-map-events').replaceChildren(...h.events.map(t=>mk('li',t)));
 buttons($('atlas-years'),b=>{year=Number(b.dataset.guideYear);atlas()});
 $('atlas-years').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.guideYear===year)));
 const source=year===127?document.querySelector('#political-atlas svg'):document.querySelector('#westorium-political .west-map-frame svg');
 $('guide-map-preview').replaceChildren();
 if(source){
  const copy=source.cloneNode(true);const els=[copy,...copy.querySelectorAll('*')];const renamed=new Map();els.forEach(el=>{if(el.id){const id=el.id;renamed.set(id,'guide-copy-'+id);el.id=renamed.get(id);}});els.forEach(el=>{for(const a of [...el.attributes]){if(a.name==='tabindex'||a.name.startsWith('data-')||a.name.startsWith('aria-')||a.name==='role'){el.removeAttribute(a.name);continue;}let val=a.value;for(const [old,id] of renamed){val=val.replaceAll('url(#'+old+')','url(#'+id+')');if(val==='#'+old)val='#'+id;}if(val!==a.value)el.setAttribute(a.name,val);}});
  copy.setAttribute('role','img');copy.setAttribute('aria-label',year===127?'Political map of Valorium, Summer 127':'Political map of Westorium, Summer 34 reference');
  $('guide-map-preview').append(copy);
 }
 $('guide-map-open').textContent=year===127?'Open Summer 127 map':'Open Summer 34 map';
}
$('guide-map-open').onclick=()=>{const region=history[year].region;showLand(region);const id=region==='Westorium'?'westorium-political':'political-atlas';location.hash=id;$(id).scrollIntoView({block:'start'});};atlas();
}
if($('world-stat-filter')){
const stats=[
 ['Population','Marrenport','Population','Approximately 40,000'],
 ['Population','Other settlements','Population','Not recorded'],
 ['Government','Valorium','Great Houses','5'],
 ['Government','Valorn','Status','Independent kingdom'],
 ['Government','Ashford Keep','Villages under protection','3'],
 ['Defense','Western Expedition','Initial crew · Summer 34','50'],
 ['Defense','Marrenport','Fort garrison','500–1,000 (approx.)'],
 ['Defense','Great Houses','Total armies','Not recorded'],
 ['Economy','Fieldflower','Major activities','Agriculture and maritime trade'],
 ['Economy','Eastenburg','Major activities','Brickmaking, architecture and commerce'],
 ['Economy','Westbrook','Major activities','Fishing and trade'],
 ['Economy','Discovery','Major activities','Fishing and maritime trade'],
 ['Economy','Rob’s Crossroads','Major activities','Farming and livestock'],
 ['Economy','Stonegate','Major industry','Iron mining'],
 ['Economy','Lumberjack’s Square','Major industry','Timber production'],
 ['Geography','Westorium','Relative land area','Approximately ¼ of Valorium'],
 ['Geography','Known world','Landmasses','2']
];
function statistics(){
 const f=$('world-stat-filter').value;$('world-stat-body').replaceChildren(...stats.filter(r=>f==='all'||r[0]===f).map(r=>{const tr=mk('tr');r.slice(1).forEach(t=>tr.append(mk('td',t)));return tr}));
}
$('world-stat-filter').onchange=statistics;statistics();
}
if($('reader-list')){
const readings=[
 {"title":"Valoria: The Westward Wars — Chapter 1","type":"Novelette No. 1","subtitle":"Chapter 1","pages":[["In those days, Discovery was flourishing, along with Rob’s Crossroads and Stonegate. Discovery was the landing site for people from Valorium in Westorium. It had a quaint but wonderful harbor, a bustling town square and market, and a lively fishery.","Al, the unofficial governor of Discovery, was touring the town, making sure that everything was in order, when he noticed a felled tree blocking the path to his fishery. All the trees in the town were young and strong. Why would this one fall? There had been no storm, chill, or wind recently."],["“No matter!” Al spoke to himself. “I will just give a willing citizen ten coins to clear it!”","Al continued on his stroll. He stopped at the Iron Anvil to ensure the workers had enough iron to continue laboring.","Next, he visited his fishery and lumber hut. Nothing seemed to be out of place, so he ventured back to the comforts of his keep."],["Across the river, Rob was admiring Discovery. He had been jealous of Discovery since he landed. Even though his crossroads were more advanced, he still envied Al. Rob was the governor of Rob’s Crossroads. He had been jealous of Al ever since they landed. Al landed a month before he did. Rob was always jealous of Al.","Rob spoke. “Chandler, here! I want you to discuss our standings with Discovery. Tell me, how do our numbers compare to theirs?”","The advisor responded, “Well, sire, we have an estimate of about three times as many soldiers as Discovery and twice the crop yield.”","“It’s not enough!” Rob boomed. “We need more! More soldiers, more crops! More, more everything!”"],["Rob’s keep was splendid, with two hearths, a twenty-foot-high ceiling and a colossal central throne room.","Nothing could ever be enough for Rob.","North of Rob’s troubles was Stonegate, a city of splendor. Stonegate had been founded when an imperial expedition set out to colonize Westorium. Being supported by Redmont, Stonegate had a wall all the way around the city and organized neighborhoods.","William Sterling was the governor of Stonegate. He had been the captain of the expedition that had just landed."],["Al had made it back to his keep smoothly and was now discussing the plans for expansion with his advisors. He had thought of building a palisade wall around the Lake of Discovery, preventing attacks from wildlife or rivals. The advisors discussed the idea, made a rough blueprint, and returned their work to Al.","Al liked the idea even more when he saw it come to life, so he ordered construction.","After a few days, construction was nearly finished, and across the river, Rob had his fair share of comments."],["Rob was angered by Al’s construction.","“Chandler! Here! This is a preparation for war. We need to strike him down now before he can finish building that wall. Order the militia to get armed! We strike tonight!”","As the sun fell from the sky and night crept in, Rob was preparing his armor. Seventy men were doing the same in Rob’s Crossroads. When all the lights faded in Discovery, Rob came out of his keep to address his men."],["“Men! Al and his fish-stuffed pigs are feasting tonight! They think us weak! They think their little wooden wall can stop us! In truth, nothing can! When we storm their bridge, show no mercy! End their miserable lives!”","The men cheered. Rob got on his horse, and the men charged behind him."]]},
 {title:'The Discovery of Westorium',type:'Historical account',subtitle:'Summer 34 · Encyclopedia reading',pages:[
 ['An expedition crosses the western sea and reaches Westorium, a landmass roughly one-quarter the size of Valorium. The earliest settlements are concentrated near the northeastern coast. Discovery becomes an important coastal community.'],
 ['Rob’s Crossroads develops inland around agriculture. Stonegate is associated with a mountain pass and iron mining. In Summer 39, Lumberjack’s Square is founded as a timber-producing settlement.']]},
 {title:'The Five Great Houses',type:'Historical reference',subtitle:'Summer 127 · Encyclopedia reading',pages:[
 ['Redmont, Fieldflower, Westbrook, Eastenburg and Frostwood are the Five Great Houses of Valorium. The five kingdoms became independent in Summer 121 after the Great Rebellion; Valorn is the surviving kingdom of the former empire.'],
 ['Redmont and Fieldflower, Westbrook and Eastenburg, and Frostwood and Valorn are traditional rivals. Their rivalry is competitive rather than permanent hostility; trade and cooperation remain possible.']]},
 {title:'The Eternal Cycle',type:'Cultural reference',subtitle:'Public temple traditions',pages:[
 ['Five publicly recognized deities represent stages of life: Birth, Growth, Love, Struggle and Death. Their colors are white, green, light red, dark red and black, respectively.'],
 ['A major temple is surrounded by five temples representing the deities. Temple guards are organized into corresponding sections. The Fifth City is a major religious center.']]}
];
let book=0,page=0;
function readBookmark(){try{return JSON.parse(localStorage.getItem('valoria-v8-reader')||'null')}catch{return null}}
$('v8-reader-resume').disabled=!readBookmark();
$('v8-reader-bookmark').onclick=()=>{try{localStorage.setItem('valoria-v8-reader',JSON.stringify({book,page}));$('v8-reader-resume').disabled=false;$('v8-reader-status').textContent='Page saved.'}catch{$('v8-reader-status').textContent='Storage unavailable.'}};
$('v8-reader-resume').onclick=()=>{const b=readBookmark();if(!b||!readings[b.book]?.pages[b.page])return;book=b.book;page=b.page;reader();$('v8-reader-status').textContent='Bookmark restored.'};

function reader(){
 const r=readings[book];$('reader-title').textContent=r.title;$('reader-type').textContent=r.type;$('reader-subtitle').textContent=r.subtitle;
 $('reader-body').replaceChildren(...r.pages[page].map(t=>mk('p',t)));$('reader-page').textContent='Page '+(page+1)+' of '+r.pages.length;
 $('reader-prev').disabled=page===0;$('reader-next').disabled=page===r.pages.length-1;
 [...$('reader-list').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===book)));
}
readings.forEach((r,i)=>{const b=mk('button',r.title,'v7-button');b.onclick=()=>{book=i;page=0;reader()};$('reader-list').append(b)});
$('reader-prev').onclick=()=>{if(page>0)page--;reader()};$('reader-next').onclick=()=>{if(page<readings[book].pages.length-1)page++;reader()};reader();
}
})();

