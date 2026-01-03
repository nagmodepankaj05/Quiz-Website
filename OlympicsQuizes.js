const QUESTIONS = [
  { 
    q: "In which year were the first modern Olympic Games held?", 
    c: ["1896","1900","1912","1924"], 
    a: 0, 
    e: "The first modern Olympic Games were held in Athens, Greece, in 1896." 
  },
  { 
    q: "Which country has won the most Olympic gold medals overall?", 
    c: ["Russia","China","United States","Germany"], 
    a: 2, 
    e: "The United States has won the most Olympic gold medals in history." 
  },
  { 
    q: "Who is the most decorated Olympian of all time?", 
    c: ["Usain Bolt","Michael Phelps","Carl Lewis","Larisa Latynina"], 
    a: 1, 
    e: "Michael Phelps, the American swimmer, is the most decorated Olympian with 28 medals, including 23 golds." 
  },
  { 
    q: "Which city hosted the 2016 Summer Olympics?", 
    c: ["Beijing","London","Rio de Janeiro","Tokyo"], 
    a: 2, 
    e: "The 2016 Summer Olympics were hosted by Rio de Janeiro, Brazil." 
  },
  { 
    q: "Which sport was introduced in the Tokyo 2020 Olympics for the first time?", 
    c: ["Baseball","Karate","Skateboarding","Surfing"], 
    a: 2, 
    e: "Skateboarding was introduced for the first time at the Tokyo 2020 Olympics." 
  },
  { 
    q: "Who lit the Olympic cauldron at the 1996 Atlanta Olympics?", 
    c: ["Carl Lewis","Muhammad Ali","Michael Johnson","Jesse Owens"], 
    a: 1, 
    e: "Boxing legend Muhammad Ali lit the cauldron at the 1996 Atlanta Olympics." 
  },
  { 
    q: "Which country hosted both the Summer and Winter Olympics in the same year (1936)?", 
    c: ["Japan","Germany","Italy","France"], 
    a: 1, 
    e: "Germany hosted both the Summer Olympics in Berlin and the Winter Olympics in Garmisch-Partenkirchen in 1936." 
  },
  { 
    q: "Which Indian athlete won the country’s first individual Olympic gold medal?", 
    c: ["Milkha Singh","Abhinav Bindra","Neeraj Chopra","P.V. Sindhu"], 
    a: 1, 
    e: "Abhinav Bindra won India’s first individual Olympic gold medal in shooting at Beijing 2008." 
  },
  { 
    q: "Which city will host the 2028 Summer Olympics?", 
    c: ["Paris","Los Angeles","Brisbane","Tokyo"], 
    a: 1, 
    e: "Los Angeles, USA, will host the 2028 Summer Olympics." 
  },
  { 
    q: "What is the motto of the Olympic Games?", 
    c: ["Faster, Higher, Stronger – Together","Unity in Diversity","One World, One Dream","Sports for Peace"], 
    a: 0, 
    e: "The Olympic motto is 'Citius, Altius, Fortius – Communiter', which means 'Faster, Higher, Stronger – Together'." 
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
