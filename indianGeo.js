const QUESTIONS = [
  { 
    q: "Which is the longest river in India?", 
    c: ["Yamuna","Godavari","Ganga","Brahmaputra"], 
    a: 2, 
    e: "The Ganga is the longest river in India, flowing for about 2,525 km." 
  },
  { 
    q: "Which is the largest state in India by area?", 
    c: ["Uttar Pradesh","Rajasthan","Madhya Pradesh","Maharashtra"], 
    a: 1, 
    e: "Rajasthan is the largest state in India by area." 
  },
  { 
    q: "Which is the smallest state in India by area?", 
    c: ["Goa","Sikkim","Tripura","Nagaland"], 
    a: 0, 
    e: "Goa is the smallest state in India by area." 
  },
  { 
    q: "Where is the Thar Desert located?", 
    c: ["Maharashtra","Rajasthan","Gujarat","Haryana"], 
    a: 1, 
    e: "The Thar Desert, also called the Great Indian Desert, is located in Rajasthan." 
  },
  { 
    q: "Which Indian state has the longest coastline?", 
    c: ["Tamil Nadu","Maharashtra","Andhra Pradesh","Gujarat"], 
    a: 3, 
    e: "Gujarat has the longest coastline in India, measuring over 1,600 km." 
  },
  { 
    q: "The Himalayas are an example of which type of mountains?", 
    c: ["Residual Mountains","Block Mountains","Fold Mountains","Volcanic Mountains"], 
    a: 2, 
    e: "The Himalayas are fold mountains formed by the collision of the Indian and Eurasian plates." 
  },
  { 
    q: "Which plateau is known as the 'Deccan Plateau'?", 
    c: ["Malwa Plateau","Chota Nagpur Plateau","Telangana Plateau","Peninsular Plateau"], 
    a: 3, 
    e: "The Peninsular Plateau is commonly called the Deccan Plateau in southern India." 
  },
  { 
    q: "Which is the southernmost point of India?", 
    c: ["Cape Comorin","Indira Point","Rameswaram","Kanyakumari"], 
    a: 1, 
    e: "Indira Point in the Nicobar Islands is the southernmost point of India." 
  },
  { 
    q: "Which river is called the 'Sorrow of Bihar'?", 
    c: ["Kosi","Ganga","Son","Gandak"], 
    a: 0, 
    e: "The Kosi River is called the 'Sorrow of Bihar' due to its frequent floods." 
  },
  { 
    q: "Which Indian lake is the largest freshwater lake in Asia?", 
    c: ["Vembanad Lake","Wular Lake","Dal Lake","Chilika Lake"], 
    a: 1, 
    e: "Wular Lake in Jammu & Kashmir is the largest freshwater lake in Asia." 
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
