// demo.ts — deterministic offline demo: 8 fictional notebook entries
// inspired by the Brazilian space program (INPE, Alcântara, Barreira do
// Inferno), fixed reference date. Sample data, not official records.
import { analyze } from "./espaco.ts";
import type { Analysis, EntryInput } from "./espaco.ts";

export const DATA_REFERENCIA = "2026-12-18";

export const ENTRIES_DEMO: EntryInput[] = [
  { id: "BR-01", name: "Sounding rocket campaign (sample)", program: "CLBI", kind: "sounding", year: 1974, status: "completed", site: "Barreira do Inferno", altitudeKm: 180, massKg: 320, note: "Ionosphere probes from the Natal coast range." },
  { id: "BR-02", name: "Earth-observation satellite (sample)", program: "INPE", kind: "satellite", year: 1993, status: "completed", site: "Alcântara", altitudeKm: 750, inclinationDeg: 98.4, massKg: 1150, partner: "international partner", note: "Data-collection satellite lineage at INPE, São José dos Campos." },
  { id: "BR-03", name: "Launch vehicle test (sample)", program: "AEB", kind: "launch", year: 2003, status: "failed", site: "Alcântara", altitudeKm: 0, massKg: 50000, note: "Record what the investigation taught the program." },
  { id: "BR-04", name: "University CubeSat (sample)", program: "university", kind: "satellite", year: 2014, status: "completed", altitudeKm: 620, inclinationDeg: 97.9, massKg: 1, note: "Student-built 1U CubeSat, rideshare launch abroad." },
  { id: "BR-05", name: "Geostationary comm satellite (sample)", program: "INPE", kind: "satellite", year: 2017, status: "active", altitudeKm: 35786, inclinationDeg: 0.1, massKg: 5700, partner: "international partner", note: "Defense and broadband communications over Brazil." },
  { id: "BR-06", name: "Amazon monitoring satellite (sample)", program: "INPE", kind: "satellite", year: 2021, status: "active", altitudeKm: 752, inclinationDeg: 98.5, massKg: 830, partner: "international partner", note: "Deforestation watch feeding INPE monitoring systems." },
  { id: "BR-07", name: "Ground station notebook page (sample)", program: "INPE", kind: "station", year: 2024, status: "active", site: "São José dos Campos", note: "Tracking and control notes for the satellite fleet." },
  { id: "BR-08", name: "Small launcher from Alcântara (sample)", program: "AEB", kind: "launch", year: 2028, status: "planned", site: "Alcântara", altitudeKm: 500, massKg: 12000, note: "Equatorial coast: near-maximum rotation assist." },
];

export function executarDemo(): Analysis {
  return analyze(ENTRIES_DEMO, DATA_REFERENCIA);
}

export function relatorioDemo(a: Analysis = executarDemo(), titulo = "demo (fictional notebook entries)"): string {
  const s = a.summary;
  const lines = [
    `ARA 1489 Brazilian Space Notebook — ${titulo} (${s.referenceDate})`,
    `Entries: ${s.entryCount} · Span: ${s.yearSpan[0]}–${s.yearSpan[1]} (${s.spanYears} years) · Success rate: ${s.successRatePct ?? "—"}% · Avg completeness: ${s.averageCompleteness}%`,
    `Programs: ${Object.entries(s.byProgram).map(([k, v]) => `${k} ${v}`).join(" · ")}`,
    "",
    "Timeline (year · regime · rotation assist · completeness):",
    ...a.entries.map((e) =>
      `  ${e.year} ${e.id.padEnd(6)} ${e.name.slice(0, 44).padEnd(44)} ${e.regime.padEnd(10)} ${e.rotationAssistMs === null ? "    —" : `${e.rotationAssistMs} m/s`}  ${e.completeness}%`),
    "",
    "Reference launch sites (Earth rotation assist):",
    ...s.referenceSites.map((r) =>
      `  ${r.name.padEnd(28)} lat ${String(r.latitudeDeg).padStart(6)}°  assist ${r.rotationAssistMs} m/s  bonus vs Cape ${r.bonusVsCapeMs >= 0 ? "+" : ""}${r.bonusVsCapeMs} m/s`),
    "",
    `Notebook gaps: ${a.gaps.length}`,
    ...a.gaps.map((g) => `  [${g.type}] ${g.detail}`),
    "",
    `Heaviest: ${s.heaviestEntryId} · Highest: ${s.highestEntryId} · Best assist: ${s.bestAssistEntryId}`,
    `Recommendations: ${s.recommendations.join(", ")}`,
    "Note: fictional sample entries and approximate latitudes — this",
    "does not replace INPE, AEB or other official sources.",
  ];
  return lines.join("\n") + "\n";
}
