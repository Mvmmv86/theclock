<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

$name = $input['name'] ?? '';
$email = $input['email'] ?? '';
$message = $input['message'] ?? '';

if (!is_string($name) || trim($name) === '' || preg_match('/[\r\n]/', $name)
    || !is_string($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || !is_string($message) || trim($message) === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Dados de contato inválidos']);
    exit;
}

$to = getenv('CONTACT_EMAIL');
$subject = "Contato via Site - $name";
$body = "Nome: $name\r\nEmail: $email\r\n\r\nMensagem:\r\n$message";

$smtpHost = getenv('SMTP_HOST');
$smtpUser = getenv('SMTP_USER');
$smtpPass = getenv('SMTP_PASSWORD');

if (!$smtpHost || !$smtpPass || !filter_var($smtpUser, FILTER_VALIDATE_EMAIL)
    || !filter_var($to, FILTER_VALIDATE_EMAIL)) {
    http_response_code(503);
    echo json_encode(['error' => 'Envio de e-mail indisponível']);
    exit;
}

function sendSMTP($host, $port, $user, $pass, $from, $to, $subject, $body, $replyTo, $useTLS = false) {
    $errno = 0;
    $errstr = '';

    if ($useTLS) {
        $socket = @fsockopen("ssl://$host", $port, $errno, $errstr, 30);
    } else {
        $socket = @fsockopen($host, $port, $errno, $errstr, 30);
    }

    if (!$socket) {
        return false;
    }

    stream_set_timeout($socket, 30);

    $response = fgets($socket, 515);

    fputs($socket, "EHLO theclock.com.br\r\n");
    $response = '';
    while ($line = fgets($socket, 515)) {
        $response .= $line;
        if (substr($line, 3, 1) == ' ') break;
    }

    if (!$useTLS) {
        if (strpos($response, 'STARTTLS') === false) {
            fclose($socket);
            return false;
        }
        fputs($socket, "STARTTLS\r\n");
        if (substr(fgets($socket, 515), 0, 3) !== '220'
            || stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT) !== true) {
            fclose($socket);
            return false;
        }

        fputs($socket, "EHLO theclock.com.br\r\n");
        $response = '';
        while ($line = fgets($socket, 515)) {
            $response .= $line;
            if (substr($line, 3, 1) == ' ') break;
        }
    }

    $authString = base64_encode("\0" . $user . "\0" . $pass);
    fputs($socket, "AUTH PLAIN $authString\r\n");
    $authResponse = fgets($socket, 515);

    if (substr($authResponse, 0, 3) != '235') {
        fputs($socket, "AUTH LOGIN\r\n");
        fgets($socket, 515);
        fputs($socket, base64_encode($user) . "\r\n");
        fgets($socket, 515);
        fputs($socket, base64_encode($pass) . "\r\n");
        $authResponse = fgets($socket, 515);

        if (substr($authResponse, 0, 3) != '235') {
            fclose($socket);
            return false;
        }
    }

    fputs($socket, "MAIL FROM:<$from>\r\n");
    fgets($socket, 515);

    fputs($socket, "RCPT TO:<$to>\r\n");
    fgets($socket, 515);

    fputs($socket, "DATA\r\n");
    fgets($socket, 515);

    $headers = "From: $from\r\n";
    $headers .= "Reply-To: $replyTo\r\n";
    $headers .= "To: $to\r\n";
    $headers .= "Subject: $subject\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= "Date: " . date('r') . "\r\n";

    $body = preg_replace('/\r\n|\r|\n/', "\r\n", $body);
    $body = preg_replace('/^\./m', '..', $body);
    fputs($socket, "$headers\r\n$body\r\n.\r\n");
    $dataResponse = fgets($socket, 515);

    fputs($socket, "QUIT\r\n");
    fclose($socket);

    return (substr($dataResponse, 0, 3) == '250');
}

$sent = sendSMTP($smtpHost, 465, $smtpUser, $smtpPass, $smtpUser, $to, $subject, $body, $email, true);

if (!$sent) {
    $sent = sendSMTP($smtpHost, 587, $smtpUser, $smtpPass, $smtpUser, $to, $subject, $body, $email, false);
}

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Email enviado com sucesso']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Falha ao enviar email']);
}
