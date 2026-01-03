<?php
include "db.php";

/* Check ID */
if(isset($_GET['id'])){
    $id = intval($_GET['id']);

    /* Delete quiz */
    $conn->query("DELETE FROM quizzes WHERE id = $id");

    /* Redirect back */
    header("Location: quiz_report.php");
    exit;
}else{
    /* Invalid access */
    header("Location: quiz_report.php");
    exit;
}
?>
