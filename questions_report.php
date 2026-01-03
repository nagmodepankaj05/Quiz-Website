<?php
include "db.php";

/* Admin Data */
$admin = $conn->query("SELECT username FROM admins LIMIT 1")->fetch_assoc();

/* Total Questions */
$totalQuestions = $conn->query("SELECT COUNT(*) AS total FROM questions")
    ->fetch_assoc()['total'];

/* Search Logic */
$search = "";
if (isset($_GET['search'])) {
    $search = $_GET['search'];
    $questions = $conn->query("
        SELECT 
            questions.*,
            quizzes.title AS quiz_title
        FROM questions
        JOIN quizzes ON questions.quiz_id = quizzes.id
        WHERE 
            questions.question LIKE '%$search%' 
            OR quizzes.title LIKE '%$search%'
    ");
} else {
    $questions = $conn->query("
        SELECT 
            questions.*,
            quizzes.title AS quiz_title
        FROM questions
        JOIN quizzes ON questions.quiz_id = quizzes.id
    ");
}

?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Questions Report</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', sans-serif;
        }

        body {
            background: linear-gradient(135deg, #cfd9df, #e2ebf0);
        }

        /* NAVBAR */
        .navbar {
            height: 75px;
            background: #254f70;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 30px;
            color: #fff;
        }

        .nav-left {
            display: flex;
            align-items: center;
            gap: 30px;
        }

        .dashboard-link {
            font-size: 28px;
            font-weight: bold;
            color: #fff;
            text-decoration: none;
        }

        /* MENU */
        .menu {
            display: flex;
            gap: 20px;
        }

        .menu a {
            padding: 10px 22px;
            background: #fff;
            border-radius: 25px;
            text-decoration: none;
            font-weight: bold;
            color: #333;
        }

        .menu a.active {
            background: #ff4b2b;
            color: #fff;
        }

        /* ADMIN PROFILE */
        .admin-profile {
            position: relative;
            cursor: pointer;
        }

        .admin-logo {
            width: 45px;
            height: 45px;
            border-radius: 50%;
            background: linear-gradient(135deg, #ff416c, #ff4b2b);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        .admin-dropdown {
            position: absolute;
            right: 0;
            top: 55px;
            background: #fff;
            color: #333;
            width: 180px;
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
            display: none;
        }

        .admin-dropdown a {
            display: block;
            margin-top: 10px;
            text-decoration: none;
            color: #ff4b2b;
            font-weight: bold;
        }

        .admin-profile:hover .admin-dropdown {
            display: block;
        }

        /* MAIN */
        .container {
            padding: 40px;
        }

        /* TOP BOXES */
        .top-boxes {
            display: flex;
            justify-content: center;
            gap: 40px;
            margin-bottom: 40px;
        }

        .box {
            width: 320px;
            padding: 30px;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .gradient {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: #fff;
        }

        .report {
            background: #fff;
        }

        .report a {
            display: inline-block;
            margin-top: 15px;
            padding: 12px 25px;
            background: linear-gradient(135deg, #ff416c, #ff4b2b);
            color: #fff;
            border-radius: 30px;
            text-decoration: none;
            font-weight: bold;
        }

        /* SEARCH */
        .search-bar {
            display: flex;
            justify-content: center;
            margin-bottom: 30px;
        }

        .search-bar input {
            width: 60%;
            padding: 16px;
            border-radius: 40px;
            border: 2px solid #667eea;
            outline: none;
        }

        .search-bar button {
            margin-left: 10px;
            padding: 16px 30px;
            border-radius: 40px;
            border: none;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: #fff;
            font-weight: bold;
            cursor: pointer;
        }

        /* TABLE */
        table {
            width: 100%;
            border-collapse: collapse;
            background: #fff;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        thead {
            background: linear-gradient(135deg, #254f70, #3a7bd5);
            color: #fff;
        }

        th,
        td {
            padding: 14px;
            text-align: center;
        }

        tr:nth-child(even) {
            background: #f4f7fb;
        }

        .edit-btn {
            padding: 8px 16px;
            background: linear-gradient(135deg, #43cea2, #185a9d);
            color: #fff;
            border-radius: 20px;
            text-decoration: none;
            margin-right: 6px;
            font-weight: bold;
        }

        .delete-btn {
            padding: 8px 16px;
            background: linear-gradient(135deg, #ff416c, #ff4b2b);
            color: #fff;
            border-radius: 20px;
            text-decoration: none;
            font-weight: bold;
        }

        /* Action column fix */
        .action-cell {
            text-align: center;
            vertical-align: middle;
            min-width: 140px;
        }

        /* Button wrapper */
        .action-buttons {
            display: flex;
            gap: 8px;
            justify-content: center;
            align-items: center;
        }

        /* Common button style */
        .btn {
            padding: 6px 14px;
            font-size: 14px;
            border-radius: 20px;
            text-decoration: none;
            color: #fff;
            font-weight: 500;
            transition: 0.3s ease;
            white-space: nowrap;
        }

        /* Edit button */
        .edit-btn {
            background: linear-gradient(135deg, #1abc9c, #16a085);
        }

        .edit-btn:hover {
            background: linear-gradient(135deg, #16a085, #1abc9c);
        }

        /* Delete button */
        .delete-btn {
            background: linear-gradient(135deg, #ff4d4d, #ff1a1a);
        }

        .delete-btn:hover {
            background: linear-gradient(135deg, #ff1a1a, #ff4d4d);
        }
    </style>
</head>

<body>

    <!-- NAVBAR -->
    <div class="navbar">
        <div class="nav-left">
            <a href="admin_dashboard.php" class="dashboard-link">Admin Dashboard</a>

            <div class="menu">
                <a href="categories_report.php">Categories</a>
                <a href="quiz_report.php">Quiz Cards</a>
                <a href="questions_report.php" class="active">Questions</a>
            </div>
        </div>

        <div class="admin-profile">
            <div class="admin-logo">
                <?php echo strtoupper(substr($admin['username'], 0, 1)); ?>
            </div>
            <div class="admin-dropdown">
                <p><strong><?php echo $admin['username']; ?></strong></p>
                <a href="logout.php">Logout</a>
            </div>
        </div>
    </div>

    <!-- CONTENT -->
    <div class="container">

        <!-- TOP BOXES -->
        <div class="top-boxes">
            <div class="box gradient">
                <h1><?php echo $totalQuestions; ?></h1>
                <p>Total Questions</p>
            </div>

            <div class="box report">
                <h3>Add New Question</h3>
                <a href="add_question.php">Add Question</a>
            </div>
        </div>

        <!-- SEARCH -->
        <div class="search-bar">
            <form method="GET">
                <input type="text" name="search"
                    placeholder="Search question..."
                    value="<?php echo $search; ?>">
                <button>Search</button>
            </form>
        </div>

        <!-- TABLE -->
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Quiz Name</th>
                    <th>Question</th>
                    <th>option1</th>
                    <th>option2</th>
                    <th>option3</th>
                    <th>option4</th>
                    <th>Correct Answer</th>
                    <th>Explanation</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>

                <?php if ($questions->num_rows > 0) { ?>
                    <?php while ($row = $questions->fetch_assoc()) { ?>
                        <tr>
                            <td><?php echo $row['id']; ?></td>
                            <td>
                                <strong><?php echo $row['quiz_title']; ?></strong>
                                <br>
                                <small style="color:#777;">(ID: <?php echo $row['quiz_id']; ?>)</small>
                            </td>

                            <td><?php echo $row['question']; ?></td>
                            <td><?php echo $row['option1']; ?></td>
                            <td><?php echo $row['option2']; ?></td>
                            <td><?php echo $row['option3']; ?></td>
                            <td><?php echo $row['option4']; ?></td>
                            <td><?php echo $row['correct_answer']; ?></td>
                            <td><?php echo $row['explanation']; ?></td>
                            <td class="action-cell">
                                <div class="action-buttons">
                                    <a href="edit_question.php?id=<?php echo $row['id']; ?>" class="btn edit-btn">
                                        Edit
                                    </a>
                                    <a href="delete_question.php?id=<?php echo $row['id']; ?>"
                                        class="btn delete-btn"
                                        onclick="return confirm('Delete this question?')">
                                        Delete
                                    </a>
                                </div>
                            </td>
                        </tr>
                    <?php } ?>
                <?php } else { ?>
                    <tr>
                        <td colspan="9">No questions found</td>
                    </tr>
                <?php } ?>

            </tbody>
        </table>

    </div>

</body>

</html>