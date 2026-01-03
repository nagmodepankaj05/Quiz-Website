<?php
include "db.php";

/* Fetch categories */
$categories = $conn->query("SELECT id, name FROM categories");
/* Get next auto increment ID */
$result = $conn->query("SHOW TABLE STATUS LIKE 'quizzes'");
$row = $result->fetch_assoc();
$next_id = $row['Auto_increment'];

/* Insert quiz */
if (isset($_POST['add_quiz'])) {
    $category_id = $_POST['category_id'];
    $title       = $_POST['title'];
    $description = $_POST['description'];
    $image       = $_POST['image'];
    $level       = $_POST['level'];
    $badge       = $_POST['badge'];

    $link = "quiz.php?quiz_id=" . $next_id;

    $conn->query("
        INSERT INTO quizzes
        (category_id, title, description, image, link, level, badge)
        VALUES
        ('$category_id','$title','$description','$image','$link','$level','$badge')
    ");

    header("Location: quiz_report.php");
    exit;
}

?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Add Quiz Card</title>

    <style>
        body {
            background: linear-gradient(135deg, #cfd9df, #e2ebf0);
            font-family: 'Segoe UI', sans-serif;
        }

        .form-container {
            width: 520px;
            margin: 50px auto;
            background: #fff;
            padding: 35px;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        .form-container h2 {
            text-align: center;
            margin-bottom: 25px;
            color: #254f70;
        }

        .input-group {
            margin-bottom: 15px;
        }

        .input-group label {
            display: block;
            font-weight: bold;
            margin-bottom: 6px;
        }

        .input-group input,
        .input-group textarea,
        .input-group select {
            width: 100%;
            padding: 12px;
            border-radius: 10px;
            border: 1px solid #ccc;
            font-size: 15px;
        }

        textarea {
            resize: none;
            height: 80px;
        }

        .submit-btn {
            width: 100%;
            padding: 14px;
            border: none;
            border-radius: 30px;
            background: linear-gradient(135deg, #ff416c, #ff4b2b);
            color: #fff;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            margin-top: 10px;
        }

        .submit-btn:hover {
            opacity: 0.9;
        }

        .back-btn {
            display: block;
            margin-top: 15px;
            text-align: center;
            padding: 12px;
            border-radius: 30px;
            border: 2px solid #254f70;
            text-decoration: none;
            color: #254f70;
            font-weight: bold;
        }

        .back-btn:hover {
            background: #254f70;
            color: #fff;
        }
    </style>
</head>

<body>

    <div class="form-container">
        <h2>Add Quiz Card</h2>

        <form method="POST">

            <div class="input-group">
                <label>Category</label>
                <select name="category_id" required>
                    <option value="">-- Select Category --</option>
                    <?php while ($cat = $categories->fetch_assoc()) { ?>
                        <option value="<?php echo $cat['id']; ?>">
                            <?php echo $cat['name']; ?>
                        </option>
                    <?php } ?>
                </select>
            </div>

            <div class="input-group">
                <label>Quiz Title</label>
                <input type="text" name="title" required>
            </div>

            <div class="input-group">
                <label>Description</label>
                <textarea name="description" required></textarea>
            </div>

            <div class="input-group">
                <label>Image File Name</label>
                <input type="text" name="image" placeholder="example.png" required>
            </div>

            <div class="input-group">
                <label>Auto Generated Quiz Link</label>
                <input type="text" value="quiz.php?quiz_id=<?php echo $next_id; ?>" readonly>
            </div>


            <div class="input-group">
                <label>Level</label>
                <select name="level">
                    <option value="">-- Select Level --</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Medium</option>
                    <option>Hard</option>
                </select>
            </div>

            <div class="input-group">
                <label>Badge</label>
                <select name="badge">
                    <option value="">-- Select Badge --</option>
                    <option>Trending</option>
                    <option>Hot</option>
                    <option>Popular</option>
                    <option>Pro</option>
                    <option>Recommended</option>
                    <option>Top Rated</option>
                </select>
            </div>

            <button type="submit" name="add_quiz" class="submit-btn">
                Add Quiz Card
            </button>

            <a href="quiz_report.php" class="back-btn">
                Back to Quiz Report
            </a>

        </form>
    </div>

</body>

</html>