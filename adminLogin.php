<?php
session_start();

include "db.php";

$username = $_POST['username'];
$password = $_POST['password'];

$sql = "SELECT * FROM admins WHERE username = '$username' AND password = '$password'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    echo "<script>
            alert('Login Successful!');
            window.location.href='admin_dashboard.php';
          </script>";
} else {
    echo "<script>
            alert('Invalid Username or Password!');
            window.location.href='index.php';
          </script>";
}

$conn->close();
?>
