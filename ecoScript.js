const QUESTIONS = [
  { 
    q: "Who is considered the chief architect of the Indian Constitution?", 
    c: ["Jawaharlal Nehru","Dr. B.R. Ambedkar","Mahatma Gandhi","Rajendra Prasad"], 
    a: 1, 
    e: "Dr. B.R. Ambedkar was the chairman of the Drafting Committee and is considered the chief architect of the Indian Constitution." 
  },
  { 
    q: "Which article of the Indian Constitution deals with the Right to Equality?", 
    c: ["Article 14","Article 19","Article 21","Article 32"], 
    a: 0, 
    e: "Article 14 guarantees the Right to Equality before law and equal protection of laws." 
  },
  { 
    q: "Which body is responsible for auditing the accounts of the Government of India?", 
    c: ["Finance Commission","CAG","NITI Aayog","RBI"], 
    a: 1, 
    e: "The Comptroller and Auditor General (CAG) audits the accounts of the Union and State governments." 
  },
  { 
    q: "Which is the largest component of India’s GDP by sector?", 
    c: ["Agriculture","Industry","Services","Manufacturing"], 
    a: 2, 
    e: "The Services sector contributes the largest share to India’s GDP." 
  },
  { 
    q: "Which constitutional amendment lowered the voting age from 21 to 18 years?", 
    c: ["42nd Amendment","44th Amendment","61st Amendment","52nd Amendment"], 
    a: 2, 
    e: "The 61st Constitutional Amendment Act of 1988 lowered the voting age from 21 to 18 years." 
  },
  { 
    q: "Which organization replaced the Planning Commission in 2015?", 
    c: ["NABARD","NITI Aayog","Finance Commission","SEBI"], 
    a: 1, 
    e: "NITI Aayog (National Institution for Transforming India) replaced the Planning Commission in 2015." 
  },
  { 
    q: "Which tax system was introduced in India on July 1, 2017?", 
    c: ["Value Added Tax","Excise Duty","Goods and Services Tax (GST)","Service Tax"], 
    a: 2, 
    e: "Goods and Services Tax (GST) was introduced on July 1, 2017, as a unified indirect tax." 
  },
  { 
    q: "Who is the ex-officio Chairman of the Rajya Sabha?", 
    c: ["President of India","Vice President of India","Prime Minister","Chief Justice of India"], 
    a: 1, 
    e: "The Vice President of India is the ex-officio Chairman of the Rajya Sabha." 
  },
  { 
    q: "Which Five-Year Plan was called the ‘Gadgil Yojana’?", 
    c: ["First Plan","Second Plan","Third Plan","Fourth Plan"], 
    a: 2, 
    e: "The Third Five-Year Plan (1961-66) is known as the ‘Gadgil Yojana’ focusing on agriculture and industry." 
  },
  { 
    q: "What does FRBM Act in India stand for?", 
    c: ["Fiscal Responsibility and Budget Management","Financial Regulation and Banking Mechanism","Federal Revenue and Budget Monitoring","Fiscal Reform for Banking Management"], 
    a: 0, 
    e: "FRBM stands for Fiscal Responsibility and Budget Management Act, enacted in 2003 to ensure fiscal discipline." 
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
