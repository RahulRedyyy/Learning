<?php

$conn = mysqli_connect("localhost", "root", "", "cricket_db");

$url = "https://api.cricapi.com/v1/series?apikey=f0250d1a-1d32-4bd3-8154-b20149293cb0&offset=0";
$response = file_get_contents($url);
$data = json_decode($response, true);

// clear old data
mysqli_query($conn, "DELETE FROM matches");

foreach ($data['data'] as $match) {

    $team1 = $match['name'] ?? "N/A";
    $team2 = "N/A";
    $status = $match['status'] ?? "N/A";

    $sql = "INSERT INTO matches (team1, team2, status)
            VALUES ('$team1', '$team2', '$status')";

    mysqli_query($conn, $sql);
}

echo "Data Inserted Successfully!";
?>