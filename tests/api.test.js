// Checks every route of the API. Run it: npm test
// It starts the app by itself on a free port, with a throwaway database
// built from db/schema.sql and db/seed.sql, so your own data is never touched.
const { test, before, after } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");

// Tell db.js to use a throwaway file. This must come before require("../server").
const testFile = path.join(os.tmpdir(), "olloka-test-" + process.pid + ".sqlite");
process.env.DB_FILE = testFile;

const app = require("../server");
const ask = require("../db");

let server;
let base; // like http://localhost:3000, but with the free port

before(async () => {
  await ask.ready;
  // Port 0 means: any free port.
  await new Promise(resolve => { server = app.listen(0, resolve); });
  base = "http://localhost:" + server.address().port;
});

after(() => {
  server.close();
  fs.rmSync(testFile, { force: true });
});

// Send a POST with a JSON body.
function post(url, body) {
  return fetch(base + url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}

// ---------- szolgaltatasok (Példa Zsófia) ----------

test("GET /api/szolgaltatasok gives a list", async () => {
  const response = await fetch(base + "/api/szolgaltatasok");
  assert.strictEqual(response.status, 200);
  const list = await response.json();
  assert.ok(Array.isArray(list));
  assert.ok(list.length > 0);
});

test("POST /api/szolgaltatasok: 201, then GET /:id finds it", async () => {
  const response = await post("/api/szolgaltatasok", { nev: "Szakállvágás", ar: 3000, perc: 20 });
  assert.strictEqual(response.status, 201);
  const created = await response.json();
  assert.strictEqual(created.nev, "Szakállvágás");

  const again = await fetch(base + "/api/szolgaltatasok/" + created.id);
  assert.strictEqual(again.status, 200);
  assert.strictEqual((await again.json()).ar, 3000);
});

test("POST /api/szolgaltatasok without ar: 400", async () => {
  const response = await post("/api/szolgaltatasok", { nev: "Hiányos", perc: 20 });
  assert.strictEqual(response.status, 400);
  assert.ok((await response.json()).error);
});

test("DELETE /api/szolgaltatasok/:id, then GET /:id: 404", async () => {
  const created = await (await post("/api/szolgaltatasok", { nev: "Törlendő", ar: 1000, perc: 10 })).json();
  const response = await fetch(base + "/api/szolgaltatasok/" + created.id, { method: "DELETE" });
  assert.strictEqual(response.status, 200);
  const again = await fetch(base + "/api/szolgaltatasok/" + created.id);
  assert.strictEqual(again.status, 404);
});

test("GET and DELETE /api/szolgaltatasok/:id with an unknown id: 404", async () => {
  assert.strictEqual((await fetch(base + "/api/szolgaltatasok/9999")).status, 404);
  assert.strictEqual((await fetch(base + "/api/szolgaltatasok/9999", { method: "DELETE" })).status, 404);
});

test("DELETE a service that has bookings: 400", async () => {
  const service = await (await post("/api/szolgaltatasok", { nev: "Foglalt", ar: 2000, perc: 15 })).json();
  await post("/api/foglalasok", { szolgaltatas_id: service.id, ugyfel_nev: "Teszt Elek", kezdes: "2027-01-05 10:00" });
  const response = await fetch(base + "/api/szolgaltatasok/" + service.id, { method: "DELETE" });
  assert.strictEqual(response.status, 400);
});

// ---------- foglalasok (Minta Péter) ----------

test("GET /api/foglalasok gives a list, with the service name", async () => {
  const response = await fetch(base + "/api/foglalasok");
  assert.strictEqual(response.status, 200);
  const list = await response.json();
  assert.ok(Array.isArray(list));
  assert.ok(list.length > 0);
  assert.ok(list[0].szolgaltatas_nev, "each row has szolgaltatas_nev from the JOIN");
});

test("POST /api/foglalasok: 201, then it is in the list", async () => {
  const services = await (await fetch(base + "/api/szolgaltatasok")).json();
  const response = await post("/api/foglalasok", { szolgaltatas_id: services[0].id, ugyfel_nev: "Próba Panna", kezdes: "2027-01-07 15:00" });
  assert.strictEqual(response.status, 201);
  const created = await response.json();

  const list = await (await fetch(base + "/api/foglalasok")).json();
  let found = false;
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === created.id) found = true;
  }
  assert.ok(found, "the new booking is in the list");
});

test("POST /api/foglalasok without ugyfel_nev: 400", async () => {
  const response = await post("/api/foglalasok", { szolgaltatas_id: 1, kezdes: "2027-01-07 15:00" });
  assert.strictEqual(response.status, 400);
});

test("POST /api/foglalasok with a service that doesn't exist: 400", async () => {
  const response = await post("/api/foglalasok", { szolgaltatas_id: 9999, ugyfel_nev: "Próba Panna", kezdes: "2027-01-07 15:00" });
  assert.strictEqual(response.status, 400);
});

test("DELETE /api/foglalasok/:id, then DELETE it again: 404", async () => {
  const services = await (await fetch(base + "/api/szolgaltatasok")).json();
  const created = await (await post("/api/foglalasok", { szolgaltatas_id: services[0].id, ugyfel_nev: "Törlendő Tamara", kezdes: "2027-01-08 11:00" })).json();
  const response = await fetch(base + "/api/foglalasok/" + created.id, { method: "DELETE" });
  assert.strictEqual(response.status, 200);
  const again = await fetch(base + "/api/foglalasok/" + created.id, { method: "DELETE" });
  assert.strictEqual(again.status, 404);
});
