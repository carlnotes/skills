<?php
// Accept only immutable archive references. Remove every VCS source before installation.
$path = 'composer.lock';
$lock = json_decode(file_get_contents($path), true, 128, JSON_THROW_ON_ERROR);
if (count($lock['packages']) > 32) exit(1);
foreach ($lock['packages'] as &$package) {
    $dist = $package['dist'] ?? [];
    if (($dist['type'] ?? '') !== 'zip' ||
        !preg_match('~\Ahttps://api\.github\.com/repos/[\w.-]+/[\w.-]+/zipball/([0-9a-f]{40})\z~', $dist['url'] ?? '', $match) ||
        $match[1] !== ($dist['reference'] ?? '') ||
        str_contains($dist['url'], '..') ||
        ($package['type'] ?? 'library') !== 'library') exit(1);
    unset($package['source'], $package['scripts']);
}
unset($package);
$lock['packages-dev'] = [];
file_put_contents($path, json_encode($lock, JSON_THROW_ON_ERROR));
