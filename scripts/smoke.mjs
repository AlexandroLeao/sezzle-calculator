import assert from "node:assert/strict";

const origins =
  process.argv.length > 2
    ? process.argv.slice(2)
    : ["http://127.0.0.1:8080", "http://127.0.0.1:5173"];
for (const origin of origins) {
  const health = await fetch(origin + "/healthz");
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { status: "ok" });
  for (const [body, expected] of [
    [{ operation: "add", a: 2, b: 3 }, 5],
    [{ operation: "multiply", a: 12, b: 4 }, 48],
    [{ operation: "sqrt", a: 81 }, 9],
    [{ operation: "divide", a: 8, b: 0 }, "DIVISION_BY_ZERO"],
  ]) {
    const reply = await fetch(origin + "/api/v1/calculate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });
    const json = await reply.json();
    assert.match(reply.headers.get("content-type"), /^application\/json/);
    if (typeof expected === "number") {
      assert.equal(reply.status, 200);
      assert.deepEqual(json, { result: expected });
    } else {
      assert.equal(reply.status, 400);
      assert.deepEqual(json, {
        error: { code: expected, message: "Cannot divide by zero." },
      });
    }
    console.log(origin, body.operation, reply.status, JSON.stringify(json));
  }
  console.log(origin, "health and 4 calculations passed");
}
