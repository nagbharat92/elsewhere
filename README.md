# Elsewhere

Elsewhere is a personal, noncommercial research project about making world news easier to orient in. The idea is to start with a globe, then move from a world view to regional connections, local newsroom coverage, and the history of a single story. This repository contains the working October 2026 browser proof, not a live news service.

Read the [research bible](bible/) for the product decisions, collection methods, worked examples, source metadata, and what the repository preserves.

## Run the demo

**[Open the live demo on GitHub Pages](https://nagbharat92.github.io/elsewhere/).**

From the repository root, run:

```sh
python3 -m http.server 4310 --bind 127.0.0.1
```

Open [http://127.0.0.1:4310/proof/](http://127.0.0.1:4310/proof/). If the migration preview is already using that port, stop that preview first or use an available port. No npm install, API key, or live feed is required. The demo loads local JSON snapshots, so opening the HTML directly as a file won't work.

Select a country on the globe or in the country menu. Switch between English-only and combined coverage, or compare the seven-day, 14-day, and eight-Sunday baselines. Open **Other depths** below the globe to see the regional evidence and the Brazil election timeline.

## What the proof explores

| View | What it shows | What it cannot tell you |
|---|---|---|
| World | Country-level article counts against a historical baseline. Color shows deviation from that baseline; hatching separately marks limited observed source breadth. | Counts measure observed coverage, not how much happened, how important it was, or how reliable the coverage is. An unmapped country is not a country with no news. |
| Region | How often the same documents mention pairs of countries, with links to examples. | Co-mentions do not by themselves establish a diplomatic, trade, or conflict relationship. |
| Country | A sample of links observed in publisher homepage modules, with observation times where recorded. | A sampled homepage isn't a national front page. The collection was interim, and a capture time isn't necessarily a publication time. |
| Story | Three dated snapshots of a Brazil election thread, with sources and explicit cutoffs. | The timeline illustrates how a story changes over time; it is not a continuously updated or complete record. |

The research also examined language and translation, broadcaster embeds, publisher permissions, and the difference between homepage order and RSS chronology. It found that source breadth and activity need separate signals, and that automated geographic extraction can misplace events. The proof does not label countries by sentiment, rank stories by importance, or aggregate live headlines.

## Repository layout

- [`proof/`](proof/) contains the HTML, CSS, JavaScript, and SVG globe. It uses vendored D3 and Natural Earth geography.
- [`contract/`](contract/) contains the browser-ready October 2026 snapshots and a geography crosswalk. These are curated for the public proof, not the original collection.
- [`proof/vendor/provenance.json`](proof/vendor/provenance.json) records the origin and hashes of the vendor files. The D3 libraries retain their MIT license notices. Natural Earth geography is public domain.

The snapshots retain measured counts, project-authored interpretations, and selected public source links. Copied publisher headlines and translations, article bodies, captured pages, raw research archives, and local working files are not included. Publisher content remains with its original sources; this repository does not grant rights to republish it.
