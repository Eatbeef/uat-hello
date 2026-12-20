// Run with: node --test test/server.test.mjs
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { after, before, test } from "node:test";

import { handler, VERSION } from "../server.mjs";

let server;
let origin;

before(async () => {
  server = createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

test("GET /version answers the version as JSON", async () => {
  const res = await fetch(`${origin}/version`);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "application/json; charset=utf-8");
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.deepEqual(await res.json(), { name: "uat-hello", version: VERSION });
});

test("POST /version is refused", async () => {
  const res = await fetch(`${origin}/version`, { method: "POST" });
  assert.equal(res.status, 405);
  await res.text();
});

test("the existing routes are unchanged", async () => {
  for (const [path, status, body] of [
    ["/healthz", 200, "ok\n"],
    ["/", 200, `uat-hello v${VERSION}\n`],
    ["/nope", 404, "not found\n"],
  ]) {
    const res = await fetch(origin + path);
    assert.equal(res.status, status, path);
    assert.equal(await res.text(), body, path);
  }
});
