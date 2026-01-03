let QUESTIONS = [];
let idx = 0, score = 0, timer, timeLeft = 30;
let attempted = [];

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

fetch(`get-questions.php?quiz_id=${quiz_id}`)
.then(res => res.json())
.then(data => {
    QUESTIONS = data;
    attempted = Array(QUESTIONS.length).fill(null);
    renderQ();
});

const fmt = s => `00:${String(s).padStart(2,0)}`;

function renderQ() {
  if (!QUESTIONS.length) return;
  const q = QUESTIONS[idx];
  el.qArea.innerHTML = `
    <div class="question">Q${idx+1}. ${q.q}</div>
    <div class="choices">
      ${q.c.map((x,i)=>`<button class="choice" onclick="submit(${i})">${x}</button>`).join('')}
    </div>
    <div id="feedback"></div>`;
  el.progress.style.width = `${((idx+1)/QUESTIONS.length)*100}%`;
  startTimer();
}

function startTimer(){
  clearInterval(timer);
  timeLeft = 30;
  el.timer.textContent = fmt(timeLeft);
  timer = setInterval(()=>{
    el.timer.textContent = fmt(--timeLeft);
    if(timeLeft <= 0){
      clearInterval(timer);
      next();
    }
  },1000);
}

function submit(i){
  if (attempted[idx]) return;
  clearInterval(timer);

  const q = QUESTIONS[idx];
  const ok = i === q.a;
  attempted[idx] = i;

  if(ok) score++;
  el.score.textContent = `Score: ${score}`;

  document.getElementById("feedback").innerHTML =
    `<div class="feedback ${ok?'correct':'wrong'}">
      ${ok?'✔ Correct':'✖ Incorrect'}
      <div>${q.e}</div>
    </div>`;
}

function next(){ idx < QUESTIONS.length-1 ? (idx++,renderQ()) : finish(); }
function prev(){ if(idx>0){idx--;renderQ();} }

function finish(){
  clearInterval(timer);
  el.results.hidden = false;
  el.results.innerHTML = `
    <h3>Results</h3>
    <p>Total: ${QUESTIONS.length}</p>
    <p>Correct: ${score}</p>
    <p>Score: ${Math.round(score/QUESTIONS.length*100)}%</p>
    <hr>
    ${QUESTIONS.map((q,i)=>`
      <p><b>Q${i+1}:</b> ${q.q}<br>
      <b>Correct:</b> ${q.c[q.a]}<br>${q.e}</p><br><hr>
    `).join('')}
  `;
}

function shuffle(){
  QUESTIONS.sort(()=>Math.random()-0.5);
  idx=0; score=0;
  attempted.fill(null);
  el.results.hidden=true;
  renderQ();
}

el.start.onclick = ()=>{ idx=0; score=0; attempted.fill(null); el.results.hidden=true; renderQ(); };
el.next.onclick = next;
el.prev.onclick = prev;
el.shuffle.onclick = shuffle;
