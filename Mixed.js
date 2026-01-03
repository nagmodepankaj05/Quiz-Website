const QUESTIONS = [
  { 
    q: "Who won the FIFA World Cup in 2022?", 
    c: ["France","Argentina","Germany","Brazil"], 
    a: 1, 
    e: "Argentina won the FIFA World Cup in 2022, defeating France in the final." 
  },
  { 
    q: "Who was the first Indian to win an individual Olympic gold medal?", 
    c: ["Neeraj Chopra","Milkha Singh","Abhinav Bindra","P.V. Sindhu"], 
    a: 2, 
    e: "Abhinav Bindra won India’s first individual Olympic gold in shooting at the 2008 Beijing Olympics." 
  },
  { 
    q: "Which tennis player has won the most Grand Slam titles (as of 2023)?", 
    c: ["Roger Federer","Rafael Nadal","Novak Djokovic","Pete Sampras"], 
    a: 2, 
    e: "Novak Djokovic holds the record for the most Grand Slam titles in tennis." 
  },
  { 
    q: "In cricket, who is known as the 'Hitman'?", 
    c: ["Virat Kohli","Rohit Sharma","MS Dhoni","Chris Gayle"], 
    a: 1, 
    e: "Rohit Sharma is nicknamed the 'Hitman' for his explosive batting style." 
  },
  { 
    q: "Which country hosted the 2016 Summer Olympics?", 
    c: ["Japan","Brazil","China","UK"], 
    a: 1, 
    e: "The 2016 Summer Olympics were hosted by Rio de Janeiro, Brazil." 
  },
  { 
    q: "Which Indian footballer is called the 'Captain Fantastic'?", 
    c: ["Baichung Bhutia","Sunil Chhetri","Gurpreet Singh Sandhu","IM Vijayan"], 
    a: 1, 
    e: "Sunil Chhetri, captain of the Indian football team, is known as 'Captain Fantastic'." 
  },
  { 
    q: "Which country has won the most Olympic medals in history?", 
    c: ["Russia","USA","China","Germany"], 
    a: 1, 
    e: "The United States has won the highest number of Olympic medals overall." 
  },
  { 
    q: "Who holds the record for the fastest 100m sprint?", 
    c: ["Usain Bolt","Carl Lewis","Justin Gatlin","Yohan Blake"], 
    a: 0, 
    e: "Usain Bolt set the world record for the 100m sprint at 9.58 seconds in 2009." 
  },
  { 
    q: "Which country has won the most ICC Cricket World Cups?", 
    c: ["India","Australia","England","West Indies"], 
    a: 1, 
    e: "Australia has won the most ICC Cricket World Cups." 
  },
  { 
    q: "Who won the Ballon d'Or in 2023?", 
    c: ["Lionel Messi","Cristiano Ronaldo","Karim Benzema","Kylian Mbappé"], 
    a: 0, 
    e: "Lionel Messi won the Ballon d'Or in 2023, his 8th overall." 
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
