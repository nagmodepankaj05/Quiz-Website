const QUESTIONS = [
  { 
    q: "Which gas is primarily responsible for global warming?", 
    c: ["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"], 
    a: 1, 
    e: "Carbon dioxide (CO₂) is the main greenhouse gas contributing to global warming." 
  },
  { 
    q: "The ozone layer is found in which layer of the atmosphere?", 
    c: ["Troposphere","Stratosphere","Mesosphere","Exosphere"], 
    a: 1, 
    e: "The ozone layer is located in the Stratosphere and protects Earth from harmful UV rays." 
  },
  { 
    q: "Which of the following is a renewable source of energy?", 
    c: ["Coal","Natural Gas","Solar Energy","Petroleum"], 
    a: 2, 
    e: "Solar energy is renewable as it comes from the sun and is naturally replenished." 
  },
  { 
    q: "The term ‘biodiversity hotspot’ refers to what?", 
    c: ["Areas with large industries","Regions rich in wildlife but under threat","Urban areas with pollution","Regions with high rainfall"], 
    a: 1, 
    e: "A biodiversity hotspot is a region rich in species diversity but threatened by human activity." 
  },
  { 
    q: "Which Indian river is most polluted?", 
    c: ["Yamuna","Ganga","Godavari","Brahmaputra"], 
    a: 0, 
    e: "The Yamuna River is considered the most polluted river in India due to untreated waste and sewage." 
  },
  { 
    q: "Which protocol was signed to reduce greenhouse gas emissions?", 
    c: ["Kyoto Protocol","Montreal Protocol","Paris Agreement","Doha Agreement"], 
    a: 0, 
    e: "The Kyoto Protocol (1997) was signed to set binding targets for reducing greenhouse gas emissions." 
  },
  { 
    q: "Which one is an example of an invasive alien species in India?", 
    c: ["Neem","Peepal","Lantana","Bamboo"], 
    a: 2, 
    e: "Lantana is an invasive alien plant species in India that threatens native biodiversity." 
  },
  { 
    q: "Deforestation leads to which of the following?", 
    c: ["Soil erosion","Global warming","Loss of biodiversity","All of the above"], 
    a: 3, 
    e: "Deforestation causes soil erosion, biodiversity loss, and contributes to global warming." 
  },
  { 
    q: "Which organization publishes the ‘State of the World’s Forests’ report?", 
    c: ["UNEP","WWF","FAO","IUCN"], 
    a: 2, 
    e: "The Food and Agriculture Organization (FAO) publishes the ‘State of the World’s Forests’ report." 
  },
  { 
    q: "What does the term ‘carbon footprint’ mean?", 
    c: ["Total amount of oxygen released","Total greenhouse gases emitted by human activities","Number of trees planted","Amount of energy consumed"], 
    a: 1, 
    e: "Carbon footprint is the total greenhouse gas emissions caused directly or indirectly by human activities." 
  }
];


let idx=0, score=0, timer, timeLeft=30, attempted=Array(QUESTIONS.length).fill(null);

const el = {
  qArea: document.getElementById("questionArea"),
  timer: document.getElementById("timer"),
  score: document.getElementById("scoreMini"),
  progress: document.getElementById("progressFill"),
  results: document.getElementById("results"),
  start: document.getElementById("startBtn"),
  next: document.getElementById("nextBtn"),
  prev: document.getElementById("prevBtn"),
  shuffle: document.getElementById("shuffleBtn")
};

const fmt = s => `00:${String(s).padStart(2,0)}`;

function renderQ() {
  const q = QUESTIONS[idx], att = attempted[idx];
  el.qArea.innerHTML = `
    <div class="question">Q${idx+1}. ${escape(q.q)}</div>
    <div class="choices">
      ${q.c.map((x,i)=>`<button class="choice" data-i="${i}" ${att?'disabled':''}>${escape(x)}</button>`).join('')}
    </div>
    <div id="feedback"></div>`;
  document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>submit(+b.dataset.i));
  el.progress.style.width = `${((idx+1)/QUESTIONS.length)*100}%`;
  att ? showFb(att.correct, att.msg) : startTimer();
}

function startTimer(){
  clearInterval(timer); timeLeft=30;
  el.timer.textContent=fmt(timeLeft);
  timer=setInterval(()=>{
    el.timer.textContent=fmt(--timeLeft);
    if(timeLeft<=0){clearInterval(timer); showFb(false,"⏰ Time up!"); setTimeout(next,1200);}
  },1000);
}

function submit(i){
  clearInterval(timer);
  const q=QUESTIONS[idx], ok=i===q.a;
  if(ok) score++;
  attempted[idx]={correct:ok,msg:ok?"✔ Correct":"✖ Wrong. Correct: "+q.c[q.a]};
  el.score.textContent=`Score: ${score}`;
  showFb(ok,attempted[idx].msg,q.e);
}

function showFb(ok,msg,exp=""){
  document.querySelectorAll(".choice").forEach(b=>b.disabled=true);
  document.getElementById("feedback").innerHTML=
    `<div class="feedback ${ok?'correct':'wrong'}">${escape(msg)}${!ok&&exp?`<div>${escape(exp)}</div>`:""}</div>`;
}

function next(){ idx<QUESTIONS.length-1? (idx++,renderQ()) : finish(); }
function prev(){ if(idx>0){idx--;renderQ();} }

function finish(){
  clearInterval(timer);
  el.results.hidden=false;
  el.results.innerHTML=`<h3>Results</h3>
    <div>Total questions: ${QUESTIONS.length}</div>
    <div>Attempted: ${attempted.filter(Boolean).length}</div>
    <div>Correct: ${score}</div>
    <div>Score: ${Math.round(score/QUESTIONS.length*100)}%</div>
    <div class="review-list">${review()}</div>
    <div style="margin-top:.75rem"><button id="restart" class="primary">Restart</button></div>`;
  document.getElementById("restart").onclick=()=>{idx=0;score=0;attempted.fill(null);el.results.hidden=true;renderQ();}
}

function review(){
  return QUESTIONS.map((q,i)=>{
    const a=attempted[i], sel=a?q.c[a.selected]:"<em>Not answered</em>";
    return `<div style="padding:.5rem 0;border-bottom:1px dashed #eef2ff">
      <div style="font-weight:600">Q${i+1}. ${escape(q.q)}</div>
      <div>Your answer: ${a?escape(q.c[a.correct? q.a : a.selected]):sel}</div>
      <div>Correct: ${escape(q.c[q.a])}</div>
      ${q.e? `<div style="margin-top:.25rem;color:#475569">${escape(q.e)}</div>`:""}
    </div>`;
  }).join("");
}

function shuffle(){ QUESTIONS.sort(()=>Math.random()-0.5); idx=0;score=0;attempted.fill(null);renderQ(); }
const escape = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

el.start.onclick=()=>{idx=0;score=0;attempted.fill(null);el.results.hidden=true;renderQ();}
el.next.onclick=next; el.prev.onclick=prev; el.shuffle.onclick=shuffle;

renderQ();
