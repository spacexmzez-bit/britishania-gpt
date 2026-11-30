# Britishania — a crown in the making

An interactive, source-linked history game tracing the monarchy from the early kingdoms to the present. **Volumes I and II (914–1603)** are available. Later phases remain planned.

## Play

Clone or download the repository and open `index.html` in a modern browser. No build step, framework, API, account or server dependency is required. A local static server also works:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. To host via GitHub Pages, publish the root of the main branch; hosting has not been configured as part of this release.

Start with Volume I, continue into Volume II, or select either independently from the Story page. Progress from Phase 1 remains compatible with Phase 2 in the same browser/origin.

## What's included

| Content | Volume I | Volume II additions | Total |
| --- | ---: | ---: | ---: |
| Historical records (including story chapters) | 82 | 177 | 259 |
| Story chapters with knowledge quests | 14 | 22 | 36 |
| Sources | 39 | 56 | 95 |
| Parent–child links | 27 | 81 | 108 |
| Other family connections | 11 | 24 | 35 |

- Wikipedia-style links, backlinks and reverse source references.
- Searchable historical archive, timeline, volume filters, and regional explorer.
- Multiple investigation paths within Volume II chapters, with a return link to the originating chapter. Choices affect the evidence explored, not historical outcomes.
- Clickable family trees and a two-person ancestry comparison that computes shared ancestors using recorded parent–child relations. It does not infer undocumented links or adjudicate legal succession.
- Local browser progress; no remote storage or tracking. Progress may not persist if local storage is blocked.
- Original decorative SVG and CSS; no third-party pictures or external fonts.

Phase 2 covers English kings and claimants from the Norman Conquest to Elizabeth I, Scottish monarchs through James VI, Welsh resistance and legal incorporation, the changing Irish lordship and kingdom, Parliament, the Hundred Years' War, the Wars of the Roses, Tudor religious reforms, popular revolts and succession.

This is a selective educational narrative, not an exhaustive encyclopaedia of every ruler, conflict, or relative. The regional explorer is schematic, not a reconstruction of exact historical borders. Family trees include only selected relationships; the comparison uses recorded ancestry and can report no connection even where historical relatives exist. Some citations link to institutional biography indexes instead of a dedicated page for each fact; a comprehensive editorial and link audit remains planned for Phase 5.

## Files and data model

- `index.html`: responsive interface and original styling.
- `history.js`: original Volume I catalogue.
- `phase2.js`: Volume II catalogue and additive updates to stable early records, including William I and the Norman house.
- `game.js`: shared navigation, quizzes, search, timeline, family trees, investigations, comparison and source library.

Scripts load in that order. New content uses `volume` to identify its era. The shared catalogue comprises:

- `sources`: stable keys mapped to title, publisher/author and URL.
- `records`: stable IDs, type, title, date label, region, optional house ID, volume, source-tagged paragraphs, optional related IDs, optional investigation links and quiz.
- `edges`: documented parent–child relations with source keys.
- `ties`: other labelled relationships with a source key.

Use `[[record-id]]` or `[[record-id|display text]]` in a paragraph. Links are resolved automatically. Add new records and sources rather than duplicating biographies. Paragraph citations may include several sources covering different parts of a passage. Volume II stores its question prompts in the quiz records; Volume I uses the existing prompt mapping for compatibility.

## Validation

Run with Node.js 18+:

```sh
node tests/phase1.test.cjs
node tests/phase2.test.cjs
```

Tests cover record/source integrity, internal references, navigation, correct and incorrect quiz answers, progress migration, investigation return paths, volume transitions and three comparative genealogies. They use a simulated DOM and do not constitute a real-browser visual test, accessibility audit, or independent verification of every historical assertion or external URL.

## Five-phase roadmap

1. Early kingdoms, 914–1066 — implemented.
2. Medieval dynasties and Tudors, 1066–1603 — implemented.
3. Stuarts, Civil Wars, Commonwealth and Protectorate, Restoration and revolution, 1603–1714 — planned.
4. Hanover, Victoria and modern monarchy, 1714–present — planned.
5. Cross-era integration, constitutional system, genealogy, conflict, unusual facts, research audit and final polish — planned.

## Editorial policy

Use reliable sources, original prose and a clear distinction between documented facts, contested claims and anecdotes. Avoid invented dialogue, motives and details. Do not confuse the English, Scottish, British and United Kingdom crowns. The game begins before a unified British state existed. External source URLs may change over time.
