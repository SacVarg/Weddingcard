/* Edit event details, gallery photos and optional music here. All times use India Standard Time. */
const CONFIG={
  timezone:"Asia/Kolkata",
  musicSrc: "assets/music.mp3",, // Add a licensed audio file path, e.g. "assets/music.mp3", to enable the music control.
  galleryImages:[], // Add image paths here after uploading photos, e.g. ["assets/gallery/photo-1.jpg"].
  livestreamUrl:"", // Add the broadcast URL only when it is ready.
  events:[
    {id:"engagement",type:"ENGAGEMENT",title:"Engagement",day:"Monday",date:"28 December 2026",dateShort:"28",month:"DEC",time:"4:30 PM",start:"2026-12-28T16:30:00+05:30",end:"2026-12-28T17:30:00+05:30",venue:"Little Flower Church",place:"Kurumassery",map:"Little Flower Church, Kurumassery, Kerala, India"},
    {id:"engagement-reception",type:"ENGAGEMENT RECEPTION",title:"Engagement Reception",day:"Monday",date:"28 December 2026",dateShort:"28",month:"DEC",time:"6:30 PM",start:"2026-12-28T18:30:00+05:30",end:"2026-12-28T21:30:00+05:30",venue:"Kurumassery Community Panchayath Hall",place:"Kurumassery",map:"Kurumassery Community Panchayath Hall, Kurumassery, Kerala, India"},
    {id:"wedding",type:"HOLY MATRIMONY",title:"Wedding Ceremony",day:"Saturday",date:"02 January 2027",dateShort:"02",month:"JAN",time:"2:30 PM",start:"2027-01-02T14:30:00+05:30",end:"2027-01-02T16:00:00+05:30",venue:"Galeelakunnu St. Mary's Jacobite Syrian Church",place:"Ooramana",map:"Galeelakunnu St. Mary's Jacobite Syrian Church, Ooramana, Kerala, India",featured:true},
    {id:"wedding-reception",type:"WEDDING RECEPTION",title:"Wedding Reception",day:"Saturday",date:"02 January 2027",dateShort:"02",month:"JAN",time:"6:30 PM",start:"2027-01-02T18:30:00+05:30",end:"2027-01-02T22:00:00+05:30",venue:"The ARC Convention Center",place:"Poothrika, Aikaranad South",map:"The ARC Convention Center, Poothrika, Aikaranad South, Kerala, India"}
  ]
};
const $=(selector,root=document)=>root.querySelector(selector);
const mapUrl=place=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place);
const make=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;};
function buildEvents(){
  const list=$("#event-list");
  CONFIG.events.forEach(event=>{
    const card=make("article","event-card"+(event.featured?" featured":""));
    card.append(make("span","event-type",event.type));
    card.append(make("h3","",event.title));
    card.append(make("p","event-date",event.day+" · "+event.date));
    card.append(make("p","event-time",event.time+" · INDIA STANDARD TIME"));
    card.append(make("p","event-place",event.venue+" · "+event.place));
    const actions=make("div","event-actions");
    const directions=make("a","small-link","Venue directions ↗");
    directions.href=mapUrl(event.map);directions.target="_blank";directions.rel="noopener noreferrer";
    actions.append(directions);card.append(actions);list.append(card);
  });
}
function buildVenues(){
  const list=$("#venue-list");
  CONFIG.events.forEach(event=>{
    const card=make("article","venue-card");
    const details=make("div","venue-details");
    details.append(make("span","venue-type",event.type));
    details.append(make("h3","",event.venue));
    details.append(make("p","",event.date+" · "+event.time+" IST"));
    details.append(make("p","",event.place));
    const link=make("a","small-link","Directions ↗");
    link.href=mapUrl(event.map);link.target="_blank";link.rel="noopener noreferrer";
    details.append(link);
    const qrWrap=make("div","qr-wrap");
    const qr=make("div","qr-code");qr.setAttribute("role","img");qr.setAttribute("aria-label","QR code for directions to "+event.venue);
    qrWrap.append(qr,make("span","qr-caption","SCAN FOR DIRECTIONS"));
    card.append(details,qrWrap);list.append(card);
    if(window.QRCode){new QRCode(qr,{text:mapUrl(event.map),width:98,height:98,colorDark:"#10251a",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});}
    else{qr.textContent="QR unavailable";qr.setAttribute("role","note");}
  });
}
function updateCountdown(){
  const target=new Date("2027-01-02T14:30:00+05:30").getTime();
  const remaining=Math.max(0,target-Date.now());
  const values=[Math.floor(remaining/86400000),Math.floor(remaining%86400000/3600000),Math.floor(remaining%3600000/60000),Math.floor(remaining%60000/1000)];
  ["days","hours","minutes","seconds"].forEach((id,index)=>{const node=$("#"+id);if(node)node.textContent=String(values[index]).padStart(2,"0");});
}
function escapeIcs(value){return String(value).replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");}
function toIcsDate(value){return new Date(value).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");}
function downloadCalendar(){
  const now=toIcsDate(new Date().toISOString());
  const events=CONFIG.events.map(event=>[
    "BEGIN:VEVENT","UID:"+event.id+"-merin-gheevar-2027@sacvarg.github.io","DTSTAMP:"+now,
    "DTSTART:"+toIcsDate(event.start),"DTEND:"+toIcsDate(event.end),
    "SUMMARY:"+escapeIcs(event.title+" — Merin & Gheevar"),
    "LOCATION:"+escapeIcs(event.venue+", "+event.place+", Kerala, India"),
    "DESCRIPTION:"+escapeIcs("With love, Merin & Gheevar invite you to celebrate with their families."),
    "END:VEVENT"
  ].join("\r\n"));
  const content=["BEGIN:VCALENDAR","VERSION:2.0","CALSCALE:GREGORIAN","PRODID:-//Merin and Gheevar//Wedding Invitation//EN","METHOD:PUBLISH",...events,"END:VCALENDAR"].join("\r\n");
  const blob=new Blob([content],{type:"text/calendar;charset=utf-8"}),url=URL.createObjectURL(blob),anchor=make("a");
  anchor.href=url;anchor.download="Merin-and-Gheevar-Celebrations.ics";document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function setupGallery(){
  const toggle=$("#gallery-toggle"),panel=$("#gallery-panel"),grid=$("#gallery-grid"),empty=$("#gallery-empty");
  toggle.addEventListener("click",()=>{
    const opening=panel.hidden;panel.hidden=!opening;toggle.setAttribute("aria-expanded",String(opening));
    toggle.innerHTML=opening?'Close the photo gallery <span>−</span>':'Open the photo gallery <span>＋</span>';
    if(opening)panel.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"nearest"});
  });
  CONFIG.galleryImages.forEach((src,index)=>{
    const img=make("img");img.src=src;img.alt="Merin and Gheevar — memory "+(index+1);img.loading="lazy";grid.append(img);
  });
  if(CONFIG.galleryImages.length)empty.hidden=true;
}
function setupMusic(){
  if(!CONFIG.musicSrc)return;
  const audio=make("audio");audio.src=CONFIG.musicSrc;audio.loop=true;audio.preload="none";document.body.append(audio);
  const button=$("#music-toggle");button.hidden=false;
  button.addEventListener("click",async()=>{
    if(audio.paused){try{await audio.play();button.setAttribute("aria-pressed","true");button.querySelector("span").textContent="Pause";}catch(error){button.setAttribute("aria-pressed","false");}}
    else{audio.pause();button.setAttribute("aria-pressed","false");button.querySelector("span").textContent="Music";}
  });
}
function setupCurtain(){
  const curtain=$("#curtain"),open=$("#open");
  open.addEventListener("click",()=>{
    curtain.classList.add("open");document.body.classList.add("invitation-open");
    window.setTimeout(()=>{curtain.hidden=true;$("#home").setAttribute("tabindex","-1");$("#home").focus({preventScroll:true});},1250);
  });
}
function setupAnimations(){
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced||!window.gsap)return;
  if(window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
  gsap.from(".hero-kicker",{y:18,opacity:0,duration:1,delay:.2,ease:"power2.out"});
  gsap.from(".hero h1 span",{y:45,opacity:0,duration:1.25,stagger:.18,delay:.35,ease:"power3.out"});
  gsap.from(".hero-subtitle,.hero-date,.hero-location",{y:15,opacity:0,duration:.8,stagger:.12,delay:.8,ease:"power2.out"});
  if(window.ScrollTrigger){
    gsap.utils.toArray(".section .eyebrow,.section h2,.journey-inner h2,.journey-intro,.tradition-note,blockquote").forEach(el=>{
      gsap.from(el,{y:28,opacity:0,duration:.85,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
    });
    gsap.utils.toArray(".family-card,.journey-steps article,.event-card,.venue-card").forEach((el,index)=>{
      gsap.from(el,{y:32,opacity:0,duration:.8,delay:(index%4)*.07,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 91%",once:true}});
    });
    gsap.to(".hero-frame",{rotation:12,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
  }
}
document.addEventListener("DOMContentLoaded",()=>{
  setupCurtain();buildEvents();buildVenues();setupGallery();setupMusic();updateCountdown();
  window.setInterval(updateCountdown,1000);
  $("#calendar").addEventListener("click",downloadCalendar);
  setupAnimations();
});
