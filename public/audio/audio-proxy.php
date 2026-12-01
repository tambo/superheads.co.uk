<?php
declare(strict_types=1);
require __DIR__ . '/audio-common.php';

$file = $_GET['file'] ?? '';
if (!is_string($file) || substr_count($file, '/') !== 1) audio_fail(400, 'Invalid filename');
[$folder, $filename] = explode('/', $file, 2);
$path = audio_file($folder, $filename);
$stream = fopen($path, 'rb');
if ($stream === false) audio_fail(503, 'Audio unavailable');
$stat = fstat($stream);
if ($stat === false || $stat['size'] <= 0) { fclose($stream); audio_fail(404, 'File unavailable'); }
$size = $stat['size'];
$start = 0;
$end = $size - 1;
$range = $_SERVER['HTTP_RANGE'] ?? '';
if ($range !== '') {
    if (!preg_match('/\Abytes=(\d*)-(\d*)\z/D', $range, $matches) || ($matches[1] === '' && $matches[2] === '')) {
        header('Content-Range: bytes */' . $size);
        fclose($stream);
        audio_fail(416, 'Invalid range');
    }
    if ($matches[1] === '') {
        $length = (int) $matches[2];
        $start = max(0, $size - $length);
        if ($length === 0) $start = $size;
    } else {
        $start = (int) $matches[1];
        if ($matches[2] !== '') $end = min((int) $matches[2], $size - 1);
    }
    if ($start >= $size || $start > $end) {
        header('Content-Range: bytes */' . $size);
        fclose($stream);
        audio_fail(416, 'Invalid range');
    }
    http_response_code(206);
    header("Content-Range: bytes $start-$end/$size");
}
header('Content-Type: ' . MEDIA_TYPES[strtolower(pathinfo($filename, PATHINFO_EXTENSION))]);
header('Content-Length: ' . ($end - $start + 1));
header('Content-Disposition: inline');
header('Accept-Ranges: bytes');
header('Cache-Control: private, max-age=3600');
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'HEAD') {
    fseek($stream, $start);
    $remaining = $end - $start + 1;
    while ($remaining > 0 && !feof($stream)) {
        $chunk = fread($stream, min(8192, $remaining));
        if ($chunk === false || $chunk === '') break;
        echo $chunk;
        $remaining -= strlen($chunk);
    }
}
fclose($stream);