import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, regimeForAltitude, rotationAssistMs, ErroEspaco } from "../src/espaco.ts";
import { executarDemo, ENTRIES_DEMO } from "../src/demo.ts";

test("rotation assist: equator max, Alcântara beats Cape Canaveral", () => {
  assert.equal(rotationAssistMs(0), 465.1);
  assert.ok(rotationAssistMs(-2.3) > 464);
  assert.ok(rotationAssistMs(-2.3) > rotationAssistMs(28.5));
  assert.ok(rotationAssistMs(28.5) > rotationAssistMs(45.9));
  assert.equal(rotationAssistMs(-2.3), rotationAssistMs(2.3));
});

test("orbit regime classification boundaries", () => {
  assert.equal(regimeForAltitude(undefined), "none");
  assert.equal(regimeForAltitude(80), "suborbital");
  assert.equal(regimeForAltitude(550), "LEO");
  assert.equal(regimeForAltitude(20200), "MEO");
  assert.equal(regimeForAltitude(35786), "GEO");
  assert.equal(regimeForAltitude(100000), "beyond");
});

test("demo: 8 entries sorted by year, tallies and success rate", () => {
  const a = executarDemo();
  assert.equal(a.summary.entryCount, 8);
  assert.deepEqual(a.summary.yearSpan, [1974, 2028]);
  const years = a.entries.map((e) => e.year);
  assert.deepEqual(years, [...years].sort((x, y) => x - y));
  assert.equal(a.summary.byProgram.INPE, 4);
  assert.equal(a.summary.successRatePct, 85.7); // 6 ok of 7 flown
  assert.equal(a.summary.heaviestEntryId, "BR-03");
  assert.equal(a.summary.highestEntryId, "BR-05");
  assert.equal(a.entries.find((e) => e.id === "BR-05")?.regime, "GEO");
});

test("known site supplies latitude and bonus vs Cape", () => {
  const a = analyze([{ id: "T1", name: "Test", program: "AEB", kind: "launch", year: 2030, status: "planned", site: "Alcântara" }]);
  const e = a.entries[0];
  assert.equal(e.latitudeUsedDeg, -2.3);
  assert.ok((e.bonusVsCapeMs ?? 0) > 50);
  assert.equal(a.summary.bestAssistEntryId, "T1");
});

test("gaps flag planned-without-site, satellite-without-orbit, failures", () => {
  const a = analyze([
    { id: "G1", name: "Planned thing", program: "AEB", kind: "launch", year: 2031, status: "planned" },
    { id: "G2", name: "Mystery sat", program: "INPE", kind: "satellite", year: 2020, status: "active" },
    { id: "G3", name: "Boom", program: "AEB", kind: "launch", year: 2010, status: "failed", site: "Alcântara", note: "x" },
  ]);
  const types = a.gaps.map((g) => g.type);
  assert.ok(types.includes("planned-without-site"));
  assert.ok(types.includes("satellite-without-orbit"));
  assert.ok(types.includes("failed-review"));
  assert.ok(a.summary.recommendations.includes("record-launch-sites"));
});

test("reference sites sorted with Alcântara first and positive bonus", () => {
  const s = executarDemo().summary;
  assert.equal(s.referenceSites[0].name, "Alcântara (CLA)");
  assert.ok(s.referenceSites[0].bonusVsCapeMs > 50);
  const cape = s.referenceSites.find((r) => r.name === "Cape Canaveral");
  assert.equal(cape?.bonusVsCapeMs, 0);
});

test("validation rejects bad kind, status, year and empty input", () => {
  assert.throws(() => analyze([]), ErroEspaco);
  assert.throws(() => analyze([{ name: "x", program: "INPE", kind: "rocket", year: 2020, status: "active" }]), ErroEspaco);
  assert.throws(() => analyze([{ name: "x", program: "INPE", kind: "satellite", year: 2020, status: "flying" }]), ErroEspaco);
  assert.throws(() => analyze([{ name: "x", program: "INPE", kind: "satellite", year: 1800, status: "active" }]), ErroEspaco);
  assert.throws(() => analyze([{ name: "x", program: "INPE", kind: "satellite", year: 2020, status: "active", latitudeDeg: 120 }]), ErroEspaco);
  assert.equal(ENTRIES_DEMO.length, 8);
});
