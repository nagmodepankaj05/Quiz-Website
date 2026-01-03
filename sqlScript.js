const QUESTIONS = [
  { 
    q: "What does SQL stand for?", 
    c: ["Structured Query Language","Simple Query Language","Sequential Query Language","Standard Question Language"], 
    a: 0, 
    e: "SQL stands for Structured Query Language, used for managing databases." 
  },
  { 
    q: "Which SQL command is used to retrieve data from a database?", 
    c: ["GET","SELECT","EXTRACT","SHOW"], 
    a: 1, 
    e: "SELECT is used to retrieve data from a database." 
  },
  { 
    q: "Which SQL clause is used to filter records?", 
    c: ["WHERE","HAVING","ORDER BY","FILTER"], 
    a: 0, 
    e: "WHERE is used to filter rows based on a condition." 
  },
  { 
    q: "Which SQL keyword is used to sort results?", 
    c: ["GROUP BY","SORT","ORDER BY","ARRANGE"], 
    a: 2, 
    e: "ORDER BY is used to sort results in ascending or descending order." 
  },
  { 
    q: "Which function returns the number of rows in SQL?", 
    c: ["SUM()","COUNT()","TOTAL()","ROWNUM()"], 
    a: 1, 
    e: "COUNT() returns the number of rows." 
  },
  { 
    q: "Which SQL statement is used to insert new data?", 
    c: ["INSERT INTO","ADD DATA","NEW ROW","APPEND"], 
    a: 0, 
    e: "INSERT INTO is used to add new records to a table." 
  },
  { 
    q: "Which SQL keyword is used to remove duplicate rows from the result set?", 
    c: ["UNIQUE","NODUP","DISTINCT","ONLY"], 
    a: 2, 
    e: "DISTINCT removes duplicate values from query results." 
  },
  { 
    q: "Which SQL clause is used with aggregate functions to group rows?", 
    c: ["WHERE","GROUP BY","HAVING","ORDER BY"], 
    a: 1, 
    e: "GROUP BY groups rows based on a column and is often used with aggregate functions." 
  },
  { 
    q: "Which SQL statement is used to remove a table from a database?", 
    c: ["REMOVE TABLE","DELETE TABLE","DROP TABLE","TRUNCATE TABLE"], 
    a: 2, 
    e: "DROP TABLE deletes the table structure and data permanently." 
  },
  { 
    q: "Which SQL constraint ensures that a column cannot have NULL values?", 
    c: ["NOT NULL","UNIQUE","PRIMARY KEY","CHECK"], 
    a: 0, 
    e: "NOT NULL constraint ensures a column cannot store NULL values." 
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
