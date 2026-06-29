<?php
session_start();

if (!isset($_SESSION['fullname'])) {
    header("Location: index.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>

    <link rel="stylesheet" href="style.css">

    <style>
        .dashboard{
            width:500px;
            margin:100px auto;
            background:white;
            padding:30px;
            text-align:center;
            border-radius:10px;
            box-shadow:0 0 10px rgba(0,0,0,.2);
        }

        a{
            text-decoration:none;
            background:red;
            color:white;
            padding:10px 20px;
            border-radius:5px;
        }
    </style>

</head>
<body>

<div class="dashboard">

    <h1>Welcome <?php echo $_SESSION['fullname']; ?></h1>

    <p>You have successfully logged in.</p>

    <br>

    <a href="logout.php">Logout</a>

</div>

</body>
</html>