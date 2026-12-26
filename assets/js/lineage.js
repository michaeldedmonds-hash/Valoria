
(function(){
'use strict';
const $=id=>document.getElementById(id);
const shades={Redmont:'#a74d4d',Fieldflower:'#78abd0',Eastenburg:'#89b676',Westbrook:'#e0be63',Valorn:'#d2d0c4'};
const years=[34,49,61,72,93,109,127];
const members=[
 ['rick','Rick','Redmont',34,310],['sarah34','Sarah','Fieldflower',34,560],
 ['elizabeth','Elizabeth','Fieldflower',49,150],['john49','John','Redmont',49,310],['michael','Michael','Redmont',49,560],
 ['susan','Susan','Redmont',61,150],['jacob','Jacob','Redmont',61,310],['mary','Mary','Eastenburg',61,500],
 ['tomas','Tomas','Redmont',72,400],['madison','Madison','Westbrook',72,560],
 ['sarah93','Sarah','Eastenburg',93,260],['tomas2','Tomas II','Redmont',93,400],
 ['avery','Avery','Valorn',109,145],['tomas3','Tomas III','Redmont',109,260],['blair','Blair','Redmont',109,400],['john109','John','Westbrook',109,560],
 ['tomas4','Tomas IIII','Redmont',127,260],['charlotte','Charlotte','Valorn',127,440]
];
const byId=new Map(members.map(m=>[m[0],m]));
const y=m=>48+years.indexOf(m[3])*112;
const edges=[
 ['rick','sarah34'],['rick','john49'],['sarah34','michael'],
 ['elizabeth','john49'],['john49','michael','dotted'],
 ['elizabeth','susan'],['john49','jacob'],['jacob','mary'],
 ['jacob','tomas','joint'],['mary','tomas','joint'],
 ['tomas','madison'],['tomas','tomas2'],['sarah93','tomas2'],
 ['sarah93','tomas3'],['tomas2','blair'],['avery','tomas3'],['blair','john109'],
 ['tomas3','tomas4'],['tomas4','charlotte']
];
const chart=$('redmont-chart');
const mk=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el};
function line(x1,y1,x2,y2,dotted=false){
 const d=mk('div',undefined,'family-line'+(dotted?' dotted':''));d.setAttribute('aria-hidden','true');d.style.left=x1+'px';d.style.top=y1+'px';d.style.width=Math.hypot(x2-x1,y2-y1)+'px';d.style.transform='rotate('+Math.atan2(y2-y1,x2-x1)*180/Math.PI+'deg)';chart.append(d);
}
for(const yr of years){
 const label=mk('div',undefined,'family-year');label.style.top=(48+years.indexOf(yr)*112)+'px';label.append(mk('span','Summer'),mk('strong',String(yr)));chart.append(label);
}
const reign=mk('div',undefined,'family-reign');reign.style.top='450px';reign.append(mk('span','Summer 93 · Redmont begins ruling'));chart.append(reign);
for(const [a,b,kind] of edges){
 const m=byId.get(a),n=byId.get(b),x1=m[4],x2=n[4],y1=y(m),y2=y(n);
 if(kind==='joint')continue;
 if(y1===y2||x1===x2){line(x1,y1,x2,y2,kind==='dotted');}
 else{const mid=(y1+y2)/2;line(x1,y1,x1,mid);line(x1,mid,x2,mid);line(x2,mid,x2,y2);}
}
const j=byId.get('jacob'),m=byId.get('mary'),t=byId.get('tomas'),jointY=y(j)+56;
line(j[4],y(j),j[4],jointY);line(m[4],y(m),m[4],jointY);line(j[4],jointY,m[4],jointY);line(t[4],jointY,t[4],y(t));
const nodeElements=new Map();
function select(id){
 const m=byId.get(id);if(!m)return;
 for(const [key,b] of nodeElements)b.setAttribute('aria-pressed',String(key===id));
 $('family-person').style.setProperty('--house',shades[m[2]]);
 $('family-person-name').textContent=m[1];
 $('family-person-origin').textContent='House of origin: '+m[2]+' · Summer '+m[3]+' generation';
 const linked=edges.filter(e=>e[0]===id||e[1]===id).map(e=>byId.get(e[0]===id?e[1]:e[0])[1]+(e[2]==='dotted'?' (dotted link)':''));
 $('family-person-links').textContent='Connected on the chart: '+linked.join(', ')+'.';
 $('family-person-note').textContent=id==='tomas2'?'Redmont begins ruling in Summer 93.':id==='tomas4'?'Last recorded generation, Summer 127.':'';
}
for(const member of members){
 const [id,name,house,summer,x]=member,b=mk('button',undefined,'family-node');b.type='button';b.style.left=x+'px';b.style.top=y(member)+'px';b.style.setProperty('--house',shades[house]);b.append(mk('span',name),mk('small',house));b.setAttribute('aria-label',name+', '+house+', Summer '+summer);b.onclick=()=>select(id);chart.append(b);nodeElements.set(id,b);
}
select('tomas4');
function sync(){
 const red=$('lineage-select').value==='Redmont';$('redmont-family').hidden=!red;$('lineage-template').hidden=red;$('lineage-template-note').hidden=red;
}
$('lineage-select').addEventListener('change',sync);sync();
})();
