
<?php
header("Content-Type: application/json");

$allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174"
];

$origin = $_SERVER["HTTP_ORIGIN"] ?? "";

if (in_array($origin, $allowedOrigins)) {
    header("Access-Control-Allow-Origin: " . $origin);
    header("Access-Control-Allow-Credentials: true");
}

header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

session_start();

if (!isset($_SESSION["user_id"])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Please log in to view your reports."
    ]);
    exit;
}

require_once "../config/database.php";

try {
    $userId = $_SESSION["user_id"];

    $sql = "SELECT
                scan_id,
                scanned_url,
                scan_result,
                risk_level,
                scan_details,
                scanned_at
            FROM url_scans
            WHERE user_id = :user_id
            ORDER BY scanned_at DESC
            LIMIT 500";

    $stmt = $conn->prepare($sql);
    $stmt->execute(["user_id" => $userId]);

    $scans = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "total" => count($scans),
        "scans" => $scans
    ]);

} catch (PDOException $e) {
    error_log("Scan history error: " . $e->getMessage());

    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Unable to load scan history."
    ]);
}
?>
