<?php
include("db.php");

$data = mysqli_query($conn, "SELECT * FROM categories");
$categories = [];

while($row = mysqli_fetch_assoc($data)){
  $categories[] = $row;
}

echo json_encode($categories);
?>
