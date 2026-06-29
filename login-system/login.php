<?php
session_start();

include "connect.php";

$email = $_POST['email'];
$password = $_POST['password'];

$sql = "SELECT * FROM users
        WHERE email='$email'
        AND password='$password'";

$result = mysqli_query($conn, $sql);

if(mysqli_num_rows($result) == 1){

    $user = mysqli_fetch_assoc($result);

    $_SESSION['fullname'] = $user['fullname'];
    $_SESSION['email'] = $user['email'];

    header("Location: dashboard.php");
    exit();

}
else{

    echo "Invalid Email or Password";

}
?>