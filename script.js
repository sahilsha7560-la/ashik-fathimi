/* ===== EDIT THESE ===== */
var GROOM = "Ashik S";
var BRIDE = "Fathimi N";

/* Nikah: Sunday 17 Jan 2027, 11:30 AM IST (card says 11:30 AM - 12:00 noon). */
var NIKAH_START = "2027-01-17T11:30:00+05:30";
var NIKAH_DURATION_MIN = 30;   /* calendar event length */
var VENUE = "Fizaka Auditorium, Puthentheruvu";

/* "View Location" button. Replace with the exact Google Maps share link if you have one. */
var MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Fizaka Auditorium, Puthentheruvu");

/* Wishes are sent to this WhatsApp number (country code 91 + number). */
var WHATSAPP_NUMBER = "917594064467";
/* ====================== */
(function(){
  var NIKAH_DATE = "2027-01-17";
  var names = "Ashik & Fathimi";
  var env = document.getElementById("env");
  var music = document.getElementById("bgMusic"), mt = document.getElementById("mtoggle");

  /* envelope: lock scroll until opened; music starts only on this tap */
  function lock(on){document.documentElement.style.overflow=on?"hidden":"";document.body.style.overflow=on?"hidden":""}
  lock(true);
  var opened=false;
  function openEnv(){
    if(opened)return; opened=true;
    env.classList.add("open"); env.setAttribute("aria-hidden","true");
    lock(false);
    document.body.classList.add("shown");
    if(music){
      music.volume=0.8;
      var p=music.play();
      var ok=function(){if(mt){mt.hidden=false;mt.classList.remove("off");mt.setAttribute("aria-label","Pause music")}};
      var no=function(){if(mt){mt.hidden=false;mt.classList.add("off");mt.setAttribute("aria-label","Play music")}};
      if(p&&p.then)p.then(ok).catch(no);else ok();
    }
    setTimeout(function(){env.style.display="none"},1300);
  }
  if(mt)mt.addEventListener("click",function(){
    if(music.paused){music.play().then(function(){mt.classList.remove("off");mt.setAttribute("aria-label","Pause music")}).catch(function(){})}
    else{music.pause();mt.classList.add("off");mt.setAttribute("aria-label","Play music")}
  });
  var sd=document.getElementById("scrolldn");
  if(sd)sd.addEventListener("click",function(){document.getElementById("story").scrollIntoView({behavior:"smooth",block:"start"})});
  env.addEventListener("click",openEnv);
  env.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();openEnv()}});

  /* countdown */
  var cd=document.querySelectorAll("#cd b"), cdnote=document.getElementById("cdnote");
  var hasTime=!!NIKAH_START && !isNaN(new Date(NIKAH_START));
  function pad(x){return String(x).padStart(2,"0")}
  function tick(){
    var v;
    if(hasTime){
      var d=new Date(NIKAH_START)-new Date(); if(d<0)d=0;
      v=[Math.floor(d/864e5),Math.floor(d/36e5)%24,Math.floor(d/6e4)%60,Math.floor(d/1e3)%60].map(pad);
    }else{
      /* date-only fallback: whole days to 17 Jan 2027 (IST); no time of day is assumed */
      var t=Date.parse(NIKAH_DATE+"T00:00:00+05:30"), n=Date.now();
      var days=Math.max(0,Math.ceil((t-n)/864e5));
      v=[pad(days),"--","--","--"]; if(cdnote){cdnote.textContent="Live countdown begins once the Nikah time is confirmed.";cdnote.hidden=false}
    }
    v.forEach(function(x,i){if(cd[i].textContent!==x){cd[i].textContent=x;if(hasTime&&i===3){cd[i].classList.remove("pop");void cd[i].offsetWidth;cd[i].classList.add("pop")}}});
  }
  tick(); setInterval(tick,1000);

  /* scroll-reveal */
  var els=document.querySelectorAll(".fade,.slide-l,.slide-r");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
    els.forEach(function(e){io.observe(e)});
  }else els.forEach(function(e){e.classList.add("in")});

  /* January 2027 calendar: 1 Jan 2027 is a Friday; highlight Sun 17 Jan */
  (function(){
    var g=document.getElementById("calg"),H="";
    ["Su","Mo","Tu","We","Th","Fr","Sa"].forEach(function(d){H+='<div class="h">'+d+'</div>'});
    var first=new Date(2027,0,1).getDay(),n=31;
    for(var i=0;i<first;i++)H+='<div></div>';
    for(var d=1;d<=n;d++)H+='<div><div class="x'+(d===17?' on':'')+'"'+(d===17?' aria-label="Sunday, 17th January 2027"':'')+'>'+d+'</div></div>';
    g.innerHTML=H;

    var a=document.getElementById("addcal"),note=document.getElementById("calnote");
    if(hasTime){
      var s=new Date(NIKAH_START),e=new Date(s.getTime()+NIKAH_DURATION_MIN*6e4);
      var f=function(x){return x.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"")};
      a.href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("Nikah – "+names)+"&dates="+f(s)+"/"+f(e)+"&details="+encodeURIComponent("Nikah of "+names+" – 11:30 AM.\nLocation: "+MAP_URL)+"&location="+encodeURIComponent(VENUE);
      a.removeAttribute("aria-disabled"); if(note)note.hidden=true;
      if(cdnote)cdnote.hidden=false;
    }
  })();

  /* venue map button */
  (function(){
    var b=document.getElementById("viewloc"),n=document.getElementById("locnote");
    if(MAP_URL){b.href=MAP_URL;b.removeAttribute("aria-disabled");if(n)n.hidden=true}
  })();

  /* wishes: opens WhatsApp with the message pre-filled for the family's number */
  var wf=document.getElementById("wform");
  if(wf){
    var werr=document.getElementById("werr");
    wf.addEventListener("submit",function(ev){
      ev.preventDefault();
      var n=document.getElementById("wn"),m=document.getElementById("wm");
      var name=n.value.trim().slice(0,60),msg=m.value.trim().slice(0,400);
      werr.textContent="";
      if(name.length<2){werr.textContent="Please enter your name.";n.focus();return}
      if(msg.length<2){werr.textContent="Please write your wishes.";m.focus();return}
      var text="Wishes for Ashik & Fathimi \u2728\n\n"+msg+"\n\n\u2014 "+name;
      var url="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(text);
      var w=window.open(url,"_blank");
      if(w){try{w.opener=null}catch(e){}}else window.location.href=url;
      n.value="";m.value="";
    });
  }
})();
