<?php
declare(strict_types=1);
require __DIR__ . '/audio-common.php';

$folder = $_GET['folder'] ?? '';
if (!is_string($folder)) audio_fail(400, 'Invalid folder');
$directory = audio_folder($folder);
$entries = scandir($directory);
if ($entries === false) audio_fail(503, 'Audio unavailable');
$files = [];
foreach ($entries as $filename) {
    $extension = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    if (!isset(MEDIA_TYPES[$extension]) || str_contains($filename, '..') || !preg_match('/\A[a-zA-Z0-9 _\-.&]+\z/D', $filename)) continue;
    $path = realpath($directory . DIRECTORY_SEPARATOR . $filename);
    if ($path === false || !is_file($path) || !str_starts_with($path, $directory . DIRECTORY_SEPARATOR)) continue;
    $files[] = [
        'filename' => $filename,
        'title' => pathinfo($filename, PATHINFO_FILENAME),
        'type' => str_starts_with(MEDIA_TYPES[$extension], 'audio/') ? 'audio' : 'video',
        'proxyUrl' => '/audio/audio-proxy.php?file=' . urlencode($folder . '/' . $filename),
    ];
}
usort($files, static fn($first, $second) => strcmp($first['filename'], $second['filename']));
header('Content-Type: application/json');
header('Cache-Control: no-store');
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'HEAD') echo json_encode(['folder' => $folder, 'count' => count($files), 'files' => $files], JSON_INVALID_UTF8_SUBSTITUTE);