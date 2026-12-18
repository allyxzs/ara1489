// main.ts — CLI of ARA 1489 Brazilian Space Notebook.
//
//   bin/ara1489 demo [--json]
//   bin/ara1489 analyze exemplo/missions.json [--json]
//   bin/ara1489 grafico [file.svg]
//   bin/ara1489 serve [--porta 14890]
//   bin/ara1489 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, ErroEspaco } from "./espaco.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1489 · Brazilian Space Notebook ${VERSAO}
A green launch-coast notebook for the Brazilian space program — local and private.

Record entries about INPE, the Alcântara Launch Center (CLA), Barreira
do Inferno, satellites, sounding rockets and research. The notebook
classifies the orbit regime, computes the equatorial rotation assist of
the launch site (465.1 m/s × cos(latitude)) and its bonus versus Cape
Canaveral, scores how complete each entry is, tallies programs, kinds,
statuses and decades, and lists notebook gaps to fill. It fetches
nothing: no official data, no telemetry — it reasons over your notes.

Usage:
  ./bin/ara1489 demo                            offline demo (fictional entries)
  ./bin/ara1489 demo --json                     the same demo as JSON
  ./bin/ara1489 analyze exemplo/missions.json   analyze entries from a JSON file
  ./bin/ara1489 analyze file.json --json        full analysis as JSON
  ./bin/ara1489 grafico                         print assets/grafico.svg
  ./bin/ara1489 grafico out.svg                 write the chart to out.svg
  ./bin/ara1489 serve                           notebook at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1489 --version                       version
  ./bin/ara1489 help                            this help

Input JSON: an array of entries, or {"entries":[...]}. Each entry:
  id, name, program (INPE, AEB, CLA, university...),
  kind (satellite|launch|sounding|research|station), year,
  status (planned|active|completed|failed|cancelled), and optionally
  site, latitudeDeg, altitudeKm, inclinationDeg, massKg, partner, note.
  Known sites (Alcântara, Barreira do Inferno, São José dos Campos,
  Kourou, Cape Canaveral, Baikonur) supply an approximate latitude.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1489 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroEspaco("usage: ara1489 analyze <missions.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroEspaco(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analyze(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorioDemo(analise, `analysis of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroEspaco("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
