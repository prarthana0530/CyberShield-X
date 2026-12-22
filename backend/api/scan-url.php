
<?php
header("Content-Type: application/json; charset=UTF-8");

// Allow the local Vite frontend.
$allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174"
];

$origin = $_SERVER["HTTP_ORIGIN"] ?? "";

if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: " . $origin);
    header("Access-Control-Allow-Credentials: true");
    header("Vary: Origin");
}

header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "POST method required."]);
    exit;
}

session_start();

if (!isset($_SESSION["user_id"])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Please log in before scanning a URL."
    ]);
    exit;
}

require_once __DIR__ . "/../config/database.php";

// Read JSON request.
$data = json_decode(file_get_contents("php://input"), true);
$url = trim($data["url"] ?? "");

if ($url === "" || strlen($url) > 2048 || preg_match('/\s/', $url)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Enter a valid URL of up to 2048 characters."
    ]);
    exit;
}

// Add HTTPS when the user enters a URL without a scheme.
if (!preg_match('/^https?:\/\//i', $url)) {
    $url = "https://" . $url;
}

$parts = parse_url($url);

if (
    $parts === false ||
    empty($parts["host"]) ||
    !in_array(strtolower($parts["scheme"] ?? ""), ["http", "https"], true)
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Only valid HTTP and HTTPS URLs are supported."
    ]);
    exit;
}

$host = strtolower(rtrim($parts["host"], "."));
$score = 0;
$findings = [];

function addFinding(&$findings, &$score, $message, $points) {
    $findings[] = [
        "message" => $message,
        "points" => $points
    ];
    $score += $points;
}

// Check 1: HTTP instead of HTTPS.
if (strtolower($parts["scheme"]) === "http") {
    addFinding($findings, $score, "The URL uses HTTP instead of HTTPS.", 15);
}

// Check 2: IP address used as hostname.
if (filter_var($host, FILTER_VALIDATE_IP)) {
    addFinding($findings, $score, "The URL uses an IP address as its hostname.", 20);
}

// Check 3: Punycode hostname.
if (strpos($host, "xn--") !== false) {
    addFinding($findings, $score, "The hostname contains Punycode characters.", 25);
}

// Check 4: Credentials embedded in URL.
if (isset($parts["user"]) || isset($parts["pass"])) {
    addFinding($findings, $score, "The URL contains embedded login credentials.", 25);
}

// Check 5: Common URL shorteners.
$shorteners = [
    "bit.ly", "tinyurl.com", "t.co",
    "is.gd", "cutt.ly", "rb.gy"
];

if (in_array($host, $shorteners, true)) {
    addFinding($findings, $score, "The URL uses a URL-shortening service.", 15);
}

// Check 6: Unusually many subdomains.
$labels = explode(".", $host);

if (count($labels) >= 5) {
    addFinding($findings, $score, "The hostname contains many subdomains.", 15);
}

// Check 7: Suspicious words in URL.
$suspiciousWords = [
    "login", "verify", "account", "secure",
    "update", "password", "banking", "confirm"
];

$urlLower = strtolower($url);

foreach ($suspiciousWords as $word) {
    if (strpos($urlLower, $word) !== false) {
        addFinding($findings, $score, "The URL contains a potentially sensitive word: " . $word, 10);
        break;
    }
}

// Check 8: Unusual port.
if (isset($parts["port"]) && !in_array((int)$parts["port"], [80, 443], true)) {
    addFinding($findings, $score, "The URL uses a non-standard port.", 15);
}

// Keep score between 0 and 100.
$score = min(100, $score);

// Assign risk level and database result.
if ($score >= 50) {
    $riskLevel = "high";
    $scanResult = "suspicious";
} elseif ($score >= 25) {
    $riskLevel = "medium";
    $scanResult = "potentially_safe";
} else {
    $riskLevel = "low";
    $scanResult = "potentially_safe";
}

if (count($findings) === 0) {
    $findings[] = [
        "message" => "No warning patterns were detected by these basic checks.",
        "points" => 0
    ];
}

// Store details as JSON in the existing TEXT column.
$details = json_encode([
    "score" => $score,
    "findings" => $findings,
    "hostname" => $host,
    "protocol" => strtolower($parts["scheme"]),
    "checked_at" => date("Y-m-d H:i:s"),
    "notice" => "Heuristic analysis only. This does not prove a website is safe."
], JSON_UNESCAPED_SLASHES);

try {
    // $conn is expected to be the PDO connection from database.php.
    $stmt = $conn->prepare(
        "INSERT INTO url_scans
        (user_id, scanned_url, scan_result, risk_level, scan_details)
        VALUES (:user_id, :scanned_url, :scan_result, :risk_level, :scan_details)"
    );

    $stmt->execute([
        ":user_id" => $_SESSION["user_id"],
        ":scanned_url" => $url,
        ":scan_result" => $scanResult,
        ":risk_level" => $riskLevel,
        ":scan_details" => $details
    ]);

    echo json_encode([
        "success" => true,
        "message" => "URL analysis completed and saved.",
        "scan_id" => $conn->lastInsertId(),
        "url" => $url,
        "hostname" => $host,
        "score" => $score,
        "risk_level" => $riskLevel,
        "scan_result" => $scanResult,
        "findings" => $findings
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Could not save the scan result."
    ]);
}
?>
