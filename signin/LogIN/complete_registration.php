<?php
session_start();
ob_start();
header('Content-Type: application/json');

require_once __DIR__ . '/../../db.php';

function respondRegister(bool $ok, string $message, int $status = 200, array $extra = []): void {
    http_response_code($status);
    while (ob_get_level() > 0) {
        ob_end_clean();
    }
    echo json_encode(array_merge(['ok' => $ok, 'message' => $message], $extra));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respondRegister(false, 'Invalid request method.', 405);
}

$verify = $_SESSION['benenice_verify'] ?? null;
if (!$verify || empty($verify['verified']) || empty($verify['email'])) {
    respondRegister(false, 'Please verify your email in Step 1 before completing registration.', 401);
}

$email           = trim((string) $verify['email']);
$fullName        = trim((string) ($_POST['full_name'] ?? ''));
$address         = trim((string) ($_POST['address'] ?? ''));
$contactNumber   = trim((string) ($_POST['contact_number'] ?? ''));
$birthday        = trim((string) ($_POST['birthday'] ?? ''));
$orderPreference = trim((string) ($_POST['order_preference'] ?? 'Pickup'));
$deliveryNotes   = trim((string) ($_POST['delivery_notes'] ?? ($_POST['notes'] ?? '')));
$password        = (string) ($_POST['password'] ?? '');

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respondRegister(false, 'Verified email address is invalid.', 422);
}
if ($fullName === '') {
    respondRegister(false, 'Full name is required.', 422);
}
if ($address === '') {
    respondRegister(false, 'Address is required.', 422);
}
if (strlen($contactNumber) < 7) {
    respondRegister(false, 'Enter a contact number with at least 7 characters.', 422);
}
$dt = DateTime::createFromFormat('Y-m-d', $birthday);
if (!$dt || $dt->format('Y-m-d') !== $birthday) {
    respondRegister(false, 'Enter a valid birthday.', 422);
}
if (strlen($password) < 8) {
    respondRegister(false, 'Password must be at least 8 characters.', 422);
}

$normalizedPref = (strcasecmp($orderPreference, 'Delivery') === 0) ? 'Delivery' : 'Pickup';
$role = 'customer';

$checkStmt = $conn->prepare('SELECT account_no FROM login WHERE email = ? LIMIT 1');
if (!$checkStmt) {
    respondRegister(false, 'Failed to prepare account check.', 500);
}
$checkStmt->bind_param('s', $email);
$checkStmt->execute();
$existing = $checkStmt->get_result()->fetch_assoc();
$checkStmt->close();

if ($existing) {
    respondRegister(false, 'An account with this email already exists. Please log in instead.', 409);
}

$passwordHash = password_hash($password, PASSWORD_DEFAULT);

$conn->begin_transaction();

try {
    $userStmt = $conn->prepare('
        INSERT INTO user_info (
            full_name,
            birthday,
            address,
            contact_number,
            order_preference,
            delivery_notes
        ) VALUES (?, ?, ?, ?, ?, ?)
    ');
    if (!$userStmt) {
        throw new RuntimeException('Failed to prepare user profile insert.');
    }
    $userStmt->bind_param(
        'ssssss',
        $fullName,
        $birthday,
        $address,
        $contactNumber,
        $normalizedPref,
        $deliveryNotes
    );
    if (!$userStmt->execute()) {
        throw new RuntimeException('Failed to save profile details.');
    }
    $newUserId = (int) $conn->insert_id;
    $userStmt->close();

    $loginStmt = $conn->prepare('
        INSERT INTO login (
            user_id,
            email,
            password_hash,
            role
        ) VALUES (?, ?, ?, ?)
    ');
    if (!$loginStmt) {
        throw new RuntimeException('Failed to prepare login credentials insert.');
    }
    $loginStmt->bind_param('isss', $newUserId, $email, $passwordHash, $role);
    if (!$loginStmt->execute()) {
        throw new RuntimeException('Failed to save login credentials.');
    }
    $newAccountNo = (int) $conn->insert_id;
    $loginStmt->close();

    $conn->commit();

    unset($_SESSION['benenice_verify']);
    session_regenerate_id(true);
    $_SESSION['account_no']       = $newAccountNo;
    $_SESSION['user_id']          = $newUserId;
    $_SESSION['email']            = $email;
    $_SESSION['full_name']        = $fullName;
    $_SESSION['role']             = $role;
    $_SESSION['order_preference'] = $normalizedPref;
    $_SESSION['logged_in']        = true;

    respondRegister(true, 'Account created! Redirecting...', 201, [
        'redirect' => 'index.html',
        'user_id'  => $newUserId,
        'role'     => $role
    ]);
} catch (Throwable $e) {
    $conn->rollback();
    respondRegister(false, $e->getMessage() ?: 'Registration failed.', 500);
}