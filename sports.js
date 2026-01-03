const QUESTIONS = [
  { 
    q: "Which country hosted the 2018 FIFA World Cup?", 
    c: ["Brazil","Russia","Qatar","Germany"], 
    a: 1, 
    e: "Russia hosted the 2018 FIFA World Cup." 
  },
  { 
    q: "Who was the first Indian woman to win an Olympic medal?", 
    c: ["Mary Kom","P.T. Usha","Karnam Malleswari","Saina Nehwal"], 
    a: 2, 
    e: "Karnam Malleswari won a bronze medal in weightlifting at the Sydney 2000 Olympics." 
  },
  { 
    q: "Which country is known as the birthplace of the Olympic Games?", 
    c: ["Italy","Greece","France","USA"], 
    a: 1, 
    e: "The Olympic Games originated in ancient Greece." 
  },
  { 
    q: "In tennis, what is the term for a score of zero?", 
    c: ["Love","Duck","Nil","Blank"], 
    a: 0, 
    e: "In tennis, a score of zero is called 'Love'." 
  },
  { 
    q: "Who won the ICC T20 World Cup 2022?", 
    c: ["India","Australia","England","Pakistan"], 
    a: 2, 
    e: "England won the ICC T20 World Cup 2022 by defeating Pakistan in the final." 
  },
  { 
    q: "Which athlete is nicknamed 'Lightning Bolt'?", 
    c: ["Michael Johnson","Usain Bolt","Carl Lewis","Yohan Blake"], 
    a: 1, 
    e: "Usain Bolt, the Jamaican sprinter, is nicknamed 'Lightning Bolt'." 
  },
  { 
    q: "Which sport uses the terms 'googly' and 'yorker'?", 
    c: ["Baseball","Cricket","Tennis","Hockey"], 
    a: 1, 
    e: "The terms 'googly' and 'yorker' are used in cricket." 
  },
  { 
    q: "Which country won the most medals at the Tokyo 2020 Olympics?", 
    c: ["China","Japan","USA","Russia"], 
    a: 2, 
    e: "The USA topped the medal tally at the Tokyo 2020 Olympics." 
  },
  { 
    q: "Who has won the most Grand Slam titles in women’s tennis?", 
    c: ["Serena Williams","Margaret Court","Steffi Graf","Martina Navratilova"], 
    a: 1, 
    e: "Margaret Court holds the record for the most Grand Slam titles in women’s tennis with 24." 
  },
  { 
    q: "Which country is famous for the traditional martial art 'Taekwondo'?", 
    c: ["China","Japan","South Korea","Thailand"], 
    a: 2, 
    e: "Taekwondo originated in South Korea and is now practiced worldwide." 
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
