<?php
/**
 * Phenomenal Pavers - Database Configuration
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'toadrave_pavers'); 
define('DB_USER', 'toadrave_admin');  
define('DB_PASS', 'sua_senha_aqui'); 

// Em produção, desabilitamos a exibição de erros para não quebrar o JSON da API
error_reporting(0);
ini_set('display_errors', 0);

try {
    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (PDOException $e) {
    // Se a conexão falhar, o $pdo será nulo e a API retornará o erro via JSON
    $pdo = null;
}
