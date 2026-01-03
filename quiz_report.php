<?php
include "db.php";

/* Admin Data */
$admin = $conn->query("SELECT username FROM admins LIMIT 1")->fetch_assoc();

/* Total Quiz Cards */
$totalQuizzes = $conn->query("SELECT COUNT(*) AS total FROM quizzes")
    ->fetch_assoc()['total'];

/* Search Logic */
$search = "";
if (isset($_GET['search'])) {
    $search = $_GET['search'];
    $quizzes = $conn->query(
        "SELECT * FROM quizzes WHERE title LIKE '%$search%'"
    );
} else {
    $quizzes = $conn->query("SELECT * FROM quizzes");
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Quiz Cards Report</title>

    <style>
        /* ===== BASE ===== */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', sans-serif;
        }

        body {
            background: linear-gradient(135deg, #cfd9df, #e2ebf0);
        }

        /* ===== NAVBAR ===== */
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

        /* ===== MAIN ===== */
        .container {
            padding: 40px;
            min-height: 100vh;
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

        /* SEARCH BAR */
        .search-bar {
            display: flex;
            justify-content: center;
            margin-bottom: 30px;
        }

        .search-bar input {
            width: 50%;
            padding: 16px 20px;
            border-radius: 40px;
            border: 2px solid #667eea;
            outline: none;
            font-size: 16px;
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
            padding: 15px;
            text-align: center;
        }

        tr:nth-child(even) {
            background: #f4f7fb;
        }

        .delete-btn {
            padding: 8px 18px;
            background: linear-gradient(135deg, #ff416c, #ff4b2b);
            color: #fff;
            border-radius: 20px;
            text-decoration: none;
            font-size: 14px;
            font-weight: bold;
        }

        .edit-btn {
            padding: 8px 18px;
            background: linear-gradient(135deg, #43cea2, #185a9d);
            color: #fff;
            border-radius: 20px;
            text-decoration: none;
            font-size: 14px;
            font-weight: bold;
            margin-right: 8px;
            display: inline-block;
        }
    </style>
</head>

<body>

    <!-- NAVBAR -->
    <div class="navbar">

        <div class="nav-left">
            <a href="admin_dashboard.php" class="dashboard-link">
                Admin Dashboard
            </a>

            <div class="menu">
                <a href="categories_report.php">Categories</a>
                <a href="quiz_report.php" class="active">Quiz Cards</a>
                <a href="questions_report.php">Questions</a>
            </div>
        </div>

        <div class="nav-right">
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

    </div>

    <!-- CONTENT -->
    <div class="container">

        <!-- TOP BOXES -->
        <div class="top-boxes">
            <div class="box gradient">
                <h1><?php echo $totalQuizzes; ?></h1>
                <p>Total Quiz Cards</p>
            </div>

            <div class="box report">
                <h3>Add New Quiz Card</h3>
                <a href="add_quiz.php">Add Quiz</a>
            </div>
        </div>

        <!-- SEARCH -->
        <div class="search-bar">
            <form method="GET">
                <input type="text" name="search"
                    placeholder="Search quiz card..."
                    value="<?php echo $search; ?>">
                <button type="submit">Search</button>
            </form>
        </div>

        <!-- TABLE -->
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Image</th>
                    <th>title</th>
                    <th>Description</th>
                    <th>Page link</th>
                    <th>level</th>
                    <th>badge</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>

                <?php if ($quizzes->num_rows > 0) { ?>
                    <?php while ($row = $quizzes->fetch_assoc()) { ?>
                        <tr>
                            <td><?php echo $row['id']; ?></td>
                            <td><img src="<?php echo $row['image']; ?>" width="100px"></td>
                            <td><?php echo $row['title']; ?></td>
                            <td><?php echo $row['description']; ?></td>
                            <td><?php echo $row['link']; ?></td>
                            <td><?php echo $row['level']; ?></td>
                            <td><?php echo $row['badge']; ?></td>
                            <td>
                                <a href="edit_quiz.php?id=<?php echo $row['id']; ?>"
                                    class="edit-btn">
                                    Edit
                                </a>

                                <a href="delete_quiz.php?id=<?php echo $row['id']; ?>"
                                    class="delete-btn"
                                    onclick="return confirm('Delete this quiz card?')">
                                    Delete
                                </a>
                            </td>

                        </tr>
                    <?php } ?>
                <?php } else { ?>
                    <tr>
                        <td colspan="3">No quiz cards found</td>
                    </tr>
                <?php } ?>

            </tbody>
        </table>

    </div>

</body>

</html>