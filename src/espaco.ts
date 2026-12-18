// espaco.ts — core of ARA 1489 Brazilian Space Notebook.
// A local notebook for the Brazilian space program: you record entries
// about INPE, the Alcântara Launch Center (CLA), Barreira do Inferno,
// satellites, sounding rockets and research, and the notebook computes
// orbit regime, the equatorial rotation assist of the launch site
// (Earth surface speed = 465.1 m/s * cos(latitude)), notebook
// completeness, decade/program/status tallies and gaps to fill.
// It fetches nothing: no official data, no telemetry, no network.

export class ErroEspaco extends Error {}

export const KINDS = ["satellite", "launch", "sounding", "research", "station"] as const;
export const STATUSES = ["planned", "active", "completed", "failed", "cancelled"] as const;
export type Kind = (typeof KINDS)[number];
export type Status = (typeof STATUSES)[number];
export type Regime = "suborbital" | "LEO" | "MEO" | "GEO" | "beyond" | "none";

/** Earth surface rotation speed at the equator, m/s. */
export const EQUATOR_SPEED_MS = 465.1;

/** Well-known sites (approximate latitude) used when an entry names a
 *  site but gives no latitude. Reference values, not official data. */
export const KNOWN_SITES: Record<string, number> = {
  "alcantara": -2.3,
  "alcântara": -2.3,
  "cla": -2.3,
  "barreira do inferno": -5.9,
  "clbi": -5.9,
  "sao jose dos campos": -23.2,
  "são josé dos campos": -23.2,
  "inpe": -23.2,
  "kourou": 5.2,
  "cape canaveral": 28.5,
  "baikonur": 45.9,
};

/** Reference sites always shown in the summary, for comparison. */
export const REFERENCE_SITES = [
  { name: "Alcântara (CLA)", latitudeDeg: -2.3 },
  { name: "Kourou", latitudeDeg: 5.2 },
  { name: "Barreira do Inferno (CLBI)", latitudeDeg: -5.9 },
  { name: "Cape Canaveral", latitudeDeg: 28.5 },
  { name: "Baikonur", latitudeDeg: 45.9 },
] as const;

export interface EntryInput {
  id: string;
  name: string;
  program: string; // e.g. "INPE", "AEB", "CLA", "university"
  kind: Kind;
  year: number;
  status: Status;
  site?: string;
  latitudeDeg?: number;
  altitudeKm?: number;
  inclinationDeg?: number;
  massKg?: number;
  partner?: string;
  note?: string;
}

export interface EntryResult extends EntryInput {
  regime: Regime;
  latitudeUsedDeg: number | null;
  rotationAssistMs: number | null;
  /** Extra free speed vs launching from Cape Canaveral, m/s. */
  bonusVsCapeMs: number | null;
  completeness: number; // 0..100, how filled the notebook entry is
  decade: number;
}

export interface Gap {
  entryId: string;
  type: "planned-without-site" | "thin-note" | "satellite-without-orbit" | "failed-review";
  detail: string;
}

export interface Summary {
  referenceDate: string;
  entryCount: number;
  yearSpan: [number, number];
  spanYears: number;
  byProgram: Record<string, number>;
  byKind: Record<string, number>;
  byStatus: Record<string, number>;
  byDecade: Record<string, number>;
  byRegime: Record<string, number>;
  /** (active+completed) / (active+completed+failed), %; null if none flown. */
  successRatePct: number | null;
  averageCompleteness: number;
  heaviestEntryId: string | null;
  highestEntryId: string | null;
  bestAssistEntryId: string | null;
  referenceSites: { name: string; latitudeDeg: number; rotationAssistMs: number; bonusVsCapeMs: number }[];
  recommendations: string[];
}

export interface Analysis {
  entries: EntryResult[];
  gaps: Gap[];
  summary: Summary;
}

const round1 = (v: number) => Math.round(v * 10) / 10;

/** Free eastward speed Earth rotation gives a launch at this latitude. */
export function rotationAssistMs(latitudeDeg: number): number {
  return round1(EQUATOR_SPEED_MS * Math.cos((latitudeDeg * Math.PI) / 180));
}

export function regimeForAltitude(altitudeKm: number | undefined): Regime {
  if (altitudeKm === undefined) return "none";
  if (altitudeKm < 100) return "suborbital";
  if (altitudeKm <= 2000) return "LEO";
  if (altitudeKm < 35000) return "MEO";
  if (altitudeKm <= 36500) return "GEO";
  return "beyond";
}

function num(v: unknown, field: string, id: string, min: number, max: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroEspaco(`entry ${id}: ${field} must be a number ${min}..${max}`);
  return v;
}

function validate(raw: unknown, i: number): EntryInput {
  if (typeof raw !== "object" || raw === null) throw new ErroEspaco(`entry ${i} must be an object`);
  const e = raw as Record<string, unknown>;
  const id = typeof e.id === "string" && e.id.trim() ? e.id.trim() : `E${i + 1}`;
  if (typeof e.name !== "string" || !e.name.trim()) throw new ErroEspaco(`entry ${id}: name is required`);
  if (typeof e.program !== "string" || !e.program.trim()) throw new ErroEspaco(`entry ${id}: program is required`);
  if (!KINDS.includes(e.kind as Kind)) throw new ErroEspaco(`entry ${id}: kind must be one of ${KINDS.join(", ")}`);
  if (!STATUSES.includes(e.status as Status)) throw new ErroEspaco(`entry ${id}: status must be one of ${STATUSES.join(", ")}`);
  const year = num(e.year, "year", id, 1900, 2200);
  if (!Number.isInteger(year)) throw new ErroEspaco(`entry ${id}: year must be an integer`);
  const out: EntryInput = {
    id, name: e.name.trim(), program: e.program.trim(),
    kind: e.kind as Kind, year, status: e.status as Status,
  };
  if (e.site !== undefined) {
    if (typeof e.site !== "string" || !e.site.trim()) throw new ErroEspaco(`entry ${id}: site must be text`);
    out.site = e.site.trim();
  }
  if (e.latitudeDeg !== undefined) out.latitudeDeg = num(e.latitudeDeg, "latitudeDeg", id, -90, 90);
  if (e.altitudeKm !== undefined) out.altitudeKm = num(e.altitudeKm, "altitudeKm", id, 0, 2_000_000);
  if (e.inclinationDeg !== undefined) out.inclinationDeg = num(e.inclinationDeg, "inclinationDeg", id, 0, 180);
  if (e.massKg !== undefined) out.massKg = num(e.massKg, "massKg", id, 0, 1_000_000);
  if (e.partner !== undefined) {
    if (typeof e.partner !== "string") throw new ErroEspaco(`entry ${id}: partner must be text`);
    out.partner = e.partner.trim();
  }
  if (e.note !== undefined) {
    if (typeof e.note !== "string") throw new ErroEspaco(`entry ${id}: note must be text`);
    out.note = e.note.trim();
  }
  return out;
}

function latitudeOf(e: EntryInput): number | null {
  if (e.latitudeDeg !== undefined) return e.latitudeDeg;
  if (e.site) {
    const key = e.site.trim().toLowerCase();
    for (const [name, lat] of Object.entries(KNOWN_SITES))
      if (key.includes(name)) return lat;
  }
  return null;
}

const COMPLETENESS_FIELDS: (keyof EntryInput)[] = [
  "site", "latitudeDeg", "altitudeKm", "inclinationDeg", "massKg", "partner", "note",
];

export function analyze(input: unknown, referenceDate = "2026-12-18"): Analysis {
  const list = Array.isArray(input) ? input
    : (input as { entries?: unknown })?.entries;
  if (!Array.isArray(list) || list.length === 0)
    throw new ErroEspaco("input must be a non-empty array of entries or {\"entries\":[...]}");
  if (list.length > 500) throw new ErroEspaco("at most 500 entries per analysis");
  const capeAssist = rotationAssistMs(28.5);

  const entries: EntryResult[] = list.map((raw, i) => {
    const e = validate(raw, i);
    const lat = latitudeOf(e);
    const assist = lat === null ? null : rotationAssistMs(lat);
    const filled = COMPLETENESS_FIELDS.filter((f) => {
      const v = e[f];
      return v !== undefined && v !== "";
    }).length;
    // latitude counts as filled when a known site supplies it.
    const effective = filled + (e.latitudeDeg === undefined && lat !== null ? 1 : 0);
    return {
      ...e,
      regime: regimeForAltitude(e.altitudeKm),
      latitudeUsedDeg: lat,
      rotationAssistMs: assist,
      bonusVsCapeMs: assist === null ? null : round1(assist - capeAssist),
      completeness: Math.round((effective / COMPLETENESS_FIELDS.length) * 100),
      decade: Math.floor(e.year / 10) * 10,
    };
  }).sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));

  const gaps: Gap[] = [];
  for (const e of entries) {
    if (e.status === "planned" && !e.site)
      gaps.push({ entryId: e.id, type: "planned-without-site", detail: `${e.name}: planned but no launch site recorded` });
    if (e.kind === "satellite" && e.altitudeKm === undefined)
      gaps.push({ entryId: e.id, type: "satellite-without-orbit", detail: `${e.name}: satellite with no altitude/orbit recorded` });
    if (e.completeness < 45)
      gaps.push({ entryId: e.id, type: "thin-note", detail: `${e.name}: notebook entry only ${e.completeness}% filled` });
    if (e.status === "failed")
      gaps.push({ entryId: e.id, type: "failed-review", detail: `${e.name}: mark what was learned from the failure` });
  }

  const tally = (key: (e: EntryResult) => string) => {
    const out: Record<string, number> = {};
    for (const e of entries) out[key(e)] = (out[key(e)] ?? 0) + 1;
    return Object.fromEntries(Object.entries(out).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
  };
  const flown = entries.filter((e) => ["active", "completed", "failed"].includes(e.status));
  const ok = flown.filter((e) => e.status !== "failed").length;
  const pick = (f: (e: EntryResult) => number | undefined) => {
    let best: EntryResult | null = null, bestV = -Infinity;
    for (const e of entries) { const v = f(e); if (v !== undefined && v > bestV) { bestV = v; best = e; } }
    return best?.id ?? null;
  };
  const years = entries.map((e) => e.year);

  const recommendations: string[] = [];
  if (gaps.some((g) => g.type === "planned-without-site")) recommendations.push("record-launch-sites");
  if (gaps.some((g) => g.type === "satellite-without-orbit")) recommendations.push("record-orbits");
  if (gaps.some((g) => g.type === "thin-note")) recommendations.push("fill-thin-notes");
  if (gaps.some((g) => g.type === "failed-review")) recommendations.push("review-failures");
  if (!entries.some((e) => e.program.toUpperCase().includes("INPE"))) recommendations.push("add-inpe-entries");
  if (!entries.some((e) => (e.site ?? "").toLowerCase().includes("alc"))) recommendations.push("add-alcantara-entries");
  if (recommendations.length === 0) recommendations.push("keep-notebook-updated");

  return {
    entries, gaps,
    summary: {
      referenceDate,
      entryCount: entries.length,
      yearSpan: [Math.min(...years), Math.max(...years)],
      spanYears: Math.max(...years) - Math.min(...years),
      byProgram: tally((e) => e.program),
      byKind: tally((e) => e.kind),
      byStatus: tally((e) => e.status),
      byDecade: tally((e) => `${e.decade}s`),
      byRegime: tally((e) => e.regime),
      successRatePct: flown.length ? round1((ok / flown.length) * 100) : null,
      averageCompleteness: Math.round(entries.reduce((s, e) => s + e.completeness, 0) / entries.length),
      heaviestEntryId: pick((e) => e.massKg),
      highestEntryId: pick((e) => e.altitudeKm),
      bestAssistEntryId: pick((e) => e.rotationAssistMs ?? undefined),
      referenceSites: REFERENCE_SITES.map((s) => {
        const assist = rotationAssistMs(s.latitudeDeg);
        return { name: s.name, latitudeDeg: s.latitudeDeg, rotationAssistMs: assist, bonusVsCapeMs: round1(assist - capeAssist) };
      }),
      recommendations,
    },
  };
}
