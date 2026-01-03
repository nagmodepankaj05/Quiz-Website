const QUESTIONS = [
  { 
    q: "Who is known as the 'God of Cricket'?", 
    c: ["Virat Kohli","Sachin Tendulkar","Ricky Ponting","Brian Lara"], 
    a: 1, 
    e: "Sachin Tendulkar is popularly known as the 'God of Cricket'." 
  },
  { 
    q: "Which country won the first ICC Cricket World Cup in 1975?", 
    c: ["Australia","India","West Indies","England"], 
    a: 2, 
    e: "The West Indies won the first ICC Cricket World Cup in 1975." 
  },
  { 
    q: "Who was the captain of India when they won their first World Cup in 1983?", 
    c: ["Kapil Dev","Sunil Gavaskar","Mohammad Azharuddin","Sourav Ganguly"], 
    a: 0, 
    e: "Kapil Dev was the captain of India when they won the 1983 World Cup." 
  },
  { 
    q: "Which player has scored the most runs in international cricket?", 
    c: ["Ricky Ponting","Jacques Kallis","Sachin Tendulkar","Virat Kohli"], 
    a: 2, 
    e: "Sachin Tendulkar holds the record for the most runs in international cricket." 
  },
  { 
    q: "Which bowler has taken the most wickets in Test cricket?", 
    c: ["Muttiah Muralitharan","Shane Warne","James Anderson","Anil Kumble"], 
    a: 0, 
    e: "Muttiah Muralitharan of Sri Lanka holds the record for most Test wickets." 
  },
  { 
    q: "Which Indian cricketer is nicknamed 'Captain Cool'?", 
    c: ["Sourav Ganguly","Rahul Dravid","MS Dhoni","Virat Kohli"], 
    a: 2, 
    e: "MS Dhoni is called 'Captain Cool' for his calm leadership style." 
  },
  { 
    q: "Which country hosted the 2019 ICC Cricket World Cup?", 
    c: ["India","Australia","England","South Africa"], 
    a: 2, 
    e: "England hosted the 2019 ICC Cricket World Cup." 
  },
  { 
    q: "Who was the first batsman to score a double century in ODI cricket?", 
    c: ["Rohit Sharma","Virender Sehwag","Sachin Tendulkar","Chris Gayle"], 
    a: 2, 
    e: "Sachin Tendulkar was the first to score a double century in ODIs, against South Africa in 2010." 
  },
  { 
    q: "Which cricketer is known as the 'Universe Boss'?", 
    c: ["AB de Villiers","Chris Gayle","Kieron Pollard","Andre Russell"], 
    a: 1, 
    e: "Chris Gayle, the West Indian batsman, is called the 'Universe Boss'." 
  },
  { 
    q: "In which year did India win the ICC T20 World Cup for the first time?", 
    c: ["2007","2009","2011","2013"], 
    a: 0, 
    e: "India won the inaugural ICC T20 World Cup in 2007 under MS Dhoni’s captaincy." 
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
