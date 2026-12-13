/* Royal garden invitation opening — visual layer only. */
(()=>{
"use strict";
const INTRO_TIMING={paper:1,crest:1,lettering:3,pullback:4.5,columns:6.5,ambient:8,butterflies:8.5,heart:13,pan:16,couple:19,content:23};
const ASSETS=["arch.svg","foliage-left.svg","foliage-right.svg","balustrade.svg","bushes.svg","peacock.svg","water-strip.svg","crest.svg","couple.svg","parrot.svg","fern.svg","flower-spikes.svg","cactus-banana.svg","lotus-leaves.svg","water-strip.svg"];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const low=(navigator.hardwareConcurrency||4)<4;
const $=(s,r=document)=>r.querySelector(s);
const asset=name=>"assets/scene/"+name;
let stage,canvas,ctx,raf=0,started=false,done=false,particles=[],introStartedAt=0;
function preload(){return Promise.all(ASSETS.map(src=>new Promise(resolve=>{const im=new Image();im.onload=resolve;im.onerror=resolve;im.src=asset(src)})))}
function makeStage(){
 stage=document.createElement("div");stage.className="garden-intro";stage.setAttribute("aria-label","Royal garden wedding invitation opening");
 stage.innerHTML='<div class="garden-paper"></div><div class="garden-track"><div class="garden-panel garden-one"><img class="garden-arch" src="'+asset("arch.svg")+'" alt=""><img class="garden-crest" src="'+asset("crest.svg")+'" alt=""><div class="garden-hashtag">MERIN &amp; GHEEVAR<span></span></div><img class="garden-left" src="'+asset("foliage-left.svg")+'" alt=""><img class="garden-right" src="'+asset("foliage-right.svg")+'" alt=""><img class="garden-fern" src="'+asset("fern.svg")+'" alt=""><img class="garden-spikes-left" src="'+asset("flower-spikes.svg")+'" alt=""><img class="garden-spikes-right" src="'+asset("flower-spikes.svg")+'" alt=""><img class="garden-cactus-banana" src="'+asset("cactus-banana.svg")+'" alt=""><img class="garden-parrot" src="'+asset("parrot.svg")+'" alt=""><img class="garden-balustrade" src="'+asset("balustrade.svg")+'" alt=""><img class="garden-bushes" src="'+asset("bushes.svg")+'" alt=""><img class="garden-peacock" src="'+asset("peacock.svg")+'" alt=""><img class="garden-lotus" src="'+asset("lotus-leaves.svg")+'" alt=""><img class="garden-water" src="'+asset("water-strip.svg")+'" alt=""><canvas class="garden-butterflies" aria-hidden="true"></canvas></div><div class="garden-panel garden-two"><img class="garden-arch" src="'+asset("arch.svg")+'" alt=""><img class="garden-left" src="'+asset("foliage-left.svg")+'" alt=""><img class="garden-right" src="'+asset("foliage-right.svg")+'" alt=""><img class="garden-lotus" src="'+asset("lotus-leaves.svg")+'" alt=""><img class="garden-balustrade terracotta" src="'+asset("balustrade.svg")+'" alt=""><img class="garden-water" src="'+asset("water-strip.svg")+'" alt=""><img class="garden-couple" src="'+asset("couple.svg")+'" alt=""></div></div><div class="garden-caption"><span>MERIN &amp; GHEEVAR</span><small>A CELEBRATION OF LOVE &amp; FAITH</small></div><button class="garden-skip" type="button">Skip intro ↗</button>';
 document.body.append(stage);canvas=$(".garden-butterflies",stage);ctx=canvas.getContext("2d",{alpha:true});
}
function fitCanvas(){if(!canvas||!ctx)return;const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);ctx.setTransform(d,0,0,d,0,0)}
function initParticles(){const count=low?72:180;particles=Array.from({length:count},(_,i)=>({x:-.08-Math.random()*.25,y:.72+Math.random()*.35,size:1.1+Math.random()*2.3,phase:Math.random()*Math.PI*2,speed:.08+Math.random()*.15,heart:false,seed:i/count}))}
function heartPoint(t){return{x:16*Math.pow(Math.sin(t),3),y:13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)}}
function drawButterflies(progress,heart){
 if(!ctx||!canvas)return;const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);const now=performance.now()*.001;
 particles.forEach((p,i)=>{
  let tx=.14+progress*.78+p.seed*.13,ty=.72-progress*.68+p.seed*.08;
  if(heart){const q=heartPoint((i/particles.length)*Math.PI*2);tx=.5+q.x/42;ty=.36-q.y/42}
  const ease=.035; p.x+=(tx-p.x)*ease;p.y+=(ty-p.y)*ease;
  const x=p.x*w+Math.sin(now*1.4+p.phase)*2,y=p.y*h+Math.cos(now+p.phase)*2;
  const flap=.35+.65*Math.abs(Math.sin(now*(8+((i%7)*.8))+p.phase));
  ctx.save();ctx.translate(x,y);ctx.rotate(-.45);ctx.scale(flap,1);
  ctx.fillStyle="rgba(139,83,72,"+(.5+Math.sin(p.phase)*.12)+")";
  ctx.beginPath();ctx.ellipse(-p.size*.75,0,p.size*.8,p.size*.42,-.45,0,Math.PI*2);ctx.ellipse(p.size*.75,0,p.size*.8,p.size*.42,.45,0,Math.PI*2);ctx.fill();ctx.restore();
 });
}
function startCanvas(){fitCanvas();if(!particles.length)initParticles();const frame=now=>{if(done||document.hidden)return;const elapsed=now-introStartedAt;const p=Math.min(1,Math.max(0,(elapsed-8500)/4500));const heart=elapsed>=13000&&elapsed<16000;drawButterflies(p,heart);raf=requestAnimationFrame(frame)};raf=requestAnimationFrame(frame)}
function animate(el,keyframes,duration,delay=0,easing="cubic-bezier(.22,1,.36,1)"){if(!el||reduced)return;el.animate(keyframes,{duration,delay,easing,fill:"both"})}
function show(el){if(el)el.classList.add("is-visible")}
function finish(){if(done)return;done=true;sessionStorage.setItem("royalGardenIntroPlayed","1");cancelAnimationFrame(raf);stage.classList.add("garden-exit");document.body.classList.remove("garden-intro-active");setTimeout(()=>{stage.remove();revealContent()},900)}
function revealContent(){
 const sections=[...document.querySelectorAll("main>section")];
 sections.forEach((section,index)=>{
  section.style.setProperty("--garden-delay",(index*120)+"ms");
  section.classList.add("garden-scroll-scene");
  const frame=document.createElement("div");frame.className="garden-scroll-arch";frame.setAttribute("aria-hidden","true");section.prepend(frame);
 });
 if(reduced){sections.forEach(section=>section.classList.add("garden-scroll-in"));return}
 if(!("IntersectionObserver"in window)){sections.forEach(section=>section.classList.add("garden-scroll-in"));return}
 const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("garden-scroll-in");io.unobserve(entry.target)}
 }),{threshold:.12,rootMargin:"0px 0px -8% 0px"});
 sections.forEach(section=>io.observe(section));
}
function runTimeline(){
 if(started)return;started=true;sessionStorage.setItem("royalGardenIntroPlayed","1");introStartedAt=performance.now();document.body.classList.add("garden-intro-active");stage.classList.add("garden-running");
 if(reduced){stage.classList.add("garden-reduced");setTimeout(finish,2100);return}
 const one=$(".garden-one",stage),two=$(".garden-two",stage);
 setTimeout(()=>show($(".garden-crest",one)),INTRO_TIMING.crest*1000);
 setTimeout(()=>{$(".garden-crest",one)?.classList.add("crest-bloom");one.classList.add("crest-florals")},(INTRO_TIMING.crest+.7)*1000);
 setTimeout(()=>one.classList.add("letter-reveal"),INTRO_TIMING.lettering*1000);
 setTimeout(()=>one.classList.add("garden-pullback"),INTRO_TIMING.pullback*1000);
 setTimeout(()=>{one.classList.add("flowers-bloom");one.classList.add("garden-rise")},INTRO_TIMING.columns*1000);
 setTimeout(()=>one.classList.add("garden-ambient"),INTRO_TIMING.ambient*1000);
 setTimeout(()=>{startCanvas();one.classList.add("swarm-active")},INTRO_TIMING.butterflies*1000);
 setTimeout(()=>one.classList.add("heart-settle"),INTRO_TIMING.heart*1000);
 setTimeout(()=>{one.classList.add("heart-dissolve");stage.classList.add("garden-pan-right")},INTRO_TIMING.pan*1000);
 setTimeout(()=>two.classList.add("couple-walk"),INTRO_TIMING.couple*1000);
 setTimeout(finish,INTRO_TIMING.content*1000);
}
function preloadGate(){
 const gate=$("#curtain"),button=$("#open");if(!gate||!button)return;
 const note=document.createElement("p");note.className="garden-loader";note.textContent="Preparing your garden…";const target=$(".gate-glass",gate);target?.append(note);
 let ready=false;preload().then(()=>{ready=true;note.textContent="Your invitation is ready";button.disabled=false;button.classList.remove("garden-loading")});
 button.disabled=true;button.classList.add("garden-loading");
 button.addEventListener("click",()=>{if(!ready){button.disabled=false;note.textContent="Opening your invitation…"}},{once:false});
}
function init(){
 makeStage();preloadGate();
 const skip=$(".garden-skip",stage);skip.addEventListener("click",finish);
 const button=$("#open");button?.addEventListener("click",()=>{if(started)return;setTimeout(runTimeline,120)},{once:true});
 addEventListener("resize",fitCanvas,{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else if(started&&!done)startCanvas()});
 if(sessionStorage.getItem("royalGardenIntroPlayed")==="1"){stage.remove();done=true;revealContent();return}
 // finish() records the session flag for both the full sequence and Skip intro.
}
window.setupAurora=()=>{};window.setupFinale=()=>{};
document.addEventListener("DOMContentLoaded",init,{once:true});
})();
