
<?php

header("Content-Type: application/json; charset=UTF-8");
$allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174"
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

require_once __DIR__ . "/../config/database.php";

function sendResponse($success, $message, $statusCode) {
    http_response_code($statusCode);
    echo json_encode([
        "success" => $success,
        "message" => $message
    ]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    sendResponse(false, "Only POST requests are allowed.", 405);
}

$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)) {
    sendResponse(false, "Invalid request data.", 400);
}

$name = trim($data["full_name"] ?? "");
$email = trim($data["email"] ?? "");
$password = $data["password"] ?? "";

if ($name === "" || $email === "" || $password === "") {
    sendResponse(false, "All fields are required.", 400);
}

if (strlen($name) > 100) {
    sendResponse(false, "Name is too long.", 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 150) {
    sendResponse(false, "Please enter a valid email address.", 400);
}

if (strlen($password) < 8) {
    sendResponse(false, "Password must contain at least 8 characters.", 400);
}

if (strlen($password) > 72) {
    sendResponse(false, "Password is too long.", 400);
}

try {
    // Check whether the email already exists.
    $check = $conn->prepare(
        "SELECT user_id FROM users WHERE email = :email"
    );
    $check->execute(["email" => $email]);

    if ($check->fetch()) {
        sendResponse(false, "This email is already registered.", 409);
    }

    // Securely hash the password.
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Insert the new user.
    $insert = $conn->prepare(
        "INSERT INTO users (full_name, email, password)
         VALUES (:full_name, :email, :password)"
    );

    $insert->execute([
        "full_name" => $name,
        "email" => $email,
        "password" => $hashedPassword
    ]);

    sendResponse(true, "Registration successful!", 201);

} catch (PDOException $e) {
    error_log("Registration error: " . $e->getMessage());

    if ($e->getCode() === "23000") {
        sendResponse(false, "This email is already registered.", 409);
    }

    sendResponse(false, "Registration failed. Please try again.", 500);
}
?>
