(function(){
var d=document,de=d.documentElement,rm=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
de.classList.add("js-rv");
function ready(f){d.readyState!=="loading"?f():d.addEventListener("DOMContentLoaded",f)}
/* inline SVG shapes (brand colours via currentColor) */
var SH={
 ring:'<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7"><circle cx="50" cy="50" r="40"/></svg>',
 plus:'<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"><path d="M50 12v76M12 50h76"/></svg>',
 dots:'<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="14" cy="14" r="6"/><circle cx="50" cy="14" r="6"/><circle cx="86" cy="14" r="6"/><circle cx="14" cy="50" r="6"/><circle cx="50" cy="50" r="6"/><circle cx="86" cy="50" r="6"/><circle cx="14" cy="86" r="6"/><circle cx="50" cy="86" r="6"/><circle cx="86" cy="86" r="6"/></svg>',
 wave:'<svg viewBox="0 0 120 40" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M6 20c14-22 24 22 38 0s24 22 38 0 24 22 32 0"/></svg>',
 tri:'<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"><path d="M50 12 90 84H10z"/></svg>',
 spark:'<svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 4c4 28 18 42 46 46-28 4-42 18-46 46-4-28-18-42-46-46 28-4 42-18 46-46z"/></svg>',
 half:'<svg viewBox="0 0 100 50" fill="currentColor"><path d="M0 50a50 50 0 0 1 100 0z"/></svg>',
 orb:'<svg viewBox="0 0 100 100"><defs><radialGradient id="g" cx="35%" cy="30%"><stop offset="0" stop-color="currentColor" stop-opacity=".9"/><stop offset="1" stop-color="currentColor" stop-opacity=".15"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="url(#g)"/></svg>'
};
var KINDS=["ring","plus","dots","wave","tri","spark","half","orb"],COLS=["blue","rose","apricot","mint","lav"];
function rnd(i,k){var x=Math.sin(i*97.13+k*31.7)*10000;return x-Math.floor(x)}
function addShapes(host,n,seed,opts){
 opts=opts||{};
 for(var i=0;i<n;i++){
  var k=KINDS[Math.floor(rnd(seed,i)*KINDS.length)],c=COLS[Math.floor(rnd(seed+3,i)*COLS.length)];
  var s=d.createElement("span");s.className="sh c-"+c;s.setAttribute("aria-hidden","true");s.innerHTML=SH[k];
  var side=i%2?"inset-inline-start":"inset-inline-end",w=28+Math.floor(rnd(seed+7,i)*56);
  s.style.cssText=side+":"+(2+Math.floor(rnd(seed+1,i)*14))+"%;top:"+(6+Math.floor(rnd(seed+5,i)*78))+"%;width:"+w+"px;--rot:"+Math.floor(rnd(seed+9,i)*60-30)+"deg;--dur:"+(7+Math.floor(rnd(seed+2,i)*7))+"s;--dl:-"+Math.floor(rnd(seed+4,i)*6)+"s";
  s.dataset.sp=(.05+rnd(seed+6,i)*.18).toFixed(3);s.dataset.dp=(8+rnd(seed+8,i)*22).toFixed(0);
  host.appendChild(s);
 }
}
ready(function(){
 var sp=d.createElement("div");sp.id="sp";d.body.appendChild(sp);
 var t=0;function pr(){var h=de.scrollHeight-innerHeight;sp.style.transform="scaleX("+(h>0?Math.min(1,scrollY/h):0)+")";t=0}
 /* shapes */
 var shapes=[];
 if(!rm){
  d.querySelectorAll(".hero-lt").forEach(function(h,i){addShapes(h,6,11+i)});
  d.querySelectorAll(".sec").forEach(function(h,i){addShapes(h,3,40+i*3)});
  d.querySelectorAll(".cta").forEach(function(h,i){addShapes(h,3,90+i)});
  d.querySelectorAll("main.page .ph1, .pf-hero").forEach(function(h,i){if(getComputedStyle(h).position!=="static")addShapes(h,2,70+i)});
  shapes=[].slice.call(d.querySelectorAll(".sh"));
 }
 var mx=0,my=0,tick=0;
 function frame(){
  tick=0;var vh=innerHeight;
  for(var i=0;i<shapes.length;i++){
   var s=shapes[i],host=s.parentNode,r=host.getBoundingClientRect();
   if(r.bottom<-200||r.top>vh+200)continue;
   var off=(r.top+r.height/2-vh/2)*parseFloat(s.dataset.sp);
   var dp=parseFloat(s.dataset.dp);
   s.style.setProperty("--py",(off+(my*dp*.6)).toFixed(1)+"px");
   s.style.setProperty("--px",(mx*dp).toFixed(1)+"px");
  }
 }
 function req(){if(!tick)tick=requestAnimationFrame(frame)}
 addEventListener("scroll",function(){t||(t=requestAnimationFrame(pr));req()},{passive:true});pr();req();addEventListener("resize",req);
 /* mouse: shapes drift, hero light follows, cursor glow */
 if(fine&&!rm){
  var cg=d.createElement("div");cg.id="cg";d.body.appendChild(cg);
  var gx=0,gy=0,tx=0,ty=0,run=0;
  function glow(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;cg.style.transform="translate3d("+gx+"px,"+gy+"px,0)";run=Math.abs(tx-gx)+Math.abs(ty-gy)>.5?requestAnimationFrame(glow):0}
  addEventListener("mousemove",function(e){
   mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5);tx=e.clientX;ty=e.clientY;d.body.classList.add("cg-on");
   if(!run)run=requestAnimationFrame(glow);req();
   var h=d.querySelector(".hero-lt");if(h){var r=h.getBoundingClientRect();h.style.setProperty("--hx",((e.clientX-r.left)/r.width*100).toFixed(1)+"%");h.style.setProperty("--hy",((e.clientY-r.top)/r.height*100).toFixed(1)+"%")}
  },{passive:true});
  d.addEventListener("mouseleave",function(){d.body.classList.remove("cg-on")});
  /* magnetic buttons */
  d.querySelectorAll(".btn-h,.btn.go,.b-btn-primary,.cta a,.hero-lt .btn").forEach(function(b){
   b.classList.add("mag");
   b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+"px,"+((e.clientY-r.top-r.height/2)*.25).toFixed(1)+"px)"});
   b.addEventListener("mouseleave",function(){b.style.transform=""});
  });
 }
 function mark(){
  var sel=".sec>div>*,.sec h2,.card,.cc,.jr .st,.cta,.ac-sec,.fx-wh,[class*=grid]>*";
  d.querySelectorAll(sel).forEach(function(e,i){if(!e.classList.contains("rv")&&e.getBoundingClientRect().top>innerHeight*.9){e.classList.add("rv");e.style.setProperty("--d",(i%4)*70+"ms")}});
  d.querySelectorAll(".card,.cc,.jr .st").forEach(function(e){e.classList.add("spot")});
  d.querySelectorAll(".rv:not(.in)").forEach(function(e){io.observe(e)});
 }
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.05});
 mark();setTimeout(mark,1200);setTimeout(mark,3000);
 d.addEventListener("mousemove",function(e){var c=e.target.closest&&e.target.closest(".spot");if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")},{passive:true});
 var hc=d.querySelector(".hero-lt .rounded-3xl");
 if(hc&&!rm&&fine){var hs=hc.closest("section");hs.addEventListener("mousemove",function(e){var r=hs.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;hc.style.transform="perspective(900px) rotateY("+x*8+"deg) rotateX("+-y*8+"deg)"});hs.addEventListener("mouseleave",function(){hc.style.transform=""})}
});
})();
