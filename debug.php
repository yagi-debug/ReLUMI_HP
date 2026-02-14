<?php
// debug.php
header('Content-Type: text/plain');
echo "Script User: " . get_current_user() . "\n";
echo "PHP Version: " . phpversion() . "\n";
$file = __DIR__ . '/counts.json';
if (file_exists($file)) {
    echo "counts.json exists.\n";
    echo "Permissions: " . substr(sprintf('%o', fileperms($file)), -4) . "\n";
    echo "Size: " . filesize($file) . " bytes\n";
    $content = file_get_contents($file);
    echo "Content Preview (Hex): " . bin2hex(substr($content, 0, 20)) . "\n";
    echo "Content: " . $content . "\n";
    $json = json_decode($content, true);
    if ($json === null) {
        echo "JSON Decode Error: " . json_last_error_msg() . "\n";
    } else {
        echo "JSON Decode OK. Count: " . count($json) . "\n";
    }
} else {
    echo "counts.json NOT found.\n";
}
?>