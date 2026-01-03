<?php
include "db.php"; // database connection

// Fetch quizzes for dropdown
$quizResult = mysqli_query($conn, "SELECT id, title FROM quizzes");

if (isset($_POST['submit'])) {
    $quiz_id = $_POST['quiz_id'];

    for ($i = 0; $i < 10; $i++) {
        if (!empty($_POST['question'][$i])) {

            $question = $_POST['question'][$i];
            $o1 = $_POST['option1'][$i];
            $o2 = $_POST['option2'][$i];
            $o3 = $_POST['option3'][$i];
            $o4 = $_POST['option4'][$i];
            $correct = $_POST['correct_answer'][$i];
            $explanation = $_POST['explanation'][$i];

            $insert = "INSERT INTO questions 
            (quiz_id, question, option1, option2, option3, option4, correct_answer, explanation)
            VALUES 
            ('$quiz_id','$question','$o1','$o2','$o3','$o4','$correct','$explanation')";

            mysqli_query($conn, $insert);
        }
    }

    header("Location: questions_report.php");
    exit();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Add Questions</title>
    <style>
        body {
            font-family: Arial;
            background: #f4f6f9;
            margin: 0;
            padding: 20px;
        }

        .container {
            max-width: 1200px;
            margin: auto;
            background: #fff;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        h2 {
            text-align: center;
            margin-bottom: 20px;
            color: #2c3e50;
        }

        select {
            width: 100%;
            padding: 12px;
            margin-bottom: 20px;
            font-size: 16px;
        }

        .question-box {
            border: 1px solid #ddd;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 15px;
            background: #f9fbfd;
        }

        .question-box h4 {
            margin-bottom: 10px;
            color: #2980b9;
        }

        input, textarea {
            width: 100%;
            padding: 10px;
            margin: 6px 0;
            border-radius: 6px;
            border: 1px solid #ccc;
        }

        textarea {
            resize: vertical;
        }

        .row {
            display: flex;
            gap: 10px;
        }

        .row input {
            flex: 1;
        }

        .submit-btn {
            background: linear-gradient(135deg, #27ae60, #2ecc71);
            color: #fff;
            padding: 14px;
            border: none;
            font-size: 18px;
            width: 100%;
            border-radius: 30px;
            cursor: pointer;
            margin-top: 20px;
        }

        .submit-btn:hover {
            background: linear-gradient(135deg, #2ecc71, #27ae60);
        }
    </style>
</head>

<body>

<div class="container">
    <h2>Add New Questions</h2>

    <form method="POST">

        <!-- Quiz Dropdown -->
        <select name="quiz_id" required>
            <option value="">-- Select Quiz Card --</option>
            <?php while ($q = mysqli_fetch_assoc($quizResult)) { ?>
                <option value="<?php echo $q['id']; ?>">
                    <?php echo $q['title']; ?>
                </option>
            <?php } ?>
        </select>

        <!-- 10 Question Blocks -->
        <?php for ($i = 0; $i < 10; $i++) { ?>
            <div class="question-box">
                <h4>Question <?php echo $i + 1; ?></h4>

                <input type="text" name="question[]" placeholder="Enter Question">

                <div class="row">
                    <input type="text" name="option1[]" placeholder="Option 1">
                    <input type="text" name="option2[]" placeholder="Option 2">
                </div>

                <div class="row">
                    <input type="text" name="option3[]" placeholder="Option 3">
                    <input type="text" name="option4[]" placeholder="Option 4">
                </div>

                <input type="text" name="correct_answer[]" placeholder="Correct Answer">

                <textarea name="explanation[]" placeholder="Explanation"></textarea>
            </div>
        <?php } ?>

        <button type="submit" name="submit" class="submit-btn">
            Add Questions
        </button>

    </form>
</div>

</body>
</html>
