{
const work=[
 {f:"Video",cls:"video",k:"YouTube script · Hindi–English",t:"7 hidden signs your knee pain isn't arthritis",for:"Dr. Pulak Vatsya (AIIMS)",res:"Research, script, hook and packaging",url:"https://youtu.be/ThLb1UFG3T0",go:"Watch on YouTube ↗"},
 {f:"Video",cls:"video",k:"YouTube script · Hindi–English",t:"The fastest fix for knock knees, without surgery",for:"Dr. Pulak Vatsya (AIIMS)",res:"Research, script, hook and packaging",url:"https://youtu.be/CjKzEhZ_420",go:"Watch on YouTube ↗"},
 {f:"Video",cls:"video",k:"YouTube script · Hindi–English",t:"Are ₹1 lakh knee injections worth it?",for:"Dr. Pulak Vatsya (AIIMS)",res:"Research, script, hook and packaging",url:"https://youtu.be/O7-OywyFKA4",go:"Watch on YouTube ↗"},
 {f:"Newsletters",cls:"news",k:"Newsletter · ghostwritten",t:"A ₹400 crore bra",for:"Senior Marketing Manager, Swiggy",res:"Part of the run that took opens from 2–3% to 25%",url:"https://one-life-with-karan-rana.kit.com/posts/a-400-crore-bra",go:"Read the issue ↗"},
 {f:"Newsletters",cls:"news",k:"Newsletter · ghostwritten",t:"What do nipples have to do with growth?",for:"Senior Marketing Manager, Swiggy",res:"Marketing and brand storytelling",url:"https://one-life-with-karan-rana.kit.com/posts/what-do-nipples-have-to-do-with-growth",go:"Read the issue ↗"},
 {f:"Newsletters",cls:"news",k:"Newsletter · ghostwritten",t:"Mute any Diwali ad and guess the brand",for:"Senior Marketing Manager, Swiggy",res:"Marketing and brand storytelling",url:"https://one-life-with-karan-rana.kit.com/posts/mute-any-diwali-ad-and-guess-the-brand",go:"Read the issue ↗"},
 {f:"Newsletters",cls:"news",k:"Newsletter · ghostwritten",t:"I can sell you anything at a premium",for:"Senior Marketing Manager, Swiggy",res:"Marketing and brand storytelling",url:"https://one-life-with-karan-rana.kit.com/posts/i-can-sell-you-anything-at-a-premium",go:"Read the issue ↗"},
 {f:"LinkedIn",cls:"li",k:"LinkedIn · ghostwritten",t:"120K+ impressions in 15 days",for:"Client personal brands, Nov 2026",res:"88% of impressions from outside their network",url:"",go:""},
 {f:"Essays",cls:"essay",k:"Essays · my Substack",t:"Notes on culture, history and society",for:"Independent publication",res:"Researched, written and grown to 50 subscribers",url:"https://satwick.substack.com/",go:"Read on Substack ↗"},
 {f:"Ops",cls:"ops",k:"Content operations",t:"A publishing system, built from zero",for:"Hector Media · Content Operations Head",res:"SOPs and workflows across multiple clients",url:"",go:""}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const filters=["All","Video","Newsletters","LinkedIn","Essays","Ops"];
const chips=document.getElementById("chips"),cards=document.getElementById("cards");
let cur="All";
try{const s=localStorage.getItem("sb-filter");if(filters.includes(s))cur=s}catch(e){}
function render(){
  chips.innerHTML=filters.map(f=>`<button class="chip" type="button" id="chip-${f.toLowerCase()}" aria-pressed="${f===cur}" data-f="${f}">${f}</button>`).join("");
  cards.innerHTML=work.filter(w=>cur==="All"||w.f===cur).map((w,i)=>{
    const inner=`<div class="art ${w.cls}"><span class="k">${esc(w.k)}</span><span class="t">${esc(w.t)}</span>${w.cls==="video"?'<span class="play" aria-hidden="true"></span>':""}</div><div class="body"><span class="for">${esc(w.for)}</span><span class="res">${esc(w.res)}</span>${w.go?`<span class="go">${esc(w.go)}</span>`:""}</div>`;
    return w.url?`<a class="card" style="--i:${i}" href="${esc(w.url)}" target="_blank" rel="noopener">${inner}</a>`:`<div class="card" style="--i:${i}">${inner}</div>`;
  }).join("");
}
chips.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;cur=b.dataset.f;try{localStorage.setItem("sb-filter",cur)}catch(err){}render();document.getElementById("chip-"+cur.toLowerCase()).focus()});
render();
const copy=document.getElementById("copy");
copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("satwickbiradar07@gmail.com");copy.textContent="Copied ✓"}catch(e){copy.textContent="Select the address to copy"}setTimeout(()=>copy.textContent="Copy email",2200)});
}
{
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const side=document.querySelector(".side"),menuBtn=document.getElementById("menuBtn");
const setMenu=o=>{side.classList.toggle("open",o);menuBtn.setAttribute("aria-expanded",o);menuBtn.setAttribute("aria-label",o?"Close menu":"Open menu");document.body.classList.toggle("lock",o)};
menuBtn.addEventListener("click",()=>setMenu(!side.classList.contains("open")));
side.querySelectorAll("nav a,.cta").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
addEventListener("resize",()=>{if(innerWidth>899)setMenu(false)});

const prog=document.getElementById("prog"),totop=document.getElementById("totop");
let tick=false;
const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${max>0?scrollY/max:0})`;totop.classList.toggle("show",scrollY>700);tick=false};
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();
totop.addEventListener("click",()=>scrollTo({top:0,behavior:reduce?"auto":"smooth"}));

const groups=[".band h2",".lede",".r",".story",".step",".tcard",".about .skills span",".roles",".contact p",".mail",".links","#cards"];
const els=[];
groups.forEach(sel=>document.querySelectorAll(sel).forEach(el=>{
  if(el.closest(".hero"))return;
  const sib=[...el.parentElement.children].filter(c=>c.matches(sel));
  el.style.setProperty("--d",Math.min(sib.indexOf(el),8)*90+"ms");
  el.classList.add("reveal");els.push(el);
}));
const count=el=>{
  const m=el.textContent.trim().match(/^([\d.]+)(.*)$/);if(!m||reduce)return;
  const end=parseFloat(m[1]),dec=(m[1].split(".")[1]||"").length,suf=m[2],t0=performance.now(),dur=1300;
  const step=t=>{const p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);el.textContent=(end*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
};
if("IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;el.classList.add("in");io.unobserve(el);const f=el.querySelector(".fig2");if(f)count(f)}),{rootMargin:"0px 0px -8% 0px",threshold:.12});
  els.forEach(el=>io.observe(el));
  const links=[...document.querySelectorAll(".side nav a")];
  const spy=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+en.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
  document.querySelectorAll("main section[id]").forEach(s=>spy.observe(s));
}else els.forEach(el=>el.classList.add("in"));

const board=document.querySelector(".board");
if(board&&!reduce&&matchMedia("(hover:hover) and (pointer:fine)").matches){
  board.addEventListener("pointermove",e=>{const r=board.getBoundingClientRect();board.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5).toFixed(3));board.style.setProperty("--my",((e.clientY-r.top)/r.height-.5).toFixed(3))});
  board.addEventListener("pointerleave",()=>{board.style.setProperty("--mx",0);board.style.setProperty("--my",0)});
}
}
