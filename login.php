<?php
session_start();
ob_start();
header("Content-Type: application/json");

require_once __DIR__ . "/db.php";

function respondLogin(bool $ok, string $message, int $status = 200, array $extra = []): void {
    http_response_code($status);
    while (ob_get_level() > 0) {
        ob_end_clean();
    }
    echo json_encode(array_merge(["ok" => $ok, "message" => $message], $extra));
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "GET") {
    $isLoggedIn = !empty($_SESSION["logged_in"]) && !empty($_SESSION["user_id"]);
    $role = $isLoggedIn ? strtolower(trim((string) ($_SESSION["role"] ?? "customer"))) : "customer";
    if ($role === "") {
        $role = "customer";
    }

    respondLogin(true, $isLoggedIn ? "Authenticated" : "Guest", 200, [
        "logged_in" => $isLoggedIn,
        "role"      => $role,
        "user"      => $isLoggedIn ? [
            "user_id"   => (int) $_SESSION["user_id"],
            "email"     => $_SESSION["email"] ?? "",
            "full_name" => $_SESSION["full_name"] ?? "",
            "role"      => $role
        ] : null
    ]);
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    respondLogin(false, "Invalid request method.", 405);
}

$isLogout = (isset($_GET["logout"]) && $_GET["logout"] === "1")
    || (($_POST["action"] ?? "") === "logout");

if ($isLogout) {
    $_SESSION = [];

    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            "",
            time() - 42000,
            $params["path"],
            $params["domain"],
            $params["secure"],
            $params["httponly"]
        );
    }

    session_destroy();
    respondLogin(true, "You have been logged out.", 200);
}

$email    = trim($_POST["email"] ?? "");
$password = $_POST["password"] ?? "";

if ($email === "" || $password === "") {
    respondLogin(false, "Please enter both email and password.", 422);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respondLogin(false, "Please enter a valid email address.", 422);
}

$stmt = $conn->prepare("
    SELECT
        l.account_no,
        l.user_id,
        l.email,
        l.password_hash,
        l.role,
        u.full_name,
        u.order_preference
    FROM login l
    INNER JOIN user_info u ON l.user_id = u.user_id
    WHERE l.email = ?
    LIMIT 1
");
if (!$stmt) {
    respondLogin(false, "Failed to prepare login lookup.", 500);
}

$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();
$stmt->close();

if (!$user || !password_verify($password, $user["password_hash"])) {
    respondLogin(false, "Invalid email or password.", 401);
}

$role = strtolower(trim((string) ($user["role"] ?? "customer")));
if ($role === "") {
    $role = "customer";
}

session_regenerate_id(true);
$_SESSION["account_no"]       = (int) $user["account_no"];
$_SESSION["user_id"]          = (int) $user["user_id"];
$_SESSION["email"]            = $user["email"];
$_SESSION["full_name"]        = $user["full_name"];
$_SESSION["role"]             = $role;
$_SESSION["order_preference"] = $user["order_preference"];
$_SESSION["logged_in"]        = true;

$isAdmin    = ($role === "admin");
$redirectTo = $isAdmin ? "MenuManagement.html" : "index.html";
$msg        = $isAdmin
    ? "Admin login successful! Redirecting to Menu Management..."
    : "Login successful! Redirecting to homepage...";

respondLogin(true, $msg, 200, [
    "redirect" => $redirectTo,
    "role"     => $role,
    "user"     => [
        "user_id"   => (int) $user["user_id"],
        "email"     => $user["email"],
        "full_name" => $user["full_name"],
        "role"      => $role
    ]
]);