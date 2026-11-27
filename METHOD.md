# Method / Método

Snapshot 2026-11-27. The release is built by `build_release.py` from the files the site itself publishes
(`/datos/cifras.json`, `/datos/plazos.csv`, `/datos/acceso-en-espanol.csv`, `/dinero/datos/settlements.csv` and
`.json`). It never edits the site's data; the site is the source of truth.

## Figures (`figures`)
- One row per figure printed on a state guide page. A figure appears once per guide topic it is printed on, so the
  same value can appear on several rows with different `topic`; `figure_id` (`id|topic|n`) is unique.
- Every row names the official source it was read at (`citation`, `source_url`), the quoted words where the source has
  them (`quote`) and the date it was read (`read`). The build fails if any row lacks a source address, citation or date.
- `status`: `P` read in the statute, regulation or agency publication itself; `S` read in a court opinion or official
  document that quotes the law; `D` stated from a law that sets a standard (for example a "reasonable" fee) rather
  than a number.
- Freshness: each source has a refresh cycle. On the site a figure past twice its cycle (at least 90 days) is dropped
  automatically; the next snapshot drops it too. Nothing is patched by hand.
- A state guide page exists only with at least two sourced local figures from two different sources.

## Deadlines (`deadlines`)
- One row per state and claim type: personal injury, wrongful death and property damage (time to file a lawsuit),
  and the deadline to file an employment-discrimination charge with the state agency.
- `period` + `unit` as the law states them. Deadlines have exceptions (discovery rules, minors, claims against the
  government) that this table does not encode; the cited section is the authority.

## Spanish-language access (`spanish_access`)
- People: residents aged 5 and over who speak Spanish at home and speak English less than "very well", US Census
  Bureau, American Community Survey 5-year table C16001 (`acs_vintage`), with the 90% margin of error (`moe90`).
- Firms: law firms with an office in the area whose own website advertises at least one of seven consumer case types
  and shows Spanish-language pages or says it serves clients in Spanish, read from each firm's website up to
  `firm_sites_read_through`.
- `people_per_firm` = `spanish_lep` / `firms_with_spanish`, rounded; the build re-derives it and fails on a mismatch.
  It compares places with each other. It does not count every lawyer who speaks Spanish.

## Settlements (`settlements`)
- One row per open US class-action settlement with a claim deadline. Each was found on a public settlement listing,
  then read on its official settlement website (or court-approved notice). Who is included, the deadline, the payment
  and the proof asked for are copied word for word from the official pages (`*_quote`, with `*_url`).
- Summaries in Spanish and English are written from those quotes only. A number in a summary must appear in its quote.
- `date_read` is when the official pages were read; `live_checked_on` is the last day the official site was confirmed
  to answer. On the site the list is re-checked weekly; settlements past their deadline leave the list.
- The release drops any settlement whose deadline is before the snapshot date, and leaves out the court caption
  (case name), which names individual plaintiffs.
- Derecho y Dinero does not say who qualifies, does not file claims and is paid by no settlement administrator.

## Limits
- Coverage is what the site publishes: not every state has every figure; not every open settlement in the US is listed.
- Legal information, not legal advice.

---

**En breve.** Cada cifra lleva su fuente oficial, las palabras citadas y la fecha en que se leyó; una cifra vencida
sale sola. Cada acuerdo se leyó en su sitio oficial y sus condiciones se citan palabra por palabra; los acuerdos
vencidos no entran en el corte. No hay datos personales.
