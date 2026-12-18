import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1489", porta: 14890 });
});

test("GET /api/demo returns the fictional notebook analysis", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.entryCount, 8);
  assert.ok(d.summary.referenceSites.length >= 5);
});

test("POST /api/analyze analyzes a user entry from Alcântara", async () => {
  const r = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ entries: [{ id: "Z1", name: "My sat", program: "INPE", kind: "satellite", year: 2027, status: "planned", site: "Alcântara", altitudeKm: 550, massKg: 120 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.entries[0].regime, "LEO");
  assert.ok(d.entries[0].bonusVsCapeMs > 50);
});

test("POST /api/analyze rejects invalid JSON and invalid entries", async () => {
  const bad = await fetch(`${baseUrl}/api/analyze`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ entries: [{ name: "x", program: "INPE", kind: "rocket", year: 2020, status: "active" }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1489"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
