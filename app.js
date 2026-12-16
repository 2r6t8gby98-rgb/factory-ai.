const SEED = [
 {id:1,title:"Dieses Tier hat drei Herzen!",category:"Tierwelt",hook:"Stell dir vor, du hättest nicht ein Herz, sondern gleich drei!",script:"Stell dir vor, du hättest nicht ein Herz, sondern gleich drei! Klingt unmöglich? Für einen Oktopus ist das völlig normal. Zwei seiner Herzen pumpen Blut durch die Kiemen, damit er Sauerstoff aufnehmen kann. Das dritte Herz versorgt den restlichen Körper. Sein Blut ist blau. Dafür sorgt das kupferhaltige Protein Hämocyanin, das Sauerstoff transportiert. Oktopusse können außerdem ihre Hautfarbe und sogar ihre Hautstruktur verändern, um sich zu tarnen. Ein echtes Meisterwerk der Natur! Würdest du gerne einen Oktopus aus nächster Nähe sehen? Schreib es in die Kommentare!",stock:"octopus underwater; octopus camouflage; ocean close up",status:"Offen",sources:"NOAA Ocean Exploration; Smithsonian Ocean"},
 {id:2,title:"Auf der Venus dauert ein Tag länger als ein Jahr",category:"Weltraum",hook:"Auf einem Planeten dauert ein Tag länger als ein ganzes Jahr!",script:"Es gibt einen Planeten, auf dem ein Tag länger dauert als ein ganzes Jahr. Wir sprechen von der Venus. Eine vollständige Drehung um die eigene Achse dauert dort ungefähr 243 Erdentage. Für eine Runde um die Sonne braucht die Venus dagegen nur ungefähr 225 Erdentage. Das bedeutet: Ein Venusjahr ist kürzer als ein Venustag! Außerdem dreht sich die Venus rückwärts im Vergleich zu den meisten Planeten. Und mit rund 465 Grad Celsius an der Oberfläche ist sie extrem heiß. Würdest du einen Tag auf der Venus erleben wollen?",stock:"Venus planet; solar system animation; Venus surface NASA",status:"Offen",sources:"NASA Solar System Exploration"},
 {id:3,title:"Dein Gehirn kann selbst keinen Schmerz fühlen",category:"Mensch & Körper",hook:"Dein Gehirn verarbeitet Schmerz – kann ihn selbst aber nicht fühlen.",script:"Wusstest du, dass dein Gehirngewebe selbst keinen Schmerz fühlen kann? Das klingt verrückt, denn schließlich verarbeitet dein Gehirn jeden Schmerz. Der Grund: Das Gehirngewebe selbst besitzt keine Schmerzrezeptoren. Schmerzempfindliche Strukturen finden sich jedoch unter anderem in den Hirnhäuten und Blutgefäßen. Deshalb können Erkrankungen oder Reizungen dieser Strukturen starke Kopfschmerzen verursachen. Bei bestimmten neurochirurgischen Eingriffen kann eine Person deshalb wach sein – das Gehirngewebe selbst muss dabei nicht schmerzbetäubt werden. Unser Körper ist faszinierend, oder? Kennst du noch einen solchen Fakt?",stock:"human brain 3D; neurons animation; medical brain anatomy",status:"Offen",sources:"BrainFacts.org; Johns Hopkins Medicine"}
];
let videos=load(), currentId=null, bgURL=null, audioURL=null, resultURL=null;
const $=id=>document.getElementById(id);
function load(){try{const x=JSON.parse(localStorage.getItem("factoryAI.videos"));return Array.isArray(x)&&x.length?x:structuredClone(SEED)}catch{return structuredClone(SEED)}}
function save(){localStorage.setItem("factoryAI.videos",JSON.stringify(videos));render()}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 $("countAll").textContent=videos.length;const n=videos.filter(v=>v.status==="Freigegeben").length;
 $("countApproved").textContent=n;$("countOpen").textContent=videos.length-n;
 $("videoList").innerHTML=videos.map(v=>`<article class="video-card"><div class="card-top"><span class="category">${escapeHtml(v.category)}</span><span class="status ${v.status==="Freigegeben"?"approved":""}">${escapeHtml(v.status)}</span></div><h3>${escapeHtml(v.title)}</h3><p>${escapeHtml(v.hook)}</p><div class="card-bottom"><span>VIDEO ${v.id}</span><button class="edit-btn" data-edit="${v.id}">Öffnen & bearbeiten →</button></div></article>`).join("");
 document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>openEditor(Number(b.dataset.edit))));
 $("projectSelect").innerHTML=videos.map(v=>`<option value="${v.id}">${escapeHtml(v.title)}</option>`).join("");
}
function openEditor(id){currentId=id;const v=videos.find(x=>x.id===id);if(!v)return;$("editTitle").textContent="Video "+id;$("titleInput").value=v.title;$("hookInput").value=v.hook;$("scriptInput").value=v.script;$("stockInput").value=v.stock;$("approveBtn").textContent=v.status==="Freigegeben"?"Freigegeben ✓":"Freigeben";$("approveBtn").disabled=v.status==="Freigegeben";$("editor").showModal()}
function saveEditor(){const v=videos.find(x=>x.id===currentId);if(!v)return;v.title=$("titleInput").value.trim();v.hook=$("hookInput").value.trim();v.script=$("scriptInput").value.trim();v.stock=$("stockInput").value.trim();save()}
$("saveBtn").addEventListener("click",()=>{saveEditor();$("exportStatus").textContent="Änderungen gespeichert."});
$("approveBtn").addEventListener("click",()=>{saveEditor();const v=videos.find(x=>x.id===currentId);if(v)v.status="Freigegeben";save();$("editor").close()});
$("resetBtn").addEventListener("click",()=>{if(confirm("Alle Änderungen zurücksetzen?")){videos=structuredClone(SEED);save()}});
$("exportBtn").addEventListener("click",()=>{const approved=videos.filter(v=>v.status==="Freigegeben");if(!approved.length){$("exportStatus").textContent="Noch keine Videos freigegeben.";return}const data={app:"FACTORY AI",exportedAt:new Date().toISOString(),platforms:{youtube:$("youtube").checked,tiktok:$("tiktok").checked},videos:approved};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});downloadBlob(blob,"factory-ai-freigegebene-videos.json");$("exportStatus").textContent=approved.length+" freigegebene(s) Projekt(e) exportiert."});
function downloadBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}
$("backgroundFile").addEventListener("change",e=>{if(bgURL)URL.revokeObjectURL(bgURL);bgURL=e.target.files[0]?URL.createObjectURL(e.target.files[0]):null});
$("audioFile").addEventListener("change",e=>{if(audioURL)URL.revokeObjectURL(audioURL);audioURL=e.target.files[0]?URL.createObjectURL(e.target.files[0]):null});
function wrapLines(ctx,text,maxWidth){const words=text.split(/\s+/);let lines=[],line="";for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);return lines}
function drawFrame(ctx,video,project,t,elapsed,total){
 const W=720,H=1280;ctx.fillStyle="#10131c";ctx.fillRect(0,0,W,H);
 if(video.readyState>=2&&video.videoWidth){const scale=Math.max(W/video.videoWidth,H/video.videoHeight),w=video.videoWidth*scale,h=video.videoHeight*scale;ctx.drawImage(video,(W-w)/2,(H-h)/2,w,h)}else{const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,"#253b63");g.addColorStop(1,"#10131c");ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 const shade=ctx.createLinearGradient(0,0,0,H);shade.addColorStop(0,"rgba(0,0,0,.28)");shade.addColorStop(.48,"rgba(0,0,0,.12)");shade.addColorStop(1,"rgba(0,0,0,.82)");ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
 ctx.textAlign="center";ctx.fillStyle="#c8f36a";ctx.font="800 25px Arial";ctx.fillText("FACTORY AI · FAKTEN",W/2,95);
 const hook=project.hook||project.title;ctx.fillStyle="#fff";ctx.font="900 54px Arial";const hlines=wrapLines(ctx,hook,610).slice(0,3);hlines.forEach((l,i)=>ctx.fillText(l,W/2,245+i*64));
 const words=(project.script||"").split(/\s+/).filter(Boolean);const start=Math.floor((elapsed/total)*words.length);const chunk=words.slice(start,start+7).join(" ");ctx.font="900 48px Arial";const lines=wrapLines(ctx,chunk,620);const base=H-310-(lines.length-1)*58;
 ctx.lineWidth=7;ctx.strokeStyle="rgba(0,0,0,.85)";ctx.fillStyle="#fff";lines.forEach((l,i)=>{ctx.strokeText(l,W/2,base+i*58);ctx.fillText(l,W/2,base+i*58)});
 ctx.fillStyle="#c8f36a";ctx.fillRect(50,H-115,620,9);ctx.fillStyle="#c8f36a";ctx.fillRect(50,H-115,620*Math.min(1,elapsed/total),9);
 ctx.font="700 20px Arial";ctx.fillStyle="rgba(255,255,255,.9)";ctx.fillText(project.category.toUpperCase(),W/2,H-55);
}
async function renderVideo(){
 const project=videos.find(v=>v.id===Number($("projectSelect").value));if(!project)return;
 const file=$("backgroundFile").files[0];if(!file){$("renderStatus").textContent="Bitte zuerst ein Hintergrundvideo auswählen.";return}
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){$("renderStatus").textContent="Dein Browser unterstützt den Videoexport leider nicht.";return}
 const canvas=$("renderCanvas"),ctx=canvas.getContext("2d"),video=$("sourceVideo"),audio=$("sourceAudio");
 $("renderBtn").disabled=true;$("renderStatus").textContent="Video wird vorbereitet …";
 try{
  video.src=bgURL;video.loop=true;video.muted=true;await video.play();
  let total=Number($("durationSelect").value);
  let audioContext=null,audioSource=null,audioDest=null,stream=canvas.captureStream(25);
  if(audioURL){
   audio.src=audioURL;audio.loop=false;await audio.play();
   total=Math.min(total,Math.max(1,audio.duration||total));
   audioContext=new (window.AudioContext||window.webkitAudioContext)();await audioContext.resume();
   audioSource=audioContext.createMediaElementSource(audio);audioDest=audioContext.createMediaStreamDestination();audioSource.connect(audioDest);audioDest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
  }
  const candidates=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp8,opus","video/webm"];
  const mime=candidates.find(t=>MediaRecorder.isTypeSupported(t))||"";
  if(!mime)throw new Error("Kein unterstütztes Videoformat gefunden.");
  const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:2500000});const chunks=[];
  recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const finished=new Promise((resolve,reject)=>{recorder.onstop=()=>resolve();recorder.onerror=()=>reject(new Error("Aufnahme fehlgeschlagen."))});
  let start=performance.now();recorder.start(500);$("renderStatus").textContent="Aufnahme läuft – bitte FACTORY AI geöffnet lassen …";
  await new Promise(resolve=>{
   function frame(now){const elapsed=Math.min(total,(now-start)/1000);drawFrame(ctx,video,project,elapsed,total);if(elapsed>=total){resolve();return}requestAnimationFrame(frame)}
   requestAnimationFrame(frame);
  });
  recorder.stop();await finished;video.pause();if(audioURL)audio.pause();stream.getTracks().forEach(t=>t.stop());if(audioContext)await audioContext.close();
  const actualMime=recorder.mimeType||mime;const blob=new Blob(chunks,{type:actualMime});
  if(!blob.size)throw new Error("Die Videodatei ist leer. Bitte erneut versuchen.");
  if(resultURL)URL.revokeObjectURL(resultURL);resultURL=URL.createObjectURL(blob);
  $("resultVideo").src=resultURL;$("previewWrap").hidden=false;
  const ext=actualMime.includes("mp4")?"mp4":"webm";$("downloadVideo").href=resultURL;$("downloadVideo").download="factory-ai-video-"+project.id+"."+ext;$("downloadVideo").textContent="Video herunterladen ("+ext.toUpperCase()+")";
  $("renderStatus").textContent="Fertig! Prüfe den Clip. Exportformat: "+ext.toUpperCase()+".";
 }catch(err){console.error(err);$("renderStatus").textContent="Export nicht möglich: "+err.message+" Bitte Safari neu laden und erneut versuchen."}
 finally{$("renderBtn").disabled=false}
}
$("renderBtn").addEventListener("click",renderVideo);
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
$("aiGenerateBtn").addEventListener("click", async () => {
  const topic = $("aiTopic").value.trim();
  if (!topic) {
    $("aiStatus").textContent = "Bitte gib zuerst ein Thema ein.";
    return;
  }

  $("aiGenerateBtn").disabled = true;
  $("aiStatus").textContent = "FACTORY AI recherchiert ...";

  try {
    const response = await fetch(
      "https://damp-hall-64a0.steinfiete.workers.dev/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ topic })
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || "Die KI-Anfrage ist fehlgeschlagen.");
    }

    const result = data.generated;
   
const scriptText =
  result?.choices?.[0]?.message?.content ||
  result?.response ||
  (typeof result === "string" ? result : JSON.stringify(result));
const aiResult = $("aiResult");
aiResult.innerHTML = scriptText
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
  .replace(/---/g, "<hr>")
  .replace(/\n/g, "<br>");

aiResult.style.whiteSpace = "normal";

      // CARTOON-SZENEN ERSTELLEN
      let cartoonButton = document.getElementById("cartoonButton");

      if (!cartoonButton) {
        cartoonButton = document.createElement("button");
        cartoonButton.id = "cartoonButton";
        cartoonButton.textContent = "🎨 Cartoon-Szenen erstellen";
        aiResult.insertAdjacentElement("afterend", cartoonButton);
      }

      let cartoonGallery = document.getElementById("cartoonGallery");

      if (!cartoonGallery) {
        cartoonGallery = document.createElement("div");
        cartoonGallery.id = "cartoonGallery";
        cartoonButton.insertAdjacentElement("afterend", cartoonGallery);
      }

      cartoonButton.onclick = async () => {
        cartoonButton.disabled = true;
        cartoonButton.textContent = "Cartoon-Szenen werden erstellt...";
        cartoonGallery.innerHTML = "";

        try {
          const scenes = [...scriptText.matchAll(/\*\*Szene\s*(\d+)\*\*([\s\S]*?)(?=\*\*Szene\s*\d+\*\*|$)/gi)]
            .slice(0, 5);

          if (!scenes.length) {
            throw new Error("Keine Szenen im Skript gefunden.");
          }

          for (const scene of scenes) {
            const sceneText = scene[2].trim();

            const imageResponse = await fetch(
              "https://damp-hall-64a0.steinfiete.workers.dev/generate-image",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  topic,
                  scene: sceneText.slice(0, 1000)
                })
              }
            );

            const imageData = await imageResponse.json();

            if (!imageResponse.ok || !imageData.success) {
              throw new Error(imageData.error || "Bild konnte nicht erstellt werden.");
            }

            const card = document.createElement("div");
            const heading = document.createElement("h3");
            heading.textContent = "Szene " + scene[1];

            const img = document.createElement("img");
            img.src = imageData.image;
            img.alt = "Cartoon-Szene " + scene[1];
            img.style.width = "100%";
            img.style.borderRadius = "14px";

            card.append(heading, img);
            cartoonGallery.appendChild(card);
          }

          cartoonButton.textContent = "Cartoon-Szenen erstellt!";
        } catch (error) {
          cartoonButton.textContent = "Erneut versuchen";
          $("aiStatus").textContent = "Bildfehler: " + error.message;
        } finally {
          cartoonButton.disabled = false;
        }
      };

    $("aiStatus").textContent = "Fakt erfolgreich erstellt!";
  } catch (error) {
    $("aiStatus").textContent = "Fehler: " + error.message;
  } finally {
    $("aiGenerateBtn").disabled = false;
  }
});
render();
