<?php
/**
 * Visitor counter for svhmch.org
 *
 * Returns {"count": N} as JSON. Increments once per unique visitor per day.
 * Storage is a plain file in .counter-data/ next to this script — no database.
 *
 * To seed the counter with a starting figure, change $startingCount below.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

$startingCount = 0;

$dataDir   = __DIR__ . '/.counter-data';
$countFile = $dataDir . '/visits.txt';
$today     = gmdate('Y-m-d');
$seenFile  = $dataDir . '/seen-' . $today . '.txt';

function respond(int $total): void
{
    echo json_encode(['count' => $total], JSON_UNESCAPED_SLASHES);
    exit;
}

function readCount(string $file, int $startingCount): int
{
    if (!is_file($file)) {
        return $startingCount;
    }
    $raw = file_get_contents($file);
    return $raw === false ? $startingCount : max($startingCount, (int) trim($raw));
}

// Create storage on first run, and keep the raw data files unreachable over HTTP.
if (!is_dir($dataDir)) {
    if (!@mkdir($dataDir, 0755, true) && !is_dir($dataDir)) {
        respond($startingCount);
    }
    @file_put_contents(
        $dataDir . '/.htaccess',
        "Require all denied\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n"
    );
}

// Bots, crawlers and link-preview fetchers should not inflate the number.
$userAgent = $_SERVER['HTTP_USER_AGENT'] ?? '';
$botPattern = '/bot|crawl|spider|slurp|bing|yandex|baidu|duckduck|facebookexternalhit|'
    . 'whatsapp|telegram|skype|discord|preview|monitor|curl|wget|python-requests|'
    . 'go-http-client|headless|phantom|lighthouse|pingdom|uptime|ahrefs|semrush|screaming/i';

if ($userAgent === '' || preg_match($botPattern, $userAgent)) {
    respond(readCount($countFile, $startingCount));
}

// Identify the visitor without storing anything personal: only a salted,
// truncated hash of IP + user agent is written to disk, and it expires daily.
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
    $forwarded = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
    $ip = trim($forwarded[0]);
}

$fingerprint = substr(hash('sha256', $ip . '|' . $userAgent . '|' . $today . '|svhmch'), 0, 16);

// Drop the previous days' fingerprint files so storage never grows unbounded.
foreach (glob($dataDir . '/seen-*.txt') ?: [] as $oldFile) {
    if ($oldFile !== $seenFile) {
        @unlink($oldFile);
    }
}

$alreadySeen = false;
$seen = @fopen($seenFile, 'c+');
if ($seen !== false) {
    if (flock($seen, LOCK_EX)) {
        $contents = stream_get_contents($seen) ?: '';
        if (strpos($contents, $fingerprint) !== false) {
            $alreadySeen = true;
        } else {
            fwrite($seen, $fingerprint . "\n");
        }
        flock($seen, LOCK_UN);
    }
    fclose($seen);
}

if ($alreadySeen) {
    respond(readCount($countFile, $startingCount));
}

// Increment under an exclusive lock so simultaneous visitors can't clobber each other.
$total = $startingCount;
$handle = @fopen($countFile, 'c+');
if ($handle === false) {
    respond($total);
}

if (flock($handle, LOCK_EX)) {
    $raw = stream_get_contents($handle) ?: '';
    $total = max($startingCount, (int) trim($raw)) + 1;

    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, (string) $total);
    fflush($handle);
    flock($handle, LOCK_UN);
}
fclose($handle);

respond($total);
