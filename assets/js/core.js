
const records=[["Cold Harbor", "Settlements", "A mapped town on Frostwood’s northern coast."], ["Border Watch", "Settlements", "A fort in Eastenburg."], ["Rivergate", "Settlements", "A mapped town in Eastenburg."], ["Ironford", "Settlements", "A mapped town in Westbrook."], ["Bayguard", "Settlements", "A Redmont town on the western bay."], ["Fisherman’s Haven", "Settlements", "A Redmont coastal town, north of Ashford on the Summer 127 map."], ["Southport", "Settlements", "A town on Redmont’s southern coast."], ["Eastland", "Settlements", "A mapped town in Fieldflower."], ["World’s Edge", "Settlements", "A town on Fieldflower’s southeastern coast."], ["Marrenport Northern Gate", "Geography", "The city’s northern water gate; travel to the outskirts is by boat."], ["The Crimson Citidel", "Settlements", "A landmark in Highwatch, named by the creator."], ["Stone well Estate", "Settlements", "A named estate in Alderburg."], ["Mountain Market", "Economy", "A market in Alderburg, depicted in the creator’s town map."], ["Brickmaking", "Economy", "A recognized industry of Eastenburg; Alderburg’s town map shows clay deposits and brickmaking."], ["Western Fisheries", "Economy", "Fishing and maritime commerce support Discovery on the northeastern coast of Westorium."], ["Stonegate Iron Mine", "Economy", "Stonegate is known for its iron mine near a mountain pass."], ["The Redmont Family Record", "History", "Seven dated generations are recorded from Summer 34 to Summer 127. Redmont begins ruling in Summer 93."], ["Temple Guards", "Religion", "Temple guards are divided into five sections, each associated with a deity and its color."], ["City Administration", "Government", "Appointed governors administer major cities and their surrounding countryside."], ["Temple of Growth", "Religion", "The southwestern temple in the creator’s Rob’s Crossroads map."], ["Temple of the Five", "Religion", "The southeastern temple in the creator’s Rob’s Crossroads map."]];
records.push(
["Baron Ashford","People","An impoverished noble of Redmont responsible for defending three villages near Ashford Keep."],
["Discovery of Westorium","History","In Summer 34, an expedition crossed the western sea and found Westorium."],
["Founding of Lumberjack's Square","History","The timber-producing settlement was founded in Summer 39."],
["Kingdom Rivalries","Government","The rivalries of Redmont and Fieldflower, Westbrook and Eastenburg, and Frostwood and Valorn are competitive. Trade and cooperation remain possible."],
["Redmont","Kingdoms","A powerful kingdom of fortified cities and military tradition, with its capital at Highwatch. Banner: Dark red and gold; golden crown. Words: By Iron We Stand."],
["Fieldflower","Kingdoms","A wealthy agricultural and maritime kingdom along the eastern coast. Its colors are light blue and gold. Banner: Light blue and gold; golden rose surrounded by five bees. Words: The Flower brings bees, The Flower feeds bees, The Flower spreads, The Flower grows."],
["Westbrook","Kingdoms","A western kingdom centered on trade, fishing and commerce around the Rock Gulf. Banner: Yellow and light blue; light blue anchor. Words: No Sea Shall Divide Us."],
["Eastenburg","Kingdoms","A kingdom known for its merchants, brickmaking and architecture. Banner: Light green and white; white hammer. Words: Through Labor, We Prosper."],
["Frostwood","Kingdoms","A northern kingdom of forests and mountains. Its words are: All trees fall, All Mountains Crumble, but Frostwood stands tall. Banner: Grey and white; white pine tree beneath a mountain. Words: All trees fall, All Mountains Crumble, but Frostwood stands tall."],
["Valorn","Kingdoms","The surviving kingdom of the Valorn Empire (26–121), distinct from the Five Great Houses. Banner: Burgundy and silver; silver crown of vines. Words: The First Shall Endure."],
["Ashford Keep","Settlements","A keep in western Redmont, inland and southwest of Corntown, under Baron Ashford and responsible for protecting three nearby villages."],
["Oakmere","Settlements","The northern village in the Ashford Keep adventure."],
["Millbrook","Settlements","The southwestern village in the Ashford Keep adventure."],
["Stonefield","Settlements","The southeastern village in the Ashford Keep adventure."],
["Highwatch","Settlements","The capital of Redmont."],
["Corntown","Settlements","A town within the lands of Redmont."],
["Fort Gardener","Settlements","A fort in Redmont."],
["Rosecourt","Settlements","The capital of Fieldflower."],
["Marrenport","Settlements","A wealthy port city of around 40,000 people, built around a major river and a network of canals."],
["Westwater","Settlements","Westbrook's capital, situated along the Rock Gulf."],
["Alderburg","Settlements","The capital of Eastenburg."],
["Greenefield","Settlements","An agricultural settlement in Eastenburg."],
["Silverpine","Settlements","The capital of Frostwood."],
["The Fifth City","Settlements","A major religious center of the Eternal Cycle."],
["Discovery","Settlements","A coastal settlement of western explorers in Westorium, founded in Summer 34."],
["Rob's Crossroads","Settlements","An inland agricultural settlement in Westorium."],
["Stonegate","Settlements","A Westorium settlement known for an iron mine and a mountain pass."],
["Lumberjack's Square","Settlements","A timber-producing settlement in Westorium, founded in Summer 39."],
["Al Rivers","People","Leader of Discovery."],
["Rob Lockwood","People","Ruler of Rob's Crossroads."],
["William Sterling","People","Governor of Stonegate."],
["The Eternal Cycle","Religion","A tradition centered on five publicly recognized deities and the stages of life."],
["Birth","Religion","The deity associated with beginnings; white is the corresponding color."],
["Growth","Religion","The deity associated with life and development; green is the corresponding color."],
["Love","Religion","The deity associated with love; light red is the corresponding color."],
["Struggle","Religion","The deity associated with hardship; dark red is the corresponding color."],
["Death","Religion","The deity associated with endings; black is the corresponding color."],
["Migratory Era","History","Summers 0–6. The earliest period of the working historical chronology."],
["Valorn Empire","History","Founded in Summer 26 through conquest and diplomacy. The empire fell in Summer 121."],
["First Great War","History","The Great Rebellion of Summer 121 lasted 4–6 months. Five former imperial provinces fought Valorn independently and founded their own kingdoms after victory. Five separate peace treaties ended the war."],
["Ancient Era","History","Summers 7–25. The period before the founding of the Valorn Empire; precise founding dates are not established."],
["Early Kingdom Era","History","Summers 26–75. The Valorn Empire was founded in 26; Westorium was discovered in 34."],
["High Kingdom Era","History","Summers 76–110. The Valorn Empire continued; the future five kingdoms were imperial provinces."],
["Unification Era","History","Summers 111–120. The late Valorn Empire, including the Great Flood of 119."],
["Imperial Era","History","Summer 121 onward. Begins with the Great Rebellion and the independence of the five kingdoms. The current setting is Summer 127."],
["Valorium","Geography","The larger of the two known landmasses, home to the Five Great Houses and Valorn."],
["Westorium","Geography","A western island discovered in Summer 34, approximately one-quarter the size of Valorium."],
["Rock Gulf","Geography","A gulf along the western coast of Valorium, with Westwater situated on its shore."],
["Northern Mountains","Geography","A mountain range in the northern portion of Valorium."],
["Five Great Houses","Government","Five Great Houses govern their own kingdoms, founded after independence in Summer 121. Their ancestors governed provinces of the Valorn Empire."],
["City Governors","Government","Appointed governors administer major cities and the surrounding countryside."],
["Marrenport's Canals","Geography","A major river and a network of canals allow water travel through Marrenport."],
["Temples of the Eternal Cycle","Religion","Five temples surround one major temple, representing the five publicly recognized deities. Each deity has a guard section with corresponding colors."]
);

for (const row of [["The Swamp Fang", "Creatures", "Westorium’s first established fantasy creature, shrouded in contradictory accounts. His first recorded Valorian sightings occurred during the Westward Wars; explorers gave him his name. He inhabits one enormous swamp and lives on a hidden island. A creature that evolved abnormally, he does not age to death but sufficiently severe injuries can kill him. His origin, birth, age, species, source of supernatural powers and spiritual fate are unknown. He attacks on sight, is exceptionally intelligent, remembers everything, understands human speech but cannot speak it, hunts animals that instinctively fear him, and can remain awake for weeks. He uses weapons as well as natural abilities. He takes seemingly random items; the reason behind his choices is a major unresolved mystery."], ["Swamp Fang — Reptilian form", "Creatures", "His default form stands 7–9 feet tall and moves on two or four legs. He has a crocodile-like snout, numerous sharp crocodile teeth, yellow vertically slit eyes, dark green scales with dark stripes, a light green underbelly and raised crocodilian scutes. His strong, moderately thick body has unusually long limbs, long thin clawed fingers, webbed toes and a long slender flexible tail. His posture and clothing depend on the circumstances. He breathes underwater, camouflages himself, climbs with remarkable agility and has a venomous bite. Weaknesses include extreme cold, dehydration and his vulnerable underbelly."], ["Swamp Fang — Winged form", "Creatures", "A tall humanoid with smooth pale-grey skin, a round bald head, human facial features, bright yellow eyes and rows of sharp teeth. His upper body is extremely muscular, contrasting with long thin legs, elongated feet and long thin fingers. His immense pale-grey membranous wings attach to the upper back behind his shoulders. He has a short pointed tail. He can walk, hover, fly and climb walls and ceilings. Abilities include life-energy absorption, supernatural perception and magical attacks. He can feed on blood, flesh or life energy. Weaknesses include sunlight, fire and certain metals; the metals remain unspecified."], ["Swamp Fang — Wolf-bear form", "Creatures", "An 11–12-foot form with a wolf-like head, lean muscular body, thick shaggy dark-brown fur, bright yellow eyes, natural wolf teeth, elongated wolf-like paws, bent wolf-like hind legs and a long bushy tail. His bear-like quality is his extraordinary physical strength rather than his appearance. He moves mostly on all fours but can stand upright, retaining his full intelligence. Extraordinary strength, speed, senses and rapid regeneration characterize this form, although severe injuries slow regeneration."], ["Swamp Fang — Transformation", "Creatures", "All three forms belong to the same individual. He transforms voluntarily in approximately two seconds, with mild discomfort and no established limit on transformations. The winged and wolf-bear forms are descriptive terms, not separate species; vampires and werewolves are not established Valorian classifications. His unique power system remains undecided."], ["Fishermen", "Clothing & Uniforms", "Natural-colored textiles. A loose scarf-like outer garment droops to the waist over a comfortable long-sleeved tunic. Baggy trousers are made from cloth with two leg openings and a drawstring. Shoes have three leather sole layers, one leather upper and leather strap laces. A hat is optional, made of folded leather stitched at the sides."], ["Merchants", "Clothing & Uniforms", "Fashion varies by the merchant’s home city. Common attire includes a bulbous hat with a thin covering, bright clothing combining leather with cotton or wool, baggy trousers often yellow, and comfortable fitted shoes."], ["Farmers", "Clothing & Uniforms", "Farmer clothing resembles fishermen’s practical naturally colored clothing, without the scarf-like outer garment."], ["National Army Uniform", "Clothing & Uniforms", "Fieldflower’s national colors are worn. Breastplate material and protection depend on government spending; headgear may be absent or a helmet may be worn. Leather trousers and boots are standard features."], ["Citywatch Uniform", "Clothing & Uniforms", "Leather breastplate reinforced with small iron Gilliments, leather trousers, boots and gloves. The city name is embroidered in small lettering on the wearer’s right shoulder, not across the chest."], ["Civilian Control Uniform", "Clothing & Uniforms", "Professional Civilian Control officers wear a light leather breastplate, light trousers and boots, a short sword and a tall light-blue hat. Gilliment coverage varies by area. Small embroidery on the wearer’s right shoulder reads Civilian Control."], ["Militia Civilian Control", "Clothing & Uniforms", "Part-time volunteers in Civilian Control wear light leather armor over ordinary clothes, with a shorter light-blue hat than full-time officers. Small right-shoulder embroidery reads Militia Civilian Control."], ["Gilliments", "Clothing & Uniforms", "Small, slightly raised, coin-sized rounded or oval iron studs fitted to leather armor, not broad plates. In Valorian lore a sword strike landing on a Gilliment is defended and may briefly jar or stagger the attacker."], ["Regional Army Uniforms", "Clothing & Uniforms", "Every noble family has its own uniform. Designs for the individual families remain to be established."], ["Apologies by the Five", "Language", "A traditional apology."], ["Blessed Summer", "Language", "A traditional greeting."], ["May we meet in Redmont or in the Realms", "Language", "A traditional farewell used throughout Valoria. It is not a religious saying."], ["Blue Heads", "Language", "Marrenport street slang for Civilian Control officers, referring to their light-blue hats."], ["Blue-headed", "Language", "Someone who informs on others or sides with Civilian Control. Used alone or with another insult."], ["Fatgoose", "Language", "A provisional Lower City insult for a spoiled wealthy person."], ["Frosted Duck", "Language", "Someone who acts tough but is actually a coward."], ["Black Handed", "Language", "Someone considered cool or respected; also someone who constantly gets into trouble but avoids getting caught."], ["Starving Goose", "Language", "Someone completely broke."], ["Redmonted", "Language", "Someone who thinks they are smarter or more important than everyone else."], ["A Will", "Language", "A traitor or someone who betrays a close friend. Refers to William Sterling of Stonegate."], ["Jabbered / Jabbered Duck", "Language", "Someone who never stops talking."], ["Farming Cheese", "Language", "A mocking term for a rural person unfamiliar with city life."], ["Fad", "Language", "A close, trusted friend."], ["Better than a Fatgoose giving us his gold", "Language", "An expression of excitement or approval when something is exceptionally good."], ["Twight as a goose egg", "Language", "Stupid, foolish or lacking common sense."], ["Biggest Cat in the Litter", "Language", "An exceptionally lucky person."], ["Frosted Goose", "Language", "A coward who pretends to be tough, someone who brags about things they never did, or someone with no sense of humor."], ["Forcefed Goose", "Language", "Someone who becomes wealthy and turns their back on old friends and humble beginnings."], ["Goose Giving Us His Gold", "Language", "A generous wealthy person who respects and helps the poor."], ["West Chickin", "Language", "Someone who falls in love far too easily."], ["East Duck", "Language", "Someone who ruins the fun."], ["Skinny Duck", "Language", "Someone who pretends to be wealthy while actually poor."], ["Frosted Bear", "Language", "An aggressive person always looking for a fight."], ["Frosted", "Language", "A negative slang prefix originating from House Frostwood."], ["Captured soldiers", "Law & Warfare", "Treatment depends on the capturing House, the soldier’s rank and the circumstances of surrender. Soldiers who escape continue retreating."], ["Conquered settlements", "Law & Warfare", "The existing governor remains if they swear allegiance to the conqueror. A governor who refuses is imprisoned; the conquering House decides the replacement and the fate of the local watch and Civilian Control forces. Citizens automatically take the conquering House’s citizenship and retain their possessions, property and businesses."], ["Liberation and peace treaties", "Law & Warfare", "The liberating House chooses who governs a recaptured settlement. Territorial ownership at the end of war is negotiated through a peace treaty."], ["Declarations of war", "Law & Warfare", "Only a monarch can declare war. Governors can have rivalries and skirmishes but cannot declare wars. If a skirmish escalates into a major conflict, the monarch intervenes and settles it."], ["Internal conflicts and treason", "Law & Warfare", "Armed conflict between governors in the same Great House is technically forbidden, but difficult to enforce. The monarch orders unlawfully captured territory returned. Governors who refuse are arrested for treason; the monarch decides who carries out the arrest."], ["Regional armies", "Law & Warfare", "Each Great House defines restrictions on regional armies. During national wars they generally join the National Army, subject to House-specific laws. They are generally funded by both the governor and Crown, with arrangements set by each House."], ["Recruitment and conscription", "Law & Warfare", "Each House determines its recruitment, training and conscription laws; fees in lieu of service and exemptions based on circumstances or professions may be permitted. Desertion during war is punished by imprisonment."], ["Military organization", "Law & Warfare", "Military ranks are nationally standardized with regional variations. Armor production combines government workshops, private craftsmen and personal purchases. Civilian Control jurisdiction includes cities and surrounding countryside; courts and punishments vary by House."], ["Northern Mountains", "Geography", "Two layers of mountains, both snow-covered year-round. The northernmost layer is taller and colder. Isolated mountain villages exist within the region."], ["Merchant’s Rock", "Geography", "A grassy central plateau and important trading location, accessible by several roads."], ["River of Life", "Geography", "The name applies to the entire interconnected river system. Navigable throughout, used for irrigation and transport. Wooden and stone bridges and ferries are used to cross it."], ["Great Plains", "Geography", "The vast eastern farming region is almost entirely cultivated."], ["Imperial Mountains", "Geography", "A western and southwestern mountain range rich in iron, coal, gold and silver, with caves and underground rivers. Mines may be independently, nobly or publicly owned."], ["Rock Gulf", "Geography", "Northwestern gulf with rough waters and dangerous rocks."], ["Imperial Gulf", "Geography", "A gulf on the western coast."], ["Gulf of Humanity", "Geography", "A gulf on the southeastern coast."], ["Border Mountains", "Geography", "A mountain range in the western interior."], ["Natural hazards", "Geography", "Regional floods, avalanches and coastal storms. Forest coverage remains undecided."], ["Ashford Manor", "Settlements", "A modest timber-framed manor with stone walls, two above-ground floors and a cellar. The upper level contains the Baron and Baroness’s private chambers; the ground level contains the Grand Hall, throne room, dining table and hearth; underground are the kitchen, wine cellar and servants’ quarters. Furnishings include old rugs, tapestries, carved wood, Redmont banners, family portraits and hunting trophies. Four guards are stationed inside; 4–6 servants live in the underground quarters. The Baroness manages the household, advises the Baron politically and oversees charity and community affairs."], ["Ashford Keep — settlement layout", "Settlements", "The manor stands north of the central road, the southern gatehouse at its other end. Sheep and cattle pastures lie northwest, the market and residences west and southwest, and barracks and a tavern beside the central road. The River of Life runs north to south on the east, with a bridge leading to corn and potato fields. Five watchtowers guard the outer perimeter. This is the latest hand-drawn settlement plan."], ["Westorium’s native metropolis", "Settlements", "An enormous city of approximately 200,000 inhabitants surrounding a large lake in Westorium. Its name, exact location, architecture, layout and government remain undecided."], ["Everyday life in Valoria", "Daily Life", "Housing and social structure vary by region, wealth and Great House. Food depends on settlement and occupation. People enjoy taverns, games, sports, theatre, music, festivals and public celebrations. Clothing reflects occupation, wealth and regional identity. Travel uses walking, horses, carriages and boats."]]) { const i=records.findIndex(r=>r[0]===row[0]); if(i>=0) records[i]=row; else records.push(row); }
records.push(...[["Hustiluck", "Language", "Native language of Westorium. The dictionary contains 23 root words and seven compounds or expressions."], ["Native lakeside metropolis", "Settlements", "A native city of about 200,000 inhabitants surrounding a large lake. Its name remains undecided."], ["Roko", "Daily Life", "Places of learning. Government workers receive free training in their profession. Other access rules are undecided."], ["Vel’tistium", "Daily Life", "Floating market at the center of the lake, with docks on its eastern side and floating farms nearby."], ["Kt’chazeth", "Daily Life", "Fish Bridge, the southern crossing connecting the floating market to the southern shore."], ["Velarki", "Daily Life", "Western crossing. The full Hustiluck meaning does not translate neatly into English."], ["Kt’leznith", "Daily Life", "Fishing docks on the southwestern shore."], ["Tun’Treck", "Daily Life", "A single southeastern longhouse housing 500 people."], ["Lo’Le", "Daily Life", "A hunting lodge and Roko near the southeastern road junction. Hunters gather and learn practical hunting skills there."], ["Twatch’roko", "Daily Life", "An educational site devoted to the Swamp Fang: its reported sightings, forms, abilities, survival, cultural significance and unresolved mysteries. Scholars, elders, hunters, religious figures and researchers teach there. Native beliefs about the creature vary."], ["Lakeside farmland", "Daily Life", "Trocarato (tomatoes) and Prochanppien (potatoes) grow along the southeastern shore."]]);
const input=document.getElementById('search-entries');
const category=document.getElementById('category');
const results=document.getElementById('entries');

let visibleLimit=12;
function filterEntries(reset=true){
if(reset)visibleLimit=12;
const q=input.value.trim().toLowerCase();
const matches=records.filter(r=>
(!category.value||r[1]===category.value)&&
r.join(' ').toLowerCase().includes(q)
);
results.replaceChildren();
matches.slice(0,visibleLimit).forEach(r=>{
const article=document.createElement('article');
article.className='tile';
const type=document.createElement('p');
type.className='eyebrow';
type.textContent=r[1];
const name=document.createElement('h3');
name.textContent=r[0];
const description=document.createElement('p');
description.textContent=r[2];description.className="entry-description";
const profile=document.createElement('button');profile.type='button';profile.className='v7-button profile-open';profile.textContent='Read profile';profile.addEventListener('click',()=>openProfile(r[0]));
article.append(type,name,description,profile);
results.append(article);
});
document.getElementById('entry-count').textContent=
matches.length+(matches.length===1?' entry':' entries');
document.getElementById('no-results').hidden=matches.length!==0;
document.getElementById('more-entries').hidden=visibleLimit>=matches.length;
document.querySelectorAll('#category-buttons button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category.value)));
}
if(category){
for(const opt of category.options){const b=document.createElement('button');b.type='button';b.dataset.category=opt.value;b.textContent=opt.textContent;b.addEventListener('click',()=>{category.value=opt.value;filterEntries()});document.getElementById('category-buttons').append(b)}
input.addEventListener('input',()=>filterEntries());
category.addEventListener('change',()=>filterEntries());
document.getElementById('reset-search').addEventListener('click',()=>{input.value='';category.value='';filterEntries()});
document.getElementById('more-entries').addEventListener('click',()=>{visibleLimit+=12;filterEntries(false)});
const query=new URLSearchParams(location.search).get('q');if(query)input.value=query;
filterEntries();
}
const eraRanges=[[0,6],[7,25],[26,75],[76,110],[111,120],[121,127]];
const events={0:"The beginning of the calendar; its origin has not yet been published.",26:"The Valorn Empire is founded through conquest and diplomacy.",34:"Westorium is discovered. Discovery is founded and conflict emerges between the early settlements.",39:"Lumberjack's Square is founded.",43:"Conflict changes the political balance of Westorium.",49:"A dated generation on the Redmont family chart.",61:"A dated generation on the Redmont family chart.",72:"A dated generation on the Redmont family chart.",93:"Redmont rule is noted on the family chart; kingdom independence comes in 121.",109:"A dated generation on the Redmont family chart.",119:"The Great Flood devastates three imperial provinces.",120:"The last major floodwaters recede.",121:"The Great Rebellion ends the Valorn Empire and establishes five independent kingdoms.",127:"The present day of the main setting."};
const summerRange=document.getElementById('summer-range');
function showSummer(){
const year=Number(summerRange.value);
const i=eraRanges.findIndex(([a,b])=>year>=a&&year<=b);
const eraNodes=[...document.querySelectorAll('.eras article')];
document.getElementById('summer-value').textContent=year;
document.getElementById('era-name').textContent=eraNodes[i].querySelector('h4').textContent;
document.getElementById('era-description').textContent=eraNodes[i].querySelector('p').textContent;
document.getElementById('summer-event').textContent=events[year]||'No public event is recorded for this Summer yet.';
eraNodes.forEach((e,j)=>e.classList.toggle('selected-era',i===j));
}
if(summerRange){summerRange.addEventListener('input',showSummer);
document.querySelectorAll('[data-summer]').forEach(b=>b.addEventListener('click',()=>{summerRange.value=b.dataset.summer;showSummer()}));
showSummer();
}

/* Website V7 interactive atlas, encyclopedia, previews and community */
const profileExtras={
 "Redmont":["Capital: Highwatch. Rival: Fieldflower. Ashford Keep and its three villages lie within Redmont.",["Highwatch","Fieldflower","Ashford Keep","Five Great Houses"]],
 "Fieldflower":["Capital: Rosecourt. Rival: Redmont. Agriculture and maritime trade are key to the kingdom.",["Rosecourt","Marrenport","Redmont"]],
 "Westbrook":["Capital: Westwater. Rival: Eastenburg. Its economy is connected to the Rock Gulf.",["Westwater","Rock Gulf","Eastenburg"]],
 "Eastenburg":["Capital: Alderburg. Rival: Westbrook. Greenefield is an agricultural settlement.",["Alderburg","Greenefield","Westbrook"]],
 "Frostwood":["Capital: Silverpine. Rival: Valorn. Its northern forests and mountains shape its identity.",["Silverpine","Northern Mountains","Valorn"]],
 "Valorn":["Valorn is the surviving kingdom of the former Valorn Empire after the Great Rebellion of 121. Its rivalry with Frostwood is competitive.",["Frostwood","Five Great Houses"]],
 "Marrenport":["A major river and canals connect the port and city. Its population is roughly 40,000.",["Marrenport's Canals","City Governors","Fieldflower"]],
 "Ashford Keep":["Ashford lies inland from the western coast of Redmont, southwest of Corntown. Baron Ashford protects Oakmere to the north, Millbrook to the southwest and Stonefield to the southeast.",["Baron Ashford","Oakmere","Millbrook","Stonefield","Redmont","Corntown"]],
 "Discovery":["A coastal settlement established by western explorers. Captain Al Rivers leads Discovery; fishing and maritime trade are important.",["Al Rivers","Westorium","Rob's Crossroads"]],
 "Rob's Crossroads":["An inland agricultural settlement at a strategic crossroads.",["Rob Lockwood","Discovery","Westorium"]],
 "Stonegate":["A fortified settlement beside a mountain pass, with a population connected to iron mining.",["William Sterling","Westorium"]],
 "Lumberjack's Square":["Timber production is the defining industry. The settlement was founded in Summer 39.",["Westorium","Early Kingdom Era"]],
 "Al Rivers":["Known in Western Expedition as Captain Al. His story is connected to the settling of Discovery.",["Discovery","Westorium"]],
 "Rob Lockwood":["Leader of the inland settlement of Rob's Crossroads.",["Rob's Crossroads","Westorium"]],
 "William Sterling":["Governor of Stonegate, a settlement near an iron mine and mountain pass.",["Stonegate","Westorium"]],
 "The Eternal Cycle":["Five publicly recognized deities mark the stages of life; their distinct colors appear in the temple guard sections.",["Birth","Growth","Love","Struggle","Death","Temples of the Eternal Cycle"]],
 "Valorium":["The larger known landmass contains the Five Great Houses and independent Valorn.",["Redmont","Fieldflower","Westbrook","Eastenburg","Frostwood","Valorn","Rock Gulf"]],
 "Westorium":["Discovered in Summer 34. The island is about one-quarter the size of Valorium; the coast and inland settlements are important to its early history.",["Discovery","Rob's Crossroads","Stonegate","Lumberjack's Square"]],
 "Baron Ashford":["The impoverished noble in Ashford Keep's adventure seeks help defending his three villages.",["Ashford Keep","Oakmere","Millbrook","Stonefield"]],
 "Five Great Houses":["The established rivalries do not prohibit cooperation or trade.",["Redmont","Fieldflower","Westbrook","Eastenburg","Frostwood","Valorn"]]
};
const swampIllustrations={"Swamp Fang — Reptilian form": "assets/images/swamp-fang-reptilian.webp", "Swamp Fang — Winged form": "assets/images/swamp-fang-winged.webp", "Swamp Fang — Wolf-bear form": "assets/images/swamp-fang-wolf-bear.webp"};
document.querySelectorAll('.swamp-study').forEach(b=>{b.querySelector('img').src=swampIllustrations[b.dataset.guideProfile];});
const swampFigure=document.getElementById('swamp-profile-figure'),swampImage=document.getElementById('swamp-profile-image'),swampZoom=document.getElementById('swamp-zoom'),swampZoomImage=document.getElementById('swamp-zoom-img');
function showSwampZoom(){if(swampFigure.hidden)return;swampZoomImage.src=swampImage.src;swampZoomImage.alt=swampImage.alt;swampZoom.showModal();}
swampImage.onclick=showSwampZoom;document.getElementById('swamp-enlarge').onclick=showSwampZoom;
document.getElementById('swamp-zoom-close').onclick=()=>swampZoom.close();
function openProfile(title){
 const r=records.find(r=>r[0]===title);if(!r)return;
 const d=document.getElementById('profile-dialog'), extra=profileExtras[title];
 document.getElementById('profile-title').textContent=r[0];document.getElementById('profile-category').textContent=r[1];document.getElementById('profile-description').textContent=r[2];
 document.getElementById('profile-extra').textContent=extra?.[0]||'';
 const illustration=swampIllustrations[title];swampFigure.hidden=!illustration;
 if(illustration){swampImage.src=illustration;swampImage.alt=title+' — anatomical and movement studies';}else{swampImage.removeAttribute('src');swampImage.alt='';}
 document.getElementById('ashford-profile-links').hidden=title!=='Ashford Keep';
 const list=document.getElementById('profile-related');list.replaceChildren();
 const links=extra?.[1]||records.filter(x=>x[1]===r[1]&&x[0]!==title).slice(0,4).map(x=>x[0]);
 for(const name of links){const b=document.createElement('button');b.type='button';b.className='v7-button';b.textContent=name;b.addEventListener('click',()=>openProfile(name));list.append(b);}
 if(!d.open)d.showModal();
}
document.getElementById('profile-close').onclick=()=>document.getElementById('profile-dialog').close();
const atlasRegions={
 Valorium:["Valorium","Redmont","Fieldflower","Westbrook","Eastenburg","Frostwood","Valorn","Marrenport","Highwatch","Rosecourt","Westwater","Alderburg","Greenefield","Silverpine","Ashford Keep","Oakmere","Millbrook","Stonefield","Corntown","Fort Gardener","The Fifth City","Rock Gulf","Northern Mountains"],
 Westorium:["Westorium","Discovery","Rob's Crossroads","Stonegate","Lumberjack's Square","Al Rivers","Rob Lockwood","William Sterling"]
};
function showLand(name){
 if(!document.getElementById('atlas-list')){location.href='atlas.html#'+(name==='Westorium'?'westorium-political':'political-atlas');return;}
 document.querySelectorAll('[data-land]').forEach(el=>{const selected=el.dataset.land===name;el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',String(selected));});
 document.querySelectorAll('[data-region]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.region===name)));
 document.getElementById('redmont-map').hidden=name!=='Valorium';
 document.getElementById('political-atlas').hidden=name!=='Valorium';
 document.getElementById('westorium-political').hidden=name!=='Westorium';
 document.getElementById('atlas-heading').textContent=name;const list=document.getElementById('atlas-list');list.replaceChildren();
 for(const title of atlasRegions[name]){let btn=document.createElement('button');btn.type='button';btn.className='v7-button';btn.textContent=title;btn.onclick=()=>openProfile(title);list.append(btn);}
}
if(document.getElementById('atlas-list')){
document.querySelectorAll('[data-land]').forEach(el=>{el.addEventListener('click',()=>showLand(el.dataset.land));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showLand(el.dataset.land);}});});
document.querySelectorAll('[data-region]').forEach(el=>el.onclick=()=>showLand(el.dataset.region));showLand(location.hash==='#westorium-political'?'Westorium':'Valorium');
document.getElementById('open-westorium-map')?.addEventListener('click',()=>showLand('Westorium'));
window.addEventListener('hashchange',()=>{if(location.hash==='#westorium-political')showLand('Westorium');});
}

if(document.getElementById('ashford-game-map'))document.getElementById('ashford-game-map').onclick=()=>{location.href='atlas.html#redmont-map';};
for(const [id,name] of [['ashford-map-pin','Ashford Keep'],['corntown-map-pin','Corntown'],['ashford-map-profile','Ashford Keep']]){
 const b=document.getElementById(id);if(b)b.onclick=()=>openProfile(name);
}
document.getElementById('ashford-profile-map').onclick=()=>{document.getElementById('profile-dialog').close();if(!document.getElementById('atlas-list')){location.href='atlas.html#redmont-map';return;}showLand('Valorium');location.hash='redmont-map';};

