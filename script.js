(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  $('#year').textContent = new Date().getFullYear();

  // Animated network background; pointer movement gently attracts nearby nodes.
  const canvas = $('#particles'), ctx = canvas.getContext('2d');
  let w=0,h=0, nodes=[], pointer={x:-1000,y:-1000};
  const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);nodes=Array.from({length:Math.min(75,Math.floor(w/17))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24,r:Math.random()*1.7+.5}));};
  window.addEventListener('resize',resize);resize();
  window.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY});
  window.addEventListener('pointerleave',()=>{pointer.x=-1000;pointer.y=-1000});
  function draw(){ctx.clearRect(0,0,w,h);for(let i=0;i<nodes.length;i++){const p=nodes[i];const dx=pointer.x-p.x,dy=pointer.y-p.y,dist=Math.hypot(dx,dy);if(dist<130){p.vx+=dx/dist*.0015;p.vy+=dy/dist*.0015;}p.x+=p.vx;p.y+=p.vy;p.vx*=.995;p.vy*=.995;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(77,157,255,.8)';ctx.shadowBlur=10;ctx.shadowColor='#287cff';ctx.fill();ctx.shadowBlur=0;for(let j=i+1;j<nodes.length;j++){const q=nodes[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<145){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(55,123,255,${(1-d/145)*.27})`;ctx.lineWidth=.7;ctx.stroke();}}if(dist<130){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(pointer.x,pointer.y);ctx.strokeStyle=`rgba(103,193,255,${(1-dist/130)*.45})`;ctx.stroke();}}requestAnimationFrame(draw);}draw();

  // Each individual letter reacts when clicked or activated from the keyboard.
  $$('.name-letter').forEach(letter=>{
    const animate=()=>{letter.classList.remove('letter-shake');void letter.offsetWidth;letter.classList.add('letter-shake');};
    letter.addEventListener('click',animate);
    letter.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();animate();}});
    letter.addEventListener('animationend',()=>letter.classList.remove('letter-shake'));
  });
  // Hero icon shortcuts.
  $$('[data-scroll]').forEach(btn=>btn.addEventListener('click',()=>$(btn.dataset.scroll)?.scrollIntoView({behavior:'smooth'})));
  // Mobile navigation.
  const toggle=$('.menu-toggle'),nav=$('#nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});$$('nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
  // Reveal sections on scroll.
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el));
  // Skill category interactions.
  const skills={languages:'Python · SQL · data analysis · scripting · automation.',ml:'scikit-learn · PyTorch · TensorFlow · Keras · classification · time-series forecasting · gradient boosting · predictive maintenance.',genai:'LangChain · LangGraph · retrieval-augmented generation (RAG) · LLM-powered analytics · Ollama · Qwen 2.5.',data:'FastAPI · PostgreSQL · Pinecone · REST APIs · SQL ETL · data pipelines.',evaluation:'Model training and validation · baseline comparison · accuracy · recall · forecasting error analysis · rare-class evaluation · automated tests.',tools:'Git · GitHub · 23 automated tests for InsightAI · local model inference.'};
  $$('.skill-card').forEach(btn=>btn.addEventListener('click',()=>{$$('.skill-card').forEach(x=>x.classList.remove('active'));btn.classList.add('active');$('#skill-detail').innerHTML=`<span class="eyebrow">${btn.querySelector('strong').textContent.toUpperCase()}</span><p>${skills[btn.dataset.skill]}</p>`;}));
  // Project modals.
  const projects={
    insight:{type:'GENERATIVE AI · ANALYTICS AGENT',title:'InsightAI',description:'An AI analytics agent designed to let users explore e-commerce data using natural language. Built with LangGraph and FastAPI, connected to PostgreSQL and a local Qwen 2.5 model through Ollama. Deterministic Python calculations keep numerical answers grounded.',result:'Built around 1.56 million e-commerce records and supported by 23 automated tests.',tags:['Python','LangGraph','FastAPI','PostgreSQL','Ollama','Qwen 2.5','Automated testing']},
    forecast:{type:'MASTER’S THESIS · INDUSTRIAL FORECASTING',title:'Production Forecasting',description:'Analysed more than 100,000 production-batch records with industrial partner Fratelli Tanzi. Compared 12 statistical, machine-learning and deep-learning models for hourly forecasting.',result:'The best gradient-boosting model reduced hourly forecasting error by 85% compared with ARIMA. Simpler tree-based models outperformed LSTM and Transformer approaches on this structured dataset.',tags:['Python','Pandas','Machine Learning','Gradient Boosting','Time Series','Model Comparison']},
    rag:{type:'GENERATIVE AI · RETRIEVAL-AUGMENTED GENERATION',title:'RAG Chatbot',description:'A retrieval-augmented chatbot that combines document retrieval with language-model responses to provide answers grounded in relevant context.',result:'Implemented a retrieval workflow using LangChain and Pinecone.',tags:['Python','LangChain','RAG','Pinecone','LLMs']},
    maintenance:{type:'MACHINE LEARNING · CLASSIFICATION',title:'Predictive Maintenance',description:'Built a predictive-maintenance classifier using NASA turbofan engine data, with a focus on identifying the rare failure class rather than relying on overall accuracy alone.',result:'Achieved 98.2% accuracy and 74.7% recall on the rare failure class.',tags:['Python','scikit-learn','Classification','Predictive Maintenance','Model Evaluation']}
  };
  const modal=$('#project-modal');function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
  $$('.project-card').forEach(btn=>btn.addEventListener('click',()=>{const p=projects[btn.dataset.project];$('#modal-type').textContent=p.type;$('#modal-title').textContent=p.title;$('#modal-description').textContent=p.description;$('#modal-result').textContent=p.result;$('#modal-tags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('.modal-close').focus();}));
  $$('[data-close]').forEach(el=>el.addEventListener('click',closeModal));window.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
})();
