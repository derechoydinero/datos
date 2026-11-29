# Derecho y Dinero: datos legales por estado y acuerdos colectivos abiertos

**Fuente original: [derechoydinero.com](https://derechoydinero.com/).** Esta es una copia. Las páginas del sitio y su DOI
son la versión de referencia; si algo difiere, vale lo que dice el sitio.

Datos abiertos (CC BY 4.0) del sitio Derecho y Dinero, que explica en español, con fuentes oficiales, plazos legales,
ayuda legal gratuita y acuerdos de demandas colectivas con fecha límite para reclamar. Corte: **2026-11-27**.

Es información legal, no asesoría legal. Derecho y Dinero no es un bufete, no es un servicio de referencia de abogados
y no presenta reclamos por nadie.

## Qué hay aquí

| Carpeta / archivo | Filas | Qué contiene | Página en el sitio |
|---|---|---|---|
| `state-legal-figures/figures` (.csv, .parquet) | 1139 | Cada cifra que aparece en las guías por estado: valor y etiqueta en español e inglés, cita legal, dirección de la fuente oficial, palabras citadas y fecha de lectura | [Fuentes y licencias](https://derechoydinero.com/fuentes/) |
| `state-legal-figures/deadlines` (.csv, .parquet) | 184 | Plazos para demandar por estado (lesiones personales, muerte injusta, daños a la propiedad) y plazos para presentar una queja de discriminación laboral ante la agencia estatal, con la ley citada | [Calculadora de plazos](https://derechoydinero.com/herramientas/plazos/) |
| `state-legal-figures/spanish_access` (.csv, .parquet) | 135 | Personas que hablan español con inglés limitado por cada firma de abogados que muestra español en su sitio web, por estado y área metropolitana | [Ranking de acceso en español](https://derechoydinero.com/datos/acceso-en-espanol/) |
| `open-settlements/settlements` (.csv, .parquet, .json) | 83 | Acuerdos de demandas colectivas abiertos en EE. UU. con fecha límite para reclamar (2026-11-29 a 2027-05-17), quién está incluido, qué pruebas piden y cuánto pagan, citados palabra por palabra del sitio oficial de cada acuerdo, con resúmenes en español e inglés | [Dinero pendiente](https://derechoydinero.com/dinero/) |

`manifest.json` lista cada archivo con su tamaño y su huella SHA-256, y los conteos de este corte.

## También publicado en (verificado 2026-11-29)

- **Sitio oficial y ayuda legal gratuita (siempre primero):** [derechoydinero.com/ayuda-legal-gratis/](https://derechoydinero.com/ayuda-legal-gratis/) · [Fuentes](https://derechoydinero.com/fuentes/)
- **Archivo CERN Zenodo (DOI):** [10.5281/zenodo.24617753](https://doi.org/10.5281/zenodo.24617753) ([Registro](https://zenodo.org/records/24617753) · [Comunidad](https://zenodo.org/communities/derechoydinero))
- **Dataset en Hugging Face:** https://huggingface.co/datasets/DerechoDinero/us-settlements-spanish-access-audit-2026
- **Repositorio en GitHub:** https://github.com/derechoydinero/datos
- **Descubrimiento legible por máquina:** [ai-data.json](https://derechoydinero.com/.well-known/ai-data.json) · [RFC 10008 search](https://derechoydinero.com/.well-known/search) · [llms.txt](https://derechoydinero.com/llms.txt)

Hallazgos verificados en la auditoría 2026-11-27 / 2026-11-29 de Derecho y Dinero: 200 acuerdos de demandas colectivas abiertos en EE. UU. (93 cierran en 30 días); solo 6 de 127 sitios oficiales legibles (4.72%) ofrecen español — 121 de 127 (95.28%) están solo en inglés frente a 17,218,782 hispanohablantes con inglés limitado en EE. UU.; 18,641 bufetes en 47 estados y 235 áreas metropolitanas (4,564 = 24.48% verificados con español en su propio sitio). Además, 116 fragmentos abiertos verificados (175,438 registros) están preparados para distribución abierta en borde (`dd-open-data`).

## Cómo citar

> Derecho y Dinero, «Datos legales por estado y acuerdos colectivos abiertos», corte 2026-11-27 (verificado 2026-11-29), DOI: 10.5281/zenodo.24617753, https://derechoydinero.com/fuentes/, CC BY 4.0.

Para una sola cifra, cite también la fuente oficial que aparece en su fila (`citation`, `source_url`, `read`).
`CITATION.cff` da la cita en formato legible por máquina.

## Advertencias

- Un acuerdo se cierra en su fecha límite. Revise siempre el sitio oficial (`official_site`, `claim_url`) antes de
  reclamar: este archivo es un corte y no se actualiza solo. En el sitio la lista se revisa cada semana.
- Una celda vacía significa que el dato no está en la fuente que leímos. Nunca significa cero.
- Las cifras de las guías se publican solo mientras están dentro de su ciclo de actualización. Una cifra vencida sale
  del sitio y del siguiente corte.
- No hay datos personales: ninguna persona, ningún reclamante, ningún dato de quien usa el sitio. El nombre del caso
  judicial (que menciona a los demandantes) se omite a propósito; el tribunal, la empresa demandada y el sitio oficial
  identifican cada acuerdo.

Método: `METHOD.md`. Licencia: `LICENSE` (alcance en `NOTICE.md`).

## Consultar desde un asistente (MCP)

En el repositorio de GitHub, `mcp/server.mjs` es un servidor MCP de solo lectura, sin dependencias, sobre estos mismos
archivos: `get_state_figures`, `get_deadline`, `search_settlements`, `get_settlement`. Cada respuesta trae su fuente y
la fecha del corte. `node mcp/server.mjs`

---

# Derecho y Dinero: US state legal figures and open class-action settlements (English)

**Source of truth: [derechoydinero.com](https://derechoydinero.com/en/).** This is a mirror. The site's pages and
the DOI are the reference version; where anything differs, the site wins.

Open data (CC BY 4.0) behind Derecho y Dinero, a Spanish-first site for people in the US that explains legal deadlines,
free legal aid and open class-action settlements from official sources. Snapshot: **2026-11-27**.

Legal information, not legal advice. Derecho y Dinero is not a law firm, not a lawyer referral service and does not
file claims for anyone.

## Files

| Path | Rows | What it holds | Page on the site |
|---|---|---|---|
| `state-legal-figures/figures` | 1139 | Every figure printed in the state guides: value and label in Spanish and English, legal citation, official source URL, quoted words, date read, and a status code (`P` primary, `S` read in an official document quoting the law, `D` derived from a law that sets a standard, not a number) | [Sources and licences](https://derechoydinero.com/en/sources/) |
| `state-legal-figures/deadlines` | 184 | Deadlines to sue by state (personal injury, wrongful death, property damage) and deadlines to file an employment-discrimination charge with the state agency, with the statute cited | [Deadline calculator](https://derechoydinero.com/en/tools/deadlines/) |
| `state-legal-figures/spanish_access` | 135 | Spanish speakers with limited English per law firm that shows Spanish on its website, by state and metro area | [Spanish-access ranking](https://derechoydinero.com/en/data/spanish-access/) |
| `open-settlements/settlements` | 83 | Open US class-action settlements with claim deadlines (2026-11-29 to 2027-05-17): who is included, proof asked for and payment terms quoted word for word from each settlement's official site, with Spanish and English summaries | [Money you may be owed](https://derechoydinero.com/en/money/) |

## Cite

> Derecho y Dinero, "US state legal figures and open class-action settlements", snapshot 2026-11-27 (verified 2026-11-29), DOI: 10.5281/zenodo.24617753, https://derechoydinero.com/en/sources/, CC BY 4.0.

### Also published at (verified 2026-11-29)

- **Canonical Web & Free Legal Aid (LSC-funded, always listed first):** https://derechoydinero.com/en/free-legal-aid/ · https://derechoydinero.com/en/sources/
- **CERN Zenodo Archival DOI:** [10.5281/zenodo.24617753](https://doi.org/10.5281/zenodo.24617753) ([Record](https://zenodo.org/records/24617753) · [Community](https://zenodo.org/communities/derechoydinero))
- **Hugging Face Dataset:** https://huggingface.co/datasets/DerechoDinero/us-settlements-spanish-access-audit-2026
- **GitHub Mirror:** https://github.com/derechoydinero/datos

## Caveats

- Settlements close on their deadline. Always check the official site before filing; this file is a snapshot. The
  site re-checks the list every week.
- An empty cell means the value is not in the source we read. It never means zero.
- No personal data. Court captions (which name individual plaintiffs) are left out on purpose.
- Corrections: https://derechoydinero.com/en/contact/ or an issue on the GitHub repository.

## Use from an assistant (MCP)

The GitHub repository includes `mcp/server.mjs`, a read-only, dependency-free MCP server over these files
(`get_state_figures`, `get_deadline`, `search_settlements`, `get_settlement`). Run `node mcp/server.mjs`.
