# Britishania — a crown in the making

An interactive, source-linked history game tracing the monarchy from the early kingdoms to the present. **Volumes I–III (914–1714)** are available. Later phases remain planned.

## Play

Clone or download the repository and open `index.html` in a modern browser. No build step, framework, API, account or server dependency is required. A local static server also works:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. To host via GitHub Pages, publish the root of the main branch; hosting has not been configured as part of this release.

Start at 914, continue across all three volumes, or select any volume independently from the Story page. Progress from earlier releases remains compatible in the same browser/origin.

## What's included

| Content | Volume I | Volume II additions | Volume III additions | Total |
| --- | ---: | ---: | ---: | ---: |
| Historical records (including story chapters) | 82 | 177 | 167 | 426 |
| Story chapters with knowledge quests | 14 | 22 | 31 | 67 |
| Sources | 39 | 56 | 54 | 149 |
| Parent–child links | 27 | 81 | 28 | 136 |
| Other family connections | 11 | 24 | 11 | 46 |

- Wikipedia-style links, backlinks and reverse source references.
- Searchable historical archive, timeline, volume filters, and regional explorer.
- Multiple investigation paths within Volumes II and III, with a return link to the originating chapter. Choices affect the evidence explored, not historical outcomes.
- Clickable family trees and a two-person ancestry comparison that computes shared ancestors using recorded parent–child relations. It does not infer undocumented links or adjudicate legal succession.
- Dedicated Interregnum arc (1649–1660), with eight shared story chapters and its own completion display.
- Trial of Charles I evidence dossier, with four selectable perspectives grounded in the historical record.
- Power & law comparison, with seven government arrangements and two selectable comparison columns.
- Local browser progress; no remote storage or tracking. Progress may not persist if local storage is blocked.
- Original decorative SVG and CSS; no third-party pictures or external fonts.

Phase 2 covers English kings and claimants from the Norman Conquest to Elizabeth I, Scottish monarchs through James VI, Welsh resistance and legal incorporation, the changing Irish lordship and kingdom, Parliament, the Hundred Years' War, the Wars of the Roses, Tudor religious reforms, popular revolts and succession.

Phase 3 covers the Stuarts from the 1603 Union of the Crowns to the Hanoverian accession in 1714. It distinguishes England's 1649–1660 Interregnum from the modern Commonwealth of Nations, and the 1603 personal union from the 1707 political union. Scotland and Ireland are covered in their own political and military contexts.

This is a selective educational narrative, not an exhaustive encyclopaedia of every ruler, conflict, or relative. The regional explorer is schematic, not a reconstruction of exact historical borders. Family trees include only selected relationships; the comparison uses recorded ancestry and can report no connection even where historical relatives exist. Some citations link to institutional biography indexes instead of a dedicated page for each fact; a comprehensive editorial and link audit remains planned for Phase 5.

## Files and data model

- `index.html`: responsive interface and original styling.
- `history.js`: original Volume I catalogue.
- `phase2.js`: Volume II catalogue and additive updates to stable early records, including William I and the Norman house.
- `phase3.js`: Volume III catalogue, Interregnum arc tags, and additive links to earlier records.
- `game.js`: shared navigation, quizzes, search, timeline, genealogy, investigations, constitutional comparisons, trial dossier and source library.

Scripts load in that order. New content uses `volume` to identify its era. The shared catalogue comprises:

- `sources`: stable keys mapped to title, publisher/author and URL.
- `records`: stable IDs, type, title, date label, region, optional house ID, volume, source-tagged paragraphs, optional related IDs, optional investigation links, optional arc tag and quiz.
- `edges`: documented parent–child relations with source keys.
- `ties`: other labelled relationships with a source key.

Use `[[record-id]]` or `[[record-id|display text]]` in a paragraph. Links are resolved automatically. Add new records and sources rather than duplicating biographies. Paragraph citations may include several sources covering different parts of a passage. Volumes II and III store their question prompts in the quiz records; Volume I uses the existing prompt mapping for compatibility.

## Validation

Run with Node.js 18+:

```sh
node tests/phase1.test.cjs
node tests/phase2.test.cjs
node tests/phase3.test.cjs
```

Tests cover record/source integrity, internal references, navigation, correct and incorrect quiz answers, progress migration, investigation return paths, volume transitions and comparative genealogies, the dedicated arc and its shared progress, trial dossier navigation, and constitutional comparison controls. They use a simulated DOM and do not constitute a real-browser visual test, accessibility audit, or independent verification of every historical assertion or external URL.

## Five-phase roadmap

1. Early kingdoms, 914–1066 — implemented.
2. Medieval dynasties and Tudors, 1066–1603 — implemented.
3. Stuarts, Civil Wars, Commonwealth and Protectorate, Restoration and revolution, 1603–1714 — implemented.
4. Hanover, Victoria and modern monarchy, 1714–present — planned.
5. Cross-era integration, constitutional system, genealogy, conflict, unusual facts, research audit and final polish — planned.

## Editorial policy

Use reliable sources, original prose and a clear distinction between documented facts, contested claims and anecdotes. Avoid invented dialogue, motives and details. Do not confuse the English, Scottish, British and United Kingdom crowns. The game begins before a unified British state existed. External source URLs may change over time.

## Remaining verification

Phase 3 sources were researched using institutional histories, parliamentary records and museum resources. Not every external URL or genealogical assertion was independently re-audited, and some statute and archive pages could not be retrieved in full. The game's tests validate the structure and internal references, not historical truth. The interface has not undergone real-browser visual or accessibility testing. No borrowed images or live hosting were added in Phase 3.
