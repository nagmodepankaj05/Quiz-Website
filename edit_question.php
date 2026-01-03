<?php
include "db.php";

if (!isset($_GET['id'])) {
    header("Location: questions_report.php");
    exit;
}

$id = $_GET['id'];

$questionData = $conn->query("SELECT * FROM questions WHERE id=$id")->fetch_assoc();
$quizzes = $conn->query("SELECT id,title FROM quizzes");

if (isset($_POST['update'])) {

    $quiz_id = $_POST['quiz_id'];
    $question = $_POST['question'];
    $option1 = $_POST['option1'];
    $option2 = $_POST['option2'];
    $option3 = $_POST['option3'];
    $option4 = $_POST['option4'];
    $correct_answer = $_POST['correct_answer'];
    $explanation = $_POST['explanation'];

    $conn->query("
        UPDATE questions SET
        quiz_id='$quiz_id',
        question='$question',
        option1='$option1',
        option2='$option2',
        option3='$option3',
        option4='$option4',
        correct_answer='$correct_answer',
        explanation='$explanation'
        WHERE id=$id
    ");

    header("Location: questions_report.php");
    exit;
}
?>

<!DOCTYPE html>
<html>
<head>
<title>Edit Question</title>

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Segoe UI',sans-serif;
}

body{
    background:linear-gradient(135deg,#667eea,#764ba2);
    min-height:100vh;
    display:flex;
    align-items:center;
    justify-content:center;
}

/* CARD */
.form-container{
    width:950px;
    background:rgba(255,255,255,0.95);
    border-radius:25px;
    overflow:hidden;
    box-shadow:0 25px 50px rgba(0,0,0,0.3);
}

/* HEADER */
.form-header{
    background:linear-gradient(135deg,#254f70,#3a7bd5);
    padding:25px;
    color:#fff;
    text-align:center;
}

.form-header h2{
    font-size:30px;
}

/* FORM BODY */
.form-body{
    padding:35px;
}

.form-group{
    margin-bottom:18px;
}

label{
    font-weight:600;
    margin-bottom:6px;
    display:block;
    color:#254f70;
}

input, textarea, select{
    width:100%;
    padding:14px;
    border-radius:12px;
    border:1px solid #ccc;
    font-size:15px;
    transition:0.3s;
}

input:focus, textarea:focus, select:focus{
    outline:none;
    border-color:#3a7bd5;
    box-shadow:0 0 0 3px rgba(58,123,213,0.2);
}

textarea{
    resize:none;
}

/* OPTIONS GRID */
.option-grid{
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:15px;
}

/* BUTTONS */
.btn-area{
    display:flex;
    justify-content:space-between;
    margin-top:30px;
}

.btn{
    padding:14px 35px;
    border-radius:30px;
    font-size:16px;
    font-weight:bold;
    border:none;
    cursor:pointer;
    text-decoration:none;
    transition:0.3s;
}

/* UPDATE */
.update-btn{
    background:linear-gradient(135deg,#1abc9c,#16a085);
    color:#fff;
}

.update-btn:hover{
    transform:translateY(-2px);
    box-shadow:0 10px 20px rgba(26,188,156,0.4);
}

/* BACK */
.back-btn{
    background:linear-gradient(135deg,#ff416c,#ff4b2b);
    color:#fff;
}

.back-btn:hover{
    transform:translateY(-2px);
    box-shadow:0 10px 20px rgba(255,65,108,0.4);
}
</style>
</head>

<body>

<div class="form-container">

    <div class="form-header">
        <h2>✏️ Edit Quiz Question</h2>
        <p>Update question details carefully</p>
    </div>

    <div class="form-body">
        <form method="POST">

            <div class="form-group">
                <label>Quiz Card</label>
                <select name="quiz_id" required>
                    <?php while($q=$quizzes->fetch_assoc()){ ?>
                        <option value="<?php echo $q['id']; ?>"
                        <?php if($q['id']==$questionData['quiz_id']) echo "selected"; ?>>
                        <?php echo $q['title']; ?>
                        </option>
                    <?php } ?>
                </select>
            </div>

            <div class="form-group">
                <label>Question</label>
                <textarea name="question" rows="3" required><?php echo $questionData['question']; ?></textarea>
            </div>

            <div class="option-grid">
                <div class="form-group">
                    <label>Option 1</label>
                    <input type="text" name="option1" value="<?php echo $questionData['option1']; ?>" required>
                </div>

                <div class="form-group">
                    <label>Option 2</label>
                    <input type="text" name="option2" value="<?php echo $questionData['option2']; ?>" required>
                </div>

                <div class="form-group">
                    <label>Option 3</label>
                    <input type="text" name="option3" value="<?php echo $questionData['option3']; ?>" required>
                </div>

                <div class="form-group">
                    <label>Option 4</label>
                    <input type="text" name="option4" value="<?php echo $questionData['option4']; ?>" required>
                </div>
            </div>

            <div class="form-group">
                <label>Correct Answer</label>
                <input type="text" name="correct_answer" value="<?php echo $questionData['correct_answer']; ?>" required>
            </div>

            <div class="form-group">
                <label>Explanation</label>
                <textarea name="explanation" rows="3"><?php echo $questionData['explanation']; ?></textarea>
            </div>

            <div class="btn-area">
                <a href="questions_report.php" class="btn back-btn">← Back</a>
                <button type="submit" name="update" class="btn update-btn">
                    ✔ Update Question
                </button>
            </div>

        </form>
    </div>

</div>

</body>
</html>
