
(function(){
'use strict';
const dialog=document.querySelector('#town-viewer'), canvas=document.querySelector('#town-canvas'),ctx=canvas.getContext('2d');
const $=id=>document.getElementById(id);
const configs={
'Cold Harbor':['Frostwood','harbor',3,'Cold coast'],
'Silverpine':['Frostwood','capital',5,'Northern woodland'],
'Greenefield':['Eastenburg','farm',3,'Farmland'],
'Alderburg':['Eastenburg','capital',5,'Green hills'],
'Border Watch':['Eastenburg','fort',2,'Borderlands'],
'Rivergate':['Eastenburg','river',3,'River valley'],
'Westwater':['Westbrook','harborcapital',5,'Rock Gulf'],
'Ironford':['Westbrook','river',3,'River crossing'],
'Bayguard':['Redmont','harbor',3,'Western bay'],
'Highwatch':['Redmont','capital',5,'Redmont heartland'],
'Fisherman’s Haven':['Redmont','harbor',2,'Fishing coast'],
'Ashford':['Redmont','keep',3,'Western countryside'],
'Corntown':['Redmont','farm',3,'Redmont farmland'],
'Southport':['Redmont','harbor',4,'Southern coast'],
'Fort Gardener':['Redmont','fort',2,'Borderlands'],
'Eastland':['Fieldflower','harbor',3,'Eastern coast'],
'Rosecourt':['Fieldflower','capital',5,'Fieldflower heartland'],
'Marrenport':['Fieldflower','canal',7,'River and harbor city'],
'World’s Edge':['Fieldflower','harbor',2,'Southeastern cape'],
'Discovery':['Westorium','harbor',3,'Coastal settlement · Summer 34'],
"Rob's Crossroads":['Westorium','farm',3,'Agricultural settlement · Summer 34'],
'Stonegate':['Westorium','fort',3,'Mountain pass'],
"Lumberjack's Square":['Westorium','forest',2,'Timber country'],
'Oakmere':['Redmont','farm',2,'Ashford countryside'],
'Millbrook':['Redmont','river',2,'Ashford countryside'],
'Stonefield':['Redmont','farm',2,'Ashford countryside'],
'The Fifth City':['Valorium','temple',5,'Religious center']
};
const houses={Frostwood:'#8f9ba2',Eastenburg:'#52794b',Westbrook:'#b98d35',Redmont:'#964840',Fieldflower:'#527e9c',Westorium:'#806543',Valorium:'#88816c'};
const aliases={'Ashford Keep':'Ashford',"Fisherman's Haven":'Fisherman’s Haven',"World's Edge":'World’s Edge'};
for(const name in configs){const o=document.createElement('option');o.value=o.textContent=name;$('town-select').append(o);}
let current, cfg, faces=[],ground=[],objects=[],landmarks=[],mode='air',yaw=.65,tilt=.75,zoom=1,focus=[0,0],walk=[0,0],heading=0,lookPitch=0,dirty=true,keys=new Set(),last=0,raf=0,W=0,H=0;
let rng;
function random(seed){let x=seed>>>0;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};}
function shade(c,k){const n=parseInt(c.slice(1),16);return '#'+[n>>16&255,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,'0')).join('');}
const p=(x,y,z)=>[x,y,z];
function face(v,c,layer=faces){layer.push({v,c});}
function rect(x,z,w,d,c,h=0){face([p(x-w/2,h,z-d/2),p(x+w/2,h,z-d/2),p(x+w/2,h,z+d/2),p(x-w/2,h,z+d/2)],c,ground);}
function box(x,z,w,d,h,c,y=0,solid=false){
 const a=x-w/2,b=x+w/2,f=z-d/2,g=z+d/2,t=y+h;
 face([p(a,y,f),p(b,y,f),p(b,t,f),p(a,t,f)],shade(c,.83));
 face([p(b,y,f),p(b,y,g),p(b,t,g),p(b,t,f)],shade(c,.70));
 face([p(b,y,g),p(a,y,g),p(a,t,g),p(b,t,g)],c);
 face([p(a,y,g),p(a,y,f),p(a,t,f),p(a,t,g)],shade(c,.94));
 face([p(a,t,f),p(b,t,f),p(b,t,g),p(a,t,g)],shade(c,1.1));
 if(solid)objects.push([x,z,w/2+.45,d/2+.45]);
}
function house(x,z,w,d,h,roof,wall){
 rect(x+.9,z+.8,w+1.6,d+1.4,'#546344',.03);
 box(x,z,w,d,h,wall,0,true);
 const a=x-w/2-.35,b=x+w/2+.35,f=z-d/2-.4,g=z+d/2+.4,r=h+w*.38;
 face([p(a,h,f),p(x,r,f),p(b,h,f)],shade(wall,.88));face([p(a,h,g),p(b,h,g),p(x,r,g)],wall);
 face([p(a,h,f),p(a,h,g),p(x,r,g),p(x,r,f)],roof);face([p(x,r,f),p(x,r,g),p(b,h,g),p(b,h,f)],shade(roof,.75));
 // Visible door and timber details are lightly raised on the facade.
 box(x,z+d/2+.035,.8,.07,1.5,'#504034',0);
 if(rng()>.4){for(const xx of [x-w*.46,x+w*.46])box(xx,z+d/2+.05,.14,.09,h,'#6c5745');box(x,z+d/2+.05,w,.08,.14,'#6c5745',h*.78);}
 for(const xx of [x-w*.29,x+w*.29])box(xx,z+d/2+.04,.65,.08,.7,'#343f40',h*.48);
 if(rng()>.55)box(x+w*.17,z-.2,.62,.65,1.6,'#857c70',r-.6);
}
function tower(x,z,h=10){box(x,z,4.4,4.4,h,'#a5a095',0,true);for(let i=-1;i<=1;i++){box(x+i*1.45,z-1.8,.9,.75,.85,'#b7b1a3',h);box(x+i*1.45,z+1.8,.9,.75,.85,'#b7b1a3',h);}for(const a of [-1.8,1.8])box(x+a,z,.75,1.1,.85,'#b7b1a3',h);}
function tree(x,z,pine=false){box(x,z,.6,.6,2.2,'#6d5036');const r=1.5+rng()*.8,h=pine?6:4.7;for(let i=0;i<8;i++){const a=i*Math.PI/4,b=(i+1)*Math.PI/4;face([p(x+Math.cos(a)*r,1.9,z+Math.sin(a)*r),p(x+Math.cos(b)*r,1.9,z+Math.sin(b)*r),p(x,h,z)],shade(pine?'#355d48':'#567447',.74+i*.045));}}
function point(name,x,z){landmarks.push({name,x,z});}
// Marrenport: plan traced from the creator's north-up settlement drawing.
// Pixel coordinates describe the sketch, then convert to the explorer's world units.
const MP=(x,y)=>[(x-550)*.22,(y-610)*.22];
const mapPoints=arr=>arr.map(([x,y])=>MP(x,y));
let marrenWalk=null;
function marrenport(){
 const inlandWest=mapPoints([[-900,-900],[330,-900],[330,25],[303,34],[260,29],[210,23],[165,18],[83,19],[25,8],[-900,8]]);
 const mainlandWest=mapPoints([[-900,45],[33,45],[86,54],[170,50],[244,51],[285,69],[307,111],[307,204],[349,232],[427,237],[498,258],[548,278],[530,359],[456,383],[370,430],[290,493],[213,580],[151,671],[110,758],[88,844],[77,931],[83,1034],[101,1130],[141,1225],[117,1390],[-900,1390]]);
 const mainlandNorth=mapPoints([[347,-900],[810,-900],[809,15],[775,40],[727,64],[628,65],[544,69],[438,67],[353,75],[334,47]]);
 const mainlandEast=mapPoints([[860,-900],[1800,-900],[1800,510],[1010,510],[965,480],[891,449],[823,426],[759,403],[678,383],[603,363],[566,370],[590,320],[625,292],[682,261],[735,205],[769,144],[791,75],[824,23]]);
 const island=mapPoints([[330,179],[349,137],[386,108],[470,108],[526,105],[592,103],[674,87],[716,82],[730,96],[705,108],[644,119],[609,132],[575,163],[559,204],[552,237],[499,218],[453,200],[445,170],[426,146],[402,130],[376,145],[359,172]]);
 const littleWest=mapPoints([[378,171],[391,160],[419,174],[429,194],[414,214],[390,217],[378,205]]);
 const littleEast=mapPoints([[576,289],[591,265],[614,251],[634,257],[635,275],[615,293],[591,303]]);
 const city=mapPoints([[551,429],[585,442],[646,478],[710,516],[786,540],[873,552],[962,537],[981,545],[961,616],[930,710],[907,799],[873,888],[836,972],[788,1042],[746,1090],[690,1121],[616,1140],[527,1152],[443,1157],[346,1164],[268,1164],[218,1144],[199,1104],[201,1044],[220,976],[248,904],[284,829],[330,751],[375,676],[421,612],[466,548],[508,487]]);
 const river=mapPoints([[551,435],[550,480],[540,536],[520,585],[512,656],[506,724],[517,785],[533,829],[570,880],[610,934],[666,984],[715,1039],[774,1090]]);
 const westWall=mapPoints([[545,424],[503,439],[454,470],[410,503],[365,544],[325,591],[289,640],[252,694],[223,750],[194,810],[169,870],[151,934],[140,1000],[134,1060],[139,1125],[160,1175]]);
 const eastWall=mapPoints([[566,425],[624,445],[681,476],[742,511],[816,538],[887,547],[954,538],[974,518]]);
 const prison=mapPoints([[796,573],[953,571],[942,636],[921,707],[878,686],[833,653],[809,614]]);
 const wharf=mapPoints([[916,724],[890,798],[854,890],[805,980],[752,1066],[731,1035],[764,986],[792,934],[827,873],[854,811],[884,753]]);
 const roads=[
 [[222,1123],[250,1150],[330,1153],[425,1144],[520,1138],[623,1130],[714,1106],[748,1090]],
 [[223,1123],[217,1060],[240,982],[263,918],[294,846],[334,763],[381,683],[426,613],[465,548],[508,491],[550,443]],
 [[289,846],[351,883],[401,873],[466,865],[536,830],[579,805],[590,777],[589,709],[588,654],[616,618],[665,633],[719,629],[754,649],[799,657],[832,683]],
 [[435,580],[488,590],[539,602],[589,607],[629,594],[671,584],[723,574],[738,595],[715,614]],
 [[579,477],[601,526],[620,567],[617,617]],
 [[536,830],[512,860],[525,914],[507,963],[519,1015],[555,1061],[600,1094],[628,1130]],
 [[401,873],[456,891],[461,952],[463,1015],[446,1070],[470,1137]],
 [[463,1015],[511,1002],[552,1023],[574,1065],[622,1050],[679,1028],[700,1005]],
 [[589,777],[575,826],[617,878],[650,920],[696,968],[710,1007],[748,1050]],
 [[700,1005],[744,946],[778,907],[824,844],[859,782],[891,732]],
 [[617,618],[650,663],[668,685],[733,652]]
 ].map(mapPoints);
 const bridges=[[[500,595],[571,608]],[[502,844],[571,818]],[[663,1029],[725,992]]].map(mapPoints);
 const capitol=MP(388,1030);
 const mainland=[inlandWest,mainlandWest,mainlandNorth,mainlandEast,island,littleWest,littleEast];
 function inside(x,z,poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[c,d]=poly[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit;}return hit;}
 function dist(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}
 function lineDist(x,z,pts){let best=Infinity;for(let i=1;i<pts.length;i++)best=Math.min(best,dist(x,z,pts[i-1],pts[i]));return best;}
 function poly(pts,c,y=0){face(pts.map(([x,z])=>p(x,y,z)),c,ground);}
 function stroke(pts,w,c,y=0){for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),u=-dz/L*w/2,v=dx/L*w/2;poly([[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]],c,y);}for(const [x,z] of pts){poly(Array.from({length:12},(_,i)=>[x+Math.cos(i*Math.PI/6)*w/2,z+Math.sin(i*Math.PI/6)*w/2]),c,y);}}
 function block(a,b,w,h,color,y=0){const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),u=-dz/L*w/2,v=dx/L*w/2;const q=[[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]];for(let i=0;i<4;i++){let n=(i+1)%4;face([p(q[i][0],y,q[i][1]),p(q[n][0],y,q[n][1]),p(q[n][0],y+h,q[n][1]),p(q[i][0],y+h,q[i][1])],shade(color,.72+.08*i));}face(q.map(([x,z])=>p(x,y+h,z)),shade(color,1.16));}
 rect(0,0,750,750,'#527d8a',-.08);
 for(const a of mainland)poly(a,'#879b64',-.03);
 // A shallow stone bank follows the city's actual outline, rather than a square grid.
 const rampart=mapPoints([[545,405],[494,420],[444,453],[395,490],[350,532],[311,579],[275,628],[239,685],[208,746],[179,805],[155,868],[136,931],[125,998],[119,1060],[124,1127],[146,1186],[171,1203],[197,1144],[209,1088],[240,974],[282,847],[379,675],[465,548],[550,448]]);poly(rampart,'#96968b',-.016);const northernRampart=mapPoints([[558,405],[625,425],[689,458],[753,493],[817,518],[891,527],[955,517],[977,498],[996,531],[976,564],[870,570],[785,558],[710,535],[646,498],[581,462]]);poly(northernRampart,'#96968b',-.016);stroke([...city,city[0]],3.0,'#b0a788',-.015);poly(city,'#b3ae92',0);
 // Main channel follows the curved north-to-southeast course.
 stroke(river,12.0,'#8c927d',.006);stroke(river,9.2,'#608b98',.009);
 // Causeways and internal roads, matching the sketched route geometry.
 for(const path of roads)stroke(path,3.4,'#ceb17a',.012);
 for(const br of bridges){stroke(br,4.2,'#c3a57b',.024);const [a,b]=br,dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);for(const side of [-1,1]){const u=-dz/L*2*side,v=dx/L*2*side;block([a[0]+u,a[1]+v],[b[0]+u,b[1]+v],.42,.75,'#a69880');}}
 // Walls and evenly spaced projecting crenellations follow the western and northern arcs.
 for(const wall of [westWall,eastWall]){
  for(let i=1;i<wall.length;i++){const a=wall[i-1],b=wall[i];block(a,b,5.1,7.4,'#777774');const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);for(let t=1.3;t<L;t+=4.0){const start=[a[0]+dx*t/L,a[1]+dz*t/L],end=[a[0]+dx*Math.min(t+1.8,L)/L,a[1]+dz*Math.min(t+1.8,L)/L];block(start,end,5.7,1.6,'#aaa79c',7.4);}}
 }
 // The north gate retains the open river channel.
 const gateL=MP(530,424),gateR=MP(580,430);tower(...gateL,12);tower(...gateR,12);
 poly(prison,'#8d8778',.018);const prWall=[...prison,prison[0]];for(let i=1;i<prWall.length;i++)block(prWall[i-1],prWall[i],1.5,4.1,'#77736b');
 const [px,pz]=MP(875,623);box(px,pz,12,7,5.2,'#85827a',0,true);for(let j=-2;j<=2;j++)box(px+j*2.1,pz+3.55,.32,.12,2.8,'#434541',1);
 poly(wharf,'#c1b394',.021);
 // Quays along the southeast waterfront and a few boats, not a new offshore port.
 for(const [x,y] of [[863,881],[824,960],[780,1042]]){const a=MP(x,y),b=MP(x+31,y+18);block(a,b,3.0,.35,'#937452');const c=MP(x+38,y+36);box(c[0],c[1],2.0,5.3,.6,'#79533c',.05);box(c[0],c[1],.2,.2,4.0,'#604834',.5);face([p(c[0],4.1,c[1]),p(c[0],1.3,c[1]+2),p(c[0],1.3,c[1])],'#e1d9be');}
 // Southwest Capitol, a blue-roofed civic complex with an open forecourt.
 rect(capitol[0],capitol[1],31,29,'#c8b89c',.028);
 box(capitol[0],capitol[1],23,19,9.5,'#c9c4b2',0,true);box(capitol[0],capitol[1],24.5,20.5,1.5,'#547e99',9.5);
 box(capitol[0],capitol[1]-1,8.5,8.5,5,'#c8c3ad',9.5);box(capitol[0],capitol[1]-1,9.5,9.5,1.2,'#547e99',14.5);
 for(let i=-3;i<=3;i++)box(capitol[0]+i*3,capitol[1]+10.2,.85,.9,8.6,'#d8d2bf');
 // Building footprints are inferred between the mapped streets; greater density in Lower City.
 const roofs=['#77645b','#966e51','#6c5b52','#567a94','#82735f'],walls=['#d4c6a7','#c4b49a','#b1a48c','#c9bda5'];
 function clear(x,z,w,d){const pad=Math.hypot(w,d)*.53;const corners=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x-w/2,z+d/2],[x+w/2,z+d/2]];
 return corners.every(([a,b])=>inside(a,b,city))&&lineDist(x,z,[...city,city[0]])>pad+1.4&&lineDist(x,z,river)>pad+5.0&&roads.every(r=>lineDist(x,z,r)>pad+1.5)&&[westWall,eastWall].every(r=>lineDist(x,z,r)>pad+3.3)&&!inside(x,z,prison)&&lineDist(x,z,prWall)>pad+1.4&&!inside(x,z,wharf)&&lineDist(x,z,[...wharf,wharf[0]])>pad&&!(Math.abs(x-capitol[0])<17+pad&&Math.abs(z-capitol[1])<16+pad)&&!objects.some(o=>Math.abs(x-o[0])<o[2]+w/2+1.0&&Math.abs(z-o[1])<o[3]+d/2+1.0);}
 for(let i=0;i<11000;i++){const x=-95+rng()*190,z=-39+rng()*162;const lower=x>0&&z<70;let w=(lower?3.4:5.3)+rng()*(lower?2:4),d=(lower?3.6:5)+rng()*(lower?2:4);if(!clear(x,z,w,d))continue;
 house(x,z,w,d,3.0+rng()*(lower?3.8:4.5),roofs[Math.floor(rng()*roofs.length)],walls[Math.floor(rng()*walls.length)]);}
 // Northern islands and mainland: woodland and the small cluster of mapped structures.
 for(const [x,y] of [[390,119],[436,120],[482,151],[540,153],[580,129],[621,111],[660,103],[700,101],[483,194],[523,191]]){const a=MP(x,y);if(inside(...a,island))house(a[0],a[1],3.5+rng()*2.6,4.2,3.7,'#756457','#c7baa2');}
 for(const [x,y] of [[401,188],[605,277]]){const a=MP(x,y);box(a[0],a[1],2.3,2.5,3.7,'#96917e',0,true);}
 for(let i=0;i<165;i++){const x=-124+rng()*260,z=-143+rng()*153;if(mainland.slice(0,4).some(a=>inside(x,z,a))&&!inside(x,z,city)){tree(x,z,x>42);}}
 // Navigation is limited to actual land, mapped bridges, and buildings' exterior paths.
 marrenWalk=(x,z)=>{const onBridge=bridges.some(b=>lineDist(x,z,b)<2.2);const onLand=inside(x,z,city)||mainland.some(a=>inside(x,z,a));return Math.abs(x)<170&&Math.abs(z)<170&&(onBridge||onLand&&lineDist(x,z,river)>5.0)&&[westWall,eastWall].every(r=>lineDist(x,z,r)>2.8)&&!inside(x,z,prison)&&!objects.some(o=>Math.abs(x-o[0])<o[2]&&Math.abs(z-o[1])<o[3]);};
 for(const [name,x,y] of [['Upper City',406,746],['Lower City',692,751],['Capitol',388,1030],['Prison',875,623],["Fisherman’s Walk",853,888],['North Bridge',540,602],['Central Bridge',536,830],['South Bridge',700,1005],['Northern island',540,165],['River gate',553,437]])point(name,...MP(x,y));
 focus=MP(550,610);walk=MP(455,870);zoom=1;yaw=0;tilt=1.40;heading=0;lookPitch=0;mode='air';
}

// Highwatch, Summer 127: north-up geometry translated from the creator's city plan.
const HW=(x,y)=>[(x-565)*.23,(y-620)*.23];
function highwatch(){
 const map=a=>a.map(([x,y])=>HW(x,y));
 const outline=map([[219,234],[271,183],[354,145],[433,111],[523,98],[609,106],[687,127],[749,161],[799,213],[839,276],[868,347],[892,417],[905,465],[925,548],[941,630],[952,715],[969,805],[979,895],[978,967],[957,1028],[909,1065],[842,1085],[753,1105],[667,1120],[573,1137],[509,1135],[425,1114],[346,1101],[283,1076],[299,1038],[324,973],[346,903],[361,828],[371,745],[369,670],[365,587],[348,510],[326,449],[301,389],[270,323],[243,276]]);
 const shore=map([[-1000,-1000],[219,-1000],[219,234],[243,276],[270,323],[301,389],[326,449],[348,510],[365,587],[369,670],[371,745],[361,828],[346,903],[324,973],[299,1038],[283,1076],[235,1141],[198,1220],[80,1500],[5,2000],[-1000,2000]]);
 const wall=map([[219,234],[271,183],[354,145],[433,111],[523,98],[609,106],[687,127],[749,161],[799,213],[839,276],[868,347],[892,417],[902,452]]);
 const wall2=map([[911,495],[925,548],[941,630],[952,715],[969,805],[979,895],[978,967],[957,1028],[909,1065],[842,1085],[753,1105],[667,1120],[573,1137],[509,1135],[425,1114],[346,1101],[283,1076]]);
 const garden=map([[230,238],[360,158],[533,122],[631,139],[651,208],[718,291],[737,330],[688,388],[631,487],[577,514],[534,477],[407,525],[376,498],[330,402],[290,323]]);
 const palace=map([[353,159],[631,142],[649,309],[370,356]]);
 const military=map([[579,535],[815,506],[817,757],[733,758],[626,727],[553,686],[534,606]]);
 const market=map([[397,552],[436,536],[464,595],[521,612],[501,701],[474,769],[429,813],[394,771]]);
 const roads=[
 [[300,355],[329,415],[353,490],[377,543],[379,617],[381,704],[378,783],[400,810],[434,833]],
 [[379,543],[436,539],[499,536],[570,530],[640,516],[730,492],[805,484],[900,475],[1040,477]],
 [[650,126],[688,189],[744,255],[781,325],[809,399],[833,484],[828,586],[824,684],[823,765]],
 [[763,309],[716,365],[681,416],[642,483],[612,522]],
 [[512,334],[506,393],[501,458],[505,489]],
 [[510,592],[511,653],[502,697],[479,752],[445,817],[422,868],[416,910],[478,951],[574,970],[679,968],[781,958],[851,942],[879,907],[895,849],[902,786]],
 [[502,697],[545,725],[614,750],[690,767],[768,783],[823,765],[887,767],[915,799]],
 [[416,910],[461,920],[532,924],[610,916],[683,899],[756,874],[792,846],[807,808],[768,783]],
 [[823,765],[871,777],[914,793],[906,868],[887,937],[853,976],[775,994],[681,1009],[583,1006],[495,984],[442,953],[416,910]]
 ].map(map);
 function inside(x,z,poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[c,d]=poly[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit;}return hit;}
 function dist(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}
 function lineDist(x,z,pts){let best=Infinity;for(let i=1;i<pts.length;i++)best=Math.min(best,dist(x,z,pts[i-1],pts[i]));return best;}
 function poly(pts,c,y=0){face(pts.map(([x,z])=>p(x,y,z)),c,ground);}
 function stroke(pts,w,c,y=0){for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),u=-dz/L*w/2,v=dx/L*w/2;poly([[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]],c,y);}for(const [x,z] of pts)poly(Array.from({length:12},(_,i)=>[x+Math.cos(i*Math.PI/6)*w/2,z+Math.sin(i*Math.PI/6)*w/2]),c,y);}
 function block(a,b,w,h,color,y=0){const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),u=-dz/L*w/2,v=dx/L*w/2;const q=[[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]];for(let i=0;i<4;i++){let n=(i+1)%4;face([p(q[i][0],y,q[i][1]),p(q[n][0],y,q[n][1]),p(q[n][0],y+h,q[n][1]),p(q[i][0],y+h,q[i][1])],shade(color,.72+.08*i));}face(q.map(([x,z])=>p(x,y+h,z)),shade(color,1.16));}
 rect(0,0,800,800,'#829965',-.08);poly(shore,'#5c8795',-.04);poly(outline,'#b7b39f',0);poly(garden,'#88a273',.002);
 poly(palace,'#c7c6b4',.006);poly(military,'#93958d',.006);poly(market,'#cec4a8',.006);
 for(const road of roads)stroke(road,4.5,'#ceb17a',.013);
 // Three-sided fortified city, open to the water in the west.
 for(const w of [wall,wall2])for(let i=1;i<w.length;i++){const a=w[i-1],b=w[i];block(a,b,5.5,8.2,'#777674');const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);for(let t=1;t<L;t+=4){let e=Math.min(L,t+1.8);block([a[0]+dx*t/L,a[1]+dz*t/L],[a[0]+dx*e/L,a[1]+dz*e/L],6.1,1.6,'#a19c90',8.2);}}
 for(const v of [[902,452],[911,495]])tower(...HW(...v),13);
 // Gatehouse lintel leaves the mapped east road open for walking.
 const ga=HW(902,460),gb=HW(910,488);block(ga,gb,6,2.4,'#8a8274',8);
 // Palace of Five Crowns: five colored wings corresponding to the drawing.
 const center=HW(504,248),colors=['#6e9ab6','#c4a34e','#e0dbcc','#719467','#9c434b'];
 for(let i=0;i<5;i++){const x=center[0]+(i-2)*10.8,z=center[1]+(i-2)*-.7;box(x,z,10.0,30,9.8,'#d0c6ae',0,true);box(x,z,10.8,30.8,1.35,colors[i],9.8);box(x,z+11,3.3,4.0,3.2,colors[i],11.0);for(let k=-2;k<=2;k++)box(x+k*1.7,z+15.2,.65,.35,3.1,'#b3a995',2.2);}
 // Temple gardens northeast of the central castle.
 const t=HW(649,385);rect(t[0],t[1],20,18,'#9eae80',.018);
 const ta=HW(641,372);box(ta[0],ta[1],10.5,9.5,5.8,'#d3c8b0',0,true);box(ta[0],ta[1],11.2,10,1.1,'#a2977b',5.8);box(ta[0],ta[1],3.2,3.2,5,'#c7c2ad',5.8);
 for(let i=0;i<9;i++){const r=11.6,a=i*Math.PI*2/9;tree(t[0]+Math.cos(a)*r,t[1]+Math.sin(a)*r,true);}
 // Central red keep. Name on the sketch is not clear, so use a neutral label.
 const k=HW(513,545);box(k[0],k[1],24,22,11.5,'#9c6159',0,true);box(k[0],k[1],25,23,1.5,'#913c46',11.5);
 for(const a of [-12,12])for(const b of [-11,11]){const x=k[0]+a,z=k[1]+b;box(x,z,5.6,5.6,15,'#aa7168',0,true);box(x,z,6.1,6.1,1.3,'#93414a',15);}
 box(k[0],k[1]+11.7,4.4,2.2,4.6,'#5d443a',0);
 // The eight red structures inside the mapped military compound.
 for(const [x,y] of [[632,607],[681,611],[717,628],[780,632],[598,682],[658,685],[723,696],[789,721]]){const a=HW(x,y);house(a[0],a[1],6.0,9.8,4.4,'#98444d','#bca99a');}
 // Dock extends west into the water; street access and market follow the shore.
 const dock=map([[245,532],[365,521],[366,579],[245,590]]);poly(dock,'#a98c64',.035);
 for(const [x,y] of [[249,534],[250,586],[322,526],[323,583]]){const a=HW(x,y);box(a[0],a[1],.6,.6,1.2,'#77583b');}
 for(const [x,y] of [[237,550],[219,586],[281,615]]){const a=HW(x,y);box(a[0],a[1],2.0,5.4,.7,'#72553d',.05);box(a[0],a[1],.2,.2,4.7,'#6a5035',.6);face([p(a[0],4.9,a[1]),p(a[0],1.5,a[1]+2.5),p(a[0],1.5,a[1])],'#e3dac3');}
 for(const [x,y] of [[416,600],[443,642],[424,677],[446,717],[410,758]]){const a=HW(x,y);box(a[0],a[1],3.6,2.8,1.1,'#88694b');for(const i of [-1.4,1.4])box(a[0]+i,a[1],.25,.25,2.8,'#73593e');box(a[0],a[1],4.1,3.1,.26,['#a04f47','#c0a35c','#637d94'][Math.floor(rng()*3)],2.8);}
 // Residential streets follow the drawn bends rather than a generic grid.
 const roofs=['#864f47','#72544b','#8c6d57','#a0574b','#66615c'],walls=['#d4c6a7','#c4b49a','#b1a48c','#c9bda5'];
 const edge=[...outline,outline[0]],reserved=[garden,palace,military,market];
 function clear(x,z,w,d){const pad=Math.hypot(w,d)*.52;return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x-w/2,z+d/2],[x+w/2,z+d/2]].every(([a,b])=>inside(a,b,outline))&&lineDist(x,z,edge)>pad+2.7&&roads.every(r=>lineDist(x,z,r)>pad+1.6)&&reserved.every(r=>!inside(x,z,r)&&lineDist(x,z,[...r,r[0]])>pad*.75)&&!objects.some(o=>Math.abs(x-o[0])<o[2]+w/2+.65&&Math.abs(z-o[1])<o[3]+d/2+.65);}
 for(let i=0;i<12500;i++){const x=-75+rng()*180,z=-110+rng()*235,w=3.0+rng()*2.5,d=3.8+rng()*2.5;if(clear(x,z,w,d))house(x,z,w,d,3.3+rng()*3.6,roofs[Math.floor(rng()*5)],walls[Math.floor(rng()*4)]);}
 for(let i=0;i<90;i++){const x=-110+rng()*245,z=-140+rng()*275;if(!inside(x,z,outline)&&!inside(x,z,shore)&&lineDist(x,z,edge)>8)tree(x,z,rng()>.5);}
 marrenWalk=(x,z)=>{const dry=!inside(x,z,shore)||inside(x,z,dock);return Math.abs(x)<170&&Math.abs(z)<170&&dry&&[wall,wall2].every(r=>lineDist(x,z,r)>3.2)&&!objects.some(o=>Math.abs(x-o[0])<o[2]&&Math.abs(z-o[1])<o[3]);};
 for(const [name,x,y] of [['Palace of Five Crowns',504,248],['Temple grounds',649,385],['The Crimson Citadel',513,545],['Military district',701,653],['Market',439,695],['Dock',307,557],['East gate',905,476],['Southern neighborhoods',607,1027]])point(name,...HW(x,y));
 focus=HW(565,620);walk=HW(470,675);zoom=1;yaw=0;tilt=1.4;heading=0;lookPitch=0;mode='air';
}

// Alderburg: translated from the creator's north-up map. Architectural forms are illustrative.
const AB=(x,y)=>[(x-468)*.29,(y-635)*.29];
function alderburg(){
 const map=a=>a.map(([x,y])=>AB(x,y));
 const city=map([[128,271],[169,303],[190,287],[220,302],[270,280],[307,285],[351,266],[377,267],[402,252],[431,249],[451,224],[475,228],[503,216],[555,221],[585,216],[622,207],[660,212],[691,230],[711,263],[726,302],[737,342],[741,412],[739,481],[734,527],[730,610],[715,694],[691,774],[672,845],[633,905],[591,936],[552,950],[503,959],[455,957],[413,943],[372,925],[333,899],[296,860],[267,819],[249,768],[230,714],[216,654],[204,592],[186,541],[168,492],[153,450],[138,399],[132,346]]);
 const mountain=map([[128,271],[169,303],[190,287],[220,302],[270,280],[307,285],[351,266],[377,267],[402,252],[431,249],[451,224],[451,276],[419,307],[385,333],[350,355],[316,376],[294,407],[270,444],[253,482],[240,522],[229,570],[216,629],[204,592],[186,541],[168,492],[153,450],[138,399],[132,346]]);
 const capitol=map([[220,445],[316,350],[411,413],[286,584],[254,537]]);
 const barracks=map([[465,224],[564,222],[578,319],[520,309],[451,293],[439,267]]);
 const clay=map([[581,216],[625,209],[659,214],[691,234],[716,270],[730,318],[739,363],[738,411],[734,475],[685,442],[647,410],[619,367],[596,315]]);
 const estate=map([[470,343],[510,338],[593,353],[571,383],[525,414],[469,454],[465,402]]);
 const market=map([[406,543],[450,503],[503,468],[560,443],[581,545],[548,562],[495,570],[455,565]]);
 const westCourtyard=map([[338,527],[376,551],[385,575],[362,617],[322,630],[299,613]]);
 const inn=map([[434,575],[487,589],[483,628],[443,618]]);
 const well=map([[519,588],[565,582],[555,618],[524,623]]);
 const brick=map([[217,635],[294,659],[362,676],[416,711],[471,759],[505,794],[524,921],[494,948],[455,952],[413,943],[372,925],[333,899],[296,860],[267,819],[249,768],[230,714]]);
 const wall=map([[451,224],[475,228],[503,216],[555,221],[585,216],[622,207],[660,212],[691,230],[711,263],[726,302],[737,342],[741,412],[739,481],[734,526]]);
 const wall2=map([[730,609],[715,694],[691,774],[672,845],[633,905],[591,936],[566,945]]);
 const wall3=map([[499,957],[455,957],[413,943],[372,925],[333,899],[296,860],[267,819],[249,768],[230,714],[216,654],[210,621]]);
 const roads=[
 [[313,466],[355,511],[397,548],[451,565],[497,577],[523,579],[583,562],[640,561],[727,563],[847,563]],
 [[397,548],[388,598],[375,650],[396,680],[450,713],[497,746],[510,815],[522,889],[532,949],[530,1100]],
 [[497,577],[499,637],[499,700],[509,770],[510,815]],
 [[397,548],[457,503],[508,467],[560,431],[601,391],[614,342],[599,325],[548,318],[480,314],[455,331],[454,378],[460,469]],
 [[601,391],[583,442],[581,494],[585,561]],
 [[388,598],[423,641],[464,659],[500,664]],
 [[548,318],[580,330],[618,349]]
 ].map(map);
 function inside(x,z,poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[c,d]=poly[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit;}return hit;}
 function dist(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);}
 function lineDist(x,z,pts){let best=Infinity;for(let i=1;i<pts.length;i++)best=Math.min(best,dist(x,z,pts[i-1],pts[i]));return best;}
 function poly(pts,c,y=0){face(pts.map(([x,z])=>p(x,y,z)),c,ground);}
 function stroke(pts,w,c,y=0){for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),u=-dz/L*w/2,v=dx/L*w/2;poly([[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]],c,y);}for(const [x,z] of pts)poly(Array.from({length:12},(_,i)=>[x+Math.cos(i*Math.PI/6)*w/2,z+Math.sin(i*Math.PI/6)*w/2]),c,y);}
 function block(a,b,w,h,color,y=0){const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),u=-dz/L*w/2,v=dx/L*w/2;const q=[[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]];for(let i=0;i<4;i++){let n=(i+1)%4;face([p(q[i][0],y,q[i][1]),p(q[n][0],y,q[n][1]),p(q[n][0],y+h,q[n][1]),p(q[i][0],y+h,q[i][1])],shade(color,.72+.08*i));}face(q.map(([x,z])=>p(x,y+h,z)),shade(color,1.16));}
 rect(0,0,850,850,'#93a75e',-.08);
 poly(city,'#c3baa0',0);poly(mountain,'#9c9c8c',.005);
 poly(capitol,'#b3b1a1',.008);poly(barracks,'#b3b3a5',.008);poly(clay,'#b77542',.008);poly(estate,'#a7af85',.008);poly(market,'#d1c5a3',.008);poly(westCourtyard,'#a8ae8a',.008);poly(inn,'#d0c0a1',.008);poly(well,'#c7c3aa',.008);poly(brick,'#b39d86',.008);
 for(const r of roads)stroke(r,5.2,'#d5a35e',.021);
 // Mountain defenses occupy the jagged northwest boundary. Rock peaks are landscape, not a new city district.
 function peak(x,z,r,h){const a=[];for(let i=0;i<7;i++){const t=i*2*Math.PI/7;a.push([x+Math.cos(t)*r,z+Math.sin(t)*r]);}const summit=p(x+r*.13,h,z-r*.15);for(let i=0;i<a.length;i++){const j=(i+1)%a.length;face([p(a[i][0],0,a[i][1]),p(a[j][0],0,a[j][1]),summit],shade('#85887c',.78+i*.055));}}
 for(const [x,y,r,h] of [[160,344,14,29],[195,377,14,35],[173,466,12,31],[213,478,11,28],[240,321,15,31],[286,315,11,24],[337,296,13,30],[389,275,9,22],[227,550,8,19]]){const a=AB(x,y);peak(a[0],a[1],r,h);}
 // Stone perimeter and two mapped gated entrances.
 for(const w of [wall,wall2,wall3])for(let i=1;i<w.length;i++){const a=w[i-1],b=w[i];block(a,b,3.6,6.4,'#8a8980');let dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);for(let t=1;t<L;t+=5){let e=Math.min(t+1.9,L);block([a[0]+dx*t/L,a[1]+dz*t/L],[a[0]+dx*e/L,a[1]+dz*e/L],4.1,1.2,'#a7a89c',6.4);}}
 for(const a of [[734,527],[730,609],[499,957],[566,945]])tower(...AB(...a),10);
 block(AB(734,536),AB(730,600),5,1.7,'#88877c',7.2);block(AB(510,956),AB(557,947),5,1.7,'#88877c',7.2);
 // Hill-adjacent Capitol with green roofs, pale masonry and courtyard.
 const c=AB(320,458);box(c[0],c[1],19,23,12,'#d2ccba',0,true);box(c[0],c[1],20.4,24.4,1.5,'#659064',12);
 for(const dx of [-11,11])for(const dz of [-11,11]){const x=c[0]+dx,z=c[1]+dz;box(x,z,5.3,5.3,14,'#adafa2',0,true);box(x,z,6,6,1.4,'#5e875f',14);}
 for(let i=-3;i<=3;i++)box(c[0]+i*2.5,c[1]+12.2,.7,.7,8,'#dbd8c8');
 // Barracks behind the Capitol, inside the mapped northeast-of-mountain parcel.
 for(const [x,y] of [[480,250],[526,249],[548,290],[488,287]]){const a=AB(x,y);house(a[0],a[1],8,7.5,5.0,'#667b56','#c2b9a3');}
 // Clay terraces and exposed layers, matching the orange striped deposit zone.
 for(let j=0;j<11;j++){const z=AB(0,237+j*19)[1];for(let x=AB(586,0)[0];x<AB(742,0)[0];x+=1.8){if(inside(x,z,clay))rect(x,z,1.9,1.15,j%2?'#955d37':'#d7985b',.023);}}
 for(const [x,y] of [[653,267],[688,326],[699,392]]){const a=AB(x,y);box(a[0],a[1],5.3,4.3,.85,'#99613d');box(a[0],a[1],4.15,3.2,1.1,'#b67a46',.85);}
 // Stone well Estate: enclosed garden and manor, as specified by the creator.
 const e=AB(517,380);house(e[0],e[1],15,12,7.5,'#638c60','#d2c8af');
 for(const [x,y] of [[491,349],[545,350],[485,419],[523,414]]){const a=AB(x,y);tree(a[0],a[1]);}
 // Mountain Market and the inn to the south; the well is its own small landmark.
 for(const [x,y] of [[454,528],[493,506],[535,482],[548,529],[490,549]]){const a=AB(x,y);box(a[0],a[1],3.8,2.8,1.1,'#90734c');for(const i of [-1.4,1.4])box(a[0]+i,a[1],.25,.25,2.8,'#73593e');box(a[0],a[1],4.3,3.2,.28,['#72955a','#c9aa63','#e1dfc6'][Math.floor(rng()*3)],2.8);}
 const i=AB(460,603);house(i[0],i[1],9.5,7.4,5.4,'#796052','#c1a98b');const w=AB(540,603);box(w[0],w[1],4.5,4.5,1.2,'#97978a',0,true);rect(w[0],w[1],2.8,2.8,'#577982',.03);for(const side of [-1,1])box(w[0]+side*2.4,w[1],.45,.45,4.1,'#705d42');box(w[0],w[1],5.4,3.5,.6,'#63805a',4);
 // Southwest brickworks: kiln houses, brick drying rows and stacks.
 for(const [x,y] of [[282,709],[343,741],[376,818],[431,880]]){const a=AB(x,y);box(a[0],a[1],8,7,3.6,'#a46549',0,true);box(a[0],a[1],8.6,7.6,.7,'#8a5843',3.6);box(a[0]+2,a[1]-1,2.4,2.4,9.5,'#9c684f',0,true);for(let s=0;s<3;s++)box(a[0]-3+s*3,a[1]+7,2.2,3.4,.8,'#b57553');}
 for(let j=0;j<18;j++){const z=AB(0,663+j*16)[1];for(let x=AB(232,0)[0];x<AB(524,0)[0];x+=2.5){if(inside(x,z,brick)&&!objects.some(o=>Math.abs(x-o[0])<o[2]+2&&Math.abs(z-o[1])<o[3]+2))rect(x,z,1.8,1.0,'#9b7354',.024);}}
 // Buildings remain confined to the densely dotted eastern and central neighborhoods.
 const reserved=[mountain,capitol,barracks,clay,estate,market,westCourtyard,inn,well,brick];
 const roofs=['#6b865a','#80715b','#8c614d','#688b60','#777c6a'],walls=['#d3c7aa','#c5b59b','#b8ac93','#c9c0aa'];const edge=[...city,city[0]];
 function clear(x,z,w,d){const pad=Math.hypot(w,d)*.51;return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x-w/2,z+d/2],[x+w/2,z+d/2]].every(([a,b])=>inside(a,b,city))&&lineDist(x,z,edge)>pad+2&&roads.every(r=>lineDist(x,z,r)>pad+2)&&reserved.every(r=>!inside(x,z,r)&&lineDist(x,z,[...r,r[0]])>pad*.75)&&!objects.some(o=>Math.abs(x-o[0])<o[2]+w/2+.45&&Math.abs(z-o[1])<o[3]+d/2+.45);}
 for(let n=0;n<18000;n++){const x=AB(230,0)[0]+rng()*148,z=AB(0,375)[1]+rng()*177,w=2.8+rng()*2.1,d=3.4+rng()*2.1;if(clear(x,z,w,d))house(x,z,w,d,2.8+rng()*3.8,roofs[Math.floor(rng()*5)],walls[Math.floor(rng()*4)]);}
 // Cultivated plots outside the walls: corn to the west, wheat east, additional southern plots.
 const fields=[
 [map([[137,630],[190,614],[210,700],[245,814],[281,906],[192,951],[148,883]]),'#b6a55e','#d1bd6b'],
 [map([[752,615],[812,628],[819,916],[793,970],[724,949],[710,881],[730,753]]),'#c0b16a','#e1ca7c'],
 [map([[178,976],[331,932],[465,982],[466,1084],[164,1092]]),'#8a955b','#a6b371'],
 [map([[578,993],[673,962],[708,1031],[679,1087],[581,1088]]),'#9f9f65','#c4ba72'],
 [map([[712,972],[795,953],[824,1081],[715,1087]]),'#a49d62','#c7b76e']
 ];
 for(const [f,base,row] of fields){poly(f,base,.011);for(let z=-5;z<141;z+=3.8)for(let x=-105;x<112;x+=2.7){if(inside(x,z,f)&&!roads.some(r=>lineDist(x,z,r)<4))rect(x,z,1.8,1.05,row,.024);}}
 // Reapply the roads above farmland.
 for(const r of roads)stroke(r,5.2,'#d5a35e',.03);
 marrenWalk=(x,z)=>Math.abs(x)<170&&Math.abs(z)<170&&!inside(x,z,mountain)&&[wall,wall2,wall3].every(r=>lineDist(x,z,r)>2.1)&&!objects.some(o=>Math.abs(x-o[0])<o[2]&&Math.abs(z-o[1])<o[3]);
 for(const [name,x,y] of [['Northern Mountains',235,323],['Capitol',320,458],['Barracks',518,271],['Clay deposits',668,329],['Stone well Estate',517,380],['Mountain Market',501,520],['Mountain Inn',460,603],['Well',540,603],['Brickmaking',364,815],['East gate',732,565],['South gate',532,951],['Corn fields',188,790],['Wheat fields',777,791],['Southern farmland',635,1040]])point(name,...AB(x,y));
 focus=AB(468,635);walk=AB(497,577);zoom=1;yaw=0;tilt=1.4;heading=0;lookPitch=0;mode='air';
}

// Summer 34 settlement plans, traced from the creator's north-up maps.
// Architecture, crop spacing and distances are illustrative.
const DS=(x,y)=>[(x-540)*.26,(y-610)*.26], RC=(x,y)=>[(x-540)*.26,(y-650)*.26];
function frontierTools(convert){
 const mp=pts=>pts.map(q=>convert(...q));
 const poly=(pts,c,y=0)=>face(pts.map(([x,z])=>p(x,y,z)),c,ground);
 const inside=(x,z,a)=>{let b=false;for(let i=0,j=a.length-1;i<a.length;j=i++){const [u,v]=a[i],[s,t]=a[j];if((v>z)!==(t>z)&&x<(s-u)*(z-v)/(t-v)+u)b=!b;}return b;};
 const dist=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);};
 const line=(x,z,a)=>Math.min(...a.slice(1).map((q,i)=>dist(x,z,a[i],q)));
 function stroke(a,w,c,y=.02){for(let i=1;i<a.length;i++){const [x,z]=a[i-1],[u,v]=a[i],l=Math.hypot(u-x,v-z),dx=-(v-z)*w/2/l,dz=(u-x)*w/2/l;poly([[x+dx,z+dz],[u+dx,v+dz],[u-dx,v-dz],[x-dx,z-dz]],c,y);}for(const [x,z] of a)poly(Array.from({length:12},(_,i)=>[x+Math.cos(i*Math.PI/6)*w/2,z+Math.sin(i*Math.PI/6)*w/2]),c,y);}
 const at=(x,y)=>convert(x,y);
 const shape=(pts,c,y=0)=>poly(mp(pts),c,y);
 function field(pts,base,row){const a=mp(pts);poly(a,base,.005);const xs=a.map(q=>q[0]),zs=a.map(q=>q[1]);for(let z=Math.min(...zs)+1;z<Math.max(...zs);z+=2.5)for(let x=Math.min(...xs)+1;x<Math.max(...xs);x+=2.3)if(inside(x,z,a))rect(x,z,1.6,.8,row,.01);}
 function home(x,y,w=5,d=6,h=3.4,roof='#795742'){house(...at(x,y),w,d,h,roof,'#c4af8d');}
 function keep(x,y,w,d){const [a,b]=at(x,y);box(a,b,w,d,8,'#929084',0,true);for(const dx of [-w/2,w/2])for(const dz of [-d/2,d/2])tower(a+dx,b+dz,10);}
 function market(x,y){const [a,b]=at(x,y);rect(a,b,20,16,'#bcaa83',.022);for(let i=0;i<6;i++){const u=a-6+(i%3)*6,v=b-4+Math.floor(i/3)*8;box(u,v,3,2.5,1,'#8d6945');for(const d of [-1.2,1.2])box(u+d,v,.22,.22,2.5,'#765738');box(u,v,3.6,3,.25,['#b0794b','#e5d3a4','#6b8663'][i%3],2.5);}}
 function temple(x,y){const [a,b]=at(x,y);house(a,b,10,12,6,'#57805a','#d0c7ac');for(let i=-2;i<=2;i++)box(a+i*2,b+7,.7,.7,4.8,'#e2d9bf');}
 function bridge(pts,w=7){const a=mp(pts);stroke(a,w,'#957753',.035);for(let i=1;i<a.length;i++){const [x,z]=a[i-1],[u,v]=a[i],l=Math.hypot(u-x,v-z);for(let t=0;t<=l;t+=2.5){let q=t/l;const dx=-(v-z)/l*(w/2-.3),dz=(u-x)/l*(w/2-.3);for(const s of [-1,1])box(x+(u-x)*q+s*dx,z+(v-z)*q+s*dz,.3,.3,.8,'#75583d');}}return a;}
 function fillHomes(zones,roads,reserved,limit){let count=0;for(let i=0;i<2500&&count<limit;i++){const x=(rng()-.5)*250,z=(rng()-.5)*260;if(!zones.some(q=>inside(x,z,q))||roads.some(r=>line(x,z,r)<5.7)||reserved.some(q=>inside(x,z,q)||line(x,z,[...q,q[0]])<3)||objects.some(o=>Math.abs(x-o[0])<o[2]+3.2&&Math.abs(z-o[1])<o[3]+3.2))continue;house(x,z,3.8+rng()*1.7,4.4+rng()*1.8,2.7+rng()*1.4,['#775844','#8b664a','#656a50'][count%3],'#c7b38e');count++;}}
 function walkable(water,bridges){return(x,z)=>Math.abs(x)<170&&Math.abs(z)<170&&(!water.some(q=>inside(x,z,q))||bridges.some(q=>line(x,z,q)<3))&&!objects.some(o=>Math.abs(x-o[0])<o[2]&&Math.abs(z-o[1])<o[3]);}
 return {mp,poly,inside,line,stroke,at,shape,field,home,keep,market,temple,bridge,fillHomes,walkable};
}
function discovery(){
 const t=frontierTools(DS),{mp,shape,stroke,field,home,keep,market,bridge,at}=t;
 rect(0,0,850,850,'#8fa566',-.08);
 const sea=[[180,-200],[185,40],[330,155],[435,252],[520,266],[610,280],[700,340],[823,384],[849,450],[852,520],[872,600],[869,710],[825,833],[770,920],[704,1034],[600,1210],[1900,1500],[1900,-500]];
 const river=[[433,250],[419,310],[424,348],[400,415],[391,482],[402,535],[390,576],[355,625],[328,690],[316,738],[343,784],[365,825],[357,900],[395,973],[418,1032],[520,1051],[583,1071],[649,1041],[704,1034],[654,980],[599,931],[553,886],[512,835],[471,781],[444,717],[427,657],[423,589],[410,538],[436,476],[445,407],[443,351],[447,286]];
 const branch=[[-200,1080],[125,1059],[250,1030],[345,982],[391,963],[407,986],[355,1009],[253,1050],[125,1081],[-200,1100]];
 for(const q of [sea,river,branch])shape(q,'#6195a5',-.04);
 const roads=[[[0,579],[260,561],[399,542],[546,524],[694,516],[785,504]],[[546,524],[585,502],[580,462],[560,407]],[[546,524],[515,565],[501,622],[498,684],[511,722]],[[694,516],[685,570],[700,645],[720,711],[722,770],[687,823],[619,852]],[[684,819],[658,765],[624,719]],[[694,516],[704,478]]].map(mp);
 for(const r of roads)stroke(r,6,'#d0a05b');
 const bridges=[bridge([[365,547],[439,538]]),bridge([[785,504],[853,483],[947,459]],9)];
 field([[65,219],[226,218],[218,333],[65,332]],'#aead69','#e3ca78');
 field([[244,215],[348,224],[342,415],[241,416]],'#9f9f59','#cdb65d');
 field([[61,348],[219,347],[220,475],[72,483]],'#99865b','#b4a36d');
 home(267,454,10,9,4);home(251,689,9,9,5);
 {const [x,z]=at(251,689);box(x,z,2,2,8,'#a88a61');box(x,z+5,.7,.6,1.3,'#674c34',6.2);for(const [w,h] of [[.55,10],[10,.55]])box(x,z+5,w,.4,h,'#d6c099',9-h/2);}
 const [sx,sz]=at(570,402);t.poly(Array.from({length:24},(_,i)=>[sx+Math.cos(i*Math.PI/12)*15,sz+Math.sin(i*Math.PI/12)*9]),'#d0a05b',.025);
 for(const q of [[529,377],[570,357],[606,361],[641,373],[648,410],[626,446],[597,462],[573,462],[520,459],[493,418],[576,493],[515,568],[505,590],[492,611],[479,638],[479,667],[490,699],[522,681],[533,654],[535,623]])home(...q,4.5,5,3);
 market(610,586);keep(790,503,9,10);home(699,459,10,7,4);
 home(620,714,10,8,4,'#555854');{const [x,z]=at(620,714);box(x+3,z-2,1.6,1.8,7,'#8b7760');}
 home(608,854,11,8,3.2);home(730,875,10,9,3.6);
 for(const q of [[835,579],[799,623],[773,643],[841,658],[812,710],[779,761],[822,779],[802,828],[774,849],[756,859]])tree(...at(...q));
 // small boats along the dock and fishery shore
 for(const q of [[907,503],[923,550],[694,949]]){const [x,z]=at(...q);box(x,z,3,7,.65,'#835e3b',.05);box(x,z,.2,.2,4,'#6d4d33',.6);face([p(x,4.6,z),p(x,1,z+2.4),p(x,1,z)],'#e3d5b4');}
 marrenWalk=t.walkable([mp(sea),mp(river),mp(branch)],bridges);
 for(const [n,x,y] of [['Town Square',570,402],['Discovery Market',610,586],["Governor’s Keep",790,503],['Docks',898,475],["Explorer’s building",699,459],['Iron Anvil',620,714],["Al’s Fishery",608,854],["Al’s Lumber Hut",730,875],["Rob’s Homestead",267,454],["Rob’s Windmill",251,689],['Wheat fields',140,275],['Corn fields',291,307],['Potato fields',143,410],['River crossing',400,542]])point(n,...at(x,y));
 focus=at(510,615);walk=at(563,525);zoom=1;yaw=0;tilt=1.18;heading=0;lookPitch=0;mode='air';
}
function robsCrossroads(){
 const t=frontierTools(RC),{mp,shape,stroke,field,home,keep,market,temple,bridge,at}=t;
 rect(0,0,850,850,'#92a565',-.08);
 const river=[[0,331],[105,334],[145,370],[157,431],[139,520],[135,590],[151,659],[182,730],[253,782],[341,811],[448,849],[547,895],[642,953],[726,1005],[823,1034],[925,1078],[1200,1090],[1200,1157],[963,1156],[841,1110],[723,1064],[620,1023],[543,990],[454,947],[366,902],[298,877],[274,923],[252,1000],[212,1027],[177,989],[155,917],[140,829],[120,763],[108,698],[99,620],[102,535],[120,439],[119,389],[90,375],[0,368]];
 shape(river,'#6195a5',-.04);
 const roads=[[[0,604],[130,591],[215,549],[298,485],[385,422],[461,410],[541,438],[620,505],[712,562],[800,614],[1050,626]],[[130,591],[190,673],[285,708],[412,748],[522,765],[610,724],[685,668],[800,633]],[[461,410],[466,188],[465,0]],[[465,567],[515,610],[553,675],[580,742]],[[130,591],[250,596],[340,551],[410,540],[465,567],[540,493],[575,461]],[[800,633],[780,752],[760,895],[723,1031],[640,1280]],[[723,1031],[610,963],[500,908],[354,854]]].map(mp);
 for(const r of roads)stroke(r,7,'#d1a15b');
 const bridges=[bridge([[92,599],[164,584]]),bridge([[737,997],[711,1062]])];
 const housing=[[[305,518],[388,448],[460,438],[527,464],[542,503],[465,563],[344,568]],[[210,623],[328,578],[444,588],[480,645],[516,723],[403,727],[270,691]],[[519,565],[574,509],[638,543],[707,602],[670,653],[601,714],[563,663]],[[695,570],[766,611],[704,635]]].map(mp);
 const res=[[[342,524],[469,524],[469,618],[342,618]],[[355,642],[450,642],[450,740],[355,740]],[[585,557],[672,557],[672,669],[585,669]]].map(mp);
 keep(406,572,17,14);market(640,607);temple(398,688);{const [x,z]=at(700,747);house(x,z,12,13,6,'#77786d','#d0c7ac');for(let i=0;i<5;i++)box(x-4+i*2,z+7,.9,.9,4.8,['#eee8dc','#648357','#bb7772','#873a37','#3f4141'][i]);}
 for(const q of [[273,550],[295,531],[312,558]])home(...q,6,7,3.8,'#6c7050');
 home(903,711,17,11,5,'#85623f');
 keep(350,857,12,10);home(641,1071,10,8,3.5);
 t.fillHomes(housing,roads,res,73);
 field([[53,284],[194,255],[386,258],[418,338],[400,373],[206,383],[150,343]],'#839558','#98b46b');
 field([[170,1010],[299,978],[377,1030],[352,1178],[195,1217]],'#b5a15e','#dcc575');
 field([[375,1000],[520,1037],[560,1220],[375,1235]],'#9f9e56','#c8be62');
 field([[550,1040],[610,1052],[706,1108],[634,1255],[571,1235]],'#8b965c','#a7b678');
 for(const [x,y,w,d,c] of [[582,285,31,22,'#af9f70'],[749,297,32,24,'#a4a96e'],[668,391,28,17,'#c0b58b']]){
 const [a,b]=at(x,y);rect(a,b,w,d,c,.013);for(const dz of [-d/2,d/2]){box(a,b+dz,w,.28,1,'#85643c');for(let u=-w/2;u<=w/2;u+=4)box(a+u,b+dz,.33,.33,1.4,'#775b38');}
 for(let i=0;i<7;i++){const u=a+(rng()-.5)*(w-4),v=b+(rng()-.5)*(d-4),color=x===582?'#c48b78':x===749?'#c3b4a0':'#e0cc9c';box(u,v,x===668?.65:1.5,x===668?.6:2.4,x===668?.8:1.1,color);}}
 marrenWalk=t.walkable([mp(river)],bridges);
 for(const [n,x,y] of [["Rob’s Keep",406,572],['Barracks',290,546],['Grazing grounds',235,310],['Pig pens',582,285],['Cow pastures',749,297],['Chicken pens',668,391],['Town Market',640,607],['Temple of Growth',398,688],['Temple of the Five',700,747],['The Golden Stag',903,711],['Fort Crossroads',350,857],["Rob’s Bridge",723,1031],['Wheat fields',264,1090],['Corn fields',450,1120],['Grape fields',607,1160]])point(n,...at(x,y));
 focus=at(530,690);walk=at(465,567);zoom=1;yaw=0;tilt=1.18;heading=0;lookPitch=0;mode='air';
}

function build(name){
 current=name;cfg=configs[name];rng=random([...name].reduce((n,c)=>Math.imul(n,31)+c.charCodeAt(0),11));faces=[];ground=[];objects=[];landmarks=[];
 const [region,type,size,setting]=cfg; marrenWalk=null; if(name==='Marrenport'){marrenport();}else if(name==='Highwatch'){highwatch();}else if(name==='Alderburg'){alderburg();}else if(name==='Discovery'){discovery();}else if(name==="Rob's Crossroads"){robsCrossroads();}else{const coast=type.includes('harbor')||type==='canal', river=type==='river'||type==='canal', fort=type==='fort'||type==='keep', major=type.includes('capital')||type==='canal'||type==='temple', cold=region==='Frostwood';
 const grass=cold?'#85957d':type==='forest'?'#617f53':'#819361', extent=size*9+8, waterX=type==='canal'?extent*.86:extent*.65;
 rect(0,0,560,560,grass,-.08);
 for(let z=-105;z<=105;z+=12)for(let x=-105;x<=105;x+=12){rect(x,z,12,12,shade(grass,.91+rng()*.15),-.06);}
 if(coast){rect(125+waterX,0,250,240,'#547f88',-.04);rect(waterX-1.8,0,3.6,190,'#b4ad85',-.02);for(let z=-104;z<104;z+=12)rect(waterX+7+rng()*40,z,3+rng()*7,.18,'#779aa0',-.018);}
 if(river&&!coast){rect(waterX,0,8,240,'#547f88',-.03);rect(waterX,0,13,4.5,'#bcb09a',.015);}
 const grid=12;
 for(let i=-size;i<=size;i++){let k=i*grid;if(k<waterX-3||!coast)rect(k,0,2.4,extent*2,'#c4b69b',.015);rect(coast?(-extent+waterX-2)/2:0,k,coast?extent+waterX-2:extent*2,2.4,'#c4b69b',.016);}
 rect(-6,-6,10,10,'#c3b7a0',.02);point('Market square',-6,-6);
 if(fort||major){const x=type==='canal'?-25:-6,z=-20;box(x,z,12,10,7.5,'#a19b89',0,true);for(const a of [-6,6])for(const b of [-5,5])tower(x+a,z+b,10+(major?2:0));box(x,z+5.2,2.1,.45,3,'#514638');point(type==='temple'?'Temple precinct':fort?'Fortified keep':'Citadel',x,z+8);}
 const roofColors=['#775044','#64534c','#8c674f','#655c53',houses[region]||'#806543'];
 for(let i=-size;i<size;i++)for(let j=-size;j<size;j++){
 const x=i*grid+6+(rng()-.5)*1.6,z=j*grid+6+(rng()-.5)*1.6;
 if(type==='canal'&&(Math.abs(x)<8||Math.abs(z-24)<8)||coast&&x>waterX-5||river&&!coast&&Math.abs(x-waterX)<7||Math.abs(x+6)<9&&Math.abs(z+6)<9|| (fort||major)&&Math.abs(x-(type==='canal'?-25:-6))<13&&Math.abs(z+20)<14)continue;
 if(i*i+j*j>size*size*1.4||rng()>(major?.92:fort?.46:.72))continue;
 const w=4.1+rng()*2.4,d=4.8+rng()*2.0,h=major?3.1+rng()*3.1:2.5+rng()*1.6;
 house(x,z,w,d,h,roofColors[Math.floor(rng()*roofColors.length)],['#c7b69a','#bca789','#d5c6ac','#b0a394'][Math.floor(rng()*4)]);
 }
 if(coast){for(let z=-18;z<=18;z+=18){rect(waterX+5,z,12,3.3,'#9a7751',.05);for(const zz of [-1.35,1.35])box(waterX+9,z+zz,.36,.36,1.3,'#71543d');}point('Harbor & docks',waterX-3,0);
 for(let i=0;i<3;i++){const x=waterX+9+i*4,z=-14+i*14;box(x,z,1.8,5,.65,'#79533c',.1);box(x,z,.18,.18,4.2,'#624b38',.6);face([p(x,4.5,z),p(x,1.3,z+2),p(x,1.3,z)],'#e1d6b9');}
 }
 if(river&&!coast)point('River crossing',waterX,0);
 if(type==='farm'||type==='forest'){for(let j=0;j<3;j++){const x=-extent-9,z=-18+j*14;rect(x,z,15,10,'#97875e',.025);for(let i=0;i<7;i++)rect(x-6+i*2,z,.65,9,'#bbaa58',.035);}point(type==='forest'?'Woodland edge':'Outlying fields',-extent-1,-5);}
 for(let i=0;i<110;i++){let x=(rng()-.5)*190,z=(rng()-.5)*190;if(Math.abs(x)<extent+5&&Math.abs(z)<extent+5||coast&&x>waterX-4||river&&!coast&&Math.abs(x-waterX)<6)continue;tree(x,z,cold||type==='forest');}
 if(type==='canal'){rect(0,0,8,extent*2+10,'#547f88',.028);rect((waterX-extent)/2,24,extent+waterX,4,'#547f88',.029);rect(-22,-24,44,3.6,'#547f88',.029);for(let z=-48;z<=48;z+=24)rect(0,z,11,3.4,'#aa947a',.04);for(let x=-48;x<waterX;x+=24)rect(x,24,3.4,7,'#aa947a',.04);point('River bridge',0,0);point('Canal district',-24,21);}
 point('Main road',type==='canal'?-12:0,12);focus=[-6,-5];walk=[0,14];zoom=1;yaw=.65;tilt=.75;heading=0;lookPitch=0;mode='air';}
 $('town-title').textContent=name;$('town-subtitle').textContent=region+' · '+setting;$('town-select').value=name;dialog.querySelector('.town-note').textContent=['Marrenport','Highwatch','Alderburg','Discovery',"Rob's Crossroads"].includes(name)?'Layout follows the creator’s north-up map. Individual building designs and scale remain illustrative.':'Illustrative 3D reconstruction. Buildings, streets and scale are provisional, not official canon.';
 const list=$('town-landmarks');list.replaceChildren();for(const l of landmarks){const b=document.createElement('button');b.textContent=l.name;b.type='button';b.onclick=()=>{focus=[l.x,l.z];walk=[l.x,l.z];if(mode==='street')nudgeWalk();dirty=true;};list.append(b);}syncMode();
}
function nudgeWalk(){if(!allowed(walk[0],walk[1])){for(let r=1;r<(['Marrenport','Highwatch','Alderburg','Discovery',"Rob's Crossroads"].includes(current)?36:16);r++)for(let i=0;i<16;i++){let a=i*Math.PI/8,x=walk[0]+r*Math.cos(a),z=walk[1]+r*Math.sin(a);if(allowed(x,z)){walk=[x,z];return;}}walk=current==='Marrenport'?MP(455,870):current==='Highwatch'?HW(470,675):current==='Alderburg'?AB(497,577):current==='Discovery'?DS(563,525):current==="Rob's Crossroads"?RC(465,567):[0,14];}}
function allowed(x,z){if(marrenWalk)return marrenWalk(x,z);return Math.abs(x)<115&&Math.abs(z)<115&&(!cfg[1].includes('harbor')&&cfg[1]!=='canal'||x<(cfg[1]==='canal'?(cfg[2]*9+8)*.86:cfg[2]*9*.65+8*.65)-.65)&&!(cfg[1]==='canal'&&Math.abs(x)<4&&Math.abs(z-Math.round(z/24)*24)>1.7)&&!(cfg[1]==='canal'&&Math.abs(z-24)<2&&Math.abs(x-Math.round(x/24)*24)>1.7)&&!objects.some(o=>Math.abs(x-o[0])<o[2]&&Math.abs(z-o[1])<o[3]);}
function syncMode(){const air=mode==='air';$('town-air').setAttribute('aria-pressed',air);$('town-street').setAttribute('aria-pressed',!air);$('town-help').textContent=air?'Drag to orbit · Arrows to pan · Scroll or +/− to zoom':'Drag to look around · WASD or arrows to walk · Tap a landmark to travel';dirty=true;}
function camera(){
 if(mode==='air'){const scale=Math.min(W,H)/((current==='Marrenport'?295:current==='Highwatch'?285:current==='Alderburg'?290:current==='Discovery'||current==="Rob's Crossroads"?310:cfg[2]*15+37)/zoom),s=Math.sin(yaw),c=Math.cos(yaw),st=Math.sin(tilt),ct=Math.cos(tilt);
 return {perspective:false,transform(v){const x=v[0]-focus[0],z=v[2]-focus[1];const d=x*s+z*c;return [x*c-z*s,v[1]*ct-d*st,d*ct+v[1]*st];},project(v){return [W/2+v[0]*scale,H*.49-v[1]*scale];}};}
 const s=Math.sin(heading),c=Math.cos(heading),sp=Math.sin(lookPitch),cp=Math.cos(lookPitch),focal=H*.78;
 return {perspective:true,transform(v){const x=v[0]-walk[0],z=v[2]-walk[1],y=v[1]-1.8,d=x*s-z*c;return [x*c+z*s,y*cp-d*sp,-(d*cp+y*sp)];},project(v){return [W/2+v[0]*focal/-v[2],H*.48-v[1]*focal/-v[2]];}};
}
function clip(v){const out=[];for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length],inside=a[2]<-.35,next=b[2]<-.35;if(inside)out.push(a);if(inside!==next){const t=(-.35-a[2])/(b[2]-a[2]);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),-.35]);}}return out;}
function render(){const cam=camera(),grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#94b2c2');grad.addColorStop(.53,'#d6d8c6');grad.addColorStop(1,'#82946b');ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
 function prep(f){let v=f.v.map(cam.transform);if(cam.perspective)v=clip(v);if(v.length<3)return null;return {p:v.map(cam.project),d:v.reduce((s,p)=>s+p[2],0)/v.length,c:f.c};}
 function draw(f){if(!f)return;ctx.beginPath();f.p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=f.c;ctx.fill();ctx.strokeStyle=f.c;ctx.lineWidth=.55;ctx.stroke();}
 ground.forEach(f=>draw(prep(f)));faces.map(prep).filter(Boolean).sort((a,b)=>a.d-b.d).forEach(draw);
 if(mode==='air'){ctx.font='bold 12px Arial';const occupied=[];for(const l of landmarks){if(current==='Marrenport'&&zoom<1.6&&/Bridge|River gate/.test(l.name))continue;if(current==='Alderburg'&&zoom<1.5&&/Well|Mountain Inn|gate|farmland/i.test(l.name)&&l.name!=='Stone well Estate')continue;if(zoom<1.5&&current==='Discovery'&&/fields|crossing|Explorer|Windmill/.test(l.name))continue;if(zoom<1.5&&current==="Rob's Crossroads"&&/pens|pastures|fields/.test(l.name))continue;const [x,y]=cam.project(cam.transform([l.x,1,l.z]));if(x<20||x>W-20||y<20||y>H-20)continue;const w=ctx.measureText(l.name).width+14;let ly=y-23;while(occupied.some(b=>Math.abs(x-b.x)<(w+b.w)/2+3&&Math.abs(ly-b.y)<22))ly-=22;occupied.push({x,w,y:ly});ctx.strokeStyle='#e9d7a6';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,ly+19);ctx.stroke();ctx.fillStyle='#1a2822dd';ctx.fillRect(x-w/2,ly,w,19);ctx.fillStyle='#f5e2b0';ctx.textAlign='center';ctx.fillText(l.name,x,ly+13);ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill();}}
 const bearing=((mode==='air'?yaw:heading)*180/Math.PI+360)%360;$('town-compass').textContent=['N','NE','E','SE','S','SW','W','NW'][Math.round(bearing/45)%8]+' · '+(mode==='air'?'Aerial':'Street');$('town-location').textContent=mode==='air'?Math.round(zoom*100)+'% · '+current:current+' · Street level';
}
function resize(){const r=canvas.getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);const d=Math.min(devicePixelRatio||1,1.75);canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);dirty=true;}
function loop(t){if(!dialog.open){raf=0;return;}const dt=Math.min(.05,(t-last)/1000||0);last=t;let x=+keys.has('right')-+keys.has('left'),z=+keys.has('down')-+keys.has('up');if(x||z){if(mode==='air'){const s=Math.sin(yaw),c=Math.cos(yaw);focus[0]+=dt*35/zoom*(x*c+z*s);focus[1]+=dt*35/zoom*(-x*s+z*c);focus=focus.map(v=>Math.max(['Marrenport','Highwatch','Alderburg','Discovery',"Rob's Crossroads"].includes(current)?-165:-100,Math.min(['Marrenport','Highwatch','Alderburg','Discovery',"Rob's Crossroads"].includes(current)?165:100,v)));}else{const s=Math.sin(heading),c=Math.cos(heading),dx=dt*8*(x*c-z*s),dz=dt*8*(x*s+z*c);if(allowed(walk[0]+dx,walk[1]))walk[0]+=dx;if(allowed(walk[0],walk[1]+dz))walk[1]+=dz;}dirty=true;}if(dirty){render();dirty=false;}raf=requestAnimationFrame(loop);}
function open(name){name=aliases[name]||name;if(!configs[name])return;build(name);if(!dialog.open)dialog.showModal();resize();if(!raf){last=performance.now();raf=requestAnimationFrame(loop);}canvas.focus({preventScroll:true});}
function changeZoom(mult){if(mode==='air'){zoom=Math.max(.55,Math.min(4.5,zoom*mult));}else{const n=mult>1?3:-3,x=walk[0]+Math.sin(heading)*n,z=walk[1]-Math.cos(heading)*n;if(allowed(x,z))walk=[x,z];}dirty=true;}
$('town-select').onchange=e=>build(e.target.value);$('town-close').onclick=()=>dialog.close();$('town-reset').onclick=()=>build(current);$('town-air').onclick=()=>{if(mode==='street')focus=[...walk];mode='air';syncMode();};$('town-street').onclick=()=>{if(mode==='air'){walk=[...focus];if(current==='Highwatch'&&Math.hypot(focus[0],focus[1])<3){walk=HW(389,747);heading=.38;}else if(current==='Alderburg'&&Math.hypot(focus[0],focus[1])<3){walk=AB(498,570);heading=0;}}mode='street';nudgeWalk();syncMode();};$('town-plus').onclick=()=>changeZoom(1.25);$('town-minus').onclick=()=>changeZoom(.8);
let pointer=null;canvas.addEventListener('pointerdown',e=>{pointer=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!pointer)return;const dx=e.clientX-pointer[0],dy=e.clientY-pointer[1];pointer=[e.clientX,e.clientY];if(mode==='air'){yaw-=dx*.007;tilt=Math.max(.34,Math.min(1.45,tilt+dy*.006));}else{heading+=dx*.006;lookPitch=Math.max(-.55,Math.min(.55,lookPitch-dy*.004));}dirty=true;});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>pointer=null);
canvas.addEventListener('wheel',e=>{e.preventDefault();changeZoom(Math.exp(-e.deltaY*.0015));},{passive:false});
const keyMap={w:'up',a:'left',s:'down',d:'right',ArrowUp:'up',ArrowLeft:'left',ArrowDown:'down',ArrowRight:'right'};
dialog.addEventListener('keydown',e=>{if(e.target.tagName==='SELECT')return;const k=keyMap[e.key]||keyMap[e.key.toLowerCase()];if(k){e.preventDefault();keys.add(k);}else if(e.key==='+'||e.key==='=')changeZoom(1.2);else if(e.key==='-')changeZoom(.8);});window.addEventListener('keyup',e=>keys.delete(keyMap[e.key]||keyMap[e.key.toLowerCase()]));window.addEventListener('blur',()=>keys.clear());dialog.addEventListener('close',()=>{keys.clear();pointer=null;});window.addEventListener('resize',()=>{if(dialog.open)resize();});
for(const b of dialog.querySelectorAll('[data-town-key]')){const k=b.dataset.townKey;b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(k);};for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>keys.delete(k));b.addEventListener('click',e=>{if(e.detail===0){keys.add(k);setTimeout(()=>keys.delete(k),150);}});}
window.townExplore=open;
for(const el of document.querySelectorAll('[data-west-town]')){
 const visit=()=>open(el.dataset.westTown);
 el.addEventListener('click',visit);
 if(el.tagName.toLowerCase()!=='button')el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();visit();}});
}
const profile=$('profile-dialog'),pbtn=document.createElement('button');pbtn.type='button';pbtn.className='v7-button';pbtn.textContent='Explore in 3D';pbtn.hidden=true; $('profile-extra').after(pbtn);pbtn.onclick=()=>{const name=$('profile-title').textContent;profile.close();open(name);};
new MutationObserver(()=>{const name=$('profile-title').textContent;pbtn.hidden=!configs[aliases[name]||name];}).observe($('profile-title'),{childList:true,subtree:true,characterData:true});
const selection=$('political-selection'), explore=document.createElement('button');explore.type='button';explore.className='v7-button';explore.textContent='Open 3D settlement explorer';explore.onclick=()=>open('Ashford');if(selection)selection.after(explore);
for(const el of document.querySelectorAll('[data-politic-kind]')){const choose=()=>{explore.textContent='Explore '+el.dataset.politicName+' in 3D';explore.onclick=()=>open(el.dataset.politicName);if(!el.dataset.politicProfile)open(el.dataset.politicName);};el.addEventListener('click',choose);if(el.tagName.toLowerCase()!=='button')el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')choose();});}

})();

