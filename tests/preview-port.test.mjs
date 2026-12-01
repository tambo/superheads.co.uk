import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const read = file => readFileSync(file, "utf8");

test("every local preview and browser-test entry point is pinned to localhost:3001", () => {
  const { scripts } = JSON.parse(read("package.json"));
  assert.equal(scripts.dev, "next dev --hostname localhost --port 3001");
  assert.equal(scripts.serve, "serve out --listen tcp://localhost:3001 --no-port-switching");
  const config = read("playwright.config.ts");
  assert.match(config, /const origin = "http:\/\/localhost:3001";/);
  assert.match(config, /baseURL: origin/);
  assert.match(config, /url: origin/);
});

test("tracked Superheads files never direct previews or tests to port 3000", () => {
  const files = execFileSync("git", ["ls-files"], { encoding: "utf8" }).split("\n")
    .filter(file => /\.(md|mjs|js|ts|tsx|json|ya?ml|command|sh)$/.test(file) && file !== "tests/preview-port.test.mjs");
  const offenders = files.filter(file => /localhost:3000|127\.0\.0\.1:3000|--port 3000|-l 3000/.test(read(file)));
  assert.deepEqual(offenders, []);
});
