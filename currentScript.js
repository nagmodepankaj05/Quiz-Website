const QUESTIONS = [
  { 
    q: "Which country hosted the G20 Summit in 2023?", 
    c: ["USA","India","Japan","Brazil"], 
    a: 1, 
    e: "India hosted the G20 Summit in 2023, in New Delhi." 
  },
  { 
    q: "Who is the current UN Secretary-General (2025)?", 
    c: ["Antonio Guterres","Ban Ki-moon","Kofi Annan","Boutros Boutros-Ghali"], 
    a: 0, 
    e: "Antonio Guterres is serving as the UN Secretary-General since 2017." 
  },
  { 
    q: "Which country won the ICC Cricket World Cup 2023?", 
    c: ["India","England","Australia","New Zealand"], 
    a: 2, 
    e: "Australia won the ICC Cricket World Cup 2023 by defeating India in the final." 
  },
  { 
    q: "Which Indian city was declared the first 'City of Lakes' by UNESCO in 2023?", 
    c: ["Udaipur","Bhopal","Srinagar","Hyderabad"], 
    a: 2, 
    e: "Srinagar was declared UNESCO’s Creative City of Lakes in 2023." 
  },
  { 
    q: "What is the name of India’s third lunar mission launched in 2023?", 
    c: ["Chandrayaan-1","Mangalyaan","Chandrayaan-3","Gaganyaan"], 
    a: 2, 
    e: "Chandrayaan-3 was India’s third lunar mission that successfully landed on the Moon." 
  },
  { 
    q: "Which country recently rejoined UNESCO in 2023 after leaving in 2017?", 
    c: ["USA","UK","Russia","China"], 
    a: 0, 
    e: "The United States rejoined UNESCO in 2023." 
  },
  { 
    q: "Who is the current Prime Minister of the United Kingdom (2025)?", 
    c: ["Rishi Sunak","Boris Johnson","Liz Truss","Keir Starmer"], 
    a: 0, 
    e: "Rishi Sunak is serving as the Prime Minister of the UK." 
  },
  { 
    q: "Which is the host country for the 2024 Summer Olympics?", 
    c: ["Japan","France","USA","Germany"], 
    a: 1, 
    e: "Paris, France hosted the 2024 Summer Olympics." 
  },
  { 
    q: "Which country launched the world’s first AI-powered news anchor?", 
    c: ["USA","Japan","China","South Korea"], 
    a: 2, 
    e: "China launched the world’s first AI news anchor in 2018, and has since advanced AI in media." 
  },
  { 
    q: "Which Indian state launched the 'Mukhyamantri Ladli Behna Yojana' scheme in 2023?", 
    c: ["Madhya Pradesh","Bihar","Uttar Pradesh","Rajasthan"], 
    a: 0, 
    e: "Madhya Pradesh launched the 'Mukhyamantri Ladli Behna Yojana' for women’s welfare in 2023." 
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
