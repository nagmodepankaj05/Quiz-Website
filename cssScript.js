const QUESTIONS = [
  { 
    q: "What does CSS stand for?", 
    c: ["Cascading Style Sheets","Colorful Style Sheets","Creative Style System","Computer Style Sheets"], 
    a: 0, 
    e: "CSS stands for Cascading Style Sheets, used to style HTML elements." 
  },
  { 
    q: "Which property is used to change the background color?", 
    c: ["color","bgcolor","background-color","background"], 
    a: 2, 
    e: "background-color is the correct property to change the background color." 
  },
  { 
    q: "Which CSS property controls the text size?", 
    c: ["font-style","text-size","font-size","text-style"], 
    a: 2, 
    e: "font-size controls the size of text." 
  },
  { 
    q: "How do you make text bold in CSS?", 
    c: ["font-weight:bold","text:bold","style:bold","font:bold"], 
    a: 0, 
    e: "font-weight: bold; is used to make text bold." 
  },
  { 
    q: "Which property is used to change the text color?", 
    c: ["color","font-color","text-color","background-color"], 
    a: 0, 
    e: "color is used to change the text color." 
  },
  { 
    q: "Which CSS property is used to change the font of text?", 
    c: ["font-family","font-style","text-style","font-type"], 
    a: 0, 
    e: "font-family specifies the font of text." 
  },
  { 
    q: "Which value of position places an element relative to its first positioned ancestor?", 
    c: ["static","relative","absolute","fixed"], 
    a: 2, 
    e: "absolute positions the element relative to its first positioned ancestor." 
  },
  { 
    q: "Which CSS property is used to control the spacing between lines of text?", 
    c: ["spacing","line-height","text-spacing","font-spacing"], 
    a: 1, 
    e: "line-height controls the vertical spacing between lines of text." 
  },
  { 
    q: "Which CSS unit is relative to the root element's font size?", 
    c: ["em","rem","px","%"], 
    a: 1, 
    e: "rem is relative to the root element’s font size, while em is relative to the parent element." 
  },
  { 
    q: "Which property is used to set the space between elements’ borders and content?", 
    c: ["margin","spacing","padding","border"], 
    a: 2, 
    e: "padding defines space between content and border, while margin is space outside the border." 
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
