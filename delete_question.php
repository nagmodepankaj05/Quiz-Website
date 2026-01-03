<?php
include "db.php";

/* Check ID */
if (!isset($_GET['id'])) {
    header("Location: questions_report.php");
    exit;
}

$id = $_GET['id'];

/* Delete Question */
$conn->query("DELETE FROM questions WHERE id = $id");

/* Redirect back */
header("Location: questions_report.php");
exit;
?>
