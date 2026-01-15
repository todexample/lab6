<?php
$data = json_decode(file_get_contents("php://input"), true);
if ($data) {
    $file = "./data/toasts.json";
    $existing = [];
    if (file_exists($file)) {
        $existing = json_decode(file_get_contents($file), true);
    }
    $existing[] = $data;
    file_put_contents($file, json_encode($existing, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}
?>
