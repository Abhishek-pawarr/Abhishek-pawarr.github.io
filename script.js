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


// Each character in the hero name performs an orbit animation when tapped.
(() => {
  const name = document.querySelector('.hero-name'); if (!name) return;
  const raw = name.textContent.trim(); name.textContent = '';
  [...raw].forEach(ch => {
    const span = document.createElement('span'); span.className = ch === ' ' ? 'letter space' : 'letter'; span.textContent = ch === ' ' ? '\u00a0' : ch;
    if (ch !== ' ') {
      span.tabIndex = 0; span.setAttribute('role','button'); span.setAttribute('aria-label',`Animate letter ${ch}`);
      const orbit = () => { span.classList.remove('orbiting'); void span.offsetWidth; span.classList.add('orbiting'); setTimeout(()=>span.classList.remove('orbiting'),1200); };
      span.addEventListener('click',orbit); span.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();orbit();}});
    }
    name.appendChild(span);
  });
})();

// Clickable project cards and hero icons open animated project-detail panels.
(() => {
 const modal=document.getElementById('project-modal'); if(!modal)return;
 const title=document.getElementById('modal-title'), body=document.getElementById('modal-body');
 const cards=[...document.querySelectorAll('.project-card')];
 const data=[
  {title:'Industrial Time-Series Forecasting',desc:'My MSc thesis project with industrial partner Fratelli Tanzi. I analysed more than 100,000 production-batch records and compared 12 statistical, machine-learning and deep-learning approaches for hourly forecasting.',metrics:[['85%','lower hourly error vs ARIMA'],['12','models benchmarked']],tags:['Python','Gradient Boosting','Time Series','Model Evaluation'],extra:'The best-performing gradient-boosting approach substantially reduced hourly forecasting error. Simpler tree-based models performed better than LSTM and Transformer models on this structured dataset.'},
  {title:'InsightAI — Analytics Agent',desc:'An AI analytics agent built over 1.56 million e-commerce records. It uses LangGraph for orchestration, a local Qwen 2.5 model through Ollama, deterministic Python calculations, FastAPI and PostgreSQL.',metrics:[['1.56M','e-commerce records'],['23','automated tests']],tags:['LangGraph','Qwen 2.5','Ollama','Python','FastAPI','PostgreSQL'],extra:'The project combines natural-language interaction with reproducible calculations, keeping numerical work in Python rather than relying on the language model to calculate results.'},
  {title:'Retrieval-Augmented Chatbot',desc:'A document-question-answering chatbot designed to retrieve relevant source material and use it to ground generated answers.',metrics:[],tags:['LangChain','RAG','Pinecone','Vector Search','LLMs'],extra:'The retrieval workflow connects a user question to relevant document context before generating a response.'},
  {title:'Predictive Maintenance',desc:'A failure-classification model trained on NASA turbofan engine data, with particular attention to identifying the rare failure class.',metrics:[['98.2%','accuracy'],['74.7%','rare-class recall']],tags:['Python','Scikit-learn','Classification','Imbalanced Data'],extra:'The evaluation highlights why accuracy alone is not enough for predictive maintenance: recall on the rare failure class is also important.'}
 ];
 let previous=null;
 function openProject(i){const d=data[i];if(!d)return;previous=document.activeElement;title.textContent=d.title;body.replaceChildren();
  const p=document.createElement('p');p.textContent=d.desc;body.append(p);
  if(d.metrics.length){const wrap=document.createElement('div');wrap.className='modal-metrics';d.metrics.forEach(([v,l])=>{const box=document.createElement('div');box.className='modal-metric';const strong=document.createElement('strong');strong.textContent=v;const label=document.createElement('span');label.textContent=l;box.append(strong,label);wrap.append(box)});body.append(wrap)}
  const extra=document.createElement('p');extra.textContent=d.extra;body.append(extra);
  const tags=document.createElement('div');tags.className='modal-tags';d.tags.forEach(t=>{const chip=document.createElement('span');chip.textContent=t;tags.append(chip)});body.append(tags);
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');modal.querySelector('.modal-close').focus();
 }
 function close(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');if(previous?.focus)previous.focus()}
 cards.forEach((card,i)=>{card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',`Open details for ${data[i].title}`);card.addEventListener('click',e=>{if(!e.target.closest('a,button'))openProject(i)});card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(i)}})});
 document.querySelectorAll('.hero-icon[data-project]').forEach(b=>b.addEventListener('click',()=>openProject(Number(b.dataset.project)-1)));
 modal.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close()});
})();
