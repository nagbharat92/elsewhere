# Evidence, reproducibility, and retention

The repo preserves a runnable snapshot, this handbook, worked observations, and checksums identifying the historical GDELT inputs. It does not preserve the raw news corpus. This is enough to resume the product work and explain the reported findings. It is **not** enough to rerun every analysis or prove that a publisher page looked exactly the same at capture time.

## What survives

| Keep in Git | Purpose |
|---|---|
| [`proof/`](../proof/) and [`contract/`](../contract/) | Demo, vendor provenance, 1,482 world metric rows, regional sample, interim country snapshot, three story snapshots, and geography crosswalk |
| [Methods](methods.md) and [worked examples](examples.md) | Definitions, windows, data limitations, evidence IDs, source links, timestamps, selected hashes, and interpretation boundaries |
| [Archive inventories](#archive-inventories) | Exact provider names, recorded acquisition metadata and integrity checks for the compressed inputs |

The demo runs from a fresh clone without the raw captures. Markdown and archived identifiers cannot reconstruct the missing rows, the original inputs to hand-coded audits or translations, exact historic homepage states, or any exploratory result absent from the published snapshots. A checksum identifies bytes, not the right to redistribute them or a guarantee they are still offered.

## Archive inventories

The [world inventory](archives/world.jsonl) is one JSON object per compressed file, with 8,256 entries and 1,265,448,724 recorded archive bytes. It includes the 192 target-day GKG files reused by the regional analysis; do not fetch them again just because a second analysis uses them. The [story inventory](archives/story.jsonl) lists the separate 56-file slice, 343,856,506 bytes; eight archives also match files in the world inventory. Another 2,880 English files in the first research pass are byte-for-byte identical to files in the later world collection.

The inventories preserve provider URL, basename, UTC day, stream, archive kind, recorded access time, HTTP outcome, compressed byte count, and SHA-256. The story records also retain the request start time and content type when recorded. These files deliberately omit local paths, live request payloads, and publisher raw captures. Older provider URLs may no longer be reachable or may return different bytes.

To rehydrate, retrieve only the required UTC times and streams from the listed provider URLs, at a bounded request rate. Check byte count and SHA-256 before use. Treat nonmatches and missing archives as unrecovered, do not roll forward to a different date silently. Validate ZIP member count and CRC, then follow the [analysis methods](methods.md) with the actual recovered coverage, reporting any gaps. A new fetch of a publisher page or a fresh translation is a new observation, not restoration of the historical one.

## Minimum record for new evidence

| Field group | Required record |
|---|---|
| Identity | Stable ID, parent study/claim ID, source title or plain attribution, public source URL, and any source identifier such as GKG ID |
| Time | Collection/import window with timezone, observed time, publication and modification when verified, and local cutoff if making a snapshot |
| Coverage | Stream or language and how it was inferred, unit and denominator, inclusion/exclusion rules, and known gaps |
| Provenance | Provider/version, access result, byte count and checksum when captured, derivation or transformation, and evidence scope |
| Geography | Event/story geography and outlet geography as separate fields, code system and mapping, and explicit unknowns |
| Interpretation | Observation, researcher interpretation, and proposed product behavior recorded separately; cite both supporting and contrary examples |
| Publication | Rights or permission status and what was withheld; public-safe projection has a separate identity from raw data |

## Before discarding local material

- If the goal is to **keep the demo and explain the research**, retain Git plus this handbook. The downloaded ZIPs and derived SQLite databases are not runtime dependencies.
- If the goal includes **reproducing historical numbers or revisiting uncaptured examples**, retain a private off-device copy before removing originals. At minimum preserve the original collector and analysis scripts, source audit and translation logs, non-replayable captures, and a deduplicated copy of the inputs or a verified restore strategy. The two SQLite files are derived, but the exact historical scripts and inputs are not bundled in Git.
- Restore the chosen archive in a separate location and open a fresh clone before removing any local files. Record which capability is being given up, particularly exact comparison against historical pages and audit outputs. Do not treat the public repo or the mere existence of hashes as a complete research backup.
