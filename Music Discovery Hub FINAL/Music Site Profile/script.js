const artists = [
  {id:"uzi",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Lil_Uzi_Vert_2018.png",name:"Lil Uzi Vert",genre:"Hip-Hop",tags:["Rap"],symbol:"U",type:"THE VISIONARY",description:"A genre-bending sound packed with energy, melody, and fearless creativity.",colors:["#7546b8","#d46bba"]},
  {id:"sofaygo",image:"https://i.pinimg.com/originals/6e/01/9a/6e019a48d69b4b3a48b77a6125f52aa6.jpg",name:"SoFaygo",genre:"Rap",tags:["Hip-Hop"],symbol:"S",type:"THE MELODIC ONE",description:"Melodic flows, spacey production, and a sound that keeps evolving.",colors:["#176f72","#8ad7c0"]},
  {id:"yeat",image:"https://i0.wp.com/ourgenerationmusic.com/wp-content/uploads/2022/02/273684853_696164551752967_2529723300903098433_n.jpg?fit=1080%2C1080&ssl=1",name:"Yeat",genre:"Rap",tags:["Hip-Hop"],symbol:"Y",type:"THE EXPERIMENTER",description:"Unpredictable beats, futuristic textures, and instantly recognizable energy.",colors:["#8d6328","#e4b85b"]},
  {id:"paramore",image:"https://upload.wikimedia.org/wikipedia/commons/5/52/Paramore.jpg",name:"Paramore",genre:"Rock",tags:["Alternative"],symbol:"P",type:"THE ALT. ICONS",description:"Big hooks and emotional alt-rock that never stays in one lane.",colors:["#b64e45","#f3a06b"]},
  {id:"carti",image:"https://storage.googleapis.com/recifra/artists/picture/9b75f63f-5c91-42dd-b09f-b3f33074167f%40512x512.webp",name:"Playboi Carti",genre:"Hip-Hop",tags:["Rap"],symbol:"C",type:"THE CULTURE SHIFTER",description:"Distinctive aesthetics and experimental sounds that push rap forward.",colors:["#9d344c","#e57d9b"]},
  {id:"drake",image:"https://upload.wikimedia.org/wikipedia/commons/d/d5/Drake_Performing_2010.jpg",name:"Drake",genre:"R&B",tags:["Hip-Hop","Rap"],symbol:"D",type:"THE HITMAKER",description:"A blend of rap and R&B with catchy hooks and reflective storytelling.",colors:["#34628e","#79b8d5"]},
  {id:"thug",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Young_Thug_2018.jpg",name:"Young Thug",genre:"Hip-Hop",tags:["Rap"],symbol:"T",type:"THE INNOVATOR",description:"An influential voice known for elastic melodies and bold delivery.",colors:["#477b48","#a9ce73"]},
  {id:"jace",image:"https://content-images.p-cdn.com/images/8e/cc/c6/ab/533d4b01aa21130c83aeb6d8/_500W_500H.jpg",name:"Jace!",genre:"Alternative",tags:["Rap","Hip-Hop"],symbol:"J",type:"THE NEW WAVE",description:"A fresh perspective with a playful, internet-era alternative rap feel.",colors:["#704aa3","#b5a0ec"]}
 ];
const artistProfiles = {
  uzi: {birth:"July 31, 1995",age:"31",born:"Philadelphia, Pennsylvania, USA",note:"",bio:"Lil Uzi Vert (Symere Woods) is known for mixing melodic rap with emo, punk, and experimental sounds. They broke through with projects like Luv Is Rage and Lil Uzi Vert vs. the World, then reached a wider audience with “XO TOUR Llif3.” Their albums Luv Is Rage 2, Eternal Atake, and Pink Tape helped establish their genre-blending style."},
  sofaygo: {birth:"October 3, 2001",age:"25",born:"Grand Rapids, Michigan, USA",note:"",bio:"SoFaygo (Andre Dontrel Burt Jr.) is a rapper and singer known for melodic vocals, airy production, and a mix of trap and plugg influences. His song “Knock Knock” gained major attention online, helping him build a larger audience. He later signed with Travis Scott’s Cactus Jack label and released the album Pink Heartz."},
  yeat: {birth:"February 26, 2000",age:"26",born:"Irvine, California, USA",note:"",bio:"Yeat (Noah Smith) became known for his distinctive vocal effects, unusual ad-libs, heavy bass, and futuristic production. He built an audience through online releases before breaking into the mainstream with songs such as “Money So Big” and “Sorry Bout That.” Albums including 2 Alivë, Afterlyfe, and 2093 show his experimental approach to hip-hop."},
  paramore: {birth:"December 27, 1988 (lead vocalist Hayley Williams)",age:"37 (Hayley Williams)",born:"Meridian, Mississippi, USA (Hayley Williams)",note:"Paramore is a band, so these personal details refer to lead vocalist Hayley Williams rather than the group as a whole.",bio:"Paramore is an American rock band that became known for energetic performances, emotional songwriting, and a blend of pop-punk and alternative rock. The band gained a wider following with albums like Riot! and Brand New Eyes, then continued evolving through Paramore, After Laughter, and This Is Why. Hayley Williams, Zac Farro, and Taylor York are the band's current core members."},
  carti: {birth:"September 13, 1995 or 1996 (year disputed)",age:"30–31",born:"Atlanta, Georgia, USA",note:"Published sources disagree on Carti’s birth year, so his age is shown as a range.",bio:"Playboi Carti (Jordan Carter) first built a following through SoundCloud releases and his connection to Atlanta’s underground rap scene. His self-titled mixtape and songs like “Magnolia” brought him mainstream attention. Die Lit and Whole Lotta Red helped define his experimental, punk-influenced sound and influenced the newer rage rap scene."},
  drake: {birth:"October 24, 1986",age:"40",born:"Toronto, Ontario, Canada",note:"",bio:"Drake (Aubrey Graham) first became widely known as an actor on Degrassi before building a major music career. His 2009 project So Far Gone helped launch his rise in hip-hop and R&B. Albums such as Take Care, Nothing Was the Same, and Views, along with hits like “Hotline Bling” and “God’s Plan,” made him one of the most commercially successful artists of his era."},
  thug: {birth:"August 16, 1991",age:"35",born:"Atlanta, Georgia, USA",note:"",bio:"Young Thug (Jeffery Williams) is known for an expressive vocal style, unconventional melodies, and a major influence on modern trap music. He gained attention through mixtapes before releasing projects such as Barter 6 and Jeffery. His album So Much Fun reached the top of the Billboard 200, and his work with Young Stoner Life helped introduce more artists to a wider audience."},
  jace: {birth:"January 10, 2003",age:"23",born:"Fort Worth, Texas, USA",note:"",bio:"Jace! (Jace Salter), also known as iayze, is a Texas rapper who blends trap, plugg, and alternative influences. He started gaining attention through online releases and tracks such as “C’mere” and “556 (Green Tip).” His fast-moving output of projects and mixtapes has helped him build a following in the underground rap scene."}
};
const grid=document.getElementById("artistGrid"), search=document.getElementById("artistSearch"), empty=document.getElementById("emptyState");
let activeGenre="All", favorites=JSON.parse(localStorage.getItem("mdh-favorites")||"[]"), favoritesOnly=false, toastTimer;
function visibleArtists(){const q=search.value.trim().toLowerCase();return artists.filter(a=>(activeGenre==="All"||a.genre===activeGenre||a.tags.includes(activeGenre))&&(!q||a.name.toLowerCase().includes(q)||a.genre.toLowerCase().includes(q)||a.tags.some(t=>t.toLowerCase().includes(q)))&&(!favoritesOnly||favorites.includes(a.id)))}
function render(){
 const list=visibleArtists();grid.innerHTML=list.map((a,i)=>`<article class="artist-card">
 <div class="artist-art" style="background:radial-gradient(circle at 50% 40%,${a.colors[1]},${a.colors[0]} 72%,#17131f 130%)">
 <img class="artist-photo" src="${a.image}" alt="${a.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
 <span class="artist-symbol photo-fallback" style="display:none">${a.symbol}</span>
 <span class="artist-index">0${artists.indexOf(a)+1} / 08</span><span class="artist-type">${a.type}</span></div>
 <div class="artist-info"><div class="artist-topline"><div><h3>${a.name}</h3><div class="artist-genre">${a.genre.toUpperCase()}</div></div><button class="heart-button ${favorites.includes(a.id)?"saved":""}" data-favorite="${a.id}" aria-label="${favorites.includes(a.id)?"Remove":"Add"} ${a.name} ${favorites.includes(a.id)?"from":"to"} favorites" aria-pressed="${favorites.includes(a.id)}">${favorites.includes(a.id)?"♥":"♡"}</button></div>
 <p>${a.description}</p><div class="card-bottom"><span>ARTIST SPOTLIGHT</span><button class="discover-button" type="button" data-discover="${a.id}">DISCOVER ↗</button></div></div></article>`).join("");
 empty.hidden=list.length!==0;grid.hidden=list.length===0;
 document.getElementById("resultsText").textContent=favoritesOnly?`Your favorites · ${list.length} artist${list.length===1?"":"s"}`:`Showing ${list.length} of ${artists.length} artists`;
 document.getElementById("favoriteCount").textContent=favorites.length;renderFavorites();
}
function renderFavorites(){const preview=document.getElementById("favoritesPreview");if(!favorites.length){preview.innerHTML='<div class="preview-icon">♡</div><strong>Your favorites live here.</strong><span>Start saving artists to build your list.</span>';return}
 const names=artists.filter(a=>favorites.includes(a.id));preview.innerHTML=`<div class="preview-icon">♥</div><strong>${names.length} artist${names.length===1?"":"s"} in your shortlist</strong><div class="favorite-mini-list">${names.map(a=>`<span class="favorite-mini">${a.name}</span>`).join("")}</div>`}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
document.getElementById("genreFilters").addEventListener("click",e=>{const b=e.target.closest("[data-genre]");if(!b)return;activeGenre=b.dataset.genre;favoritesOnly=false;document.querySelectorAll(".genre-chip").forEach(x=>x.classList.toggle("selected",x===b));render()});
grid.addEventListener("click",e=>{
 const discover=e.target.closest("[data-discover]");
 if(discover){showArtistProfile(discover.dataset.discover);return;}
 const b=e.target.closest("[data-favorite]");if(!b)return;const id=b.dataset.favorite,a=artists.find(x=>x.id===id);if(favorites.includes(id)){favorites=favorites.filter(x=>x!==id);showToast(`${a.name} removed from favorites`)}else{favorites.push(id);showToast(`${a.name} added to favorites`)}localStorage.setItem("mdh-favorites",JSON.stringify(favorites));render()
});
function showArtistProfile(id){
 const artist=artists.find(a=>a.id===id), details=artistProfiles[id];if(!artist||!details)return;
 const profile=document.getElementById("artistProfile"), img=document.getElementById("profileImage");
 document.getElementById("profileName").textContent=artist.name;
 document.getElementById("profileVisualName").textContent=artist.name;
 document.getElementById("profileDescription").textContent=details.bio;
 document.getElementById("profileFacts").innerHTML=[['Birthdate',details.birth],['Age',details.age],['Birthplace',details.born]].map(([label,value])=>`<div class="fact-row"><dt>${label}</dt><dd>${value}</dd></div>`).join('');
 document.getElementById("profileNote").textContent=details.note;
 img.src=artist.image;img.alt=artist.name;img.onerror=()=>{img.style.display='none'};img.onload=()=>{img.style.display='block'};
 document.getElementById("profileVisual").style.background=`linear-gradient(145deg,${artist.colors[0]},${artist.colors[1]})`;
 profile.hidden=false;document.getElementById("discover").hidden=true;document.getElementById("artists").hidden=true;document.getElementById("favorites").hidden=true;
 profile.scrollIntoView({behavior:'smooth',block:'start'});
}
function returnToArtists(){document.getElementById("artistProfile").hidden=true;document.getElementById("discover").hidden=false;document.getElementById("artists").hidden=false;document.getElementById("favorites").hidden=false;document.getElementById("artists").scrollIntoView({behavior:'smooth',block:'start'});}
document.getElementById("backToArtists").addEventListener("click",returnToArtists);
search.addEventListener("input",render);
document.getElementById("clearFilters").addEventListener("click",()=>{search.value="";activeGenre="All";favoritesOnly=false;document.querySelectorAll(".genre-chip").forEach((x,i)=>x.classList.toggle("selected",i===0));render()});
document.getElementById("resetSearch").addEventListener("click",()=>document.getElementById("clearFilters").click());
function showFavorites(){favoritesOnly=true;activeGenre="All";search.value="";document.querySelectorAll(".genre-chip").forEach((x,i)=>x.classList.toggle("selected",i===0));render();document.getElementById("artists").scrollIntoView({behavior:"smooth"})}
document.getElementById("favoritesNav").addEventListener("click",showFavorites);
document.getElementById("viewFavorites").addEventListener("click",showFavorites);
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.querySelector(".main-nav"),open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open))});
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}});
render();
