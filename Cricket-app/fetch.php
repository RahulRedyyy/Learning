<?php

$url = "https://api.cricapi.com/v1/series?apikey=f0250d1a-1d32-4bd3-8154-b20149293cb0&offset=0";
$response = file_get_contents($url);

$data = json_decode($response, true);

// Check data
echo "<pre>";
print_r($data);
echo "</pre>";

?>