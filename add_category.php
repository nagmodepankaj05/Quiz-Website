<?php
include "db.php";

$msg = "";

/* Handle Form Submit */
if (isset($_POST['add_category'])) {
    $name = trim($_POST['category_name']);
    $icon = trim($_POST['category_icon']);

    if (!empty($name) && !empty($icon)) {
        $stmt = $conn->prepare("INSERT INTO categories (name, icon) VALUES (?, ?)");
        $stmt->bind_param("ss", $name, $icon);
        $stmt->execute();
        $msg = "Category added successfully!";
    } else {
        $msg = "Please fill all fields!";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Add Category</title>

<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Segoe UI', sans-serif;
}

body{
    background:linear-gradient(135deg,#cfd9df,#e2ebf0);
    min-height:100vh;
}

/* NAVBAR */
.navbar{
    height:75px;
    background:#254f70;
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:0 30px;
    color:#fff;
}

.dashboard-link{
    font-size:28px;
    font-weight:bold;
    color:#fff;
    text-decoration:none;
}

/* FORM CONTAINER */
.form-container{
    max-width:500px;
    background:#fff;
    margin:80px auto;
    padding:40px;
    border-radius:20px;
    box-shadow:0 25px 50px rgba(0,0,0,0.2);
}

.form-container h2{
    text-align:center;
    margin-bottom:25px;
    color:#254f70;
}

/* INPUT */
.input-group{
    margin-bottom:20px;
}

.input-group label{
    display:block;
    margin-bottom:8px;
    font-weight:bold;
    color:#333;
}

.input-group input{
    width:100%;
    padding:14px;
    border-radius:30px;
    border:2px solid #667eea;
    outline:none;
    font-size:15px;
}

/* ICON PREVIEW */
.icon-preview{
    margin-top:10px;
    font-size:28px;
    color:#ff4b2b;
}

/* BUTTON */
.submit-btn{
    width:100%;
    padding:14px;
    border-radius:30px;
    border:none;
    background:linear-gradient(135deg,#ff416c,#ff4b2b);
    color:#fff;
    font-size:16px;
    font-weight:bold;
    cursor:pointer;
}

.submit-btn:hover{
    opacity:0.9;
}

/* MESSAGE */
.msg{
    text-align:center;
    margin-bottom:15px;
    font-weight:bold;
    color:green;
}
.error{
    color:red;
}
.back-btn{
    display:block;
    margin-top:15px;
    text-align:center;
    padding:14px;
    border-radius:30px;
    background:#e2e8f0;
    color:#254f70;
    text-decoration:none;
    font-weight:bold;
    border:2px solid #254f70;
}

.back-btn:hover{
    background:#254f70;
    color:#fff;
}

</style>

<script>
function previewIcon(){
    let iconClass = document.getElementById("category_icon").value;
    document.getElementById("iconPreview").className = iconClass;
}
</script>

</head>
<body>

<!-- NAVBAR -->
<div class="navbar">
    <a href="admin_dashboard.php" class="dashboard-link">Admin Dashboard</a>
</div>

<!-- FORM -->
<div class="form-container">
    <h2>Add New Category</h2>

    <?php if($msg){ ?>
        <p class="msg"><?php echo $msg; ?></p>
    <?php } ?>

    <form method="POST">
        <div class="input-group">
            <label>Category Name</label>
            <input type="text" name="category_name" placeholder="Eg: Coding" required>
        </div>

        <div class="input-group">
            <label>Category Icon (Font Awesome class)</label>
            <input type="text" id="category_icon" name="category_icon"
                   placeholder="Eg: fa-solid fa-code"
                   onkeyup="previewIcon()" required>
            <div class="icon-preview">
                <i id="iconPreview"></i>
            </div>
        </div>

        <button type="submit" name="add_category" class="submit-btn">
            Add Category
        </button>
        <a href="categories_report.php" class="back-btn">
            Back to Category Report
        </a>

    </form>
</div>

</body>
</html>
