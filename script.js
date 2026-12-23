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
  const skills={
    programming:{intro:'Programming languages I have worked with for problem-solving, scripting, application logic and data tasks.',tags:['Python','C','Java','COBOL (NTT DATA)','SQL']},
    ml:{intro:'Machine-learning methods used for predictive modelling, pattern discovery and practical data-science problems.',tags:['scikit-learn','Supervised learning','Unsupervised learning','Classification','Regression','Time-series forecasting','Gradient boosting','Predictive maintenance','Model selection','Feature engineering']},
    deep:{intro:'Deep-learning frameworks and neural-network approaches I have studied and worked with, including model training and evaluation.',tags:['PyTorch','TensorFlow','Keras','Neural networks','Deep-learning model training','LSTM','Transformers','Computer vision fundamentals','NLP fundamentals']},
    genai:{intro:'Tools and concepts for building LLM-powered applications, retrieval workflows and AI assistants.',tags:['LangChain','LangGraph','RAG','LLM applications','Prompt engineering','Ollama','Qwen 2.5','Pinecone','Vector search','AI agents']},
    data:{intro:'Working with structured data, data movement, APIs and different database approaches.',tags:['SQL','PostgreSQL','NoSQL fundamentals','Pinecone / vector database','ETL','Data cleaning','Data pipelines','REST APIs','FastAPI','Big Data fundamentals']},
    cloud:{intro:'Tools I have explored for packaging applications, version control and cloud-based workflows.',tags:['Docker','AWS fundamentals','Git','GitHub','Application packaging','Deployment concepts']},
    visual:{intro:'Tools for turning analysis into dashboards, interactive applications and clear business-facing insights.',tags:['Streamlit','Tableau','Power BI','Data visualisation','Interactive dashboards','Exploratory data analysis']},
    web:{intro:'Frontend foundations for building and styling web pages and interactive user interfaces.',tags:['HTML','CSS','JavaScript','Responsive layouts','DOM interaction']},
    tools:{intro:'Additional tools and practices used across my projects and development workflow.',tags:['Ollama','Jupyter Notebook','VS Code','Postman','Automated testing','23 tests for InsightAI','Model evaluation','Technical communication']},
    industrial:{intro:'Enterprise and industrial programming experience, including COBOL work at NTT DATA and PLC programming in a Toyota work environment.',tags:['COBOL','PLC programming','Enterprise systems','Industrial automation fundamentals']}
  };
  $$('.skill-card').forEach(btn=>btn.addEventListener('click',()=>{
    $$('.skill-card').forEach(x=>x.classList.remove('active'));
    btn.classList.add('active');
    const skill=skills[btn.dataset.skill];
    $('#skill-detail').innerHTML=`<span class="eyebrow">${btn.querySelector('strong').textContent.toUpperCase()}</span><p>${skill.intro}</p><div class="skill-tags">${skill.tags.map(tag=>`<span>${tag}</span>`).join('')}</div>`;
  }));
  // Project modals.
  const projects={
    insight:{type:'GENERATIVE AI · ANALYTICS AGENT',title:'InsightAI',description:'An AI analytics agent designed to let users explore e-commerce data using natural language. Built with LangGraph and FastAPI, connected to PostgreSQL and a local Qwen 2.5 model through Ollama. Deterministic Python calculations keep numerical answers grounded.',result:'Built around 1.56 million e-commerce records and supported by 23 automated tests.',tags:['Python','LangGraph','FastAPI','PostgreSQL','Ollama','Qwen 2.5','Automated testing']},
    forecast:{type:'MASTER’S THESIS · INDUSTRIAL FORECASTING',title:'Production Forecasting',description:'Analysed more than 100,000 production-batch records with industrial partner Fratelli Tanzi. Compared 12 statistical, machine-learning and deep-learning models for hourly forecasting.',result:'The best gradient-boosting model reduced hourly forecasting error by 85% compared with ARIMA. Simpler tree-based models outperformed LSTM and Transformer approaches on this structured dataset.',tags:['Python','Pandas','Machine Learning','Gradient Boosting','Time Series','Model Comparison']},
    rag:{type:'GENERATIVE AI · RETRIEVAL-AUGMENTED GENERATION',title:'RAG Chatbot',description:'A retrieval-augmented chatbot that combines document retrieval with language-model responses to provide answers grounded in relevant context.',result:'Implemented a retrieval workflow using LangChain and Pinecone.',tags:['Python','LangChain','RAG','Pinecone','LLMs']},
    maintenance:{type:'MACHINE LEARNING · CLASSIFICATION',title:'Predictive Maintenance',description:'Built a predictive-maintenance classifier using NASA turbofan engine data, with a focus on identifying the rare failure class rather than relying on overall accuracy alone.',result:'Achieved 98.2% accuracy and 74.7% recall on the rare failure class.',tags:['Python','scikit-learn','Classification','Predictive Maintenance','Model Evaluation']},
    'fake-news':{type:'NLP · TEXT CLASSIFICATION · TEAM PROJECT',title:'Fake News Detection',description:'Worked in a team of four to build a text-classification workflow for fake-news detection. Prepared text features using TF-IDF and latent semantic analysis (LSA), then compared five machine-learning models.',result:'The MLP model achieved 98% accuracy in the reported project evaluation.',tags:['Python','NLTK','TF-IDF','LSA','scikit-learn','Keras','MLP']},
    anonymization:{type:'DATA PRIVACY · DIFFERENTIAL PRIVACY',title:'Data Anonymisation & Privacy',description:'Explored practical data anonymisation methods, including age generalisation, character substitution, hashing and adding Laplace noise to support privacy-preserving data analysis.',result:'Implemented Laplace-noise addition with epsilon = 0.1 as part of the project.',tags:['Python','Pandas','NumPy','MD5 hashing','Data anonymisation','Differential privacy']},
    lstm:{type:'DEEP LEARNING · NLP',title:'LSTM Next-Word Prediction',description:'Built a next-word prediction pipeline for text using tokenisation, n-gram sequence generation, padding and an embedding-plus-LSTM neural network.',result:'Implemented the end-to-end text preparation and sequence-modelling workflow.',tags:['Python','TensorFlow','Keras','NLP','Tokenisation','Embeddings','LSTM']},
    yolo:{type:'COMPUTER VISION · OBJECT DETECTION',title:'YOLO Object Detection',description:'A computer-vision project focused on object detection using the YOLO framework. The project environment includes Ultralytics, OpenCV, PyTorch, cvzone and supporting image-processing and tracking libraries.',result:'Explored a practical object-detection pipeline and the tools used to process images and video for visual recognition. See the GitHub repository for implementation details and examples.',tags:['Python','YOLO / Ultralytics','OpenCV','PyTorch','cvzone','Computer Vision','Object Detection'],link:'https://github.com/Abhishek-pawarr/object_detection_using_yolo'}
  };
  const modal=$('#project-modal');function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
  $$('.project-card').forEach(btn=>btn.addEventListener('click',()=>{const p=projects[btn.dataset.project];$('#modal-type').textContent=p.type;$('#modal-title').textContent=p.title;$('#modal-description').textContent=p.description;$('#modal-result').textContent=p.result;$('#modal-tags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');let sourceLink=$('#modal-source-link');if(!sourceLink){sourceLink=document.createElement('a');sourceLink.id='modal-source-link';sourceLink.className='modal-source-link';sourceLink.textContent='View source code ↗';sourceLink.target='_blank';sourceLink.rel='noreferrer';$('#modal-tags').after(sourceLink);}if(p.link){sourceLink.href=p.link;sourceLink.hidden=false;}else{sourceLink.hidden=true;}modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('.modal-close').focus();}));
  $$('[data-close]').forEach(el=>el.addEventListener('click',closeModal));window.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
})();
