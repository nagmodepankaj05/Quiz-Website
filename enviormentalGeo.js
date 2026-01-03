const QUESTIONS = [
  { 
    q: "Which is the largest mangrove forest in the world?", 
    c: ["Amazon Mangroves","Sundarbans","Congo Basin","Everglades"], 
    a: 1, 
    e: "The Sundarbans, located in India and Bangladesh, form the world’s largest mangrove forest." 
  },
  { 
    q: "Which river is known as the lifeline of Egypt?", 
    c: ["Amazon","Yangtze","Nile","Tigris"], 
    a: 2, 
    e: "The Nile River is called the lifeline of Egypt as it supports agriculture and civilization in the region." 
  },
  { 
    q: "Which is the largest hot desert in the world?", 
    c: ["Thar","Kalahari","Sahara","Gobi"], 
    a: 2, 
    e: "The Sahara Desert in Africa is the largest hot desert in the world." 
  },
  { 
    q: "Which lake is the deepest in the world?", 
    c: ["Lake Victoria","Lake Baikal","Caspian Sea","Lake Tanganyika"], 
    a: 1, 
    e: "Lake Baikal in Russia is the world’s deepest lake, with a depth of about 1,642 meters." 
  },
  { 
    q: "Which country has the highest number of active volcanoes?", 
    c: ["Japan","Indonesia","USA","Italy"], 
    a: 1, 
    e: "Indonesia has the largest number of active volcanoes in the world due to its location on the Pacific Ring of Fire." 
  },
  { 
    q: "Which current is responsible for the warming of Europe’s climate?", 
    c: ["Labrador Current","Gulf Stream","Canary Current","Humboldt Current"], 
    a: 1, 
    e: "The Gulf Stream warms the climate of Western Europe by carrying warm water from the tropics." 
  },
  { 
    q: "Which is the largest coral reef system in the world?", 
    c: ["Belize Reef","New Caledonia Reef","Red Sea Reef","Great Barrier Reef"], 
    a: 3, 
    e: "The Great Barrier Reef in Australia is the largest coral reef system in the world." 
  },
  { 
    q: "Which natural region is known as the 'Breadbasket of the World'?", 
    c: ["Mediterranean Region","Prairies","Savannahs","Taiga"], 
    a: 1, 
    e: "The Prairies of North America are called the 'Breadbasket of the World' due to extensive wheat cultivation." 
  },
  { 
    q: "Which sea is the saltiest in the world?", 
    c: ["Red Sea","Dead Sea","Mediterranean Sea","Caspian Sea"], 
    a: 1, 
    e: "The Dead Sea is the saltiest water body in the world, with salinity around 30%." 
  },
  { 
    q: "Which ecosystem is the most diverse on Earth?", 
    c: ["Deserts","Coral Reefs","Grasslands","Tropical Rainforests"], 
    a: 3, 
    e: "Tropical rainforests have the highest biodiversity of all ecosystems on Earth." 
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
