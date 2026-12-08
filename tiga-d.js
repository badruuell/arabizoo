// Efek 3D halaman depan: miring mengikuti kursor/sentuhan, bergoyang pelan saat diam
(()=>{
  const kotak=document.querySelector(".hero-art"), d=document.querySelector(".diorama");
  if(!kotak||!d||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  let terakhir=-9999;
  const miring=(x,y)=>{d.style.setProperty("--ry",(x*14).toFixed(2)+"deg");d.style.setProperty("--rx",(-y*9).toFixed(2)+"deg");};
  const batas=v=>Math.max(-1,Math.min(1,v));
  document.querySelector("#home").addEventListener("pointermove",e=>{
    const r=kotak.getBoundingClientRect(); terakhir=performance.now();
    miring(batas((e.clientX-r.left-r.width/2)/(r.width/2)),batas((e.clientY-r.top-r.height/2)/(r.height/2)));
  });
  const goyang=t=>{ if(t-terakhir>2500)miring(Math.sin(t/1800)*.55,Math.cos(t/2400)*.25); requestAnimationFrame(goyang); };
  requestAnimationFrame(goyang);
})();

// Ketuk hewan: salto, muncul nama Arab, dan diucapkan
(()=>{
  const NAMA={elephant:["فِيلٌ","fiilun · Gajah"],giraffe:["زَرَافَةٌ","zaraafatun · Jerapah"],lion:["أَسَدٌ","asadun · Singa"],parrot:["بَبَّغَاءُ","babbaghaa'u · Burung beo"]};
  const kotak=document.querySelector(".hero-art"); let timer;
  document.querySelectorAll(".hero-animal").forEach(el=>{
    const kunci=Object.keys(NAMA).find(k=>el.classList.contains(k)), [arab,arti]=NAMA[kunci];
    el.setAttribute("role","button"); el.tabIndex=0; el.setAttribute("aria-label",arti);
    const sapa=()=>{
      sapaHewan(el);
      let balon=kotak.querySelector(".balon");
      if(!balon){balon=document.createElement("div");balon.className="balon";kotak.appendChild(balon);}
      balon.innerHTML=`<b class="arabic">${arab}</b><small>${arti}</small>`;
      clearTimeout(timer); timer=setTimeout(()=>balon.remove(),2800);
      if("speechSynthesis" in window)speak(arab);
    };
    el.addEventListener("click",sapa);
    el.addEventListener("keydown",e=>{if(e.key==="Enter")sapa();});
  });
})();
