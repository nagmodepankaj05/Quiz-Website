<?php
include "db.php";

/* Fetch Admin (example: first admin) */
$admin = $conn->query("SELECT username FROM admins LIMIT 1")->fetch_assoc();

/* Counts */
$categoryCount = $conn->query("SELECT COUNT(*) AS total FROM categories")->fetch_assoc()['total'];
$quizCount     = $conn->query("SELECT COUNT(*) AS total FROM quizzes")->fetch_assoc()['total'];
$questionCount = $conn->query("SELECT COUNT(*) AS total FROM questions")->fetch_assoc()['total'];
$search = "";
if (isset($_GET['search'])) {
    $search = $_GET['search'];
    $catQuery = $conn->query("SELECT * FROM categories 
                              WHERE name LIKE '%$search%'");
} else {
    $catQuery = $conn->query("SELECT * FROM categories");
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="admin.css">
</head>

<body>

    <!-- NAVBAR -->
    <nav class="navbar">
        <div class="nav-left">Admin Dashboard</div>

        <div class="nav-right">
            <div class="admin-profile">
                <div class="admin-logo">
                    <?php echo strtoupper(substr($admin['username'], 0, 1)); ?>
                </div>

                <div class="admin-dropdown">
                    <p><strong><?php echo $admin['username']; ?></strong></p>
                    <p><b>Role : </b>Super Admin</p>
                    <a href="logout.php">Logout</a>
                </div>
            </div>
        </div>
    </nav>

    <!-- CONTENT -->
    <div class="container">

        <!-- STATS BOXES -->
        <div class="grid-3">
            <div class="card gradient">
                <h2><?php echo $categoryCount; ?></h2>
                <p>Total Categories</p>
            </div>

            <div class="card gradient">
                <h2><?php echo $quizCount; ?></h2>
                <p>Total Quiz Cards</p>
            </div>

            <div class="card gradient">
                <h2><?php echo $questionCount; ?></h2>
                <p>Total Questions</p>
            </div>
        </div>

        <!-- REPORT BOXES -->
        <div class="grid-3">
            <div class="card report">
                <h3>Categories Report</h3>
                <a href="categories_report.php" class="btn">View Report</a>
            </div>

            <div class="card report">
                <h3>Quiz Cards Report</h3>
                <a href="quiz_report.php" class="btn">View Report</a>
            </div>

            <div class="card report">
                <h3>Questions Report</h3>
                <a href="questions_report.php" class="btn">View Report</a>
            </div>
        </div>

        <!-- CATEGORY SEARCH -->
        <div class="category-section">

            <div class="search-box">
                <form method="GET">
                    <input type="text" name="search" placeholder="Search Category..."
                        value="<?php echo $search; ?>">
                    <button type="submit">Search</button>
                </form>
            </div>

            <!-- CATEGORY TABLE -->
            <table class="category-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Category Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>

                    <?php if ($catQuery->num_rows > 0) { ?>
                        <?php while ($row = $catQuery->fetch_assoc()) { ?>
                            <tr>
                                <td><?php echo $row['id']; ?></td>
                                <td><?php echo $row['name']; ?></td>
                                <td>
                                    <a href="delete_category.php?id=<?php echo $row['id']; ?>"
                                        class="delete-btn"
                                        onclick="return confirm('Are you sure you want to delete this category?')">
                                        Delete
                                    </a>
                                </td>
                            </tr>
                        <?php } ?>
                    <?php } else { ?>
                        <tr>
                            <td colspan="3">No categories found</td>
                        </tr>
                    <?php } ?>

                </tbody>
            </table>

        </div>


    </div>

</body>

</html>