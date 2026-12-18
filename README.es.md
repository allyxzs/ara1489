# ARA 1489 · Cuaderno Espacial Brasileño

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1489 Cuaderno Espacial Brasileño](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1489" width="96" align="left">

**Un cuaderno de la costa verde de lanzamiento para el programa
espacial brasileño — INPE, Alcântara y Barreira do Inferno, con
regímenes de órbita y la ventaja ecuatorial de lanzamiento
calculados localmente a partir de tus propias notas.**

ARA 1489 es un cuaderno, no un feed: registras satélites,
lanzamientos, cohetes sonda, investigaciones y estaciones terrenas
(programa, año, estado, sitio, altitud, inclinación, masa, socio,
nota) y clasifica el régimen de la órbita, calcula el impulso de la
rotación terrestre en el sitio de lanzamiento — Alcântara, a 2,3°S,
recibe unos 464,7 m/s de velocidad gratuita hacia el este,
aproximadamente +56 m/s frente a Cabo Cañaveral —, puntúa qué tan
completo está cada registro, suma programas, tipos, estados y
décadas y lista los huecos del cuaderno por completar. Todo funciona
en tu máquina: sin cuenta, sin telemetría, sin red externa, cero
dependencias (solo la biblioteca estándar de Node 22+).

<br clear="left">

![Página de la costa de lanzamiento con la línea de tiempo del cuaderno](assets/print.png)

## Qué hace

- **Régimen de órbita por registro** — suborbital (<100 km), LEO
  (≤2.000 km), MEO, GEO (~35.786 km) o más allá, a partir de la
  altitud que registras.
- **Impulso ecuatorial de rotación** — `465,1 m/s × cos(latitud)`,
  con el bono frente a Cabo Cañaveral. Los sitios conocidos
  (Alcântara, Barreira do Inferno, São José dos Campos/INPE, Kourou,
  Cabo Cañaveral, Baikonur) aportan una latitud aproximada cuando los
  nombras; una tabla de referencia siempre compara los cinco sitios
  principales.
- **Completitud del cuaderno (0–100%)** — cuántos de sitio, latitud,
  altitud, inclinación, masa, socio y nota completaste.
- **Totales y tasa de éxito** — registros por programa, tipo, estado,
  década y régimen; tasa de éxito sobre los que volaron (activos +
  completados vs. fallos); registros más pesado, más alto y de mejor
  impulso.
- **Detección de huecos** — planificados sin sitio, satélites sin
  órbita, notas finas y fallos en espera de revisión de lecciones
  aprendidas, cada uno con un código de recomendación.
- **Página trilingüe de la costa de lanzamiento** — interfaz
  completa en inglés (predeterminado), portugués y español, con
  selector EN/PT/ES visible y preferencia guardada en
  `localStorage`. El héroe es la costa verde de Alcântara con
  trayectoria punteada; debajo, números grandes, línea de tiempo
  vertical de misiones, tabla de sitios de referencia y formulario
  para analizar tu propio registro.

![Completitud del cuaderno por registro, generada por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1489 demo
ARA 1489 Brazilian Space Notebook — demo (fictional notebook entries) (2026-12-18)
Entries: 8 · Span: 1974–2028 (54 years) · Success rate: 85.7% · Avg completeness: 69%
Programs: INPE 4 · AEB 2 · CLBI 1 · university 1

Timeline (year · regime · rotation assist · completeness):
  1974 BR-01  Sounding rocket campaign (sample)            LEO        462.6 m/s  71%
  1993 BR-02  Earth-observation satellite (sample)         LEO        464.7 m/s  100%
  2003 BR-03  Launch vehicle test (sample)                 suborbital 464.7 m/s  71%
  ...
Reference launch sites (Earth rotation assist):
  Alcântara (CLA)              lat   -2.3°  assist 464.7 m/s  bonus vs Cape +56 m/s
  Kourou                       lat    5.2°  assist 463.2 m/s  bonus vs Cape +54.5 m/s
  Barreira do Inferno (CLBI)   lat   -5.9°  assist 462.6 m/s  bonus vs Cape +53.9 m/s
  Cape Canaveral               lat   28.5°  assist 408.7 m/s  bonus vs Cape +0 m/s
  Baikonur                     lat   45.9°  assist 323.7 m/s  bonus vs Cape -85 m/s
```

Los registros de la demo son muestras ficticias inspiradas en el
programa; las latitudes son valores públicos aproximados de
referencia.

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin paso de
instalación.

```console
./bin/ara1489 demo                            # demo sin conexión
./bin/ara1489 demo --json                     # demo en JSON
./bin/ara1489 analyze exemplo/missions.json   # analiza tus registros
./bin/ara1489 grafico                         # imprime assets/grafico.svg
./bin/ara1489 serve                           # página en http://127.0.0.1:14890/
./bin/ara1489 --version
make check                                    # pruebas + diff del gráfico determinista
```

JSON de entrada: un arreglo de registros, o `{"entries":[...]}`.
Cada registro: `id`, `name`, `program` (INPE, AEB, CLA,
universidad…), `kind`
(`satellite|launch|sounding|research|station`), `year`, `status`
(`planned|active|completed|failed|cancelled`) y, opcionalmente,
`site`, `latitudeDeg`, `altitudeKm`, `inclinationDeg`, `massKg`,
`partner`, `note`. Consulta `exemplo/missions.json`.

## API local

El servidor escucha **solo** en `127.0.0.1:14890`:

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe de la costa de lanzamiento (EN predeterminado, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1489","porta":14890}` |
| `GET /api/demo` | Análisis de la demo ficticia en JSON |
| `POST /api/analyze` | Analiza `{"entries":[...]}` (también `/api/analisar`) |

## Pruebas

```console
node --test tests/*.test.ts   # o: make test
```

15 pruebas: física del impulso de rotación (máximo en el ecuador,
Alcântara > Cabo Cañaveral > Baikonur), fronteras de los regímenes
de órbita, totales y tasa de éxito de la demo, latitud de sitios
conocidos, detección de huecos, errores de validación, contrato de
la API local y cobertura trilingüe (conjuntos de claves EN/PT/ES
idénticos, selector + `localStorage` + inglés predeterminado en el
HTML servido y los tres READMEs enlazándose entre sí).

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:14890`, sin cuenta, sin telemetría, sin CDN y sin ninguna
llamada de red externa. Tus registros nunca salen de la máquina. La
preferencia de idioma se guarda en el `localStorage` del navegador.

## Límites honestos

Este cuaderno solo razona sobre registros que tú proporcionas, con
latitudes aproximadas de los sitios y una fórmula simplificada de
impulso de rotación (ignora azimut de lanzamiento, coste de cambio
de inclinación, arrastre y pérdidas gravitatorias). **No** reemplaza
al INPE, la AEB ni otras fuentes oficiales y no contiene datos
oficiales de misiones: los registros de la demo son muestras
ficticias. Trata los números como notas de estudio, no planificación
de vuelo.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Consulta [LICENSE](LICENSE).

Parte de la familia ARA (14xx — Espacio, Cielo y Fronteras).
