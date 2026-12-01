<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('Vary: Origin');

const MEDIA_TYPES = [
    'mp3' => 'audio/mpeg', 'wav' => 'audio/wav', 'ogg' => 'audio/ogg', 'm4a' => 'audio/mp4',
    'mp4' => 'video/mp4', 'm4v' => 'video/mp4', 'webm' => 'video/webm',
    'mov' => 'video/quicktime', 'avi' => 'video/x-msvideo', 'mkv' => 'video/x-matroska',
];

function audio_fail(int $status, string $message): never {
    http_response_code($status);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    echo json_encode(['error' => $message]);
    exit;
}

function audio_origin(): void {
    $allowed = ['https://superheads.co.uk', 'https://dev.superheads.co.uk', 'https://orphism.co.uk', 'https://dev.orphism.co.uk', 'https://celtic-spirit.co.uk'];
    if (basename(dirname(__DIR__)) === 'dev.superheads.co.uk') $allowed[] = 'http://localhost:3001';
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '') {
        if (!in_array($origin, $allowed, true)) audio_fail(403, 'Access denied');
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Expose-Headers: Accept-Ranges, Content-Range');
        return;
    }
    $referrer = $_SERVER['HTTP_REFERER'] ?? '';
    $parts = parse_url($referrer);
    if (!is_array($parts) || !isset($parts['scheme'], $parts['host'])) audio_fail(403, 'Access denied');
    $referrerOrigin = strtolower($parts['scheme'] . '://' . $parts['host']) . (isset($parts['port']) ? ':' . $parts['port'] : '');
    if (!in_array($referrerOrigin, $allowed, true)) audio_fail(403, 'Access denied');
}

function audio_root(): string {
    $root = realpath(__DIR__ . '/../../orphism-audio');
    if ($root === false || !is_dir($root)) audio_fail(503, 'Audio unavailable');
    return $root;
}

function audio_folder(string $folder): string {
    if (!preg_match('/\A[a-zA-Z0-9_-]+\z/D', $folder)) audio_fail(400, 'Invalid folder');
    $root = audio_root();
    $path = realpath($root . DIRECTORY_SEPARATOR . $folder);
    if ($path === false || !is_dir($path) || !str_starts_with($path, $root . DIRECTORY_SEPARATOR)) audio_fail(404, 'Folder unavailable');
    return $path;
}

function audio_file(string $folder, string $filename): string {
    if (str_contains($filename, '..') || !preg_match('/\A[a-zA-Z0-9 _\-.&]+\z/D', $filename)) audio_fail(400, 'Invalid filename');
    $extension = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    if (!isset(MEDIA_TYPES[$extension])) audio_fail(400, 'Invalid filename');
    $directory = audio_folder($folder);
    $path = realpath($directory . DIRECTORY_SEPARATOR . $filename);
    if ($path === false || !is_file($path) || !str_starts_with($path, $directory . DIRECTORY_SEPARATOR)) audio_fail(404, 'File unavailable');
    return $path;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET' && ($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'HEAD') {
    header('Allow: GET, HEAD');
    audio_fail(405, 'Method not allowed');
}
audio_origin();