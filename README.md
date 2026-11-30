# Britishania — a crown in the making

An interactive, source-linked history game tracing the monarchy from the early kingdoms to the present. **Release 6.0.0: Volumes I–V (914–present)** are available. Volume V is the thematic synthesis of the four chronological volumes. The development roadmap is implemented; outstanding external fact-checking and browser verification are recorded below.

## Play

Clone or download the repository and open `index.html` in a modern browser. No build step, framework, API or account is required. A local static server is recommended for consistent IndexedDB origin behaviour:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. To host via GitHub Pages, publish the root of the main branch; hosting has not been configured as part of this release.

Start at 914, continue across all five volumes, or select any volume independently from the Story page. Progress from earlier releases migrates automatically when opened in the same browser profile and origin (scheme, host and port). A first-visit field guide opens after the journal is loaded; use **How to play** in the header or **Replay guide** in the footer to revisit it.

## What's included

| Content | Phase 1 | Phase 2 additions | Phase 3 additions | Phase 4 additions | Phase 5 additions | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Historical records (including story chapters) | 82 | 177 | 167 | 221 | 17 | 664 |
| Story chapters with knowledge quests | 14 | 22 | 31 | 43 | 11 | 121 |
| Source entries | 39 | 56 | 54 | 85 | 15 | 249 |
| Parent–child links | 27 | 81 | 28 | 45 | 7 | 188 |
| Other family connections | 11 | 24 | 11 | 16 | 2 | 64 |

- Wikipedia-style links, backlinks and reverse source references.
- Searchable historical archive, timeline, volume filters, and regional explorer.
- Multiple investigation paths within Volumes II–V, with a return link to the originating chapter. Choices affect the evidence explored, not historical outcomes.
- Clickable family trees and a two-person ancestry comparison that computes shared ancestors using recorded parent–child relations. It does not infer undocumented links or adjudicate legal succession.
- Dedicated Interregnum arc (1649–1660), with eight shared story chapters and its own completion display.
- Trial of Charles I evidence dossier, with four selectable perspectives grounded in the historical record.
- Power & law comparison, with fifteen government arrangements and two selectable comparison columns.
- Crown Today: four explicitly hypothetical constitutional practice scenarios with explanatory feedback and sources.
- Succession laboratory: four historical/legal cases, including 1837 and 1936, with explanatory feedback and genealogy links. These optional exercises do not duplicate story progress.
- Six cross-era thematic trails with shared chapter progress, and eleven final synthesis quests.
- Five curated regnal sequences, including separate Scottish and English crowns and nonroyal governments.
- A filterable fifteen-case removal and abdication index, a people-and-society hub, and an evidence-versus-legend browser.
- Recorded parent–child paths from Charles III to William I and Alfred the Great, including the West Saxon link through Edward the Exile, Saint Margaret and Matilda of Scotland.
- Searchable, paginated source library with transparent research status for every source entry.
- IndexedDB journal with automatic legacy migration, queued writes, recovery snapshot and saved/unsaved status; no remote storage or tracking.
- Six-step first-visit field guide, with a practice question, skip/back/next controls and replay. The practice question does not alter the game's 121 quests.
- Original matte paper, leather, brass, cloth and damask CSS decorations; context-specific royal court, manuscript, campaign and archive settings. No third-party pictures or external fonts.
- Grouped archive menus retain all earlier routes, search and deep links.

Phase 2 covers English kings and claimants from the Norman Conquest to Elizabeth I, Scottish monarchs through James VI, Welsh resistance and legal incorporation, the changing Irish lordship and kingdom, Parliament, the Hundred Years' War, the Wars of the Roses, Tudor religious reforms, popular revolts and succession.

Phase 3 covers the Stuarts from the 1603 Union of the Crowns to the Hanoverian accession in 1714. It distinguishes England's 1649–1660 Interregnum from the modern Commonwealth of Nations, and the 1603 personal union from the 1707 political union. Scotland and Ireland are covered in their own political and military contexts.

Phase 4 covers every reigning British monarch from George I through Charles III, with chapters on the Jacobite risings, cabinet government, American and French revolutions, empire and resistance, political representation, Irish independence, the world wars, abdication, decolonisation, devolution, Brexit and the modern constitution. The succession laboratory uses selected historical cases rather than a comprehensive legal succession calculator. Current institutions are described as of November 2026; external sources can change.

Phase 5 connects the earlier chronological volumes and adds the 1927 titles legislation, Isabella of France, Constance Markievicz, Nancy Astor and two early genealogical bridge profiles. It distinguishes regnal dates from lifetimes, claimants from settled monarchs, and changes of ruler from constitutional abolition. The genealogy additions retain their historical era labels (Volumes I and II); Phase 5's table counts additions by development phase.

Phase 6 changes presentation and persistence, not the historical catalogue. The royal-court setting is decorative and selected for court-related chapters, certain royal profiles, houses and succession pages; it is not a claim about the physical location of each narrated event. The campaign theme applies to battle records and selected political turning-point indexes.

## Your local journal

- Primary storage: IndexedDB database `britishania`, version 1, object store `progress`, key `main`. Records contain solved chapter IDs, last visited chapter and a save timestamp.
- Existing `britishania-progress-v1` localStorage saves are validated and merged on startup without dropping valid completed chapters. A recovery snapshot under the same key is retained and updated when possible so an interrupted asynchronous write or denied IndexedDB does not unnecessarily lose progress. IndexedDB remains the primary store; completions are merged during each database transaction to avoid overwriting another tab's solved quests.
- The journal status shows opening, saving, IndexedDB saved, local recovery mode or unavailable storage. If neither storage mechanism works, progress remains in memory only for the current page session.
- The tutorial's independent `britishania-tutorial-v1` localStorage flag is set when it opens for the first time, including when the player skips it. Replay does not reset progress. If localStorage is denied, the guide can reappear on later page loads.
- Clearing site data, changing the origin or browser profile, or browser storage eviction can remove or isolate the journal. No cloud sync, export or account recovery is provided. The same stable HTTP origin is recommended; file:// storage behaviour varies across browsers.

This is a selective educational narrative, not an exhaustive encyclopaedia of every ruler, conflict, or relative. The regional explorer is schematic, not a reconstruction of exact historical borders. Family trees include only selected relationships; the comparison uses recorded ancestry and can report no connection even where historical relatives exist. Some citations link to institutional biography indexes instead of a dedicated page for each fact; Phase 5 performed structural checks over every source record and a targeted independent external review. A comprehensive claim-by-claim and live-link audit is still outstanding.

## Files and data model

- `index.html`: base responsive interface, journal and tutorial dialog.
- `vintage.css`: matte period-inspired visual overhaul and decorative contextual textures.
- `history.js`: original Volume I catalogue.
- `phase2.js`: Volume II catalogue and additive updates to stable early records, including William I and the Norman house.
- `phase3.js`: Volume III catalogue, Interregnum arc tags, and additive links to earlier records.
- `phase4.js`: Volume IV catalogue and cross-volume updates to earlier stable records.
- `phase5.js`: final synthesis, cross-era trails, selected regnal and removal sequences, source review metadata, corrections and genealogy additions.
- `phase6.js`: independent IndexedDB store, migration, save recovery and tutorial controller. Application release 6.0.0; historical catalogue remains version 5.0.0.
- `game.js`: shared navigation, quizzes, search, timeline, genealogy, investigations, constitutional comparisons, trial dossier, modern constitutional scenarios, succession laboratory and source library.

Historical catalogue scripts load in chronological order, followed by phase6.js and game.js. New content uses `volume` to identify its era. The shared catalogue comprises:

- `sources`: stable keys mapped to title, publisher/author and URL.
- `records`: stable IDs, type, title, date label, region, optional house ID, volume, source-tagged paragraphs, optional related IDs, optional investigation links, optional arc tag and quiz.
- `edges`: documented parent–child relations with source keys.
- `ties`: other labelled relationships with a source key.

Use `[[record-id]]` or `[[record-id|display text]]` in a paragraph. Links are resolved automatically. Add new records and sources rather than duplicating biographies. Paragraph citations may include several sources covering different parts of a passage. Volumes II–V store their question prompts in the quiz records; Volume I uses the existing prompt mapping for compatibility.

## Validation

Run with Node.js 18+:

```sh
node tests/phase1.test.cjs
node tests/phase2.test.cjs
node tests/phase3.test.cjs
node tests/phase4.test.cjs
node tests/phase5.test.cjs
node tests/phase6.test.cjs
node tests/source-audit.cjs
```

Tests cover record/source integrity, internal references, navigation, correct and incorrect quiz answers, progress migration, investigation return paths, volume transitions and comparative genealogies, the dedicated arc and its shared progress, trial dossier navigation, and constitutional comparison controls, modern scenario feedback, historical succession case feedback, and multigenerational ancestry to James VI and I. They use a simulated DOM and do not constitute a real-browser visual test, accessibility audit, or independent verification of every historical assertion or external URL.

## Development roadmap

1. Early kingdoms, 914–1066 — implemented.
2. Medieval dynasties and Tudors, 1066–1603 — implemented.
3. Stuarts, Civil Wars, Commonwealth and Protectorate, Restoration and revolution, 1603–1714 — implemented.
4. Hanover, Victoria and modern monarchy, 1714–present — implemented.
5. Cross-era integration, constitutional system, genealogy, conflict, unusual facts, targeted research audit and final polish — implemented; external verification exceptions documented below.
6. Vintage redesign, contextual court styling, IndexedDB progress and replayable introductory guide — implemented.

## Editorial policy

Use reliable sources, original prose and a clear distinction between documented facts, contested claims and anecdotes. Avoid invented dialogue, motives and details. Do not confuse the English, Scottish, British and United Kingdom crowns. The game begins before a unified British state existed. External source URLs may change over time.

## Release verification and remaining limitations

All five historical simulated-DOM suites passed against the Phase 6 development branch using the original synchronous legacy-save path. The new Phase 6 suite separately exercises the actual engine integration and a deterministic IndexedDB protocol double, including migration, ordered writes, concurrent-tab completion merging, fallback, abort handling, timeout, reload with localStorage denied, first-visit tutorial, practice, replay and context styling. The release suite exercised 1,416 navigation entries, 601 inline record links, 242 correct/incorrect story answers and all 121 chapter completions, plus the historical case/scenario controls and source filtering. These tests check internal structure and behaviour, not the historical truth of every claim.

- 249 source entries, 248 distinct URL destinations (two stable source IDs intentionally refer to the same Irish Parliament chronology).
- 39 source entries had relevant page content retrieved or their destination revised during Phase 5, including three revised destinations. The other 210 entries are marked **external recheck pending**; successful retrieval is not the same as comprehensive independent factual verification.
- All 249 entries have review metadata in the research library. Earlier source IDs, record IDs and existing save compatibility are preserved. No historical catalogue files were changed in Phase 6.
- Full live URL health checks, a complete independent historical and genealogical fact-check, real-browser visual testing, keyboard/accessibility assessment, and deployment have not been completed in this environment. Focus styling, responsive ledger rules and reduced-motion support were improved, but no WCAG conformance is claimed.

### Optional follow-up checks

```sh
node tests/source-audit.cjs --network
```

This optional live checker reports reachability, redirects, blocked endpoints and missing pages; it does not judge relevance or factual accuracy. Run it from a network-enabled environment. Without the flag, it reports local metadata and duplicate destinations.

For real-browser smoke tests, install Playwright separately in a local test environment (not required to play the game):

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/browser-smoke.cjs
```

The updated optional browser suite starts a temporary HTTP server and tests mobile and desktop routes, layout overflow, real IndexedDB migration and reload (including removing the recovery snapshot), the tutorial, a real quiz, source browsing and keyboard focus. It was not executed here because the staging repository could not be downloaded into the browser-test environment. Inspect visual layout and accessibility separately. The application remains static and dependency-free, with no external images, analytics, or hosting configured.
