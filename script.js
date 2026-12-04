const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=JSON.parse(localStorage.getItem('tlf')||'{}');D.w??=[];D.j??={};D.k??='';
const save=()=>localStorage.setItem('tlf',JSON.stringify(D));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- DATA ---------- */
const MOODS={M:['Mind-bending',"I want a movie that makes me question everything.",265],E:['Emotionally devastating',"I want a story that stays with me for days.",345],D:['Dark & disturbing',"Give me something unsettling and intense.",8],T:['Unforgettable twist',"I want an ending I won't see coming.",38],I:['Intellectually challenging',"I want something that makes me think.",200],S:['Slow-burn masterpiece',"I want atmosphere, tension, and incredible storytelling.",28],C:['Morally complex',"I want characters and decisions that aren't simply good or evil.",160],A:['Pure adrenaline',"I want tension that never lets me relax.",18]};
// title|year|min|genres|moods|complexity|pace(1 fast-4 slow)|ambiguity|intensity|rating|gem
const F=`Inception|2010|148|Sci-Fi/Thriller|MTA|3|2|2|2|8.4|0
Mulholland Drive|2001|147|Mystery/Drama|MDS|4|3|4|2|7.9|1
Memento|2000|113|Mystery/Thriller|MTI|3|2|2|2|8.2|0
Prisoners|2013|153|Crime/Thriller|DCS|2|3|2|3|8.1|0
Parasite|2019|132|Thriller/Drama|TCD|2|2|2|2|8.5|0
Oldboy|2003|120|Thriller/Mystery|DTC|2|2|2|3|8.3|1
Se7en|1995|127|Crime/Thriller|DT|2|2|1|3|8.4|0
Arrival|2016|116|Sci-Fi/Drama|EIMS|3|3|2|2|7.6|0
Blade Runner 2049|2017|164|Sci-Fi/Drama|SIM|3|4|3|2|7.6|0
Requiem for a Dream|2000|102|Drama|ED|1|2|1|3|8.3|0
Grave of the Fireflies|1988|89|Animation/War|E|1|3|1|3|8.5|1
The Prestige|2006|130|Mystery/Thriller|TCM|3|2|2|2|8.2|0
Shutter Island|2010|138|Mystery/Thriller|TDM|3|2|3|2|8.2|0
Zodiac|2007|157|Crime/Mystery|SDC|2|3|4|2|7.7|0
No Country for Old Men|2007|122|Crime/Thriller|DSC|2|3|3|3|8.2|0
There Will Be Blood|2007|158|Drama|SCD|2|4|3|2|8.2|0
Mad Max: Fury Road|2015|120|Action/Adventure|A|1|1|1|2|7.6|0
Whiplash|2014|107|Drama/Music|ACE|1|1|2|3|8.4|0
Uncut Gems|2019|135|Crime/Thriller|AC|1|1|2|3|7.4|1
Eternal Sunshine of the Spotless Mind|2004|108|Romance/Sci-Fi|EMI|3|2|2|2|8.3|0
Synecdoche, New York|2008|124|Drama/Fantasy|MEI|4|3|4|3|7.5|1
Stalker|1979|162|Sci-Fi/Drama|SIM|4|4|4|2|8.1|1
Solaris|1972|167|Sci-Fi/Drama|SIM|4|4|4|2|8.0|1
Come and See|1985|142|War/Drama|ED|1|3|2|3|8.0|1
Fight Club|1999|139|Drama/Thriller|TMD|3|2|2|3|8.4|0
The Sixth Sense|1999|107|Mystery/Drama|TE|1|3|1|2|7.9|0
Gone Girl|2014|149|Mystery/Thriller|TCD|2|2|2|2|8.1|0
Primer|2004|77|Sci-Fi/Thriller|MI|4|2|4|1|6.8|1
The Lobster|2015|119|Drama/Romance|DCI|3|3|3|2|7.0|1
Moonlight|2016|111|Drama/Romance|ES|2|3|3|2|7.4|0
Burning|2018|148|Mystery/Drama|SMCT|3|4|4|2|7.5|1
Memories of Murder|2003|132|Crime/Mystery|DSC|2|3|4|2|8.1|1
A Separation|2011|123|Drama|CIE|2|3|3|2|8.3|1
Sicario|2015|121|Crime/Thriller|ADC|2|2|2|3|7.6|0
Nightcrawler|2014|117|Crime/Thriller|DCA|2|2|2|2|7.8|0
Hereditary|2018|127|Horror/Mystery|DS|2|3|2|3|7.3|0
Annihilation|2018|115|Sci-Fi/Horror|MDI|3|3|4|2|6.8|1
The Handmaiden|2016|145|Romance/Thriller|TC|2|3|2|2|8.1|1
Heat|1995|170|Crime/Action|AC|1|2|2|2|8.3|0
Interstellar|2014|169|Sci-Fi/Drama|EMI|3|3|2|2|8.4|0
Pan's Labyrinth|2006|118|Fantasy/War|DEC|2|3|3|3|8.2|0
Rashomon|1950|88|Crime/Drama|CIM|3|3|4|2|8.2|1
Taxi Driver|1976|114|Crime/Drama|DCS|2|3|3|3|8.2|0
Perfect Blue|1997|81|Animation/Horror|MDT|3|2|3|3|8.0|1
Caché|2005|117|Mystery/Thriller|SMC|3|4|4|2|7.3|1
The Departed|2006|151|Crime/Thriller|TCA|2|2|1|3|8.2|0
Blade Runner|1982|117|Sci-Fi/Thriller|SIM|3|4|3|2|7.9|0
2001: A Space Odyssey|1968|149|Sci-Fi|MIS|4|4|4|1|8.1|0
The Truman Show|1998|103|Drama/Comedy|MIE|2|3|2|1|8.1|0
Black Swan|2010|108|Drama/Horror|DTM|2|2|3|3|7.9|0
Donnie Darko|2001|113|Sci-Fi/Mystery|MTI|4|3|4|2|8.0|1
The Machinist|2004|101|Thriller/Drama|DTM|2|3|2|3|7.6|1
Enemy|2013|91|Mystery/Thriller|MDT|4|3|4|2|6.9|1
Under the Skin|2013|108|Sci-Fi/Horror|MDS|4|4|4|2|6.3|1
Manchester by the Sea|2016|137|Drama|ES|1|3|1|3|7.6|0
Schindler's List|1993|195|Drama/War|ECS|1|3|1|3|8.6|0
Blue Valentine|2010|112|Drama/Romance|E|1|3|2|3|7.3|1
Amour|2012|127|Drama/Romance|ES|1|4|1|3|7.7|1
Incendies|2010|131|Drama/Mystery|ETC|2|3|2|3|8.0|1
Mystic River|2003|138|Crime/Drama|DCE|2|3|2|3|7.8|0
The Silence of the Lambs|1991|118|Crime/Thriller|DC|2|2|1|3|8.3|0
Gone Baby Gone|2007|114|Crime/Drama|CDE|2|2|2|3|7.6|1
The Wailing|2016|156|Horror/Mystery|DMS|3|3|4|3|7.4|1
I Saw the Devil|2010|144|Crime/Thriller|DCA|1|2|2|3|7.7|1
Mother|2009|129|Mystery/Drama|TCD|2|3|3|2|7.7|1
Decision to Leave|2022|138|Mystery/Romance|SCT|3|3|3|2|7.3|1
Drive|2011|100|Crime/Drama|SAD|1|3|3|3|7.6|0
Collateral|2004|120|Crime/Thriller|AC|1|2|2|2|7.5|0
Ex Machina|2014|108|Sci-Fi/Thriller|MIT|3|3|3|2|7.6|0
Her|2013|126|Sci-Fi/Romance|EIM|2|3|3|2|7.8|0
Dune|2021|155|Sci-Fi/Adventure|SA|2|3|2|2|7.8|0
Oppenheimer|2023|180|Drama/History|CIS|3|3|2|2|8.1|0
Joker|2019|122|Crime/Drama|DCE|2|3|3|3|8.1|0
The Platform|2019|94|Sci-Fi/Horror|DIM|2|2|3|3|7.0|1
Coherence|2013|89|Sci-Fi/Thriller|MTI|4|2|4|1|7.2|1
Anatomy of a Fall|2023|152|Drama/Mystery|CIT|3|3|4|2|7.6|1
Lost in Translation|2003|102|Drama/Romance|ES|1|4|3|1|7.7|0
Hunger|2008|96|Drama/History|DES|2|4|3|3|7.6|1
Ikiru|1952|143|Drama|EIS|2|4|1|2|8.3|1
City of God|2002|130|Crime/Drama|DAC|2|1|2|3|8.4|0
Amores perros|2000|154|Drama/Thriller|DEC|2|2|2|3|7.6|1
Paths of Glory|1957|88|War/Drama|CE|1|3|1|2|8.3|1
Dogville|2003|178|Drama/Mystery|CDI|3|4|2|3|8.0|1
Jacob's Ladder|1990|113|Horror/Thriller|DMT|3|3|3|3|7.4|1
Chinatown|1974|130|Crime/Mystery|CDS|2|3|2|2|8.1|0
The Godfather|1972|175|Crime/Drama|CSD|2|3|2|2|8.7|0
The Godfather Part II|1974|202|Crime/Drama|CSE|2|4|2|2|8.6|0
Apocalypse Now|1979|147|War/Drama|DMC|3|3|3|3|8.3|0
Vertigo|1958|128|Mystery/Romance|SMT|3|3|3|2|8.0|0
Psycho|1960|109|Horror/Thriller|DT|1|2|1|2|8.4|0
Rear Window|1954|112|Mystery/Thriller|ST|1|3|1|1|8.5|0
M|1931|99|Crime/Thriller|DC|2|3|2|2|8.3|1
Persona|1966|85|Drama|MIS|4|3|4|2|8.0|1
The Seventh Seal|1957|96|Drama/Fantasy|IES|3|3|3|2|8.1|1
Eyes Wide Shut|1999|159|Drama/Mystery|DSM|3|4|3|2|7.5|1
The Shining|1980|146|Horror/Mystery|DSM|3|4|4|3|8.2|0
A Clockwork Orange|1971|136|Sci-Fi/Crime|DCI|3|3|3|3|8.3|0
Eraserhead|1977|89|Horror/Fantasy|DMS|4|4|4|3|7.3|1
Lost Highway|1997|134|Mystery/Thriller|MDT|4|3|4|3|7.6|1
Blue Velvet|1986|120|Mystery/Thriller|DM|3|3|3|3|7.6|1
The Conversation|1974|113|Mystery/Thriller|SCM|2|4|3|1|7.8|1
Rosemary's Baby|1968|137|Horror/Mystery|DS|2|3|2|2|8.0|0
The Thing|1982|109|Horror/Sci-Fi|DA|2|2|3|3|8.2|0
Alien|1979|117|Sci-Fi/Horror|DS|1|3|1|3|8.2|0
Children of Men|2006|109|Sci-Fi/Drama|EAS|2|2|3|3|7.9|0
Minority Report|2002|145|Sci-Fi/Thriller|MTA|2|2|2|2|7.6|0
Looper|2012|119|Sci-Fi/Action|MTA|3|2|2|2|7.4|0
The Matrix|1999|136|Sci-Fi/Action|MAI|2|1|1|2|8.2|0
Tenet|2020|150|Sci-Fi/Action|MA|4|1|3|2|7.2|0
Dark City|1998|100|Sci-Fi/Mystery|MT|2|2|2|2|7.6|1
Source Code|2011|93|Sci-Fi/Thriller|MTA|2|1|1|2|7.4|0
Predestination|2014|97|Sci-Fi/Thriller|MTI|4|2|2|2|7.4|1
Moon|2009|97|Sci-Fi/Drama|MIE|2|3|2|2|7.6|1
Gattaca|1997|106|Sci-Fi/Drama|EIC|2|3|2|1|7.7|0
Melancholia|2011|135|Drama/Sci-Fi|EDS|2|4|2|3|7.1|1
Never Let Me Go|2010|103|Drama/Sci-Fi|ES|1|3|2|2|7.1|1
Atonement|2007|123|Drama/Romance|ET|2|3|1|3|7.8|0
A Prophet|2009|155|Crime/Drama|DCS|2|3|2|3|7.8|1
Biutiful|2010|148|Drama|ED|1|3|2|3|7.4|1
21 Grams|2003|124|Drama/Crime|ECD|3|3|2|3|7.6|1
Babel|2006|143|Drama|EC|3|3|2|2|7.3|1
Magnolia|1999|188|Drama|EC|2|3|2|2|7.9|1
Pulp Fiction|1994|154|Crime/Thriller|CA|2|2|2|3|8.5|0
Reservoir Dogs|1992|99|Crime/Thriller|DC|2|2|2|3|8.3|0
Inglourious Basterds|2009|153|War/Drama|CA|2|2|1|3|8.2|0
Goodfellas|1990|145|Crime/Drama|CD|1|1|1|3|8.5|0
Raging Bull|1980|129|Drama/Crime|DEC|1|3|1|3|8.1|0
Once Upon a Time in America|1984|229|Crime/Drama|CES|2|4|3|3|8.3|1
Once Upon a Time in the West|1968|165|Western|SC|1|4|1|2|8.3|0
The Good, the Bad and the Ugly|1966|161|Western|AC|1|2|1|2|8.5|0
Unforgiven|1992|130|Western/Drama|CDS|2|3|2|3|8.2|0
The Assassination of Jesse James by the Coward Robert Ford|2007|160|Western/Drama|SCD|2|4|2|2|7.5|1
Wind River|2017|107|Crime/Thriller|DES|1|3|1|3|7.6|1
Hell or High Water|2016|102|Crime/Thriller|CD|1|2|1|2|7.6|1
Blue Ruin|2013|92|Thriller/Crime|DCA|1|2|2|3|7.0|1
Green Room|2015|95|Thriller/Horror|AD|1|1|1|3|6.9|1
Audition|1999|115|Horror/Thriller|DT|1|3|2|3|7.1|1
Let the Right One In|2008|114|Horror/Drama|DES|1|3|2|2|7.8|1
It Follows|2014|100|Horror|DS|2|3|3|2|6.8|1
The Witch|2015|92|Horror/Mystery|DS|2|4|3|3|6.9|1
The Babadook|2014|94|Horror|DE|2|3|3|2|6.8|1
Midsommar|2019|148|Horror/Drama|DS|2|4|3|3|7.1|0
Get Out|2017|104|Horror/Mystery|TDC|2|2|1|2|7.6|0
Spirited Away|2001|125|Animation/Fantasy|EM|2|3|3|1|8.5|0
Princess Mononoke|1997|134|Animation/Fantasy|CE|2|3|2|2|8.3|0
Akira|1988|124|Animation/Sci-Fi|MAD|3|1|3|3|8.0|0
Ghost in the Shell|1995|83|Animation/Sci-Fi|MI|4|3|3|2|7.9|1
Paprika|2006|90|Animation/Sci-Fi|MT|3|2|3|2|7.7|1
Waltz with Bashir|2008|90|Animation/War|ED|2|3|2|3|8.0|1
Tokyo Story|1953|136|Drama|ES|1|4|1|2|8.1|1
The Pianist|2002|150|Drama/War|ES|1|3|1|3|8.5|0
Das Boot|1981|149|War/Drama|AS|1|3|1|3|8.2|1
The Lives of Others|2006|137|Drama/Thriller|CES|2|4|1|2|8.4|1
Cold War|2018|89|Drama/Romance|ES|1|3|2|2|7.5|1
Phantom Thread|2017|130|Drama/Romance|SC|2|4|3|1|7.4|1
Marriage Story|2019|137|Drama|EC|1|3|2|2|7.9|0
Aftersun|2022|102|Drama|ES|2|4|4|2|7.7|1
Past Lives|2023|106|Drama/Romance|ES|1|4|3|1|7.8|0
The Zone of Interest|2023|105|Drama/War|DCS|3|4|3|3|7.3|1
Cure|1997|111|Horror/Thriller|DMS|3|3|4|3|7.4|1
Shoplifters|2018|121|Drama|ECS|1|4|2|2|7.9|1
The Killing of a Sacred Deer|2017|121|Drama/Horror|DC|3|3|3|3|7.0|1
Nocturnal Animals|2016|116|Drama/Thriller|ED|2|3|3|3|7.4|1
Locke|2013|85|Drama/Thriller|SC|1|3|2|1|7.1|1
Buried|2010|95|Thriller/Mystery|DA|1|2|3|2|6.9|1
Snowpiercer|2013|126|Sci-Fi/Action|AC|2|1|2|3|7.1|0`.split('\n').map((r,i)=>{const[t,y,rt,g,m,cx,pc,am,it,r8,gem]=r.split('|');return{id:i,t,y:+y,rt:+rt,g,m:m.split(''),cx:+cx,pc:+pc,am:+am,it:+it,r:+r8,gem:+gem}});

Object.assign(MOODS,{R:['Heartbreakingly romantic','Love stories that hurt in the best way.',335],K:['Crime & betrayal','Loyalty, greed and the lies holding it together.',48],P:['Epic & awe-inspiring','Huge canvases that make you feel small.',215],Z:['Beautifully strange','Dream logic, surreal worlds, no rules.',290],F:['Sci-fi wonder','Big ideas about technology, time and what we are.',190],X:['Sleepless horror',"The kind you check the locks after.",352],N:['Animation, grown-up','Animated worlds with real emotional weight.',150],W:['War & humanity','What conflict does to ordinary people.',100]});
F.forEach(f=>{const g=f.g,a=[];
  if(/Romance/.test(g))a.push('R');if(/Crime/.test(g))a.push('K');if(f.rt>=140&&/Sci-Fi|Adventure|War|Western|History/.test(g))a.push('P');
  if((f.m.includes('M')&&f.am>=3)||/Fantasy/.test(g))a.push('Z');if(/Sci-Fi/.test(g))a.push('F');if(/Horror/.test(g))a.push('X');
  if(/Animation/.test(g))a.push('N');if(/War/.test(g))a.push('W');f.m=[...new Set([...f.m,...a])]});
/* ---------- QUESTIONS ---------- */
const Q=[
['How complex do you want the story to be?','cx',[['Easy to follow',1],['Somewhat layered',2],['Complex and thought-provoking',3],['Make me work for it',4]]],
['What kind of pacing do you prefer?','pc',[['Fast and intense',1],['Balanced',2],['Slow and atmospheric',3],["I don't mind as long as it's worth it",0]]],
['How do you feel about ambiguous endings?','am',[['I need clear answers',1],['A little ambiguity is fine',2],['I love open endings',3],['Leave me questioning everything',4]]],
['How old can the movie be?','yr',[['Any year',0],['2000 and newer',2000],['1990 and newer',1990],['Classic cinema is welcome',0]]],
['How much emotional intensity can you handle?','it',[['Moderate',1],['High',2],['Extremely intense',3]]]];
const S={moods:new Set(),a:{},avoid:new Set(),minr:0,maxrt:0,step:0,seen:new Set(),last:null};

/* ---------- SCORING (transparent: 100 pts) ---------- */
function score(f,p){
  const sel=[...S.moods],hit=sel.filter(m=>f.m.includes(m));
  const b={mood:sel.length?hit.length/sel.length*50:25,
    complexity:p.cx?(1-Math.abs(f.cx-p.cx)/3)*15:11,
    pacing:p.pc?(1-Math.abs(f.pc-p.pc)/3)*10:7,
    ending:p.am?(1-Math.abs(f.am-p.am)/3)*10:7,
    intensity:!p.it?7:f.it<=p.it?10:p.it===2?4:0,
    quality:Math.max(0,Math.min(5,(f.r-6.5)/2*5))};
  return{f,b,hit,tot:Math.round(Object.values(b).reduce((x,y)=>x+y,0))}
}
function allowed(f){const p=S.a,v=S.avoid;
  if(p.yr&&f.y<p.yr)return 0;if(f.r<S.minr)return 0;if(S.maxrt&&f.rt>S.maxrt)return 0;
  if(v.has('horror')&&f.g.includes('Horror'))return 0;if(v.has('romance')&&f.g.includes('Romance'))return 0;
  if(v.has('long')&&f.rt>150)return 0;if(v.has('graphic')&&f.it===3)return 0;
  if(S.moods.size&&!f.m.some(m=>S.moods.has(m)))return 0;return 1}
function rank(gem){return F.filter(f=>allowed(f)&&(!gem||f.gem)).map(f=>score(f,S.a)).sort((x,y)=>y.tot-x.tot||y.f.r-x.f.r)}
function why(s){const f=s.f,p=S.a,o=[];if(S.ai?.[f.id])return S.ai[f.id];
  if(s.hit.length)o.push(`It delivers the ${s.hit.map(m=>MOODS[m][0].toLowerCase()).join(' and ')} experience you picked`);
  if(p.cx&&Math.abs(f.cx-p.cx)===0)o.push('its storytelling sits exactly at the complexity you asked for');
  if(p.pc&&f.pc===p.pc)o.push(['','moves with real urgency','keeps a steady, balanced rhythm','takes its time and builds atmosphere'][p.pc]);
  if(p.am&&Math.abs(f.am-p.am)<=0)o.push(['','leaves you with clear answers','allows a little room for interpretation','leaves doors open','refuses to settle everything'][p.am]);
  if(!o.length)o.push('A strong all-round fit for your preferences');
  return o.join(', ').replace(/^./,c=>c.toUpperCase())+'.'+(f.src?` Suggested by TMDB as similar to ${f.src}.`:'')}

/* ---------- TMDB (optional, posters + overview) ---------- */
const cache={};
const WC=JSON.parse(localStorage.getItem('tlfc2')||'{}'),nm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
async function wiki(f){const k=f.t+'|'+f.y;if(WC[k]!==undefined)return WC[k];let err=0,out=null;
  for(const q of [`${f.t} (${f.y} film)`,`${f.t} (film)`,f.t]){
    try{const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(q.replace(/ /g,'_')));if(!r.ok)continue;const j=await r.json();
      if(j.type!=='standard'||!j.thumbnail||!/film|movie/i.test((j.description||'')+(j.extract||'').slice(0,250)))continue;
      const big=(j.originalimage?.width||0)>=500;out={u:big?j.thumbnail.source.replace(/\/\d+px-/,'/500px-'):j.thumbnail.source,o:j.extract};break}catch(e){err=1}}
  if(!out)try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=4&gsrsearch='+encodeURIComponent(`${f.t} ${f.y} film`)+'&prop=pageimages|extracts&piprop=thumbnail&pithumbsize=500&exintro=1&explaintext=1&exsentences=3');
    const pg=Object.values((await r.json()).query?.pages||{}).sort((a,b)=>a.index-b.index).find(p=>p.thumbnail&&nm(p.title).includes(nm(f.t).slice(0,10))&&/film|movie/i.test(p.extract||''));
    if(pg)out={u:pg.thumbnail.source,o:pg.extract}}catch(e){err=1}
  if(out||!err){WC[k]=out;try{localStorage.setItem('tlfc2',JSON.stringify(WC))}catch(e){}}return out}
async function enrich(f){
  if(cache[f.id]!==undefined)return cache[f.id];let d=null;
  if(D.k)try{const r=await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${encodeURIComponent(D.k)}&query=${encodeURIComponent(f.t)}&year=${f.y}`);if(!r.ok)throw 0;
    const j=(await r.json()).results?.[0];if(j)d={t:j.id,u:j.poster_path&&'https://image.tmdb.org/t/p/w500'+j.poster_path,bu:j.backdrop_path&&'https://image.tmdb.org/t/p/w1280'+j.backdrop_path,o:j.overview}}catch(e){}
  if(!d?.u){const w=await wiki(f);if(w)d={...d,u:w.u,o:d?.o||w.o}}
  return cache[f.id]=d}
function hydrate(root=document){
  root.querySelectorAll('.poster[data-id],.bd[data-id]').forEach(el=>{const f=F[el.dataset.id];enrich(f).then(d=>{if(!d)return;
    const u=el.classList.contains('bd')?(d.bu||d.u):d.u;if(u){const im=new Image();im.onload=()=>{el.style.backgroundImage=`url("${u}")`;el.classList.add('img')};im.src=u}
    const sy=root.querySelector(`.syn[data-id="${f.id}"]`);if(sy&&d.o)sy.textContent=d.o})})}

/* ---------- HELPERS ---------- */
const dur=f=>f.rt?`${Math.floor(f.rt/60)}h ${f.rt%60}m`:'Live pick';
const hue=f=>[28,35,18,200,160,340,45,260][f.id%8];
const poster=f=>`<div class="poster" data-id="${f.id}" style="--h:${hue(f)}" data-open="${f.id}"><span>${esc(f.t)}</span><i>${f.y}</i></div>`;
function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
function toggleW(id){const i=D.w.indexOf(id);
  if(i>-1){if(!confirm(`Remove "${F[id].t}" from your watchlist?`))return;D.w.splice(i,1);toast('Removed from watchlist')}else{D.w.push(id);toast('Saved to watchlist')}
  save();refresh()}
function refresh(){const v=$('.view.on').id;if(v==='v-watch')renderW();if(v==='v-jour')renderJ();$$('[data-w]').forEach(b=>{const on=D.w.includes(+b.dataset.w);b.classList.toggle('on',on);b.textContent=on?'✓ In watchlist':'+ Watchlist'})}
function simil(f){return F.filter(x=>x.id!==f.id).map(x=>({x,d:(f.m.filter(m=>x.m.includes(m)).length*2)-Math.abs(x.cx-f.cx)-Math.abs(x.pc-f.pc)-Math.abs(x.am-f.am)-Math.abs(x.it-f.it)*.5})).sort((a,b)=>b.d-a.d).slice(0,6).map(o=>o.x)}

/* ---------- RENDER ---------- */
function filmCard(s,i){const f=s.f;return `<article class="film">${poster(f)}<div>
  <h3 data-open="${f.id}">${esc(f.t)}</h3><div class="meta">${f.y} · ${dur(f)} · ★ ${f.r.toFixed(1)} · ${f.g.replace('/',', ')}</div>
  <p class="why" data-wid="${f.id}">${esc(why(s))}</p>
  <div class="m"><div class="ring" style="--p:${s.tot}"><b>${s.tot}%</b></div><small>Match score<br>Mood ${Math.round(s.b.mood)}/50 · complexity ${Math.round(s.b.complexity)}/15</small></div>
  <p class="syn" data-id="${f.id}"></p>
  <div class="ac"><button data-open="${f.id}">View details</button><button data-w="${f.id}">+ Watchlist</button><button data-sim="${f.id}">Similar feeling</button></div></div></article>`}
function showResults(list,title,box,extra=''){
  box.innerHTML=`<div class="rh"><h1>${title}</h1><div class="acts">${extra}</div></div>`+(list.length?`<div class="grid">${list.map(filmCard).join('')}</div>`:`<div class="empty"><h3>Nothing fits those filters.</h3><p>Loosen the age, runtime or "avoid" options and try again.</p><br><button class="btn p" data-v="quiz">Edit answers</button></div>`);
  refresh();hydrate(box)}
function results(mode){
  let r=rank(mode==='gem');
  if(mode==='more'){S.last.forEach(i=>S.seen.add(i));r=r.filter(x=>!S.seen.has(x.f.id));if(!r.length){S.seen.clear();r=rank()}}
  if(mode==='surprise'){const pool=rank().slice(0,18).filter(x=>!S.last?.includes(x.f.id));r=[pool[Math.floor(Math.random()*pool.length)]].filter(Boolean)}
  else r=r.slice(0,6);
  S.last=r.map(x=>x.f.id);
  show(mode==='gem'?'gems':'res');
  const box=mode==='gem'?$('#gm'):$('#rs');
  const title=mode==='gem'?'Hidden gems, found for you.':mode==='surprise'?'Unexpected, but it fits.':'We think you’ll love these.';
  showResults(r,title,box,`<button class="btn g" data-act="more">Show me something different</button><button class="btn g" data-act="surprise">Surprise me</button><button class="btn g" data-act="gem">Hidden gems</button><button class="btn g" data-v="quiz">Edit answers</button>`);aiRewrite(r)}
function renderList(ids,box,title,empty){
  box.innerHTML=`<div class="rh"><h1>${title}</h1></div>`+(ids.length?`<div class="cl">${ids.map(id=>{const f=F[id];return `<article class="film">${poster(f)}<h3 data-open="${id}">${esc(f.t)}</h3><div class="meta">${f.y} · ★ ${f.r.toFixed(1)}</div></article>`}).join('')}</div>`:`<div class="empty"><h3>${empty[0]}</h3><p>${empty[1]}</p></div>`);hydrate(box)}
const renderW=()=>renderList(D.w,$('#wl'),'My watchlist',['Your watchlist is empty.','Add films from your results and they’ll wait for you here.']);
const renderJ=()=>{const e=Object.entries(D.j).map(([k,v])=>[+k,v]).filter(([k,v])=>F[k]&&(v.w||v.n||v.r||v.f)),w=e.filter(([,v])=>v.w),rs=e.filter(([,v])=>v.r),mc={};
  w.forEach(([k])=>F[k].m.forEach(m=>mc[m]=(mc[m]||0)+1));const top=Object.entries(mc).sort((a,b)=>b[1]-a[1])[0];
  renderList(e.map(x=>x[0]),$('#jn'),'Film journal',['No entries yet.','Open any film and mark it watched, rate it, or leave a private note.']);
  if(e.length)$('#jn').querySelector('.rh').insertAdjacentHTML('afterend',`<div class="stats"><div><b>${w.length}</b><small>films watched</small></div><div><b>${Math.round(w.reduce((a,[k])=>a+F[k].rt,0)/60)}h</b><small>in front of the screen</small></div><div><b>${rs.length?(rs.reduce((a,[,v])=>a+v.r,0)/rs.length).toFixed(1):'–'}</b><small>your average rating</small></div><div><b style="font-size:1.6rem;padding-top:.6rem">${top?MOODS[top[0]][0]:'–'}</b><small>your dominant feeling</small></div></div>`)};
const renderC=()=>renderList([...F].sort((a,b)=>b.r-a.r).map(f=>f.id),$('#cl'),'The collection',['','']);

/* ---------- DETAIL MODAL ---------- */
function open(id){const f=F[id],s=score(f,S.a),j=D.j[id]||{};
  const br=Object.entries(s.b).map(([k,v])=>{const mx={mood:50,complexity:15,pacing:10,ending:10,intensity:10,quality:5}[k];return `<div>${k}<i><u style="width:${v/mx*100}%"></u></i>${Math.round(v)}</div>`}).join('');
  $('#bx').innerHTML=`<button class="x" aria-label="Close" data-close>×</button><div class="bd" data-id="${id}" style="--h:${hue(f)}"></div><div class="bx">
  <h2>${esc(f.t)}</h2><div class="meta">${f.y} · ${dur(f)} · ★ ${f.r.toFixed(1)} · ${f.g.replace('/',', ')}</div>
  <p class="syn" data-id="${id}">Loading synopsis…</p>
  <div class="ac"><button data-w="${id}">+ Watchlist</button><button data-sim="${id}">Similar feeling</button><button data-share="${id}">Share card</button><button data-cmpadd="${id}">Compare</button></div>
  <h4>Why this film?</h4><p class="why">${S.moods.size?esc(why(s)):'Pick your moods first and this panel explains the match. Meanwhile: it carries '+f.m.map(m=>MOODS[m][0].toLowerCase()).join(', ')+' energy.'}</p>
  <div class="brk">${br}</div>
  <h4>Your journal</h4>
  <div class="ac"><button id="jw" class="${j.w?'on':''}">${j.w?'✓ Watched':'Mark as watched'}</button><button id="jf" class="${j.f?'on':''}">${j.f?'♥ Favorite':'♡ Favorite'}</button></div>
  <div class="stars" id="st">${[1,2,3,4,5].map(n=>`<button data-r="${n}" class="${(j.r||0)>=n?'on':''}" aria-label="${n} stars">★</button>`).join('')}</div>
  <textarea id="nt" placeholder="Private notes — only saved on this device">${esc(j.n||'')}</textarea>
  <h4>Similar feeling</h4><div class="sim">${simil(f).map(x=>`<button data-open="${x.id}">${esc(x.t)} <small style="color:var(--m)">${x.y}</small></button>`).join('')}</div></div>`;
  $('#md').classList.add('on');$('#md').scrollTop=0;document.body.style.overflow='hidden';refresh();hydrate($('#bx'));
  const up=p=>{D.j[id]={...D.j[id],...p};save()};
  $('#jw').onclick=e=>{up({w:!D.j[id]?.w});toast(D.j[id].w?'Marked as watched':'Removed from watched');open(id)};
  $('#jf').onclick=()=>{up({f:!D.j[id]?.f});toast(D.j[id].f?'Added to favorites':'Removed from favorites');open(id)};
  $$('#st button').forEach(b=>b.onclick=()=>{up({r:+b.dataset.r,w:1});toast('Rating saved');open(id)});
  $('#nt').onchange=e=>{up({n:e.target.value});toast('Note saved')}}
function close(){$('#md').classList.remove('on');document.body.style.overflow='';refresh()}

/* ---------- QUIZ ---------- */
function quiz(){
  if(!S.moods.size){show('home');setTimeout(()=>$('#moods').scrollIntoView(),300);toast('Choose at least one mood first');return}
  show('quiz');const n=Q.length+1,st=S.step;
  $('#pr').innerHTML=Array.from({length:n},(_,i)=>`<i class="${i<=st?'d':''}"></i>`).join('');
  let h;
  if(st<Q.length){const[q,k,o]=Q[st];h=`<div class="q"><h2>${q}</h2><div class="opts">${o.map((x,i)=>`<button class="opt ${S.a['_'+k]===i?'sel':''}" data-q="${st}" data-i="${i}">${x[0]}</button>`).join('')}</div>`}
  else h=`<div class="q"><h2>Anything you want to avoid?</h2><div class="chips">${[['graphic','Graphic content'],['horror','Horror'],['romance','Romance'],['long','Very long movies']].map(([k,l])=>`<button class="chip ${S.avoid.has(k)?'sel':''}" data-av="${k}">${l}</button>`).join('')}</div>
  <div class="row"><label>Minimum rating<select id="mr">${[[0,'Any'],[7,'7.0+'],[7.5,'7.5+'],[8,'8.0+']].map(([v,l])=>`<option value="${v}" ${S.minr==v?'selected':''}>${l}</option>`).join('')}</select></label>
  <label>Maximum runtime<select id="xr">${[[0,'Any'],[100,'Under 100 min'],[130,'Under 130 min'],[150,'Under 150 min']].map(([v,l])=>`<option value="${v}" ${S.maxrt==v?'selected':''}>${l}</option>`).join('')}</select></label></div>
  <button class="btn p" id="rv">Reveal my films</button>`;
  $('#qb').innerHTML=h+(st?`<br><button class="back" id="bk">← Back</button>`:'')+'</div>';
  if(st===Q.length){$('#mr').onchange=e=>S.minr=+e.target.value;$('#xr').onchange=e=>S.maxrt=+e.target.value;$('#rv').onclick=async e=>{e.target.textContent='Finding your films…';e.target.disabled=true;S.seen.clear();S.ai={};if(D.k)await expand();results()}}
  if(st)$('#bk').onclick=()=>{S.step--;quiz()}}

/* ---------- NAV / EVENTS ---------- */
function show(v){const c=$('#cu');c.classList.remove('go');void c.offsetWidth;c.classList.add('go');setTimeout(()=>_show(v),230)}
function _show(v){$$('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));$$('.links button').forEach(b=>b.classList.toggle('on',b.dataset.v===v||(v==='res'&&b.dataset.v==='quiz')));$('#lk').classList.remove('open');scrollTo(0,0)}
function go(v){if(v==='quiz'){S.moods.size?(S.step=0,quiz()):(show('home'),setTimeout(()=>$('#moods').scrollIntoView(),300),toast('Choose at least one mood first'))}
  else if(v==='gems')results('gem');else if(v==='watch'){show('watch');renderW();hydrate($('#wl'))}else if(v==='jour'){show('jour');renderJ()}else if(v==='coll'){show('coll');renderC()}else if(v==='cmp'){show('cmp');renderCmp()}else show(v)}
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-open]');if(!t)return;
  if(t.dataset.v)go(t.dataset.v);
  else if(t.dataset.open!==undefined){open(+t.dataset.open)}
  else if(t.dataset.w)toggleW(+t.dataset.w);
  else if(t.dataset.sim){const f=F[+t.dataset.sim];close();const l=simil(f).slice(0,6).map(x=>score(x,S.a));show('res');showResults(l,`Films that feel like ${esc(f.t)}.`,$('#rs'),`<button class="btn g" data-v="quiz">Edit answers</button>`)}
  else if(t.dataset.act){S.moods.size?results(t.dataset.act):go('quiz')}
  else if(t.dataset.close!==undefined)close();
  else if(t.dataset.mood){const m=t.dataset.mood;S.moods.has(m)?S.moods.delete(m):S.moods.add(m);t.classList.toggle('sel');const n=S.moods.size;$('#mc').textContent=n?`${n} mood${n>1?'s':''} selected`:'Nothing chosen yet'}
  else if(t.dataset.q!==undefined){const[,k,o]=Q[+t.dataset.q],i=+t.dataset.i;S.a[k]=o[i][1];S.a['_'+k]=i;$$('.opt').forEach(b=>b.classList.toggle('sel',b===t));const q=$('.q');q.classList.add('out');setTimeout(()=>{S.step++;quiz()},260)}
  else if(t.dataset.av){const k=t.dataset.av;S.avoid.has(k)?S.avoid.delete(k):S.avoid.add(k);t.classList.toggle('sel')}});
$('#md').addEventListener('click',e=>{if(e.target.id==='md')close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
$('#bg').onclick=()=>$('#lk').classList.toggle('open');
$('#c1').onclick=()=>$('#moods').scrollIntoView();$('#c2').onclick=()=>go('coll');
$('#go').onclick=()=>go('quiz');
$('#ks').onclick=()=>{const k=prompt('Paste your free TMDB API key (v3). It is stored only in this browser.\nLeave empty to remove it.',D.k);if(k===null)return;D.k=k.trim();save();for(const i in cache)delete cache[i];toast(D.k?'TMDB key saved — posters will load':'TMDB key removed');hydrate()};
$('#si').oninput=e=>{const q=e.target.value.trim().toLowerCase(),r=$('#sr');
  const l=q?F.filter(f=>f.t.toLowerCase().includes(q)).slice(0,6):[];
  r.style.display=q?'block':'none';r.innerHTML=l.length?l.map(f=>`<button data-open="${f.id}">${esc(f.t)} <small>${f.y}</small></button>`).join(''):'<button disabled>No film found. Try another title.</button>'};
document.addEventListener('click',e=>{if(!e.target.closest('.srch'))$('#sr').style.display='none';else if(e.target.closest('#sr button'))$('#sr').style.display='none'});

/* ---------- LIVE TMDB EXPANSION ---------- */
const GN={28:'Action',12:'Adventure',16:'Animation',35:'Comedy',80:'Crime',18:'Drama',14:'Fantasy',36:'History',27:'Horror',10402:'Music',9648:'Mystery',10749:'Romance',878:'Sci-Fi',53:'Thriller',10752:'War'};
async function expand(){
  for(const s of rank().slice(0,3).map(x=>x.f)){const d=await enrich(s);if(!d?.t)continue;
    try{const r=await fetch(`https://api.themoviedb.org/3/movie/${d.t}/recommendations?api_key=${encodeURIComponent(D.k)}`);if(!r.ok)continue;
      for(const j of (await r.json()).results){const y=+(j.release_date||'0').slice(0,4);
        if((D.live||[]).length>=200)break;
        if(j.vote_count<400||j.vote_average<6.5||!y||F.some(x=>x.t===j.title&&x.y===y))continue;
        const n={t:j.title,y,rt:0,g:j.genre_ids.map(i=>GN[i]).filter(Boolean).slice(0,3).join('/')||'Film',m:s.m,cx:s.cx,pc:s.pc,am:s.am,it:s.it,r:+j.vote_average.toFixed(1),gem:j.popularity<40?1:0,src:s.t};
        (D.live=D.live||[]).push(n);F.push({...n,id:F.length})}}catch(e){}}
  save()}
/* ---------- GEMINI (optional) ---------- */
async function aiRewrite(list){if(!D.gk||!list.length)return;
  const body={contents:[{parts:[{text:`You write spoiler-free film recommendations. The viewer wants: ${[...S.moods].map(m=>MOODS[m][0]).join(', ')}. Preferences: ${JSON.stringify(S.a)}. For each film below write ONE elegant sentence (max 28 words) on why it fits that feeling. Never reveal twists or endings. Use only the films given. Return a JSON object mapping id to sentence.\n${JSON.stringify(list.map(s=>({id:s.f.id,title:s.f.t,year:s.f.y,genres:s.f.g})))}`}]}],generationConfig:{responseMimeType:'application/json'}};
  try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${encodeURIComponent(D.gk)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(!r.ok)throw 0;const j=JSON.parse((await r.json()).candidates[0].content.parts[0].text);S.ai=S.ai||{};
    list.forEach(s=>{const t=j[s.f.id];if(typeof t==='string'&&t.length<300){S.ai[s.f.id]=t;const e=document.querySelector(`[data-wid="${s.f.id}"]`);if(e)e.textContent=t}});toast('Explanations written by Gemini')}
  catch(e){toast('Gemini unavailable — using local explanations')}}
$('#kg').onclick=()=>{const k=prompt('Paste your Gemini API key. It stays in this browser and is sent only to Google. Fine for local use; on a public site, move it behind a server route.\nLeave empty to remove it.',D.gk||'');if(k===null)return;D.gk=k.trim();save();toast(D.gk?'Gemini key saved':'Gemini key removed')};
/* ---------- SHARE CARD ---------- */
function wrapT(x,t,px,py,mw,lh){let l='';for(const w of t.split(' ')){const n=l+w+' ';if(x.measureText(n).width>mw&&l){x.fillText(l,px,py);l=w+' ';py+=lh}else l=n}x.fillText(l,px,py)}
async function shareCard(id){const f=F[id],s=score(f,S.a),c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');toast('Building your card…');
  await document.fonts.ready;x.fillStyle='#090909';x.fillRect(0,0,1080,1350);
  const g=x.createRadialGradient(900,0,50,900,0,950);g.addColorStop(0,'#D6A45D44');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,1080,1350);
  const d=await enrich(f),img=d?.u?await new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=d.u}):null;
  const px=90,py=190,pw=400,ph=600;
  if(img)x.drawImage(img,px,py,pw,ph);else{const p=x.createLinearGradient(0,py,0,py+ph);p.addColorStop(0,`hsl(${hue(f)} 40% 22%)`);p.addColorStop(1,`hsl(${hue(f)} 45% 8%)`);x.fillStyle=p;x.fillRect(px,py,pw,ph);x.fillStyle='#F5F1EA';x.font='500 46px Fraunces,serif';wrapT(x,f.t.toUpperCase(),px+26,py+70,pw-52,52)}
  x.fillStyle='#D6A45D';x.font='600 30px Fraunces,serif';x.fillText('THE LAST FRAME',90,110);
  x.font='300 150px Fraunces,serif';x.fillText(s.tot+'%',540,350);x.fillStyle='#929292';x.font='28px Manrope,sans-serif';x.fillText('match',548,395);
  x.fillStyle='#F5F1EA';x.font='500 62px Fraunces,serif';wrapT(x,f.t,540,490,450,68);
  x.fillStyle='#929292';x.font='28px Manrope,sans-serif';x.fillText(f.y+'  ·  ★ '+f.r.toFixed(1),540,705);
  x.fillStyle='#D6A45D';x.font='26px Manrope,sans-serif';wrapT(x,[...S.moods].map(m=>MOODS[m][0]).join(' + ')||'Any mood',540,750,450,34);
  x.fillStyle='#F5F1EA';x.font='italic 300 42px Fraunces,serif';wrapT(x,'“'+why(s)+'”',90,940,900,60);
  x.fillStyle='#929292';x.font='24px Manrope,sans-serif';x.fillText('Don’t choose a genre. Choose how you want to feel.',90,1270);
  c.toBlob(async b=>{if(!b)return toast('Could not build the card');const file=new File([b],'the-last-frame.png',{type:'image/png'});
    if(navigator.canShare?.({files:[file]}))try{await navigator.share({files:[file],title:f.t});return}catch(e){}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='the-last-frame-'+f.t.replace(/\W+/g,'-').toLowerCase()+'.png';a.click();toast('Card downloaded')})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-share]');if(b)shareCard(+b.dataset.share)});
/* viewfinder timecode */
const t0=Date.now();setInterval(()=>{const t=Date.now()-t0,p=n=>String(n).padStart(2,'0');$('#tc').textContent=`${p(t/3600000|0)}:${p(t/60000%60|0)}:${p(t/1000%60|0)}:${p((t%1000)/40|0)}`},40);
if(D.n===undefined&&D.live?.length)D.n=83;
if(D.n&&D.n<F.length){const d=F.length-D.n;D.w=D.w.map(i=>i>=D.n?i+d:i);const j={};for(const k in D.j)j[+k>=D.n?+k+d:k]=D.j[k];D.j=j}
D.n=F.length;save();
(D.live||[]).forEach(n=>F.push({...n,id:F.length}));
$('#fl').innerHTML=F.map(f=>`<option value="${esc(f.t)}">`).join('');
/* ---------- COMPARE ---------- */
S.cmp=[null,null];
function crow(l,a,b,mx,fa,fb){const w=v=>Math.max(5,v/mx*100);return `<div class="cr"><div class="l"><b>${fa}</b><i><u style="width:${w(a)}%"></u></i></div><span>${l}</span><div class="r"><b>${fb}</b><i><u style="width:${w(b)}%"></u></i></div></div>`}
function renderCmp(){const box=$('#cm'),[a,b]=S.cmp.map(i=>i==null?null:F[i]);
  let h=`<div class="rh"><h1>Side by side.</h1></div><div class="cmp">${[0,1].map(i=>`<input list="fl" data-slot="${i}" placeholder="Film ${i+1} — start typing a title" value="${S.cmp[i]!=null?esc(F[S.cmp[i]].t):''}" aria-label="Film ${i+1}">`).join('')}</div>`;
  if(!a||!b)h+=`<div class="empty"><h3>Pick two films.</h3><p>Compare how they feel, not just how they rate.</p><div class="chips" style="justify-content:center;margin-top:22px">${[['Inception','Memento'],['Parasite','Gone Girl'],['Blade Runner 2049','Arrival'],['Hereditary','Midsommar']].map(q=>`<button class="chip" data-pre="${q.join('|')}">${q[0]} vs ${q[1]}</button>`).join('')}</div></div>`;
  else{
    const jac=a.m.filter(m=>b.m.includes(m)).length/new Set([...a.m,...b.m]).size,
      ov=Math.round(jac*50+(1-(Math.abs(a.cx-b.cx)+Math.abs(a.pc-b.pc)+Math.abs(a.am-b.am)+Math.abs(a.it-b.it)*1.5)/12)*50),
      T=[['cx','a more demanding story','an easier watch'],['pc','a slower, more atmospheric burn','more momentum'],['am','an ending that stays open','clearer answers'],['it','heavier emotional intensity','a gentler ride']],
      d=T.map(t=>[t,Math.abs(a[t[0]]-b[t[0]])]).sort((x,y)=>y[1]-x[1])[0],hi=a[d[0][0]]>b[d[0][0]]?a:b,lo=hi===a?b:a,
      sh=a.m.filter(m=>b.m.includes(m)).map(m=>MOODS[m][0]),
      vd=(ov>=75?'Near twins in feeling — either one scratches the same itch.':ov>=50?'Cousins, not twins — the same family of feeling with a different temperament.':'Two very different evenings. They barely overlap in what they make you feel.')+(d[1]?` For ${d[0][1]}, choose ${hi.t}; for ${d[0][2]}, choose ${lo.t}.`:'')+(S.moods.size?` With your chosen moods, ${a.t} scores ${score(a,S.a).tot}% and ${b.t} ${score(b,S.a).tot}%.`:'');
    const L={cx:['Easy','Layered','Complex','Demanding'],pc:['Fast','Steady','Slow','Glacial'],am:['Clear','Some room','Open','Unresolved'],it:['','Moderate','High','Extreme']};
    h+=`<div class="ph">${[a,b].map(f=>`<div>${poster(f)}<h3>${esc(f.t)}</h3><div class="meta">${f.y} · ${dur(f)} · ${f.g.replace('/',', ')}</div></div>`).join('')}</div>
    <div class="verdict"><div class="ring" style="--p:${ov}"><b>${ov}%</b></div><p>${esc(vd)}<small>Feeling overlap · Shared moods: ${sh.join(', ')||'none'}</small></p></div>
    ${crow('Complexity',a.cx,b.cx,4,L.cx[a.cx-1],L.cx[b.cx-1])}${crow('Pace',a.pc,b.pc,4,L.pc[a.pc-1],L.pc[b.pc-1])}${crow('Ending',a.am,b.am,4,L.am[a.am-1],L.am[b.am-1])}${crow('Intensity',a.it,b.it,3,L.it[a.it],L.it[b.it])}${crow('Rating',a.r,b.r,10,'★ '+a.r.toFixed(1),'★ '+b.r.toFixed(1))}${a.rt&&b.rt?crow('Runtime',a.rt,b.rt,230,dur(a),dur(b)):''}`}
  box.innerHTML=h;hydrate(box)}
document.addEventListener('change',e=>{const i=e.target.dataset?.slot;if(i===undefined)return;const v=e.target.value.trim().toLowerCase(),id=F.findIndex(f=>f.t.toLowerCase()===v);
  if(id<0){if(v)toast('Pick a title from the list');return}S.cmp[+i]=id;renderCmp()});
document.addEventListener('click',e=>{const p=e.target.closest('[data-pre]'),c=e.target.closest('[data-cmpadd]');
  if(p){S.cmp=p.dataset.pre.split('|').map(t=>F.findIndex(f=>f.t===t));renderCmp()}
  if(c){const id=+c.dataset.cmpadd;close();if(S.cmp[0]==null||S.cmp[0]===id)S.cmp[0]=id;else S.cmp[1]=id;toast('Added to compare');go('cmp')}});


/* ---------- INIT ---------- */
$('#mg').innerHTML=Object.entries(MOODS).map(([k,[t,d,h]],i)=>`<button class="mood" data-mood="${k}" style="--h:${h}"><span class="n">${['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI'][i]}</span><h3>${t}</h3><p>${d}</p></button>`).join('');
$('#tk').innerHTML=(F.map(f=>f.t).join('  ·  ')+'  ·  ').repeat(2);
show('home');