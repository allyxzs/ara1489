# ARA 1489 · Caderno Espacial Brasileiro

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1489 Caderno Espacial Brasileiro](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1489" width="96" align="left">

**Um caderno da costa verde de lançamento para o programa espacial
brasileiro — INPE, Alcântara e Barreira do Inferno, com regimes de
órbita e a vantagem equatorial de lançamento calculados localmente a
partir das suas próprias anotações.**

O ARA 1489 é um caderno, não um feed: você registra satélites,
lançamentos, foguetes de sondagem, pesquisas e estações terrenas
(programa, ano, situação, local, altitude, inclinação, massa,
parceiro, nota) e ele classifica o regime da órbita, calcula o
impulso da rotação da Terra no local de lançamento — Alcântara, a
2,3°S, recebe cerca de 464,7 m/s de velocidade gratuita para leste,
aproximadamente +56 m/s em relação ao Cabo Canaveral —, pontua o
quanto cada registro está completo, soma programas, tipos, situações
e décadas e lista as lacunas do caderno para preencher. Tudo roda na
sua máquina: sem conta, sem telemetria, sem rede externa, zero
dependências (só a biblioteca padrão do Node 22+).

<br clear="left">

![Página da costa de lançamento com a linha do tempo do caderno](assets/print.png)

## O que ele faz

- **Regime de órbita por registro** — suborbital (<100 km), LEO
  (≤2.000 km), MEO, GEO (~35.786 km) ou além, a partir da altitude
  que você registra.
- **Impulso equatorial de rotação** — `465,1 m/s × cos(latitude)`,
  com o bônus em relação ao Cabo Canaveral. Locais conhecidos
  (Alcântara, Barreira do Inferno, São José dos Campos/INPE, Kourou,
  Cabo Canaveral, Baikonur) fornecem uma latitude aproximada quando
  você os nomeia; uma tabela de referência sempre compara os cinco
  principais locais.
- **Completude do caderno (0–100%)** — quantos de local, latitude,
  altitude, inclinação, massa, parceiro e nota você preencheu.
- **Totais e taxa de sucesso** — registros por programa, tipo,
  situação, década e regime; taxa de sucesso sobre os que voaram
  (ativos + concluídos vs. falhas); registros mais pesado, mais alto
  e de melhor impulso.
- **Detecção de lacunas** — planejados sem local, satélites sem
  órbita, notas finas e falhas aguardando revisão de lições
  aprendidas, cada um com um código de recomendação.
- **Página trilíngue da costa de lançamento** — interface completa
  em inglês (padrão), português e espanhol, com seletor EN/PT/ES
  visível e preferência salva em `localStorage`. O herói é a costa
  verde de Alcântara com trajetória tracejada; abaixo, números
  grandes, linha do tempo vertical de missões, tabela de locais de
  referência e formulário para analisar seu próprio registro.

![Completude do caderno por registro, gerada pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

Os registros da demo são amostras fictícias inspiradas no programa;
as latitudes são valores públicos aproximados de referência.

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação.

```console
./bin/ara1489 demo                            # demo offline
./bin/ara1489 demo --json                     # demo em JSON
./bin/ara1489 analyze exemplo/missions.json   # analise seus registros
./bin/ara1489 grafico                         # imprime assets/grafico.svg
./bin/ara1489 serve                           # página em http://127.0.0.1:14890/
./bin/ara1489 --version
make check                                    # testes + diff do gráfico determinístico
```

JSON de entrada: um array de registros, ou `{"entries":[...]}`. Cada
registro: `id`, `name`, `program` (INPE, AEB, CLA, universidade…),
`kind` (`satellite|launch|sounding|research|station`), `year`,
`status` (`planned|active|completed|failed|cancelled`) e,
opcionalmente, `site`, `latitudeDeg`, `altitudeKm`,
`inclinationDeg`, `massKg`, `partner`, `note`. Veja
`exemplo/missions.json`.

## API local

O servidor escuta **somente** em `127.0.0.1:14890`:

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue da costa de lançamento (EN padrão, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1489","porta":14890}` |
| `GET /api/demo` | Análise da demo fictícia em JSON |
| `POST /api/analyze` | Analisa `{"entries":[...]}` (também `/api/analisar`) |

## Testes

```console
node --test tests/*.test.ts   # ou: make test
```

15 testes: física do impulso de rotação (máximo no equador,
Alcântara > Cabo Canaveral > Baikonur), fronteiras dos regimes de
órbita, totais e taxa de sucesso da demo, latitude de locais
conhecidos, detecção de lacunas, erros de validação, contrato da API
local e cobertura trilíngue (conjuntos de chaves EN/PT/ES idênticos,
seletor + `localStorage` + inglês padrão no HTML servido e os três
READMEs linkando entre si).

## Privacidade

Local e privado por desenho: o servidor escuta só em
`127.0.0.1:14890`, sem conta, sem telemetria, sem CDN e sem nenhuma
chamada de rede externa. Seus registros nunca saem da máquina. A
preferência de idioma fica no `localStorage` do navegador.

## Limites honestos

Este caderno só raciocina sobre registros que você fornece, com
latitudes aproximadas dos locais e uma fórmula simplificada de
impulso de rotação (ignora azimute de lançamento, custo de mudança
de inclinação, arrasto e perdas gravitacionais). Ele **não**
substitui o INPE, a AEB nem outras fontes oficiais e não contém
dados oficiais de missões: os registros da demo são amostras
fictícias. Trate os números como notas de estudo, não planejamento
de voo.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).

Parte da família ARA (14xx — Espaço, Céu & Fronteiras).
