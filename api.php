<?php
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

error_reporting(0);
ini_set('display_errors', 0);

require_once 'config.php';

function respond($data) {
    echo json_encode($data);
    exit;
}

if (!$pdo) {
    respond(['error' => 'Database connection failed']);
}

$action = $_GET['action'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];

// GET ACTIONS
if ($method === 'GET') {
    if ($action === 'load_all') {
        try {
            $settings = $pdo->query("SELECT * FROM site_settings LIMIT 1")->fetch();
            $services = $pdo->query("SELECT * FROM services ORDER BY id DESC")->fetchAll();
            $projects = $pdo->query("SELECT * FROM projects ORDER BY id DESC")->fetchAll();
            $blogPosts = $pdo->query("SELECT * FROM blog_posts ORDER BY id DESC")->fetchAll();
            $messages = $pdo->query("SELECT * FROM contact_messages ORDER BY id DESC")->fetchAll();

            respond([
                'settings' => $settings ? [
                    'companyName' => $settings['company_name'],
                    'phone' => $settings['phone'],
                    'email' => $settings['email'],
                    'address' => $settings['address'],
                    'instagram' => $settings['instagram'],
                    'heroTitle' => $settings['hero_title'],
                    'heroSubTitle' => $settings['hero_subtitle']
                ] : null,
                'services' => $services,
                'projects' => $projects,
                'blogPosts' => $blogPosts,
                'messages' => $messages
            ]);
        } catch (Exception $e) {
            respond(['error' => 'Data fetch error']);
        }
    }
}

// POST ACTIONS
if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    if ($action === 'delete_item') {
        $table = $input['table'];
        $id = $input['id'];
        if (in_array($table, ['services', 'projects', 'contact_messages', 'blog_posts'])) {
            $stmt = $pdo->prepare("DELETE FROM $table WHERE id = ?");
            $stmt->execute([$id]);
            respond(['success' => true]);
        }
    }

    if ($action === 'save_message') {
        $stmt = $pdo->prepare("INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)");
        $stmt->execute([$input['name'], $input['email'], $input['phone'], $input['message']]);
        respond(['success' => true]);
    }
}

respond(['status' => 'active']);
