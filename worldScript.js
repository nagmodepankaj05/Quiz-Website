const QUESTIONS = [
  { 
    q: "Which is the largest desert in the world?", 
    c: ["Gobi Desert","Sahara Desert","Kalahari Desert","Antarctic Desert"], 
    a: 3, 
    e: "The Antarctic Desert is the largest desert in the world by area, followed by the Arctic and Sahara." 
  },
  { 
    q: "Which river is the longest in the world?", 
    c: ["Amazon","Yangtze","Nile","Mississippi"], 
    a: 2, 
    e: "The Nile is traditionally considered the longest river, though recent studies show the Amazon is very close." 
  },
  { 
    q: "Mount Kilimanjaro is located in which country?", 
    c: ["Kenya","Ethiopia","Tanzania","Uganda"], 
    a: 2, 
    e: "Mount Kilimanjaro, Africa's highest peak, is located in Tanzania." 
  },
  { 
    q: "Which country has the most natural lakes?", 
    c: ["Canada","USA","Russia","Brazil"], 
    a: 0, 
    e: "Canada has the most natural lakes in the world, with nearly 60% of the world's total." 
  },
  { 
    q: "The Great Barrier Reef is located off the coast of which country?", 
    c: ["Australia","Indonesia","Philippines","New Zealand"], 
    a: 0, 
    e: "The Great Barrier Reef, the largest coral reef system, lies off the northeastern coast of Australia." 
  },
  { 
    q: "Which is the smallest country in the world by area?", 
    c: ["Monaco","San Marino","Vatican City","Liechtenstein"], 
    a: 2, 
    e: "Vatican City is the smallest independent country in the world, with an area of about 44 hectares." 
  },
  { 
    q: "Which strait separates Europe and Asia?", 
    c: ["Bering Strait","Bosporus Strait","Strait of Gibraltar","Malacca Strait"], 
    a: 1, 
    e: "The Bosporus Strait separates the continents of Europe and Asia in Turkey." 
  },
  { 
    q: "Which is the highest waterfall in the world?", 
    c: ["Niagara Falls","Victoria Falls","Angel Falls","Iguazu Falls"], 
    a: 2, 
    e: "Angel Falls in Venezuela is the highest waterfall in the world, with a height of 979 meters." 
  },
  { 
    q: "Which ocean is the largest by area?", 
    c: ["Atlantic Ocean","Pacific Ocean","Indian Ocean","Arctic Ocean"], 
    a: 1, 
    e: "The Pacific Ocean is the largest ocean, covering more than 30% of the Earth's surface." 
  },
  { 
    q: "Which country is known as the 'Land of the Rising Sun'?", 
    c: ["China","Japan","Thailand","South Korea"], 
    a: 1, 
    e: "Japan is called the 'Land of the Rising Sun' because it is located to the east of Asia, where the sun rises." 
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
