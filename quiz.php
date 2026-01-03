<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Quiz</title>
<link rel="stylesheet" href="quiz.css">
</head>

<body>

<nav>
  <div class="navbar">
    <div class="logo">
      <h1><a href="index.php">QuizeTaker.Com</a></h1>
    </div>
  </div>
</nav>

<main>
<div class="card" id="app">

<header>
  <div>
    <h1 id="quizTitle">Quiz</h1>
    <div class="meta">Practice session — instant feedback</div>
  </div>
  <div style="text-align:right">
    <div class="timer" id="timer">00:30</div>
    <div class="meta" id="scoreMini">Score: 0</div>
  </div>
</header>

<div class="progress"><i id="progressFill"></i></div>

<section class="question-area" id="questionArea"></section>

<div class="controls">
  <button class="secondary" id="prevBtn">Previous</button>
  <button class="secondary" id="nextBtn">Next</button>
  <div style="flex:1"></div>
  <button class="secondary" id="shuffleBtn">Shuffle</button>
  <button class="primary" id="startBtn">Restart Quiz</button>
</div>

<section class="results" id="results" hidden></section>

</div>
</main>

<script>
const quiz_id = new URLSearchParams(window.location.search).get('quiz_id') || 1;
</script>
<script src="quiz.js"></script>
</body>
</html>
