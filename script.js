/* Invitation configuration: update event locations and optional media here. */
const CONFIG={
 timezone:"Asia/Kolkata",
 musicSrc:"assets/music.mp3",
 galleryImages:[],
 LIVESTREAM_URL:"",
 events:[
 {id:"engagement",type:"ENGAGEMENT",title:"Engagement",day:"Monday",date:"28 December 2026",dateShort:"28",month:"DEC",time:"4:30 PM",start:"2026-12-28T16:30:00+05:30",end:"2026-12-28T17:30:00+05:30",venue:"Little Flower Syro-Malabar Church, Kurumassery",locality:"Kurumassery, Kerala, India",mapUrl:"https://maps.app.goo.gl/yHXmB7n9RECbpUzg7?g_st=ac",tone:"rose"},
 {id:"engagement-reception",type:"ENGAGEMENT RECEPTION",title:"Engagement Reception",day:"Monday",date:"28 December 2026",dateShort:"28",month:"DEC",time:"6:30 PM",start:"2026-12-28T18:30:00+05:30",end:"2026-12-28T21:30:00+05:30",venue:"Kurumassery Community Panchayath Hall",locality:"Kurumassery, Kerala, India",mapUrl:"",tone:"saffron"},
 {id:"wedding",type:"WEDDING CEREMONY",title:"Wedding Ceremony",day:"Saturday",date:"02 January 2027",dateShort:"02",month:"JAN",time:"2:30 PM",start:"2027-01-02T14:30:00+05:30",end:"2027-01-02T16:00:00+05:30",venue:"Galeelakunnu St. Mary's Jacobite Syrian Church",locality:"Ooramana, Kerala, India",mapUrl:"",tone:"royal",featured:true},
 {id:"wedding-reception",type:"WEDDING RECEPTION",title:"Wedding Reception",day:"Saturday",date:"02 January 2027",dateShort:"02",month:"JAN",time:"6:30 PM",start:"2027-01-02T18:30:00+05:30",end:"2027-01-02T22:00:00+05:30",venue:"The ARC Convention Center",locality:"Poothrika, Aikaranad South, Kerala, India",mapUrl:"",tone:"teal"}
 ]};
const $=(s,r=document)=>r.querySelector(s);
const make=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const eventMap=e=>e.mapUrl||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(e.venue+" "+e.locality);
function buildEvents(){const root=$("#event-list");CONFIG.events.forEach(e=>{const c=make("article","event-card"+(e.featured?" featured":""));c.dataset.tone=e.tone;c.dataset.date=e.dateShort;c.style.setProperty("--event",({rose:"var(--rose)",saffron:"var(--saffron)",royal:"var(--gold)",teal:"var(--teal)"})[e.tone]);c.style.setProperty("--event2",e.tone==="royal"?"var(--violet)":"var(--coral)");c.append(make("span","event-type",e.type),make("h3","",e.title),make("p","event-date",e.day+" · "+e.date),make("p","event-time",e.time+" · INDIA STANDARD TIME"),make("p","event-place",e.venue+" · "+e.locality));const actions=make("div","event-actions");const a=make("a","small-link","Open in Maps ↗");a.href=eventMap(e);a.target="_blank";a.rel="noopener noreferrer";actions.append(a);c.append(actions);root.append(c)})}
function buildVenues(){const root=$("#venue-list");CONFIG.events.forEach(e=>{const c=make("article","venue-card"),d=make("div","venue-details");d.append(make("span","venue-type",e.type),make("h3","",e.venue),make("p","",e.date+" · "+e.time+" IST"),make("p","",e.locality));const a=make("a","small-link","Open in Maps ↗");a.href=eventMap(e);a.target="_blank";a.rel="noopener noreferrer";d.append(a);const wrap=make("div","qr-wrap"),qr=make("div","qr-code");qr.setAttribute("role","img");qr.setAttribute("aria-label","QR code for "+e.venue);wrap.append(qr,make("span","qr-caption","SCAN FOR DIRECTIONS"));c.append(d,wrap);root.append(c);if(window.QRCode)new QRCode(qr,{text:eventMap(e),width:112,height:112,colorDark:"#0E0624",colorLight:"#FFF6E0",correctLevel:QRCode.CorrectLevel.H});else qr.textContent="QR unavailable"})}
function updateCountdown(){const target=new Date("2027-01-02T14:30:00+05:30").getTime(),left=Math.max(0,target-Date.now()),v=[Math.floor(left/86400000),Math.floor(left%86400000/3600000),Math.floor(left%3600000/60000),Math.floor(left%60000/1000)];["days","hours","minutes","seconds"].forEach((id,i)=>{const n=$("#"+id);if(n){const next=String(v[i]).padStart(2,"0");if(n.textContent!==next){n.textContent=next;if(i===2)n.classList.add("tick");setTimeout(()=>n.classList.remove("tick"),500)}}})}
function icsEscape(s){return String(s).replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;")}
function icsDate(s){return new Date(s).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"")}
function downloadCalendar(){const stamp=icsDate(new Date().toISOString()),items=CONFIG.events.map(e=>["BEGIN:VEVENT","UID:"+e.id+"-merin-gheevar-2027@sacvarg.github.io","DTSTAMP:"+stamp,"DTSTART:"+icsDate(e.start),"DTEND:"+icsDate(e.end),"SUMMARY:"+icsEscape(e.title+" — Merin & Gheevar"),"LOCATION:"+icsEscape(e.venue+", "+e.locality),"URL:"+eventMap(e),"DESCRIPTION:"+icsEscape("With love, Merin & Gheevar invite you to celebrate with their families."),"END:VEVENT"].join("\r\n"));const blob=new Blob([["BEGIN:VCALENDAR","VERSION:2.0","CALSCALE:GREGORIAN","PRODID:-//Merin and Gheevar//Wedding Invitation//EN",...items,"END:VCALENDAR"].join("\r\n")],{type:"text/calendar;charset=utf-8"}),url=URL.createObjectURL(blob),a=make("a");a.href=url;a.download="Merin-and-Gheevar-Celebrations.ics";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)}
function setupGallery(){const b=$("#gallery-toggle"),p=$("#gallery-panel"),g=$("#gallery-grid");b.addEventListener("click",()=>{p.hidden=!p.hidden;b.setAttribute("aria-expanded",String(!p.hidden));b.textContent=p.hidden?"Open the photo gallery ＋":"Close the photo gallery −"});CONFIG.galleryImages.forEach((src,i)=>{const im=make("img");im.src=src;im.alt="Merin and Gheevar memory "+(i+1);im.loading="lazy";g.append(im)});if(CONFIG.galleryImages.length)$("#gallery-empty").hidden=true}
let weddingAudio=null,musicUserPaused=false,musicWasPlaying=false,musicAvailable=false,musicFadeTimer=0;
function fadeAudio(target,duration=900){if(!weddingAudio)return;clearInterval(musicFadeTimer);const start=weddingAudio.volume,steps=Math.max(1,Math.round(duration/50)),delta=(target-start)/steps;let n=0;musicFadeTimer=setInterval(()=>{n++;if(!weddingAudio)return;weddingAudio.volume=Math.max(0,Math.min(.5,start+delta*n));if(n>=steps){clearInterval(musicFadeTimer);weddingAudio.volume=target;if(target===0)weddingAudio.pause()}},50)}
async function playWeddingMusic(){if(!musicAvailable||!weddingAudio||musicUserPaused)return;try{weddingAudio.volume=0;await weddingAudio.play();fadeAudio(.5,2000);const b=$("#music-toggle");b.setAttribute("aria-pressed","true");b.setAttribute("aria-label","Pause wedding music");b.querySelector(".music-label").textContent="Playing"}catch(error){const b=$("#music-toggle");b.setAttribute("aria-pressed","false");b.setAttribute("aria-label","Play wedding music");b.querySelector(".music-label").textContent="Tap for music"}}
function setupMusic(){const src=CONFIG.musicSrc;if(!src)return;const audio=make("audio");weddingAudio=audio;audio.src=src;audio.loop=true;audio.preload="none";audio.volume=0;audio.addEventListener("error",()=>{musicAvailable=false;$("#music-toggle").hidden=true;audio.pause();audio.remove()},{once:true});document.body.append(audio);const b=$("#music-toggle");fetch(src,{method:"HEAD"}).then(response=>{if(!response.ok){b.hidden=true;audio.remove();return}musicAvailable=true;b.hidden=false}).catch(()=>{b.hidden=true;audio.remove()});b.addEventListener("click",async()=>{if(!musicAvailable)return;if(audio.paused){musicUserPaused=false;await playWeddingMusic()}else{musicUserPaused=true;fadeAudio(0,650);b.setAttribute("aria-pressed","false");b.setAttribute("aria-label","Play wedding music");b.querySelector(".music-label").textContent="Paused"}});document.addEventListener("visibilitychange",()=>{if(document.hidden){musicWasPlaying=!audio.paused;if(musicWasPlaying){clearInterval(musicFadeTimer);audio.pause()}}else if(musicWasPlaying&&!musicUserPaused){musicWasPlaying=false;playWeddingMusic()}})}

function setupLive(){const b=$("#watch-live");if(CONFIG.LIVESTREAM_URL){b.href=CONFIG.LIVESTREAM_URL;b.target="_blank";b.rel="noopener noreferrer";b.removeAttribute("aria-disabled");b.textContent="Watch Live ↗"}}
function setupCurtain(){const c=$("#curtain"),b=$("#open");document.body.classList.add("gate-locked");let dismissed=false;const dismiss=()=>{if(dismissed)return;dismissed=true;document.body.classList.remove("gate-locked");c.classList.add("open");playWeddingMusic();burst(innerWidth/2,innerHeight/2);makeSparkField();setTimeout(()=>{c.hidden=true;c.style.display="none";c.style.pointerEvents="none";$("#home").setAttribute("tabindex","-1");$("#home").focus({preventScroll:true})},1050)};b.addEventListener("click",dismiss);const fallback=setTimeout(()=>{b.disabled=false;b.style.pointerEvents="auto";b.setAttribute("aria-label","Tap to open the wedding invitation")},6000);window.addEventListener("pageshow",()=>{if(!dismissed)b.focus({preventScroll:true})},{once:true});}

function makeSparkField(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const n=low?10:24;for(let i=0;i<n;i++){const s=make("i","sparkle");s.style.left=(Math.random()*100)+"vw";s.style.top=(45+Math.random()*55)+"vh";s.style.animationDelay=(Math.random()*2)+"s";document.body.append(s);setTimeout(()=>s.remove(),5000)}}
function setupBlessing(){const lines=[...document.querySelectorAll(".verse-line")];if(!("IntersectionObserver"in window)){lines.forEach(x=>x.classList.add("lit"));return}const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){lines.forEach((line,i)=>setTimeout(()=>line.classList.add("lit"),i*360))}}),{threshold:.35});const target=$(".scripture");if(target)io.observe(target)}
function setupEventRail(){const rail=$("#event-list"),shell=$(".event-track-shell"),section=$("#events");if(!rail||!shell||!section||matchMedia("(max-width:999px)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const cards=[...rail.children];const update=()=>{const max=Math.max(0,rail.scrollWidth-innerWidth*.9);const rect=section.getBoundingClientRect();const span=Math.max(1,section.offsetHeight-innerHeight);const p=Math.min(1,Math.max(0,-rect.top/span));rail.style.transform="translate3d("+(-max*p)+"px,0,0)";};let busy=false;addEventListener("scroll",()=>{if(!busy){requestAnimationFrame(()=>{update();busy=false});busy=true}},{passive:true});const measure=()=>{const max=Math.max(0,rail.scrollWidth-innerWidth*.9);shell.style.height=(innerHeight+max+180)+"px";update()};measure();addEventListener("resize",measure);if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>{rail.style.willChange=entries.some(e=>e.isIntersecting)?"transform":"auto"});io.observe(section)}}
function setupFinale(){const final=$(".closing-section");if(!final||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let fired=false;const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&!fired){fired=true;const r=final.getBoundingClientRect();burst(innerWidth/2,Math.max(120,r.top+140));makeSparkField()}}),{threshold:.45});io.observe(final)}

let gl=null,program=null,raf=0,visible=true,sceneVisible=false,low=matchMedia("(max-width:600px)").matches||navigator.hardwareConcurrency<4;
function setupAurora(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const canvas=$("#aurora");try{gl=canvas.getContext("webgl",{alpha:true,antialias:false,powerPreference:"low-power"});if(!gl)return;const vs="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";const fs="precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform float s;void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv-.5;float w=sin(q.x*4.+t*.22+s*.0005)+cos(q.y*5.-t*.18)+sin((q.x+q.y)*4.+t*.13);float d=length(q);vec3 a=vec3(.055,.008,.16),b=vec3(.52,.04,.25),c=vec3(.03,.45,.43),v=vec3(.3,.12,.62);float f=smoothstep(-1.8,1.8,w+d);vec3 col=mix(a,b,smoothstep(.1,1.,w));col=mix(col,c,smoothstep(.2,1.6,sin(q.y*5.+t*.2)));col=mix(col,v,smoothstep(.4,1.7,cos(q.x*5.-t*.14)));float glow=exp(-length(uv-m)*4.);col+=vec3(.12,.06,.2)*glow;gl_FragColor=vec4(col*(.65+.35*f),.85);}";const shader=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh};program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("shader link");gl.useProgram(program);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(program,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);const resize=()=>{const d=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d);gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(gl.getUniformLocation(program,"r"),canvas.width,canvas.height)};resize();addEventListener("resize",resize);let mx=.5,my=.5,scroll=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight},{passive:true});addEventListener("scroll",()=>{scroll=scrollY},{passive:true});const frame=now=>{if(!visible||!sceneVisible)return;gl.uniform1f(gl.getUniformLocation(program,"t"),now*.001);gl.uniform2f(gl.getUniformLocation(program,"m"),mx,my);gl.uniform1f(gl.getUniformLocation(program,"s"),scroll);gl.drawArrays(gl.TRIANGLES,0,6);raf=requestAnimationFrame(frame)};const heroObserver=new IntersectionObserver(entries=>{sceneVisible=entries.some(entry=>entry.isIntersecting);if(sceneVisible&&visible)raf=requestAnimationFrame(frame);else cancelAnimationFrame(raf)},{rootMargin:"100px"});heroObserver.observe($("#home"));document.addEventListener("visibilitychange",()=>{visible=!document.hidden;if(visible&&sceneVisible)raf=requestAnimationFrame(frame);else cancelAnimationFrame(raf)})}catch(e){canvas.style.display="none";console.warn("Aurora fallback",e)}}
function burst(x,y){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const count=low?28:90;for(let i=0;i<count;i++){const p=make("i","burst-petal");p.style.left=x+"px";p.style.top=y+"px";p.style.setProperty("--dx",(Math.random()-.5)*innerWidth*.9+"px");p.style.setProperty("--dy",(Math.random()-.65)*innerHeight+"px");p.style.setProperty("--rot",Math.random()*720+"deg");p.style.setProperty("--h",["var(--rose)","var(--gold)","var(--teal)","var(--violet)"][i%4]);document.body.append(p);setTimeout(()=>p.remove(),1600)}}
function setupMotion(){const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduced)return;let lastY=scrollY,lastT=performance.now(),settleTimer=0;addEventListener("scroll",()=>{const now=performance.now(),dy=scrollY-lastY,dt=Math.max(16,now-lastT),velocity=Math.min(1,Math.abs(dy/dt)/2.5);document.documentElement.style.setProperty("--scroll-skew",(Math.sign(dy)*velocity*1.15)+"deg");document.documentElement.style.setProperty("--scroll-blur",(velocity*1.1)+"px");clearTimeout(settleTimer);settleTimer=setTimeout(()=>{document.documentElement.style.setProperty("--scroll-skew","0deg");document.documentElement.style.setProperty("--scroll-blur","0px")},130);lastY=scrollY;lastT=now},{passive:true});const progress=$(".progress"),cursor=$(".cursor-glow");let ticking=false;addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(()=>{progress.style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+"%";ticking=false});ticking=true}},{passive:true});addEventListener("pointermove",e=>{cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px"},{passive:true});const sections=["blessing","events","venues","live"].map(id=>$("#"+id)),links=[...document.querySelectorAll(".site-header nav a")];if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}}),{threshold:.35});sections.forEach(s=>io.observe(s))}document.querySelectorAll(".event-card,.family-card,.venue-card").forEach(el=>{el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.transform="perspective(900px) rotateX("+((e.clientY-r.top)/r.height-.5)*-4+"deg) rotateY("+((e.clientX-r.left)/r.width-.5)*4+"deg) translateY(-3px)"},{passive:true});el.addEventListener("pointerleave",()=>el.style.transform="")})}
document.addEventListener("DOMContentLoaded",()=>{buildEvents();buildVenues();setupCurtain();setupBlessing();setupEventRail();setupSceneTransitions();addMarquee();setupFinale();setupGallery();setupMusic();setupLive();setupAurora();setupMotion();updateCountdown();let countdownTimer=setInterval(updateCountdown,1000);document.addEventListener("visibilitychange",()=>{if(document.hidden){clearInterval(countdownTimer)}else{updateCountdown();countdownTimer=setInterval(updateCountdown,1000)}});$("#calendar").addEventListener("click",downloadCalendar);});

function setupSceneTransitions(){const scenes=[...document.querySelectorAll("main>section")];if(!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("reveal-scene");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -8% 0px"});scenes.forEach((s,i)=>{s.classList.add("transition-wipe");s.dataset.scene=i%5;io.observe(s)})}
function addMarquee(){const node=make("div","scene-marquee");node.setAttribute("aria-label","Holy Matrimony · 02.01.2027 · Merin & Gheevar");const span=make("span","","HOLY MATRIMONY　·　02.01.2027　·　MERIN & GHEEVAR　✧　HOLY MATRIMONY　·　02.01.2027　·　MERIN & GHEEVAR　✧");node.append(span);const events=$("#events");if(events)events.after(node);const venues=$("#venues");if(venues)venues.after(node.cloneNode(true))}


/* Second-pass reliability + cinematic scene dressing */
function setupCurtain(){
 const gate=$("#curtain"),button=$("#open"),home=$("#home");
 if(!gate||!button)return;
 document.body.classList.add("gate-locked");
 gate.hidden=false;gate.style.display="";gate.style.pointerEvents="auto";
 let opened=false;
 const openGate=()=>{
  if(opened)return;opened=true;
  /* Invoke play() directly in the trusted tap gesture. */
  playWeddingMusic();
  document.body.classList.remove("gate-locked");
  gate.classList.add("open");
  gate.setAttribute("aria-hidden","true");
  gate.removeAttribute("aria-modal");
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches){burst(innerWidth/2,innerHeight*.52);makeSparkField()}
  window.setTimeout(()=>{gate.hidden=true;gate.style.display="none";gate.style.visibility="hidden";gate.style.pointerEvents="none";gate.inert=true;home?.setAttribute("tabindex","-1");home?.focus({preventScroll:true})},850);
 };
 button.addEventListener("click",openGate);
 window.setTimeout(()=>{if(!opened){button.disabled=false;button.style.pointerEvents="auto";button.style.opacity="1"}},6000);
 window.addEventListener("pageshow",()=>{if(!opened)button.focus({preventScroll:true})},{once:true});
}
function setupMusic(){
 const button=$("#music-toggle"),src=CONFIG.musicSrc;
 if(!button||!src)return;
 const audio=make("audio");weddingAudio=audio;audio.src=src;audio.loop=true;audio.preload="metadata";audio.volume=0;document.body.append(audio);
 musicAvailable=true;musicUserPaused=false;musicWasPlaying=false;button.hidden=false;
 audio.addEventListener("error",()=>{musicAvailable=false;button.hidden=true;audio.pause();audio.remove()},{once:true});
 audio.load();
 button.addEventListener("click",()=>{
  if(!musicAvailable)return;
  if(audio.paused){musicUserPaused=false;playWeddingMusic()}
  else{musicUserPaused=true;fadeAudio(0,650);button.setAttribute("aria-pressed","false");button.setAttribute("aria-label","Play wedding music");button.querySelector(".music-label").textContent="Paused"}
 });
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden){musicWasPlaying=!audio.paused;if(musicWasPlaying){clearInterval(musicFadeTimer);audio.pause()}}
  else if(musicWasPlaying&&!musicUserPaused){musicWasPlaying=false;playWeddingMusic()}
 });
}
function setupSceneTransitions(){
 const scenes=[...document.querySelectorAll("main>section")];
 addSceneOrnaments();
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const types=["iris","kasavu","flood","ripple","curtain"];
 scenes.forEach((scene,i)=>{
  scene.classList.add("transition-wipe","scene-"+types[i%types.length]);
  scene.dataset.scene=types[i%types.length];
 });
 if(!("IntersectionObserver"in window)){scenes.forEach(s=>s.classList.add("reveal-scene"));return}
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("reveal-scene");io.unobserve(entry.target)}
 }),{threshold:.12,rootMargin:"0px 0px -8% 0px"});
 scenes.forEach(s=>io.observe(s));
}
function addSceneOrnaments(){
 const hero=$("#home"),final=$(".closing-section"),wedding=[...document.querySelectorAll(".event-card")].find(c=>c.dataset.tone==="royal");
 [hero,final].filter(Boolean).forEach(section=>{
  const garland=make("div","flower-garland");garland.setAttribute("aria-hidden","true");
  garland.innerHTML='<span>✿</span><i></i><span>❀</span><i></i><span>✿</span><i></i><span>❀</span><i></i><span>✿</span>';
  section.append(garland);
 });
 [hero,wedding].filter(Boolean).forEach(section=>{
  const mandala=make("div","scene-mandala");mandala.setAttribute("aria-hidden","true");mandala.innerHTML='<span>✺</span><i></i><b>✧</b>';section.append(mandala);
  const lamp=make("div","thookku-lamp");lamp.setAttribute("aria-hidden","true");lamp.innerHTML='<i></i><b></b><span></span>';section.append(lamp);
 });
 const blessing=$("#blessing");
 [blessing,wedding].filter(Boolean).forEach(section=>{const lotus=make("div","lotus-bloom");lotus.setAttribute("aria-hidden","true");lotus.innerHTML='<i></i><i></i><i></i><b>✧</b>';section.append(lotus)});
 document.querySelectorAll(".glass,.event-card,.venue-card").forEach(card=>card.classList.add("ornate-card"));
 const fields=[hero,final,...document.querySelectorAll(".event-card")].filter(Boolean);
 fields.forEach((section,index)=>{
  const field=make("div","ambient-petals");field.setAttribute("aria-hidden","true");
  const count=low?5:10;
  for(let i=0;i<count;i++){const petal=make("i","ambient-petal");petal.style.setProperty("--x",(Math.random()*100)+"%");petal.style.setProperty("--delay",(-Math.random()*18)+"s");petal.style.setProperty("--duration",(13+Math.random()*12)+"s");field.append(petal)}
  section.append(field);
 });
}
