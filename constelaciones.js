// Fondo animado de constelaciones (canvas). Las estrellas se mueven, se unen con líneas y reaccionan al mouse.
(function(){
const c=document.createElement("canvas");c.id="cielo";document.body.prepend(c);
const x=c.getContext("2d");let w,h,P=[],fx=null;const m={x:-999,y:-999};
const reducir=false; // siempre en movimiento
function rs(){w=c.width=innerWidth;h=c.height=innerHeight;
 const n=Math.min(150,Math.floor(w*h/10000));
 P=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.7,vy:(Math.random()-.5)*.7,r:Math.random()*1.7+.6,t:Math.random()*6.28}))}
addEventListener("resize",rs);
addEventListener("mousemove",e=>{m.x=e.clientX;m.y=e.clientY});
addEventListener("touchmove",e=>{m.x=e.touches[0].clientX;m.y=e.touches[0].clientY},{passive:true});
function f(){
 x.clearRect(0,0,w,h);
 for(const p of P){if(!reducir){p.x+=p.vx;p.y+=p.vy}p.t+=.035;
  if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1}
 for(let i=0;i<P.length;i++){
  for(let j=i+1;j<P.length;j++){
   const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);
   if(d<125){x.strokeStyle=`rgba(120,205,255,${(1-d/125)*.5})`;x.lineWidth=1;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}}
  const dm=Math.hypot(P[i].x-m.x,P[i].y-m.y);
  if(dm<170){x.strokeStyle=`rgba(242,177,52,${(1-dm/170)*.8})`;x.lineWidth=1.2;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(m.x,m.y);x.stroke()}}
 for(const p of P){x.fillStyle=`rgba(255,255,255,${.65+.35*Math.sin(p.t)})`;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
 if(!reducir){
  if(!fx&&Math.random()<.004)fx={x:Math.random()*w*.8,y:Math.random()*h*.4,l:0};
  if(fx){fx.x+=9;fx.y+=4.5;fx.l++;const g=x.createLinearGradient(fx.x,fx.y,fx.x-110,fx.y-55);
   g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(1,"rgba(255,255,255,0)");
   x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(fx.x,fx.y);x.lineTo(fx.x-110,fx.y-55);x.stroke();
   if(fx.l>70)fx=null}}
 requestAnimationFrame(f)}
rs();f();
})();
