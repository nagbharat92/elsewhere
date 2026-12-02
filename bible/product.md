# Product and design

The globe answers **where to look**; text answers **what is known**. Zoom or drill-down should change the question, not just enlarge the map. A place stays identifiable on the way down and back up. A story may span places rather than belong entirely to one country.

| Depth | Reader's question | Representation | Guardrail |
|---|---|---|---|
| World | Where is coverage unusually active, and where might observation be thin? | Country color for deviation from its own baseline; independent hatching for sampled source breadth | No importance, sentiment, public safety, or event-intensity reading |
| Region | Which places are mentioned together, and why? | Neutral co-coverage with counts and a source drawer | No diplomatic, conflict, or directional meaning at the aggregate level |
| Country | What did a particular newsroom choose to lead with? | Timestamped publisher samples and original links | No synthetic national front page or inference of independent corroboration |
| Story | What changed between two points in time? | Dated notes with new, changed, known, uncertain, next signal, and claim-linked sources | No future information at an earlier cutoff or implied complete coverage |

The demo proves that the country map, baseline controls, and source panels can work with static data. It does not prove that the entire navigation model is intuitive, that the data can be refreshed reliably, or that a public newsroom or broadcaster integration is cleared. The current proof deliberately does not render a geopolitical network or load broadcaster players.

## Design references

- [Pad](https://www.cs.umd.edu/hcil/pad++/papers/siggraph-93-origpad/siggraph-93-origpad.pdf): change the representation as the reader moves deeper, instead of scaling up the same mark.
- [Powers of Ten](https://www.eamesoffice.com/the-work/powers-of-ten/): maintain a reference point when changing scale; don't turn navigation into a required film sequence.
- [Radio Garden](https://radio.garden/) and [Earth](https://earth.nullschool.net/): use a globe for orientation and explicit source, date, and layer labels. Do not copy the implication that news coverage is a continuous physical field.

## Product decisions still open

What should the first world view feel like? Should it foreground coverage activity or observation breadth? Which places, languages, and newsrooms belong in a first pilot? How many leads should a country show? How should English and original text share the reading panel? Should “today” mean UTC or newsroom-local time for each view? Which story should anchor a follow-up pilot? The Brazil election is a research example, not a decision about ongoing coverage.
