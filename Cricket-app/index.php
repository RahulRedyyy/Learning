<?php
$conn = mysqli_connect("localhost", "root", "", "cricket_db");
$result = mysqli_query($conn, "SELECT * FROM matches");
?>

<!DOCTYPE html>
<html>
<head>
  <title>Cricket Matches</title>

  <style>
    body {
      font-family: Arial;
      background: #f4f4f4;
      text-align: center;
    }

    table {
      border-collapse: collapse;
      margin: 30px auto;
      width: 80%;
      background: white;
    }

    th, td {
      border: 1px solid #ccc;
      padding: 10px;
      text-align: center;
    }

    th {
      background: #222;
      color: white;
    }

    tr:nth-child(even) {
      background: #f2f2f2;
    }

    tr:hover {
      background: #ddd;
    }

    h2 {
      margin-top: 20px;
    }

    .btn {
      padding: 8px 15px;
      background: green;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    }
  </style>

  <!-- Auto refresh -->
  <meta http-equiv="refresh" content="10">

</head>

<body>

<h2>🏏 Cricket Matches (Excel Style)</h2>

<table>
  <tr>
    <th>ID</th>
    <th>Match</th>
    <th>Status</th>
  </tr>

<?php
while ($row = mysqli_fetch_assoc($result)) {
    echo "<tr>";
    echo "<td>".$row['id']."</td>";
    echo "<td>".$row['team1']."</td>";
    echo "<td>".$row['status']."</td>";
    echo "</tr>";
}
?>

</table>
<a href="insert.php" class="btn">🔄 Refresh Data</a>
</body>
</html>