import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const php = spawnSync("php", ["-v"], { encoding: "utf8" });

test("audio endpoints enforce origin, path and range rules with compatible catalogue output", () => {
  assert.equal(php.status, 0, "PHP CLI is required to run the audio endpoint security tests");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "superheads-audio-"));
  try {
    const audio = path.join(root, "superheads.co.uk", "audio");
    const stagingAudio = path.join(root, "dev.superheads.co.uk", "audio");
    const media = path.join(root, "orphism-audio", "tomaz-sounder");
    fs.mkdirSync(audio, { recursive: true });
    fs.mkdirSync(stagingAudio, { recursive: true });
    fs.mkdirSync(media, { recursive: true });
    for (const name of ["audio-common.php", "audio-list.php", "audio-proxy.php"]) {
      fs.copyFileSync(path.join("public", "audio", name), path.join(audio, name));
      fs.copyFileSync(path.join("public", "audio", name), path.join(stagingAudio, name));
    }
    fs.writeFileSync(path.join(media, "Example & Song.mp3"), "0123456789");
    fs.writeFileSync(path.join(media, "Picture.mp4"), "video");
    fs.writeFileSync(path.join(root, "secret.mp3"), "secret");
    fs.symlinkSync(path.join(root, "secret.mp3"), path.join(media, "Escape.mp3"));

    const run = (script, query, server = {}, directory = audio) => {
      const code = '$_GET=json_decode($argv[2],true); $_SERVER=json_decode($argv[3],true); register_shutdown_function(function(){fwrite(STDERR,"STATUS:".(http_response_code() ?: 200));}); require $argv[1];';
      const result = spawnSync("php", ["-r", code, path.join(directory, script), JSON.stringify(query), JSON.stringify({ REQUEST_METHOD: "GET", HTTP_ORIGIN: "https://superheads.co.uk", ...server })], { encoding: "utf8" });
      assert.equal(result.status, 0, result.stderr);
      return { status: Number(result.stderr.match(/STATUS:(\d+)/)?.[1]), body: result.stdout };
    };
    const list = run("audio-list.php", { folder: "tomaz-sounder" });
    assert.equal(list.status, 200);
    const catalogue = JSON.parse(list.body);
    assert.deepEqual(catalogue.files.map(file => [file.filename, file.type]), [["Example & Song.mp3", "audio"], ["Picture.mp4", "video"]]);
    assert.equal(catalogue.files[0].proxyUrl, "/audio/audio-proxy.php?file=tomaz-sounder%2FExample+%26+Song.mp3");
    const query = { file: "tomaz-sounder/Example & Song.mp3" };
    assert.equal(run("audio-proxy.php", query).body, "0123456789");
    assert.deepEqual(run("audio-proxy.php", query, { HTTP_RANGE: "bytes=2-5" }), { status: 206, body: "2345" });
    assert.deepEqual(run("audio-proxy.php", query, { HTTP_RANGE: "bytes=-3" }), { status: 206, body: "789" });
    assert.deepEqual(run("audio-proxy.php", query, { HTTP_RANGE: "bytes=7-" }), { status: 206, body: "789" });
    assert.deepEqual(run("audio-proxy.php", query, { REQUEST_METHOD: "HEAD" }), { status: 200, body: "" });
    assert.equal(run("audio-proxy.php", query, { HTTP_RANGE: "bytes=30-" }).status, 416);
    assert.equal(run("audio-proxy.php", query, { HTTP_RANGE: "bytes=0-1,4-5" }).status, 416);
    assert.equal(run("audio-proxy.php", query, { HTTP_ORIGIN: "https://evil.example" }).status, 403);
    assert.equal(run("audio-proxy.php", query, { HTTP_ORIGIN: "", HTTP_REFERER: "" }).status, 403);
    assert.equal(run("audio-proxy.php", query, { HTTP_ORIGIN: "", HTTP_REFERER: "https://superheads.co.uk/" }).status, 200);
    assert.equal(run("audio-proxy.php", query, { HTTP_ORIGIN: "http://localhost:3001" }).status, 403);
    assert.equal(run("audio-proxy.php", query, { HTTP_ORIGIN: "http://localhost:3001" }, stagingAudio).status, 200);
    assert.equal(run("audio-list.php", { folder: "tomaz-sounder" }, { HTTP_ORIGIN: "http://localhost:3001" }, stagingAudio).status, 200);
    assert.equal(run("audio-proxy.php", { file: "tomaz-sounder/../secret.mp3" }).status, 400);
    assert.equal(run("audio-proxy.php", { file: "tomaz-sounder/Escape.mp3" }).status, 404);
    assert.equal(run("audio-list.php", { folder: "../secret" }).status, 400);
    assert.equal(run("audio-proxy.php", query, { REQUEST_METHOD: "POST" }).status, 405);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});