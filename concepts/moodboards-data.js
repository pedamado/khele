/**
 * Khēlē (khele) — Baked SoTA Moodboard Data Bridge (C01–C06)
 *
 * Status: Awaiting curated Concept Pinboard JSON export from
 * `references/visual-sota/concept-board.html` (khele-concept-board-state.json).
 *
 * Once Pedro completes SoTA selection, per-concept scaling, marker doodles,
 * card notes, and pinned string relations for C01–C06 and provides the JSON,
 * populate `boards[conceptId]` and `items` below. `concept-page.js` will
 * automatically replace each page's architectural placeholder with the
 * interactive rendered moodboard composition.
 */

window.KHELE_CONCEPT_MOODBOARDS = {
  schema_version: '2.0',
  updated_at: null,
  status: 'pending_curation_json',
  items: {},
  boards: {
    C01: { status: 'placeholder', positions: {}, scales: {}, ratings: {}, doodles: {}, strings: [], notes: {} },
    C02: { status: 'placeholder', positions: {}, scales: {}, ratings: {}, doodles: {}, strings: [], notes: {} },
    C03: { status: 'placeholder', positions: {}, scales: {}, ratings: {}, doodles: {}, strings: [], notes: {} },
    C04: { status: 'placeholder', positions: {}, scales: {}, ratings: {}, doodles: {}, strings: [], notes: {} },
    C05: { status: 'placeholder', positions: {}, scales: {}, ratings: {}, doodles: {}, strings: [], notes: {} },
    C06: { status: 'placeholder', positions: {}, scales: {}, ratings: {}, doodles: {}, strings: [], notes: {} }
  }
};
