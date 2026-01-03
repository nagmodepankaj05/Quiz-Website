const QUESTIONS = [
  { 
    q: "Who is known as the father of the computer?", 
    c: ["Alan Turing","Charles Babbage","Bill Gates","John von Neumann"], 
    a: 1, 
    e: "Charles Babbage is considered the father of the computer." 
  },
  { 
    q: "What does HTTP stand for?", 
    c: ["Hyper Transfer Text Protocol","Hyper Text Transfer Protocol","High Text Transfer Protocol","Hyper Tool Transfer Protocol"], 
    a: 1, 
    e: "HTTP stands for Hyper Text Transfer Protocol." 
  },
  { 
    q: "Which planet is known as the Red Planet?", 
    c: ["Venus","Mars","Jupiter","Saturn"], 
    a: 1, 
    e: "Mars is known as the Red Planet due to its iron oxide-rich surface." 
  },
  { 
    q: "What is the chemical symbol for gold?", 
    c: ["G","Au","Ag","Go"], 
    a: 1, 
    e: "The chemical symbol for gold is Au." 
  },
  { 
    q: "Which part of the human body is primarily affected by tuberculosis?", 
    c: ["Heart","Kidneys","Lungs","Liver"], 
    a: 2, 
    e: "Tuberculosis mainly affects the lungs." 
  },
  { 
    q: "Which device is used to measure atmospheric pressure?", 
    c: ["Thermometer","Barometer","Hygrometer","Altimeter"], 
    a: 1, 
    e: "A barometer is used to measure atmospheric pressure." 
  },
  { 
    q: "Which technology is used in making telephone calls over the Internet?", 
    c: ["VoIP","VPN","HTTP","SMTP"], 
    a: 0, 
    e: "VoIP (Voice over Internet Protocol) is used for internet calls." 
  },
  { 
    q: "What does DNA stand for?", 
    c: ["Deoxyribonucleic Acid","Deoxyribose Nucleic Acid","Dual Nitrogen Acid","Dioxygen Nucleic Acid"], 
    a: 0, 
    e: "DNA stands for Deoxyribonucleic Acid." 
  },
  { 
    q: "Which energy source is considered renewable?", 
    c: ["Coal","Natural Gas","Solar","Petroleum"], 
    a: 2, 
    e: "Solar energy is renewable, unlike fossil fuels." 
  },
  { 
    q: "Which scientist proposed the theory of relativity?", 
    c: ["Isaac Newton","Albert Einstein","Galileo Galilei","Nikola Tesla"], 
    a: 1, 
    e: "Albert Einstein proposed the theory of relativity." 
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
