<?php
/**
 * Proxy PHP para envio de e-mail de contato
 * Hospede este arquivo no KingHost junto com o build do React.
 * 
 * Envia o e-mail para comercial@tiveo.com.br
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Preflight CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido']);
    exit;
}

// Lê o corpo JSON da requisição
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Dados inválidos']);
    exit;
}

// Validação dos campos obrigatórios
$nome     = trim($input['nome'] ?? '');
$email    = trim($input['email'] ?? '');
$telefone = trim($input['telefone'] ?? '');
$empresa  = trim($input['empresa'] ?? '');
$mensagem = trim($input['mensagem'] ?? '');

if (empty($nome) || empty($email) || empty($mensagem)) {
    http_response_code(400);
    echo json_encode(['error' => 'Nome, e-mail e mensagem são obrigatórios']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'E-mail inválido']);
    exit;
}

// Sanitização
$nome     = htmlspecialchars($nome, ENT_QUOTES, 'UTF-8');
$email    = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$telefone = htmlspecialchars($telefone, ENT_QUOTES, 'UTF-8');
$empresa  = htmlspecialchars($empresa, ENT_QUOTES, 'UTF-8');
$mensagem = htmlspecialchars($mensagem, ENT_QUOTES, 'UTF-8');

// Monta o e-mail
$destinatario = 'comercial@tiveo.com.br';
$assunto      = "Novo contato pelo site - $nome";

$corpo = "
<html>
<body style='font-family: Arial, sans-serif; color: #333;'>
    <h2 style='color: #2563eb;'>Novo contato pelo site TIVEO</h2>
    <table style='border-collapse: collapse; width: 100%; max-width: 600px;'>
        <tr><td style='padding: 8px; font-weight: bold; border-bottom: 1px solid #eee;'>Nome:</td><td style='padding: 8px; border-bottom: 1px solid #eee;'>$nome</td></tr>
        <tr><td style='padding: 8px; font-weight: bold; border-bottom: 1px solid #eee;'>E-mail:</td><td style='padding: 8px; border-bottom: 1px solid #eee;'>$email</td></tr>
        <tr><td style='padding: 8px; font-weight: bold; border-bottom: 1px solid #eee;'>Telefone:</td><td style='padding: 8px; border-bottom: 1px solid #eee;'>" . ($telefone ?: '-') . "</td></tr>
        <tr><td style='padding: 8px; font-weight: bold; border-bottom: 1px solid #eee;'>Empresa:</td><td style='padding: 8px; border-bottom: 1px solid #eee;'>" . ($empresa ?: '-') . "</td></tr>
        <tr><td style='padding: 8px; font-weight: bold;' colspan='2'>Mensagem:</td></tr>
        <tr><td style='padding: 8px;' colspan='2'>" . nl2br($mensagem) . "</td></tr>
    </table>
</body>
</html>
";

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: noreply@tiveo.com.br\r\n";
$headers .= "Reply-To: $email\r\n";

// Envia o e-mail
$enviado = mail($destinatario, $assunto, $corpo, $headers);

if ($enviado) {
    echo json_encode(['success' => true, 'message' => 'E-mail enviado com sucesso']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Erro ao enviar o e-mail. Tente novamente.']);
}
