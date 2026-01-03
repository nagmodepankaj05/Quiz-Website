<?php
include "db.php";

/* Validate ID */
if(!isset($_GET['id'])){
    header("Location: quiz_report.php");
    exit;
}

$id = intval($_GET['id']);

/* Fetch quiz data */
$quiz = $conn->query("SELECT * FROM quizzes WHERE id=$id")->fetch_assoc();

/* Fetch categories */
$categories = $conn->query("SELECT id, name FROM categories");

/* Update quiz */
if(isset($_POST['update_quiz'])){
    $category_id = $_POST['category_id'];
    $title       = $_POST['title'];
    $description = $_POST['description'];
    $image       = $_POST['image'];
    $level       = $_POST['level'];
    $badge       = $_POST['badge'];

    /* Keep link unchanged */
    $link = $quiz['link'];

    $conn->query("
        UPDATE quizzes SET
        category_id='$category_id',
        title='$title',
        description='$description',
        image='$image',
        level='$level',
        badge='$badge'
        WHERE id=$id
    ");

    header("Location: quiz_report.php");
    exit;
}
?>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Edit Quiz Card</title>

<style>
body{
    background:linear-gradient(135deg,#cfd9df,#e2ebf0);
    font-family:'Segoe UI',sans-serif;
}

.form-container{
    width:520px;
    margin:50px auto;
    background:#fff;
    padding:35px;
    border-radius:20px;
    box-shadow:0 20px 40px rgba(0,0,0,0.2);
}

.form-container h2{
    text-align:center;
    margin-bottom:25px;
    color:#254f70;
}

.input-group{
    margin-bottom:15px;
}

.input-group label{
    display:block;
    font-weight:bold;
    margin-bottom:6px;
}

.input-group input,
.input-group textarea,
.input-group select{
    width:100%;
    padding:12px;
    border-radius:10px;
    border:1px solid #ccc;
    font-size:15px;
}

textarea{
    resize:none;
    height:80px;
}

.submit-btn{
    width:100%;
    padding:14px;
    border:none;
    border-radius:30px;
    background:linear-gradient(135deg,#43cea2,#185a9d);
    color:#fff;
    font-size:16px;
    font-weight:bold;
    cursor:pointer;
}

.back-btn{
    display:block;
    margin-top:15px;
    text-align:center;
    padding:12px;
    border-radius:30px;
    border:2px solid #254f70;
    text-decoration:none;
    color:#254f70;
    font-weight:bold;
}

.back-btn:hover{
    background:#254f70;
    color:#fff;
}
</style>
</head>

<body>

<div class="form-container">
    <h2>Edit Quiz Card</h2>

    <form method="POST">

        <div class="input-group">
            <label>Category</label>
            <select name="category_id" required>
                <?php while($cat = $categories->fetch_assoc()){ ?>
                    <option value="<?php echo $cat['id']; ?>"
                        <?php if($cat['id'] == $quiz['category_id']) echo "selected"; ?>>
                        <?php echo $cat['name']; ?>
                    </option>
                <?php } ?>
            </select>
        </div>

        <div class="input-group">
            <label>Quiz Title</label>
            <input type="text" name="title"
                   value="<?php echo htmlspecialchars($quiz['title']); ?>" required>
        </div>

        <div class="input-group">
            <label>Description</label>
            <textarea name="description" required><?php echo htmlspecialchars($quiz['description']); ?></textarea>
        </div>

        <div class="input-group">
            <label>Image File Name</label>
            <input type="text" name="image"
                   value="<?php echo $quiz['image']; ?>" required>
        </div>

        <div class="input-group">
            <label>Auto Generated Quiz Link</label>
            <input type="text" value="<?php echo $quiz['link']; ?>" readonly>
        </div>

        <div class="input-group">
            <label>Level</label>
            <select name="level">
                <?php
                $levels = ["Beginner","Intermediate","Medium","Advanced","Hard"];
                foreach($levels as $lvl){
                    echo "<option ".($quiz['level']==$lvl?'selected':'').">$lvl</option>";
                }
                ?>
            </select>
        </div>

        <div class="input-group">
            <label>Badge</label>
            <select name="badge">
                <?php
                $badges = ["Trending","Hot","Popular","Pro","Recommended","Top Rated"];
                foreach($badges as $bd){
                    echo "<option ".($quiz['badge']==$bd?'selected':'').">$bd</option>";
                }
                ?>
            </select>
        </div>

        <button type="submit" name="update_quiz" class="submit-btn">
            Update Quiz Card
        </button>

        <a href="quiz_report.php" class="back-btn">
            Back to Quiz Report
        </a>

    </form>
</div>

</body>
</html>
