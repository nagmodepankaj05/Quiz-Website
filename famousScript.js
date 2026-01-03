const QUESTIONS = [
  { 
    q: "Who painted the Mona Lisa?", 
    c: ["Vincent van Gogh","Pablo Picasso","Leonardo da Vinci","Michelangelo"], 
    a: 2, 
    e: "The Mona Lisa was painted by Leonardo da Vinci in the 16th century." 
  },
  { 
    q: "Who is known as the 'Nightingale of India'?", 
    c: ["Lata Mangeshkar","Sarojini Naidu","MS Subbulakshmi","Indira Gandhi"], 
    a: 1, 
    e: "Sarojini Naidu is known as the Nightingale of India for her poetry." 
  },
  { 
    q: "Which famous scientist developed the theory of relativity?", 
    c: ["Isaac Newton","Albert Einstein","Galileo Galilei","Nikola Tesla"], 
    a: 1, 
    e: "Albert Einstein developed the theory of relativity in the early 20th century." 
  },
  { 
    q: "Who composed the Indian National Anthem?", 
    c: ["Rabindranath Tagore","Bankim Chandra Chattopadhyay","Aurobindo Ghosh","Subhas Chandra Bose"], 
    a: 0, 
    e: "Rabindranath Tagore composed 'Jana Gana Mana', India’s National Anthem." 
  },
  { 
    q: "Which artist is famous for painting 'Starry Night'?", 
    c: ["Claude Monet","Vincent van Gogh","Salvador Dalí","Edvard Munch"], 
    a: 1, 
    e: "Vincent van Gogh painted 'The Starry Night' in 1889." 
  },
  { 
    q: "Who was the first woman to win a Nobel Prize?", 
    c: ["Marie Curie","Rosalind Franklin","Mother Teresa","Indira Gandhi"], 
    a: 0, 
    e: "Marie Curie was the first woman Nobel laureate, winning in Physics (1903)." 
  },
  { 
    q: "Which Indian actor was awarded an Oscar in 2023 for 'The Elephant Whisperers'?", 
    c: ["Amitabh Bachchan","Naatu Naatu Team","Ravi Shankar","Kartiki Gonsalves"], 
    a: 3, 
    e: "Kartiki Gonsalves and team won the Oscar for Best Documentary Short 'The Elephant Whisperers'." 
  },
  { 
    q: "Who is the author of 'The Discovery of India'?", 
    c: ["Jawaharlal Nehru","Mahatma Gandhi","Sardar Patel","Dr. B.R. Ambedkar"], 
    a: 0, 
    e: "Jawaharlal Nehru wrote 'The Discovery of India' during his imprisonment in 1942." 
  },
  { 
    q: "Which famous Indian painter is known as the 'Picasso of India'?", 
    c: ["Raja Ravi Varma","M.F. Husain","Jamini Roy","Amrita Sher-Gil"], 
    a: 1, 
    e: "Maqbool Fida Husain is often called the 'Picasso of India' for his modernist works." 
  },
  { 
    q: "Who sculpted the famous statue of 'David'?", 
    c: ["Leonardo da Vinci","Donatello","Michelangelo","Raphael"], 
    a: 2, 
    e: "Michelangelo sculpted the iconic statue of David in the early 1500s." 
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
