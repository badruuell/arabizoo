// Lagu Safari (melodi dan lirik asli untuk proyek ini), dimainkan dengan Web Audio
const BAIT = [
  ["🦁","Singa","أَسَدٌ ، فِيلٌ","asadun singa, fiilun gajah",[60,64,67,67,69,69,67,0]],
  ["🐒","Monyet","قِرْدٌ ، جَمَلٌ","qirdun monyet, jamalun unta",[65,65,64,64,62,62,60,0]],
  ["🐰","Kelinci","أَرْنَبٌ ، سَمَكَةٌ","arnabun kelinci, samakatun ikan",[60,64,67,72,71,69,67,0]],
  ["🐝","Lebah","بَطَّةٌ ، نَحْلَةٌ","battatun bebek, nahlatun lebah",[69,67,65,64,62,64,60,0]],
  ["🦒","Jerapah","هَيَّا هَيَّا !","hayya hayya, ayo ke safari!",[67,67,72,0,67,69,67,0]],
  ["🦜","Burung beo","نَتَعَلَّمُ العَرَبِيَّةَ","belajar bahasa Arab, riang sekali!",[65,69,67,64,62,67,60,0]]
];
const KETUK = 0.34;
let lagu = null; // {mode, gain, timer}
function nada(midi, kapan, lama, volume, jenis, tujuan){
  const o=audioCtx.createOscillator(), g=audioCtx.createGain();
  o.type=jenis; o.frequency.value=440*Math.pow(2,(midi-69)/12);
  g.gain.setValueAtTime(.0001,kapan); g.gain.exponentialRampToValueAtTime(volume,kapan+.02);
  g.gain.exponentialRampToValueAtTime(.0001,kapan+lama);
  o.connect(g); g.connect(tujuan); o.start(kapan); o.stop(kapan+lama+.02);
}
function stopLagu(){
  if(!lagu)return;
  clearTimeout(lagu.timer); lagu.gain.disconnect(); lagu=null; tandaiTombol();
}
function mulaiLagu(mode){ // mode: "karaoke" (sekali) atau "latar" (berulang, pelan)
  stopLagu();
  try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();audioCtx.resume();}
  catch(e){alert("Audio belum didukung browser ini.");return;}
  const gain=audioCtx.createGain(); gain.gain.value=mode==="latar"?0.35:1; gain.connect(audioCtx.destination);
  lagu={mode,gain,timer:null}; tandaiTombol(); mainkanBaris(0);
}
function mainkanBaris(i){
  if(!lagu)return;
  if(i>=BAIT.length){ if(lagu.mode!=="latar"){stopLagu();return;} i=0; }
  const t=audioCtx.currentTime+.05;
  BAIT[i][4].forEach((n,k)=>{if(n)nada(n,t+k*KETUK,KETUK*(k===6?1.9:.9),.14,"triangle",lagu.gain);});
  [0,2,4,6].forEach(k=>nada(k%4?43:48,t+k*KETUK,KETUK*.8,.12,"sine",lagu.gain));
  if(lagu.mode==="karaoke")sorotBaris(i);
  lagu.timer=setTimeout(()=>mainkanBaris(i+1),KETUK*8*1000);
}
function sorotBaris(i){
  document.querySelectorAll(".lirik li").forEach((li,k)=>li.classList.toggle("aktif",k===i));
  $("#panggung").innerHTML=gambarHewan(BAIT[i][0],BAIT[i][1]);
}
function tandaiTombol(){
  const mode=lagu&&lagu.mode;
  $("#musicBtn").innerHTML=mode==="latar"?'⏸️ <span>Matikan musik</span>':'🎵 <span>Musik</span>';
  $("#playSong").textContent=mode==="karaoke"?"⏹️ Berhenti":"▶️ Putar Lagu";
  if(mode!=="karaoke")document.querySelectorAll(".lirik li").forEach(li=>li.classList.remove("aktif"));
}
function showSong(){show("song");}
function tombolLagu(){lagu&&lagu.mode==="karaoke"?stopLagu():mulaiLagu("karaoke");}
$("#lirik").innerHTML=BAIT.map(b=>`<li><b class="arabic">${b[2]}</b><small>${b[3]}</small></li>`).join("");
$("#panggung").innerHTML=gambarHewan(BAIT[0][0],BAIT[0][1]);
$("#musicBtn").addEventListener("click",()=>lagu?stopLagu():mulaiLagu("latar"));
tandaiTombol();
