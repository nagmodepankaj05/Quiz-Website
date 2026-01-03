const QUESTIONS = [
  { 
    q: "Which of the following is a JavaScript data type?", 
    c: ["Integer","String","Character","Float"], 
    a: 1, 
    e: "JavaScript supports primitive types like String, Number, Boolean, Undefined, Null, Symbol, and BigInt." 
  },
  { 
    q: "Which symbol is used for single-line comments in JavaScript?", 
    c: ["/* */","//","#","<!-- -->"], 
    a: 1, 
    e: "// is used for single-line comments, while /* */ is for multi-line comments." 
  },
  { 
    q: "What will typeof null return in JavaScript?", 
    c: ["null","undefined","object","boolean"], 
    a: 2, 
    e: "Due to a historical bug, typeof null returns 'object'." 
  },
  { 
    q: "Which function is used to print content in the console?", 
    c: ["print()","log()","console.print()","console.log()"], 
    a: 3, 
    e: "console.log() is used to output messages to the browser console." 
  },
  { 
    q: "Which of the following methods converts a JSON string into a JavaScript object?", 
    c: ["JSON.stringify()","JSON.parse()","JSON.convert()","JSON.toObject()"], 
    a: 1, 
    e: "JSON.parse() converts JSON string to a JavaScript object, while JSON.stringify() does the reverse." 
  },
  { 
    q: "What is the output of 2 + '2' in JavaScript?", 
    c: ["4","22","NaN","Error"], 
    a: 1, 
    e: "Number + String triggers type coercion, so result is '22' (a string)." 
  },
  { 
    q: "Which keyword is used to declare a constant in JavaScript?", 
    c: ["var","let","const","static"], 
    a: 2, 
    e: "const declares variables that cannot be reassigned." 
  },
  { 
    q: "What is the default value of an uninitialized variable in JavaScript?", 
    c: ["null","0","undefined","NaN"], 
    a: 2, 
    e: "A variable declared but not assigned any value gets 'undefined'." 
  },
  { 
    q: "Which array method adds a new element to the end of an array?", 
    c: ["push()","pop()","shift()","unshift()"], 
    a: 0, 
    e: "push() adds to end, unshift() adds to start, pop() removes from end, shift() removes from start." 
  },
  { 
    q: "Which operator is used to check both value and type equality?", 
    c: ["==","!=","===","="], 
    a: 2, 
    e: "=== checks both value and type equality, while == checks only value with type coercion." 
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
