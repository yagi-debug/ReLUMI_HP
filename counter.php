<?php
// counter.php - Simple File-Based View Counter
// Stores counts in 'counts.json'

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
error_reporting(0); // Suppress warnings/notices to prevent JSON corruption
ini_set('display_errors', 0);

$dataFile = __DIR__ . '/counts.json';
$id = isset($_GET['id']) ? $_GET['id'] : '';

$mode = isset($_GET['mode']) ? $_GET['mode'] : 'read';

if ($mode !== 'ranking' && !$id) {
    echo json_encode(['error' => 'No ID provided']);
    exit;
}

// Ensure data file exists
if (!file_exists($dataFile)) {
    file_put_contents($dataFile, json_encode([]));
}

// Lock file for concurrent writes
$fp = fopen($dataFile, 'r+');
if (flock($fp, LOCK_EX)) {
    $json = fread($fp, filesize($dataFile) ?: 1); // Handle empty file
    $data = json_decode($json, true) ?: [];

    // Check action: POST = Increment, GET = Read, Ranking
    // Check action: POST = Increment, GET = Read, Ranking
    // $mode is already defined above

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        if (!isset($data[$id])) {
            $data[$id] = 0;
        }
        $data[$id]++;
        // Return updated count
        echo json_encode(['id' => $id, 'count' => $data[$id]]);
    } else {
        // GET Request
        if ($mode === 'ranking') {
            // Sort by count DESC
            arsort($data);
            $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 10;
            $ranking = [];
            foreach ($data as $pid => $count) {
                if (count($ranking) >= $limit)
                    break;
                // Only include blog IDs (not arbitrary keys)
                if (strpos($pid, 'A') === 0 || strpos($pid, 'post_') === 0) {
                    // Normalize ID if needed, but assuming ID passed is pure 'A...'
                    $ranking[] = ['id' => $pid, 'count' => $count];
                }
            }
            echo json_encode($ranking);
        } else {
            // Read single ID
            echo json_encode(['id' => $id, 'count' => isset($data[$id]) ? $data[$id] : 0]);
        }
    }

    // Write back only if modified (POST)
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, json_encode($data));
    }
    flock($fp, LOCK_UN);
}
fclose($fp);
// Removed echo at end because we handled echoes inside logic blocks
?>