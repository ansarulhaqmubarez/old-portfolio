(function(){
var d=document,de=d.documentElement,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
de.classList.add("js-rv");try{localStorage.setItem("am-mode","light")}catch(e){}de.dataset.theme="light";new MutationObserver(function(){if(de.dataset.theme!=="light")de.dataset.theme="light"}).observe(de,{attributes:true,attributeFilter:["data-theme"]});
function ready(f){d.readyState!=="loading"?f():d.addEventListener("DOMContentLoaded",f)}
ready(function(){
 var sp=d.createElement("div");sp.id="sp";d.body.appendChild(sp);
 var t=0;function pr(){var h=de.scrollHeight-innerHeight;sp.style.transform="scaleX("+(h>0?Math.min(1,scrollY/h):0)+")";t=0}
 addEventListener("scroll",function(){t||(t=requestAnimationFrame(pr))},{passive:true});pr();
 function mark(){
  var sel=".sec>div>*,.sec h2,.card,.cc,.jr .st,.cta,.ac-sec,.fx-wh,[class*=grid]>*";
  d.querySelectorAll(sel).forEach(function(e,i){if(!e.classList.contains("rv")&&e.getBoundingClientRect().top>innerHeight*.9){e.classList.add("rv");e.style.setProperty("--d",(i%4)*70+"ms")}});
  d.querySelectorAll(".card,.cc,.jr .st").forEach(function(e){e.classList.add("spot")});
  io.disconnect&&0;d.querySelectorAll(".rv:not(.in)").forEach(function(e){io.observe(e)});
 }
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.05});
 mark();setTimeout(mark,1200);setTimeout(mark,3000);
 d.addEventListener("mousemove",function(e){var c=e.target.closest&&e.target.closest(".spot");if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")},{passive:true});
 var hc=d.querySelector(".hero-lt .rounded-3xl");
 if(hc&&!rm&&matchMedia("(hover:hover)").matches){var hs=hc.closest("section");hs.addEventListener("mousemove",function(e){var r=hs.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;hc.style.transform="perspective(900px) rotateY("+x*8+"deg) rotateX("+-y*8+"deg)"});hs.addEventListener("mouseleave",function(){hc.style.transform=""})}
});
})();
