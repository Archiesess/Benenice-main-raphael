<?php
session_start();
ob_start();
header('Content-Type: application/json');

require_once __DIR__ . '/../db.php';

function respondProfile(bool $ok, string $message, int $status = 200, array $extra = []): void {
    http_response_code($status);
    while (ob_get_level() > 0) {
        ob_end_clean();
    }
    echo json_encode(array_merge(['ok' => $ok, 'message' => $message], $extra));
    exit;
}

if (empty($_SESSION['logged_in']) || empty($_SESSION['user_id'])) {
    respondProfile(false, 'Not authenticated.', 401);
}

$sessionUserId = (int) $_SESSION['user_id'];

function fetchCustomerProfile(mysqli $conn, int $userId): ?array {
    $stmt = $conn->prepare('
        SELECT
            u.user_id,
            u.full_name,
            u.birthday,
            u.address,
            u.contact_number,
            u.order_preference,
            u.delivery_notes,
            l.email,
            l.role
        FROM user_info u
        INNER JOIN login l ON u.user_id = l.user_id
        WHERE u.user_id = ?
        LIMIT 1
    ');
    if (!$stmt) {
        return null;
    }
    $stmt->bind_param('i', $userId);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$row) {
        return null;
    }

    return [
        'user_id'          => (int) $row['user_id'],
        'full_name'        => (string) ($row['full_name'] ?? ''),
        'email'            => (string) ($row['email'] ?? ''),
        'contact_number'   => (string) ($row['contact_number'] ?? ''),
        'birthday'         => (string) ($row['birthday'] ?? ''),
        'address'          => (string) ($row['address'] ?? ''),
        'order_preference' => ((string) ($row['order_preference'] ?? 'Pickup') === 'Delivery') ? 'Delivery' : 'Pickup',
        'notes'            => (string) ($row['delivery_notes'] ?? ''),
        'role'             => (string) ($row['role'] ?? 'customer')
    ];
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $profile = fetchCustomerProfile($conn, $sessionUserId);
    if (!$profile) {
        respondProfile(false, 'Profile record not found.', 404);
    }
    respondProfile(true, 'Profile loaded.', 200, ['profile' => $profile]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respondProfile(false, 'Invalid request method.', 405);
}

$raw = file_get_contents('php://input');
$input = json_decode($raw, true);
if (!is_array($input)) {
    $input = $_POST;
}

$fullName        = trim((string) ($input['full_name'] ?? ''));
$email           = trim((string) ($input['email'] ?? ''));
$contactNumber   = trim((string) ($input['contact_number'] ?? ''));
$birthday        = trim((string) ($input['birthday'] ?? ''));
$address         = trim((string) ($input['address'] ?? ''));
$orderPreference = ((string) ($input['order_preference'] ?? 'Pickup') === 'Delivery') ? 'Delivery' : 'Pickup';
$notes           = trim((string) ($input['notes'] ?? ($input['delivery_notes'] ?? '')));
$newPassword     = (string) ($input['password'] ?? '');

if ($fullName === '') {
    respondProfile(false, 'Enter your full name.', 422);
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respondProfile(false, 'Enter a valid email address.', 422);
}
if (strlen($contactNumber) < 7) {
    respondProfile(false, 'Enter a contact number with at least 7 characters.', 422);
}
$dt = DateTime::createFromFormat('Y-m-d', $birthday);
if (!$dt || $dt->format('Y-m-d') !== $birthday) {
    respondProfile(false, 'Enter a valid birthday.', 422);
}
if ($address === '') {
    respondProfile(false, 'Enter your address.', 422);
}
if ($newPassword !== '' && strlen($newPassword) < 8) {
    respondProfile(false, 'Use at least 8 characters for the new password.', 422);
}

$dupStmt = $conn->prepare('SELECT account_no FROM login WHERE email = ? AND user_id <> ? LIMIT 1');
if (!$dupStmt) {
    respondProfile(false, 'Failed to check email availability.', 500);
}
$dupStmt->bind_param('si', $email, $sessionUserId);
$dupStmt->execute();
$dup = $dupStmt->get_result()->fetch_assoc();
$dupStmt->close();

if ($dup) {
    respondProfile(false, 'That email address is already used by another account.', 409);
}

$conn->begin_transaction();

try {
    $uStmt = $conn->prepare('
        UPDATE user_info
        SET full_name = ?,
            birthday = ?,
            address = ?,
            contact_number = ?,
            order_preference = ?,
            delivery_notes = ?
        WHERE user_id = ?
    ');
    if (!$uStmt) {
        throw new RuntimeException('Failed to prepare profile update.');
    }
    $uStmt->bind_param(
        'ssssssi',
        $fullName,
        $birthday,
        $address,
        $contactNumber,
        $orderPreference,
        $notes,
        $sessionUserId
    );
    if (!$uStmt->execute()) {
        throw new RuntimeException('Failed to update profile details.');
    }
    $uStmt->close();

    if ($newPassword !== '') {
        $passwordHash = password_hash($newPassword, PASSWORD_DEFAULT);
        $lStmt = $conn->prepare('UPDATE login SET email = ?, password_hash = ? WHERE user_id = ?');
        if (!$lStmt) {
            throw new RuntimeException('Failed to prepare account update.');
        }
        $lStmt->bind_param('ssi', $email, $passwordHash, $sessionUserId);
    } else {
        $lStmt = $conn->prepare('UPDATE login SET email = ? WHERE user_id = ?');
        if (!$lStmt) {
            throw new RuntimeException('Failed to prepare email update.');
        }
        $lStmt->bind_param('si', $email, $sessionUserId);
    }

    if (!$lStmt->execute()) {
        throw new RuntimeException('Failed to update login details.');
    }
    $lStmt->close();

    $conn->commit();

    $_SESSION['email']            = $email;
    $_SESSION['full_name']        = $fullName;
    $_SESSION['order_preference'] = $orderPreference;

    $updatedProfile = fetchCustomerProfile($conn, $sessionUserId);
    respondProfile(true, 'Profile saved.', 200, ['profile' => $updatedProfile]);
} catch (Throwable $e) {
    $conn->rollback();
    respondProfile(false, $e->getMessage() ?: 'Could not save profile.', 500);
}