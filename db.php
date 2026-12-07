<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "benenice";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    if (!headers_sent()) {
        http_response_code(500);
        header("Content-Type: application/json");
    }
    echo json_encode([
        "ok" => false,
        "message" => "Database connection failed: " . $conn->connect_error
    ]);
    exit;
}

$conn->set_charset("utf8mb4");