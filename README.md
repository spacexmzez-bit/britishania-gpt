# Britishania — a crown in the making

An interactive, source-linked history game tracing the monarchy from the early kingdoms to the present. This repository currently contains **Phase 1 only: 914–1066**.

## Play

Open `index.html` in a modern browser after downloading or cloning the repository. There is no build step, framework, API, account or server dependency. A local static server also works:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. To host with GitHub Pages, publish the root of the main branch. Hosting has not been configured as part of this phase.

## What's included

- 14 story chapters and knowledge quests, including regional interludes for Alba/Scotland, Wales and Ireland.
- 82 records, including ruling houses, monarchs, selected non-royal figures, battles, constitutional origins and historical curiosities.
- 39 institutional and academic sources, with numbered paragraph references and reverse links from sources to the passages and family connections they support.
- 27 documented parent–child links and 11 additional family connections.
- Wikipedia-style links, backlinks, searchable archive, filterable timeline, schematic regional explorer and navigable family tree.
- Local browser progress; no remote storage or tracking. If local storage is unavailable progress may be lost on reload.
- Original decorative SVG and CSS; no borrowed images or external fonts.

This is a selective educational account, not an exhaustive encyclopaedia of every Welsh, Irish or early Scottish ruler. The regional explorer is schematic, not a reconstruction of exact historical borders. Some relationships are not yet connected. The quizzes test comprehension rather than altering historical outcomes.

## History model

`history.js` defines the shared catalogue:

- `sources`: stable keys mapped to title, publisher/author, URL.
- `records`: stable IDs, type, title, date label, region, optional house ID, source-tagged paragraphs, optional related IDs and quiz.
- `edges`: documented parent–child relations with source keys.
- `ties`: other labelled relationships with a source key.

Use `[[record-id]]` or `[[record-id|display text]]` in a paragraph. Links are resolved automatically. Add new records and sources rather than duplicating whole biographies. Citations are grouped where several sources support different parts of the same passage.

`game.js` provides hash navigation, progress, search, timeline, family tree and source rendering. `index.html` contains layout and styles. Question prompts currently live in `game.js` keyed to chapter IDs; move them into the records when expanding.

## Validation

The test suite can be run with Node.js 18+:

```sh
node tests/phase1.test.cjs
```

It covers data integrity, route rendering with a simulated DOM, quiz feedback and progress. This is not a real-browser or visual-regression suite.

## Five-phase roadmap

1. Early kingdoms, 914–1066 — implemented.
2. Medieval dynasties and Tudors, 1066–1603 — planned.
3. Stuarts, Civil Wars, Commonwealth and Protectorate, Restoration and revolution, 1603–1714 — planned.
4. Hanover, Victoria and modern monarchy, 1714–present — planned.
5. Cross-era integration, constitutional system, genealogy, conflict, unusual facts, research audit and final polish — planned.

## Editorial policy

Reference reliable sources, write original prose and distinguish firm evidence from contested claims, anecdotes and legends. Avoid invented dialogue, motives and details. Do not confuse the English, Scottish, British and United Kingdom crowns. The game begins before a unified British state existed. External source URLs may change over time.
