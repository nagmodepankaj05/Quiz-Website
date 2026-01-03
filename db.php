<?php

$host = "localhost:3307/";     // Server name
$user = "root";          // Database username
$pass = "";              // Database password (empty for localhost)
$db   = "quizetaker";    // ✅ CHANGE this to your DB name

// Create connection
$conn = mysqli_connect($host, $user, $pass, $db);

// Check connection
if (!$conn) {
    die("Database Connection Failed: " . mysqli_connect_error());
}

?>
