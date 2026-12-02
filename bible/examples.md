# Worked examples from October 2026

These are real observations and project-authored interpretations, not a representative sample or assertions about current conditions. Links identify originals without reproducing captured headlines, translations, or excerpts. “Unknown” means the source field was unobserved, not empty.

## World: same day, different comparisons

The [world snapshot](../contract/world.json) covers the **October 18 UTC import day**, with unknown publication window and source-country fields. The metrics handoff was captured at `2026-10-19T08:15:12.264341Z`. Both rows below use the combined stream and eight preceding Sundays; both are eligible and baseline joins are left-censored. Scores and visibility are rounded for this table only.

| Place (provider code) | Target URLs / hosts | Baseline URLs: sum / median | Nonzero baseline days / persistent hosts | Score / visibility | MAD floor |
|---|---:|---:|---:|---:|---|
| Austria (AU) | 747 / 458 | 1,256 / 142 | 8/8 / 24 | 5.91 / 3.22 | No |
| Brazil (BR) | 698 / 300 | 6,484 / 665.5 | 8/8 / 181 | 0.20 / 5.20 | Yes |

**Austria interpretation:** inspected examples included both actual Austrian coverage and possible `Haute-Vienne`/`Vienne` confusion. The [Euronews report about Limoges](https://www.euronews.com/2026/10/18/spire-collapses-at-historic-limoges-town-hall-amid-violent-protests-across-france) is an example of French reporting in the Austria evidence, not evidence that the event happened in Austria. **Brazil interpretation:** the same 698 URLs score −2.65 against the preceding 14 days and +0.20 against matched Sundays. The changed score is about the baseline, not a different set of target articles.

For coverage denominators, English had 195,079 mention rows and 24,148 distinct web URLs; 20,672 had a country association. Translingual had 83,107 mention rows and 31,688 distinct web URLs; 25,641 had a country association. Those are different units. An unjoined mention and a joined row with an empty country code are different failure modes.

## Region: a convincing count can contain a bad match

The [region snapshot](../contract/region.json) uses the October 18 UTC ingestion day. Across 192 GKG ZIPs, 53,564 English plus 136,837 translingual rows produced 190,401 distinct literal URLs. Of those, 153,149 had a named place and 70,308 had at least two named places. Dropping the 2,205 documents with more than eight codes reduced pair-document contributions by 161,625 out of 438,764, or 36.8%. This is a sensitivity test, not a reason to drop all multilateral reporting.

The **UK–US pair** has 3,024 combined URLs, 1,661 English URLs, and 2,462 combined URLs under the eight-country cap. One [counted football report](http://www.bignewsnetwork.com/news/279383395/caleb-williams-shines-in-return-as-bears-knock-off-falcons) shows why the type remains `co_mention_untyped`.

| Evidence field | Recorded value |
|---|---|
| Audit ID / geography | `UK--US`; provider codes `UK`, `US` |
| Publisher host / language evidence | `www.bignewsnetwork.com`; English processing stream, not independently verified source language |
| Read time and HTTP outcome | `2026-10-19T08:12:49.763076Z`; HTTP 200, 0.473 s |
| Read scope | HTML title and selected paragraphs; not a full-article fact check; publication time and outlet country not established here |
| Response SHA-256 | `a6d6833b62a7472832dbaa564945a33b91aa6744e820473139c51199ecc69b43` |
| Interpretation | The bounded sample named player Drake London in a US football report. A UK place extraction is plausible error; the sample did not establish a UK setting. |

## Country: compare publishers, not fictional national leads

The final country study ran **55 successful scheduled homepage requests** across nine newsrooms and five paired batches; a later NHK validation request is separate. The first request began at `2026-10-19T07:44:40.354323Z`, and the final scheduled request ended at `09:46:26.039444Z`. There were 16 changed and 20 unchanged adjacent newsroom comparisons out of 36. The published prototype still displays the **earlier interim export**, not the final batch.

These two final-batch Brazil records were observed about 93 seconds apart, not simultaneously. Both used `America/Sao_Paulo`, Portuguese, and rank 1 among three selected leads. Both requests returned HTTP 200; article publication time was unknown. DOM selection was observed, not rendered prominence. The top-three selections had no shared exact URL.

| Publisher and source | UTC request to capture | Selection and interpretation | Response metadata |
|---|---|---|---|
| G1 ([homepage](https://g1.globo.com/), [captured lead](https://g1.globo.com/politica/eleicoes/2026/noticia/2026/10/19/quando-sera-o-debate-presidencial-da-globo.ghtml)) | `09:46:24.010779Z` to `09:46:25.689742Z` | Correction batch 4; `feed-post-link` is a server-feed proxy; item concerns debate scheduling | 840,858 B; SHA-256 `5ea759ab08d3a238df1c641b43a77084b160b9f10bfc2aa33e351f1d92356e28` |
| Agência Brasil ([homepage](https://agenciabrasil.ebc.com.br/), [captured lead](https://agenciabrasil.ebc.com.br/politica/noticia/2026-10/eleicoes-quem-nao-votou-no-primeiro-turno-pode-participar-do-segundo)) | `09:44:52.028682Z` to `09:44:52.435545Z` | Primary batch 4; homepage news link with a heading; item concerns voter eligibility | 107,047 B; SHA-256 `985947bc62228e942a158bd7ada5f0ec884370dfdb11c0c1e500d99acc32650c` |

Both final-batch leads had machine translations cached from earlier requests and were reviewed only at headline level. The public snapshot does not reproduce the translated or original headlines. A different Hindi test turned a reference to a general train coach into an apparent military actor. The lesson is to flag concrete meaning changes and link to the original, not silently edit a machine translation into an attributed quote. The reviewed country-to-world link test found no exact match between 50 country URLs and 100 world spike URL strings from that comparison. Different time windows and topic similarity are not identity.

## Story: a preview becomes an occurrence

[Story snapshot](../contract/story.json): `br-presidential-runoff-2026`; local cutoffs at `23:59:59-03:00` on October 14, 16, and 18. October 18's cutoff is October 19 at `02:59:59Z`, after the UTC discovery window closes. The [official electoral calendar](https://www.tse.jus.br/eleicoes/calendario-eleitoral/calendario-eleitoral) and the official candidate table were consulted on October 19. These were later reads, not earlier captures.

| Snapshot | New evidence at the cutoff | What not to infer |
|---|---|---|
| Oct 14 | G1 reported confirmation of debate participation; Jornal Nacional reported a Quaest poll at 46% Flávio Bolsonaro / 44% Lula, within its cited two-point margin | An announced debate has not occurred; the poll is not a vote result |
| Oct 16 | An AP report describes an equal-treatment order following allegations of platform interference; separate coverage concerns a labor-policy event | The court order does not establish deliberate manipulation or a voting effect |
| Oct 18 | G1 reported that the debate took place; its recorded edit was before cutoff | No debate winner, subsequent polling effect, or election result was established |

In the fallback there were **85,049 document rows from 56 archives**, yielding **697 broad candidates**. The 30 reviewed episode links include 22 selected GKG candidates and eight links found directly. These are counts of a bounded sample, not the size of international coverage. The same Quaest release appearing in two outlets is a repeat of one survey, not two polls.

Source `g1-debate`: [G1's debate report](https://g1.globo.com/politica/noticia/2026/10/18/lula-e-flavio-bolsonaro-fazem-o-primeiro-debate.ghtml). Story country `BR`; language `por`; outlet-country field not established in this record. Published `2026-10-18T20:16:38.370-03:00`, modified `2026-10-18T23:43:43.457-03:00`, captured `2026-10-19T07:52:44.666214Z`. Claim supported: the debate happened. This is a retrospective reading of a dated report, not a recording made at cutoff. Other reports with conflicting embedded and visible edit times or edits after cutoff were kept out of the corresponding settled facts.

## Publication boundary

The broadcaster research tested 16 video candidates across eight countries: 14 server-OK embed signals, one scheduled/offline signal, one uploader-disabled, and **zero verified audiovisual playbacks**. Permission signals are specific to a video and can change. If a later prototype adds players, confirm official identity, player status and permissions individually; use click-to-load, attribution and a source link. Do not copy streams, thumbnails or publisher imagery. The [NHK RSS conditions](https://www.nhk.or.jp/toppage/rss/index.html) were recorded as prohibiting public redistribution, so a technical fetch is not a basis for a public NHK RSS card. These are project guardrails, not a general legal determination.
