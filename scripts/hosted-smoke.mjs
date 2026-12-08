import assert from "node:assert/strict";

const origin = process.argv[2] ?? "http://127.0.0.1:18088";
const html = await fetch(origin + "/", { signal: AbortSignal.timeout(15_000) });
assert.equal(html.status, 200);
assert.match(html.headers.get("content-type"), /^text\/html/);
assert.match(html.headers.get("content-security-policy"), /default-src 'self'/);
const body = await html.text();
assert.match(body, /<title>Calculator<\/title>/);
const paths = [...body.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(
  (match) => match[1],
);
assert.ok(paths.some((path) => path.endsWith(".js")), "built JS missing");
assert.ok(paths.some((path) => path.endsWith(".css")), "built CSS missing");
for (const path of new Set(paths.filter((path) => /\.(js|css)$/.test(path)))) {
  const response = await fetch(origin + path, {
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("content-type"), /javascript|text\/css/);
  assert.ok((await response.arrayBuffer()).byteLength > 0, path);
}
assert.ok(paths.includes("/assets/favicon.png"), "favicon missing from HTML");
const icon = await fetch(origin + "/assets/favicon.png", { signal: AbortSignal.timeout(15_000) });
assert.equal(icon.status, 200);
assert.match(icon.headers.get("content-type"), /^image\/png/);
const png = Buffer.from(await icon.arrayBuffer());
assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
assert.equal(png.readUInt32BE(16), 32);
assert.equal(png.readUInt32BE(20), 32);
const health = await fetch(origin + "/healthz", { signal: AbortSignal.timeout(15_000) });
assert.equal(health.status, 200);
assert.deepEqual(await health.json(), { status: "ok" });

const cases = [
  [{ operation: "add", a: 2, b: 3 }, 5],
  [{ operation: "subtract", a: 5, b: 8 }, -3],
  [{ operation: "multiply", a: 12, b: 4 }, 48],
  [{ operation: "divide", a: 10, b: 2 }, 5],
  [{ operation: "power", a: 2, b: 8 }, 256],
  [{ operation: "sqrt", a: 81 }, 9],
  [{ operation: "percentage", a: 25 }, 0.25],
  [{ operation: "divide", a: 8, b: 0 }, "DIVISION_BY_ZERO"],
  [{ operation: "sqrt", a: -1 }, "DOMAIN_ERROR"],
];
for (const [payload, expected] of cases) {
  const response = await fetch(origin + "/api/v1/calculate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });
  assert.match(response.headers.get("content-type"), /^application\/json/);
  const result = await response.json();
  if (typeof expected === "number") {
    assert.equal(response.status, 200);
    assert.deepEqual(result, { result: expected });
  } else {
    assert.equal(response.status, 400);
    assert.equal(result.error.code, expected);
  }
}
const unknown = await fetch(origin + "/api/v1/unknown", {
  signal: AbortSignal.timeout(15_000),
});
assert.equal(unknown.status, 404);
assert.equal((await unknown.json()).error.code, "NOT_FOUND");
console.log("Hosted smoke passed: HTML, bundled assets, favicon, health, seven operations, two domain errors and unknown API route.");
