const SEED = [
 {id:1,title:"Dieses Tier hat drei Herzen!",category:"Tierwelt",hook:"Stell dir vor, du hättest nicht ein Herz, sondern gleich drei!",script:"Stell dir vor, du hättest nicht ein Herz, sondern gleich drei! Klingt unmöglich? Für einen Oktopus ist das völlig normal. Zwei seiner Herzen pumpen Blut durch die Kiemen, damit er Sauerstoff aufnehmen kann. Das dritte Herz versorgt den restlichen Körper. Sein Blut ist blau. Dafür sorgt das kupferhaltige Protein Hämocyanin, das Sauerstoff transportiert. Oktopusse können außerdem ihre Hautfarbe und sogar ihre Hautstruktur verändern, um sich zu tarnen. Ein echtes Meisterwerk der Natur! Würdest du gerne einen Oktopus aus nächster Nähe sehen? Schreib es in die Kommentare!",stock:"octopus underwater; octopus camouflage; ocean close up",status:"Offen",sources:"NOAA Ocean Exploration; Smithsonian Ocean"},
 {id:2,title:"Auf der Venus dauert ein Tag länger als ein Jahr",category:"Weltraum",hook:"Auf einem Planeten dauert ein Tag länger als ein ganzes Jahr!",script:"Es gibt einen Planeten, auf dem ein Tag länger dauert als ein ganzes Jahr. Wir sprechen von der Venus. Eine vollständige Drehung um die eigene Achse dauert dort ungefähr 243 Erdentage. Für eine Runde um die Sonne braucht die Venus dagegen nur ungefähr 225 Erdentage. Das bedeutet: Ein Venusjahr ist kürzer als ein Venustag! Außerdem dreht sich die Venus rückwärts im Vergleich zu den meisten Planeten. Und mit rund 465 Grad Celsius an der Oberfläche ist sie extrem heiß. Würdest du einen Tag auf der Venus erleben wollen?",stock:"Venus planet; solar system animation; Venus surface NASA",status:"Offen",sources:"NASA Solar System Exploration"},
 {id:3,title:"Dein Gehirn kann selbst keinen Schmerz fühlen",category:"Mensch & Körper",hook:"Dein Gehirn verarbeitet Schmerz – kann ihn selbst aber nicht fühlen.",script:"Wusstest du, dass dein Gehirngewebe selbst keinen Schmerz fühlen kann? Das klingt verrückt, denn schließlich verarbeitet dein Gehirn jeden Schmerz. Der Grund: Das Gehirngewebe selbst besitzt keine Schmerzrezeptoren. Schmerzempfindliche Strukturen finden sich jedoch unter anderem in den Hirnhäuten und Blutgefäßen. Deshalb können Erkrankungen oder Reizungen dieser Strukturen starke Kopfschmerzen verursachen. Bei bestimmten neurochirurgischen Eingriffen kann eine Person deshalb wach sein – das Gehirngewebe selbst muss dabei nicht schmerzbetäubt werden. Unser Körper ist faszinierend, oder? Kennst du noch einen solchen Fakt?",stock:"human brain 3D; neurons animation; medical brain anatomy",status:"Offen",sources:"BrainFacts.org; Johns Hopkins Medicine"}
];

let videos = load();
let currentId = null;
const $ = id => document.getElementById(id);
function load(){ try { const x=JSON.parse(localStorage.getItem("factoryAI.videos")); return Array.isArray(x)&&x.length?x:structuredClone(SEED); } catch { return structuredClone(SEED); } }
function save(){ localStorage.setItem("factoryAI.videos",JSON.stringify(videos)); render(); }
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 $("countAll").textContent=videos.length;
 const approved=videos.filter(v=>v.status==="Freigegeben").length;
 $("countApproved").textContent=approved; $("countOpen").textContent=videos.length-approved;
 $("videoList").innerHTML=videos.map(v=>`
 <article class="video-card">
   <div class="card-top"><span class="category">${escapeHtml(v.category)}</span><span class="status ${v.status==="Freigegeben"?"approved":""}">${escapeHtml(v.status)}</span></div>
   <h3>${escapeHtml(v.title)}</h3><p>${escapeHtml(v.hook)}</p>
   <div class="card-bottom"><span>VIDEO ${v.id} · 60 SEK.</span><button class="edit-btn" data-edit="${v.id}">Öffnen & bearbeiten →</button></div>
 </article>`).join("");
 document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>openEditor(Number(b.dataset.edit))));
}
function openEditor(id){
 currentId=id; const v=videos.find(x=>x.id===id); if(!v)return;
 $("editTitle").textContent="Video "+id; $("titleInput").value=v.title; $("hookInput").value=v.hook; $("scriptInput").value=v.script; $("stockInput").value=v.stock;
 $("approveBtn").textContent=v.status==="Freigegeben"?"Freigegeben ✓":"Freigeben";
 $("approveBtn").disabled=v.status==="Freigegeben";
 $("editor").showModal();
}
$("saveBtn").addEventListener("click",()=>{
 const v=videos.find(x=>x.id===currentId); if(!v)return;
 v.title=$("titleInput").value.trim();v.hook=$("hookInput").value.trim();v.script=$("scriptInput").value.trim();v.stock=$("stockInput").value.trim();save();
 $("exportStatus").textContent="Änderungen gespeichert."; 
});
$("approveBtn").addEventListener("click",()=>{
 const v=videos.find(x=>x.id===currentId);if(!v)return;
 v.title=$("titleInput").value.trim();v.hook=$("hookInput").value.trim();v.script=$("scriptInput").value.trim();v.stock=$("stockInput").value.trim();v.status="Freigegeben";save();$("editor").close();
});
$("resetBtn").addEventListener("click",()=>{if(confirm("Alle Änderungen zurücksetzen?")){videos=structuredClone(SEED);save();}});
$("exportBtn").addEventListener("click",()=>{
 const approved=videos.filter(v=>v.status==="Freigegeben");
 if(!approved.length){$("exportStatus").textContent="Noch keine Videos freigegeben.";return;}
 const data={app:"FACTORY AI",exportedAt:new Date().toISOString(),platforms:{youtube:$("youtube").checked,tiktok:$("tiktok").checked},videos:approved};
 const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="factory-ai-freigegebene-videos.json";a.click();URL.revokeObjectURL(url);
 $("exportStatus").textContent=approved.length+" freigegebene(s) Projekt(e) exportiert. Noch kein Plattform-Upload.";
});
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();