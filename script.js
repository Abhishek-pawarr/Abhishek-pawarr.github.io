const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();


// Lightweight animated particle network for the hero background.
(() => {
  const canvas = document.querySelector('.particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, points = [], raf = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resize(){
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count = Math.max(28, Math.min(75, Math.floor(width*height/17000)));
    points = Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24,r:Math.random()*1.5+.6}));
    draw();
  }
  function draw(){
    ctx.clearRect(0,0,width,height);
    for(const p of points){
      if(!reduceMotion){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;}
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(65,139,255,.9)';ctx.shadowBlur=10;ctx.shadowColor='rgba(44,119,255,.9)';ctx.fill();ctx.shadowBlur=0;
    }
    for(let i=0;i<points.length;i++)for(let k=i+1;k<points.length;k++){
      const a=points[i],b=points[k],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
      if(d<145){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(55,111,255,${(1-d/145)*.28})`;ctx.lineWidth=1;ctx.stroke();}
    }
    if(!reduceMotion)raf=requestAnimationFrame(draw);
  }
  window.addEventListener('resize',()=>{cancelAnimationFrame(raf);resize()},{passive:true});
  resize();
})();
