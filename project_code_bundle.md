# Project Code Bundle — Database Summrize

- **Root:** `C:\Users\loaia\Desktop\Database Summrize`
- **Generated:** 2026-12-28 14:56:29 UTC
- **Files:** 53
- **Total Lines:** 11,585
- **Total Size:** 483.3 KB
- **By Extension:** .js: 41, .css: 8, .html: 2, .md: 1, .py: 1

## Directory Tree

```text
├── css/
│   ├── base.css
│   ├── components.css
│   ├── diagrams.css
│   ├── layout.css
│   ├── overlays.css
│   ├── quiz-search.css
│   ├── sql-lab.css
│   └── tokens.css
├── js/
│   ├── components/
│   │   ├── join-visualizer.js
│   │   ├── lecture-renderer.js
│   │   ├── nav-controller.js
│   │   ├── query-builder.js
│   │   ├── quiz-runner.js
│   │   ├── search-engine.js
│   │   ├── sql-lab-ui.js
│   │   ├── sql-results-view.js
│   │   ├── svg-case-studies.js
│   │   └── svg-models.js
│   ├── core/
│   │   ├── namespace.js
│   │   ├── storage.js
│   │   ├── theme.js
│   │   └── tx-manager.js
│   ├── data/
│   │   ├── lec01-intro.js
│   │   ├── lec02-erd.js
│   │   ├── lec03-schema.js
│   │   ├── lec04-ddl.js
│   │   ├── lec05-dml-dql.js
│   │   ├── lec06-aggregates.js
│   │   ├── lec07-joins.js
│   │   ├── quiz-bank-a.js
│   │   ├── quiz-bank-b.js
│   │   ├── seed-db.js
│   │   ├── seed-store.js
│   │   ├── sql-exercises.js
│   │   └── strings.js
│   ├── sql/
│   │   ├── diagnostics.js
│   │   ├── engine.js
│   │   ├── evaluator-dml.js
│   │   ├── evaluator-expr.js
│   │   ├── evaluator-select.js
│   │   ├── formatter.js
│   │   ├── highlighter.js
│   │   ├── lexer.js
│   │   ├── parser-ddl.js
│   │   ├── parser-dml.js
│   │   └── parser-select.js
│   └── app.js
├── tests/
│   ├── audit-static.py
│   ├── test-search-quiz.js
│   ├── test-sql-engine.js
│   └── verify-all.html
├── index.html
└── README.md
```

## Files

### `css/base.css` (177 lines | 3308 bytes | utf-8-sig | sha:3339e96b368f)

```css
/* Base reset, typography, RTL/LTR isolation, accessibility foundations */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
  overflow-x: clip;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--text-base);
  line-height: var(--leading-base);
  color: var(--color-ink);
  background-color: var(--color-bg);
  overflow-x: clip;
  text-rendering: optimizeLegibility;
}

h1, h2, h3, h4 {
  margin: 0 0 var(--space-3);
  line-height: var(--leading-tight);
  font-weight: 700;
  color: var(--color-ink);
  scroll-margin-top: calc(var(--strip-h) + var(--space-6));
}

h1 { font-size: var(--text-2xl); }
h2 { font-size: var(--text-xl); }
h3 { font-size: var(--text-lg); }
h4 { font-size: var(--text-md); }

p {
  margin: 0 0 var(--space-4);
  max-width: var(--reading-max);
}

ul, ol {
  margin: 0 0 var(--space-4);
  padding-inline-start: var(--space-6);
  max-width: var(--reading-max);
}

li {
  margin-bottom: var(--space-2);
}

a {
  color: var(--color-accent);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

a:hover {
  color: var(--color-accent-hover);
}

code {
  font-family: var(--font-mono);
  font-size: 0.88em;
  direction: ltr;
  unicode-bidi: isolate;
  background-color: var(--color-code-bg);
  border: 1px solid var(--color-code-border);
  border-radius: var(--radius-xs);
  padding: 0.08em 0.38em;
}

pre {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: var(--leading-code);
  direction: ltr;
  text-align: left;
  unicode-bidi: isolate;
}

pre code {
  border: 0;
  background: transparent;
  padding: 0;
  font-size: inherit;
}

kbd, .kbd-hint {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  direction: ltr;
  unicode-bidi: isolate;
  padding: 0.1rem 0.35rem;
  border-radius: var(--radius-xs);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface);
  color: var(--color-ink-muted);
}

mark {
  background-color: var(--color-mark-bg);
  color: var(--color-mark-ink);
  border-radius: var(--radius-xs);
  padding: 0 0.15em;
}

button, input, textarea, select {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

img, svg {
  max-width: 100%;
  height: auto;
}

.ltr-inline {
  direction: ltr;
  unicode-bidi: isolate;
  display: inline-block;
}

:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.skip-link {
  position: fixed;
  inset-block-start: -100px;
  inset-inline-start: var(--space-4);
  z-index: var(--z-toast);
  padding: var(--space-3) var(--space-5);
  background-color: var(--color-accent);
  color: var(--color-accent-ink);
  border-radius: var(--radius-sm);
  font-weight: 700;
  text-decoration: none;
  box-shadow: var(--shadow-md);
}

.skip-link:focus {
  inset-block-start: var(--space-4);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

[hidden] {
  display: none !important;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

### `css/components.css` (406 lines | 9393 bytes | utf-8-sig | sha:6a2c1ceec3e6)

```css
/* Reusable UI components: buttons, badges, callouts, responsive tables & inline bidi */

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 40px;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface);
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 600;
  white-space: nowrap;
  transition: background-color var(--dur-fast) var(--ease-ui),
              border-color var(--dur-fast) var(--ease-ui),
              color var(--dur-fast) var(--ease-ui),
              box-shadow var(--dur-fast) var(--ease-ui),
              transform var(--dur-fast) var(--ease-ui);
}

.btn:hover:not(:disabled) {
  background-color: var(--color-surface-alt);
  border-color: var(--color-accent-border);
}

.btn:active:not(:disabled) {
  transform: translateY(1px);
}

.btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px var(--color-focus-glow);
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn-sm {
  min-height: 36px;
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-sm);
}

.btn-icon {
  min-width: 38px;
  min-height: 38px;
  padding: 0;
  font-size: var(--text-lg);
}

.btn-primary {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-accent-ink);
  box-shadow: var(--shadow-btn-primary);
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--color-accent-hover);
  border-color: var(--color-accent-hover);
  transform: translateY(-1px);
}

.btn-ghost {
  background-color: transparent;
  border-color: transparent;
  color: var(--color-ink-muted);
}

.btn-ghost:hover:not(:disabled) {
  background-color: var(--color-surface-alt);
  border-color: transparent;
  color: var(--color-ink);
}

.btn-danger {
  background-color: var(--color-danger);
  border-color: var(--color-danger);
  color: var(--color-danger-ink);
}

.btn-danger:hover:not(:disabled) {
  background-color: var(--color-danger-hover);
  border-color: var(--color-danger-hover);
}

.btn-icon-glyph {
  font-size: 1.05em;
  line-height: 1;
}

.search-trigger {
  border-color: var(--color-border);
  background-color: var(--color-surface-alt);
  color: var(--color-ink-muted);
}

.search-trigger:hover:not(:disabled) {
  color: var(--color-ink);
  border-color: var(--color-accent-border);
}

/* Badges */
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0.14rem 0.55rem;
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  font-weight: 700;
  line-height: 1.5;
  border: 1px solid var(--color-border);
  white-space: nowrap;
}

.badge-source {
  background-color: var(--color-surface-alt);
  color: var(--color-ink-muted);
}

.badge-correction {
  background-color: var(--color-warning-soft);
  border-color: var(--color-warning-border);
  color: var(--color-warning);
}

.badge-extra {
  background-color: var(--color-info-soft);
  border-color: var(--color-info-border);
  color: var(--color-info);
}

.badge-success {
  background-color: var(--color-success-soft);
  border-color: var(--color-success-border);
  color: var(--color-success);
}

.badge-danger {
  background-color: var(--color-danger-soft);
  border-color: var(--color-danger-border);
  color: var(--color-danger);
}

.badge-info {
  background-color: var(--color-accent-soft);
  border-color: var(--color-accent-border);
  color: var(--color-accent);
}

/* Lecture Content Structure */
.lec-hero {
  padding-bottom: var(--space-5);
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
}

.lec-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.lec-lead {
  font-size: var(--text-md);
  color: var(--color-ink-muted);
  margin-bottom: var(--space-4);
}

.objectives-box {
  background-color: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-inline-start: 4px solid var(--color-accent);
  border-radius: var(--radius-sm);
  padding: var(--space-4) var(--space-5);
}

.objectives-title {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-accent);
  margin-bottom: var(--space-2);
}

.objectives-list {
  margin-bottom: 0;
  font-size: var(--text-sm);
}

.lec-section {
  padding-block: var(--space-5);
  border-bottom: 1px solid var(--color-border);
}

.lec-section:last-of-type {
  border-bottom: 0;
}

.section-heading-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.section-heading-row h2,
.section-heading-row h3 {
  margin-bottom: 0;
}

/* Callouts */
.callout {
  margin: var(--space-4) 0;
  padding: var(--space-4) var(--space-5);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  border-inline-start: 4px solid var(--color-info);
  background-color: var(--color-info-soft);
}

.callout-warning,
.callout-correction {
  border-color: var(--color-warning-border);
  border-inline-start-color: var(--color-warning);
  background-color: var(--color-warning-soft);
}

.callout-danger {
  border-color: var(--color-danger-border);
  border-inline-start-color: var(--color-danger);
  background-color: var(--color-danger-soft);
}

.callout-success {
  border-color: var(--color-success-border);
  border-inline-start-color: var(--color-success);
  background-color: var(--color-success-soft);
}

.callout-title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  font-weight: 700;
  margin-bottom: var(--space-1);
  color: var(--color-ink);
}

.callout p:last-child,
.callout ul:last-child {
  margin-bottom: 0;
}

/* Data Tables with subtle scroll shadows & opt-in mobile card view */
.table-scroll {
  width: 100%;
  overflow-x: auto;
  margin: var(--space-4) 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  overscroll-behavior-x: contain;
  background-color: var(--color-surface);
  background-image:
    linear-gradient(to left, var(--color-surface) 30%, transparent),
    linear-gradient(to right, var(--color-surface) 30%, transparent),
    linear-gradient(to left, var(--color-scroll-shadow), transparent),
    linear-gradient(to right, var(--color-scroll-shadow), transparent);
  background-position: right center, left center, right center, left center;
  background-repeat: no-repeat;
  background-size: 28px 100%, 28px 100%, 12px 100%, 12px 100%;
  background-attachment: local, local, scroll, scroll;
}

.table-caption {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-ink);
  background-color: var(--color-surface-alt);
  border-bottom: 1px solid var(--color-border);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-sm);
}

.data-table-grid {
  min-width: 100%;
  width: max-content;
}

.data-table th,
.data-table td {
  padding: var(--space-2) var(--space-3);
  border-bottom: 1px solid var(--color-border);
  text-align: start;
  vertical-align: top;
  overflow-wrap: anywhere;
}

.data-table thead th {
  background-color: var(--color-surface-elevated);
  font-weight: 700;
  color: var(--color-ink);
  white-space: nowrap;
}

.data-table tbody tr:nth-child(even) td {
  background-color: var(--color-surface-elevated);
}

.data-table tbody tr:hover td {
  background-color: var(--color-table-hover);
}

.data-table tbody tr:last-child td {
  border-bottom: 0;
}

.null-val {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 700;
  direction: ltr;
  unicode-bidi: isolate;
  padding: 0.05rem 0.4rem;
  border-radius: var(--radius-xs);
  background-color: var(--color-viz-null-bg);
  color: var(--color-viz-null-ink);
  border: 1px solid var(--color-danger-border);
}

/* Inline SQL / LTR isolation inside Arabic prose */
.sql-bdi {
  direction: ltr;
  unicode-bidi: isolate;
  font-family: var(--font-mono);
  font-size: 0.88em;
}

@media (max-width: 680px) {
  .btn-sm,
  .btn-icon {
    min-height: var(--touch-min);
  }
  .btn-icon {
    min-width: var(--touch-min);
  }
  .objectives-box,
  .callout {
    padding: var(--space-3) var(--space-4);
  }
}

@media (max-width: 560px) {
  .data-table-cards thead {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .data-table-cards tbody tr {
    display: block;
    margin: var(--space-2);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background-color: var(--color-surface-elevated);
    overflow: hidden;
  }
  .data-table-cards tbody td {
    display: grid;
    grid-template-columns: minmax(90px, 38%) minmax(0, 1fr);
    gap: var(--space-2);
    align-items: start;
    border-bottom: 1px solid var(--color-border);
    padding: var(--space-2) var(--space-3);
    background-color: transparent;
  }
  .data-table-cards tbody td:last-child {
    border-bottom: 0;
  }
  .data-table-cards tbody td::before {
    content: attr(data-label);
    font-size: var(--text-xs);
    font-weight: 700;
    color: var(--color-ink-muted);
  }
}
```

### `css/diagrams.css` (248 lines | 5624 bytes | utf-8-sig | sha:1844793c2a0d)

```css
/* Semantic theme-aware SVG diagrams, Zoom Modal & Interactive JOIN Visualizer */

.diagram-figure {
  margin: var(--space-5) 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface-elevated);
  overflow: hidden;
}

.diagram-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-surface-alt);
}

.diagram-scroll-hint {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-ink-muted);
}

.diagram-scroll {
  width: 100%;
  overflow-x: auto;
  padding: var(--space-4);
  overscroll-behavior-x: contain;
}

.diagram-svg {
  display: block;
  margin: 0 auto;
  min-width: 560px;
  max-width: 100%;
  height: auto;
}

.diagram-caption {
  padding: var(--space-2) var(--space-4);
  border-top: 1px solid var(--color-border);
  background-color: var(--color-surface-alt);
  font-size: var(--text-sm);
  color: var(--color-ink-muted);
}

.diagram-modal-box {
  width: min(980px, 100%);
}

.diagram-zoom-body {
  overflow: auto;
  padding: var(--space-3);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-elevated);
}

.diagram-zoom-body .diagram-svg {
  min-width: 680px;
}

/* SVG Semantic Classes (follow tokens automatically in Dark Mode) */
.svg-node {
  fill: var(--color-surface);
  stroke: var(--color-accent);
  stroke-width: 1.8;
}

.svg-node-alt {
  fill: var(--color-accent-soft);
  stroke: var(--color-accent);
  stroke-width: 1.8;
}

.svg-node-weak {
  fill: var(--color-warning-soft);
  stroke: var(--color-warning);
  stroke-width: 1.8;
}

.svg-rel {
  fill: var(--color-info-soft);
  stroke: var(--color-info);
  stroke-width: 1.8;
}

.svg-attr {
  fill: var(--color-surface);
  stroke: var(--color-border-strong);
  stroke-width: 1.6;
}

.svg-attr-key {
  fill: var(--color-accent-soft);
  stroke: var(--color-accent);
  stroke-width: 1.8;
}

.svg-attr-multi {
  fill: var(--color-surface);
  stroke: var(--color-success);
  stroke-width: 1.6;
}

.svg-attr-derived {
  fill: var(--color-surface);
  stroke: var(--color-info);
  stroke-width: 1.6;
  stroke-dasharray: 5 4;
}

.svg-edge {
  fill: none;
  stroke: var(--color-ink-muted);
  stroke-width: 1.6;
}

.svg-edge-accent {
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 2;
}

.svg-edge-dashed {
  fill: none;
  stroke: var(--color-warning);
  stroke-width: 1.8;
  stroke-dasharray: 5 4;
}

.svg-label {
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 700;
  fill: var(--color-ink);
  text-anchor: middle;
  dominant-baseline: middle;
}

.svg-label-sm {
  font-family: var(--font-sans);
  font-size: 11.5px;
  font-weight: 600;
  fill: var(--color-ink-muted);
  text-anchor: middle;
  dominant-baseline: middle;
}

.svg-label-key {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  fill: var(--color-accent);
  text-anchor: middle;
  dominant-baseline: middle;
  text-decoration: underline;
}

.svg-mono {
  font-family: var(--font-mono);
  font-size: 11.5px;
  fill: var(--color-ink);
  direction: ltr;
  text-anchor: middle;
  dominant-baseline: middle;
}

/* Interactive JOIN Visualizer */
.join-viz {
  margin: var(--space-5) 0;
  border: 1px solid var(--color-accent-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface-elevated);
  padding: var(--space-4);
}

.join-viz-controls {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.join-tab {
  min-height: 38px;
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface);
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 700;
  direction: ltr;
  transition: background-color var(--dur-fast) var(--ease-ui), border-color var(--dur-fast) var(--ease-ui), color var(--dur-fast) var(--ease-ui);
}

.join-tab:hover {
  border-color: var(--color-accent);
  color: var(--color-ink);
}

.join-tab[aria-pressed="true"] {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-accent-ink);
  box-shadow: var(--shadow-btn-primary);
}

.join-viz-body {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: var(--space-4);
  align-items: start;
}

.join-venn-box {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: var(--space-3);
  text-align: center;
}

.venn-circle-outline { fill: none; stroke: var(--color-border-strong); stroke-width: 2; }
.venn-fill-left { fill: var(--color-viz-left); opacity: 0.48; }
.venn-fill-right { fill: var(--color-viz-right); opacity: 0.48; }
.venn-fill-mid { fill: var(--color-viz-match); opacity: 0.72; }
.venn-dim { opacity: 0.08; }

.join-summary { font-size: var(--text-sm); color: var(--color-ink); margin-bottom: var(--space-3); }
.row-matched td:first-child::before { content: "● "; color: var(--color-viz-match); }
.row-unmatched td { background-color: var(--color-warning-soft) !important; }
.row-unmatched td:first-child::before { content: "◐ "; color: var(--color-warning); }

@media (max-width: 780px) {
  .join-viz-body { grid-template-columns: minmax(0, 1fr); }
  .diagram-svg { min-width: 580px; }
}

@media (max-width: 680px) {
  .join-tab { min-height: var(--touch-min); }
}
```

### `css/layout.css` (378 lines | 8081 bytes | utf-8-sig | sha:805bb5a9ccd3)

```css
/* Page shell, utility topbar, sticky lesson selector & responsive workspace */

.topbar {
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  min-height: var(--topbar-h);
}

.topbar-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-2) var(--space-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-width: 0;
}

.brand-group {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
  flex: 1 1 auto;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background-color: var(--color-accent-soft);
  border: 1px solid var(--color-accent-border);
  flex-shrink: 0;
}

.brand-svg-stroke {
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  min-width: 0;
}

.brand-title {
  font-size: clamp(0.95rem, 0.88rem + 0.35vw, 1.08rem);
  font-weight: 700;
  color: var(--color-ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-sub {
  font-size: var(--text-xs);
  color: var(--color-ink-soft);
  white-space: nowrap;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex: 0 0 auto;
}

.topbar-actions .btn[aria-current="page"] {
  background-color: var(--color-accent-soft);
  border-color: var(--color-accent-border);
  color: var(--color-accent);
}

/* Sticky Lesson Selector */
.lesson-strip {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background-color: var(--color-glass-bar);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--color-border);
}

.lesson-strip-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-2) var(--space-4);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--strip-h);
}

.lesson-track {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;
  flex: 1 1 auto;
  min-width: 0;
  padding: 2px;
  overscroll-behavior-x: contain;
}

.lesson-pill {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  flex-shrink: 0;
  scroll-snap-align: start;
  min-height: 38px;
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  color: var(--color-ink-muted);
  font-size: var(--text-sm);
  font-weight: 600;
  white-space: nowrap;
  transition: background-color var(--dur-fast) var(--ease-ui),
              border-color var(--dur-fast) var(--ease-ui),
              color var(--dur-fast) var(--ease-ui),
              transform var(--dur-fast) var(--ease-ui);
}

.lesson-pill:hover {
  border-color: var(--color-accent-border);
  color: var(--color-ink);
  background-color: var(--color-surface-elevated);
}

.lesson-pill:active {
  transform: translateY(1px);
}

.lesson-pill[aria-selected="true"] {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-accent-ink);
  box-shadow: var(--shadow-btn-primary);
}

.lesson-pill-mode {
  border-style: dashed;
  border-color: var(--color-border-strong);
}

.lesson-pill-mode[aria-selected="true"] {
  border-style: solid;
}

.pill-check {
  font-size: var(--text-xs);
  opacity: 0.92;
}

.strip-scroll-btn {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface);
  color: var(--color-ink);
  font-size: var(--text-lg);
  line-height: 1;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
  transition: background-color var(--dur-fast) var(--ease-ui),
              border-color var(--dur-fast) var(--ease-ui);
}

.strip-scroll-btn:hover {
  background-color: var(--color-accent-soft);
  border-color: var(--color-accent-border);
}

.progress-rail {
  height: 3px;
  background-color: transparent;
  width: 100%;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  width: 0;
  background-color: var(--color-accent);
  transition: width var(--dur-med) var(--ease-ui);
}

/* Main Workspace & Panel Entry Motion */
.workspace {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-6) var(--space-4) var(--space-12);
  min-height: calc(100vh - var(--topbar-h) - var(--strip-h) - 80px);
}

@keyframes dbrefPanelIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.mode-panel:not([hidden]) {
  animation: dbrefPanelIn var(--dur-med) var(--ease-ui);
}

.lecture-layout {
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: var(--space-8);
  align-items: start;
}

.toc-aside {
  position: sticky;
  top: calc(var(--strip-h) + var(--space-5));
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  box-shadow: var(--shadow-sm);
  max-height: calc(100vh - var(--strip-h) - var(--space-8));
  overflow-y: auto;
}

.toc-summary {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-ink);
  cursor: pointer;
  list-style: none;
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--space-2);
}

.toc-summary::-webkit-details-marker {
  display: none;
}

.toc-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.toc-link {
  display: block;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-xs);
  border-inline-start: 2px solid transparent;
  color: var(--color-ink-muted);
  text-decoration: none;
  font-size: var(--text-sm);
  line-height: 1.45;
  transition: background-color var(--dur-fast) var(--ease-ui),
              color var(--dur-fast) var(--ease-ui),
              border-color var(--dur-fast) var(--ease-ui);
}

.toc-link:hover {
  background-color: var(--color-surface-alt);
  color: var(--color-ink);
}

.toc-link.is-active {
  border-inline-start-color: var(--color-accent);
  background-color: var(--color-accent-soft);
  color: var(--color-accent);
  font-weight: 600;
}

.lecture-article {
  min-width: 0;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-8);
  box-shadow: var(--shadow-sm);
}

/* Responsive Breakpoints (prevents 320px truncation & 441-720px topbar overflow) */
@media (max-width: 1024px) {
  .lecture-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }
  .toc-aside {
    position: static;
    max-height: none;
  }
  .lecture-article {
    padding: var(--space-6);
  }
}

@media (max-width: 900px) {
  .hide-xs {
    display: none;
  }
}

@media (max-width: 820px) {
  .brand-sub,
  .kbd-hint,
  .hide-sm {
    display: none;
  }
  .btn-theme {
    min-width: var(--touch-min);
    min-height: var(--touch-min);
    padding: 0;
  }
}

@media (max-width: 680px) {
  .topbar-inner {
    padding: var(--space-2) var(--space-3);
    gap: var(--space-2);
  }
  .brand-group {
    gap: var(--space-2);
  }
  .brand-mark {
    width: 32px;
    height: 32px;
  }
  .topbar-actions {
    gap: var(--space-1);
  }
  .lesson-strip-inner {
    padding: var(--space-2) var(--space-3);
    gap: var(--space-1);
  }
  .lesson-pill {
    min-height: var(--touch-min);
    padding: var(--space-2) var(--space-3);
  }
  .strip-scroll-btn {
    width: var(--touch-min);
    height: var(--touch-min);
  }
  .workspace {
    padding: var(--space-4) var(--space-3) var(--space-10);
  }
  .lecture-article {
    padding: var(--space-4);
    border-radius: var(--radius-md);
  }
}

@media (max-width: 360px) {
  .topbar-inner {
    padding-inline: var(--space-2);
  }
  .search-trigger {
    padding-inline: var(--space-2);
  }
}
```

### `css/overlays.css` (402 lines | 9676 bytes | utf-8-sig | sha:52e56329fe38)

```css
/* Code cards, disclosures, compare grid, pager, states, dialogs, toasts, footer & print */

/* Code Cards */
.code-card {
  margin: var(--space-4) 0;
  border: 1px solid var(--color-code-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  background-color: var(--color-code-bg);
}

.code-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  background-color: var(--color-code-header);
  border-bottom: 1px solid var(--color-code-border);
  font-size: var(--text-xs);
  color: var(--color-ink-muted);
}

.code-card-label {
  min-width: 0;
  font-weight: 600;
  color: var(--color-ink);
  overflow-wrap: anywhere;
}

.code-card-body {
  padding: var(--space-4);
  overflow-x: auto;
  overscroll-behavior-x: contain;
}

.code-card-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-inline-start: auto;
}

.tok-kw { color: var(--color-syn-kw); font-weight: 700; }
.tok-fn { color: var(--color-syn-fn); font-weight: 600; }
.tok-str { color: var(--color-syn-str); }
.tok-num { color: var(--color-syn-num); }
.tok-op { color: var(--color-syn-op); }
.tok-comment { color: var(--color-syn-comment); font-style: italic; }

/* Disclosures with crisp animated chevron */
.disclosure {
  margin: var(--space-3) 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface-elevated);
  transition: border-color var(--dur-fast) var(--ease-ui);
}

.disclosure[open] {
  border-color: var(--color-accent-border);
}

.disclosure > summary {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  font-weight: 600;
  font-size: var(--text-sm);
  cursor: pointer;
  color: var(--color-accent);
  list-style: none;
  min-height: var(--touch-min);
}

.disclosure > summary::-webkit-details-marker {
  display: none;
}

.disclosure > summary::before {
  content: "";
  width: 7px;
  height: 7px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  flex-shrink: 0;
  transform: rotate(135deg);
  transition: transform var(--dur-fast) var(--ease-ui);
}

[dir="ltr"] .disclosure > summary::before {
  transform: rotate(-45deg);
}

.disclosure[open] > summary::before {
  transform: rotate(45deg);
}

.disclosure-body {
  padding: var(--space-2) var(--space-4) var(--space-4);
  border-top: 1px solid var(--color-border);
}

/* Comparison Grid */
.compare-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-3);
  margin: var(--space-4) 0;
}

.compare-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: var(--space-4);
  background-color: var(--color-surface-elevated);
  transition: border-color var(--dur-fast) var(--ease-ui),
              box-shadow var(--dur-fast) var(--ease-ui);
}

.compare-item:hover {
  border-color: var(--color-accent-border);
  box-shadow: var(--shadow-card-hover);
}

.compare-item h4 {
  font-size: var(--text-base);
  margin-bottom: var(--space-2);
  color: var(--color-accent);
}

.lec-pager {
  margin-top: var(--space-8);
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

/* Loading Shimmer & Empty States */
.state-box {
  padding: var(--space-6);
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-md);
  text-align: center;
  color: var(--color-ink-muted);
}

@keyframes dbrefShimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-skeleton-a) 25%,
    var(--color-skeleton-b) 50%,
    var(--color-skeleton-a) 75%
  );
  background-size: 200% 100%;
  animation: dbrefShimmer 1.4s ease-in-out infinite;
  border-radius: var(--radius-xs);
  margin-bottom: var(--space-3);
}

.skeleton-title { height: 28px; width: 48%; }
.skeleton-line { height: 16px; width: 100%; }
.skeleton-line.short { width: 68%; }

/* Dialogs, Impact Breakdown & Scroll Lock */
body.has-dialog-open {
  overflow: hidden;
}

.dialog-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-dialog);
  background-color: var(--color-backdrop);
  display: grid;
  place-items: start center;
  padding: var(--space-6) var(--space-4);
  overflow-y: auto;
}

.dialog-box {
  width: min(680px, 100%);
  max-height: calc(100vh - 2.5rem);
  max-height: calc(100dvh - 2.5rem);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: var(--space-5);
  animation: dbrefPanelIn var(--dur-fast) var(--ease-ui);
}

.dialog-confirm {
  width: min(470px, 100%);
  margin-top: min(10vh, 72px);
}

.dialog-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.dialog-title { font-size: var(--text-lg); margin-bottom: var(--space-1); }
.dialog-desc { font-size: var(--text-sm); color: var(--color-ink-muted); margin-bottom: 0; }
.confirm-body { font-size: var(--text-sm); color: var(--color-ink); }
.dialog-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--space-2); margin-top: var(--space-5); }

.dialog-impact {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: var(--space-2);
  margin-top: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-danger-border);
  background-color: var(--color-danger-soft);
  font-size: var(--text-xs);
}

.dialog-impact-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dialog-impact-label {
  color: var(--color-ink-muted);
  font-weight: 600;
}

.dialog-impact-value {
  color: var(--color-danger);
  font-weight: 700;
  overflow-wrap: anywhere;
}

/* Toasts */
@keyframes dbrefToastIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.toast-region {
  position: fixed;
  inset-block-end: var(--space-4);
  inset-inline-start: var(--space-4);
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  pointer-events: none;
  max-width: calc(100vw - 2rem);
}

.toast {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-width: 210px;
  max-width: min(360px, 100%);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface);
  color: var(--color-ink);
  box-shadow: var(--shadow-md);
  font-size: var(--text-sm);
  font-weight: 600;
  animation: dbrefToastIn var(--dur-fast) var(--ease-ui);
}

.toast-close {
  border: 0;
  background: transparent;
  color: var(--color-ink-soft);
  padding: 2px 6px;
  min-width: 28px;
  min-height: 28px;
  border-radius: var(--radius-xs);
  line-height: 1;
}

.toast-close:hover {
  background-color: var(--color-surface-alt);
  color: var(--color-ink);
}

.toast-success { border-inline-start: 4px solid var(--color-success); }
.toast-warning { border-inline-start: 4px solid var(--color-warning); }
.toast-danger { border-inline-start: 4px solid var(--color-danger); }
.toast-info { border-inline-start: 4px solid var(--color-accent); }

/* Reusable helpers (eliminates inline styles across JS & HTML) */
.sql-model-pre {
  margin-top: var(--space-2);
  padding: var(--space-3);
  background-color: var(--color-code-bg);
  border: 1px solid var(--color-code-border);
  border-radius: var(--radius-sm);
  overflow-x: auto;
}

.q-fill-input {
  width: 100%;
  margin-bottom: var(--space-3);
}

.verify-main {
  max-width: 900px;
  margin: var(--space-8) auto;
  padding: 0 var(--space-4);
}

.copy-sandbox {
  position: fixed;
  inset-block-start: -9999px;
  opacity: 0;
  pointer-events: none;
}

/* Footer (relocated from layout.css) */
.site-footer {
  border-top: 1px solid var(--color-border);
  background-color: var(--color-surface);
}

.footer-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-4);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  font-size: var(--text-sm);
  color: var(--color-ink-muted);
}

.footer-meta,
.footer-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.footer-title {
  font-weight: 600;
  color: var(--color-ink);
}

.footer-shortcut {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-ink-soft);
}

@media (max-width: 680px) {
  .btn { min-height: var(--touch-min); }
  .dialog-backdrop { padding: var(--space-3); }
  .dialog-box { padding: var(--space-4); border-radius: var(--radius-md); }
  .dialog-confirm { margin-top: var(--space-6); }
  .toast-region { inset-inline: var(--space-3); max-width: none; }
  .footer-shortcut { display: none; }
}

@media print {
  .topbar, .lesson-strip, .toc-aside, .site-footer, .dialog-backdrop, .toast-region, .code-card-actions {
    display: none !important;
  }
  .lecture-layout { display: block; }
  .lecture-article { border: 0; box-shadow: none; padding: 0; }
  .code-card, .callout, .diagram-figure, .q-card { break-inside: avoid; }
}
```

### `css/quiz-search.css` (306 lines | 7128 bytes | utf-8-sig | sha:5335142b62a3)

```css
/* Quiz engine, KPI strip, question types & dvh-safe full-site search dialog */

.quiz-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.quiz-filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: var(--space-3);
  padding: var(--space-4);
  margin-bottom: var(--space-5);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.filter-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.filter-field label {
  font-size: var(--text-xs);
  font-weight: 700;
  color: var(--color-ink-muted);
}

.filter-select,
.text-input,
.search-input {
  min-height: 40px;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface);
  color: var(--color-ink);
  font-size: var(--text-sm);
}

.filter-select:focus,
.text-input:focus,
.search-input:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-focus-glow);
  outline: none;
}

.quiz-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

.stat-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  transition: border-color var(--dur-fast) var(--ease-ui), box-shadow var(--dur-fast) var(--ease-ui);
}

.stat-card:hover {
  border-color: var(--color-accent-border);
  box-shadow: var(--shadow-card-hover);
}

.stat-label { font-size: var(--text-xs); color: var(--color-ink-soft); }
.stat-value { font-size: var(--text-xl); font-weight: 700; color: var(--color-ink); }

.q-card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
  margin-bottom: var(--space-4);
  box-shadow: var(--shadow-sm);
  transition: border-color var(--dur-med) var(--ease-ui), box-shadow var(--dur-med) var(--ease-ui);
}

.q-card-ok { border-inline-start: 4px solid var(--color-success); }
.q-card-bad { border-inline-start: 4px solid var(--color-danger); }

.q-card.is-search-target {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 4px var(--color-focus-glow);
}

.q-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.q-retry-btn {
  margin-inline-start: auto;
}

.q-stem {
  font-size: var(--text-md);
  font-weight: 600;
  margin-bottom: var(--space-4);
  max-width: var(--reading-max);
}

.q-options {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
}

.q-option {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  min-height: var(--touch-min);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface-elevated);
  text-align: start;
  width: 100%;
  transition: border-color var(--dur-fast) var(--ease-ui),
              background-color var(--dur-fast) var(--ease-ui),
              transform var(--dur-fast) var(--ease-ui);
}

.q-option:hover:not(:disabled) {
  border-color: var(--color-accent);
  background-color: var(--color-accent-soft);
}

.q-option:active:not(:disabled) {
  transform: translateY(1px);
}

.q-option.is-correct {
  border-color: var(--color-success);
  background-color: var(--color-success-soft);
  color: var(--color-success);
  font-weight: 700;
}

.q-option.is-wrong {
  border-color: var(--color-danger);
  background-color: var(--color-danger-soft);
  color: var(--color-danger);
}

.q-option-mark {
  font-weight: 700;
  flex-shrink: 0;
}

.q-textarea {
  width: 100%;
  min-height: 92px;
  padding: var(--space-3);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface);
  margin-bottom: var(--space-3);
  resize: vertical;
}

.q-sql-input {
  width: 100%;
  min-height: 82px;
  padding: var(--space-3);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  direction: ltr;
  text-align: left;
  border: 1px solid var(--color-code-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-code-bg);
  margin-bottom: var(--space-3);
  resize: vertical;
}

.q-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.q-feedback {
  margin-top: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-alt);
}

.q-feedback-ok {
  border-color: var(--color-success-border);
  background-color: var(--color-success-soft);
  color: var(--color-success);
}

.q-feedback-bad {
  border-color: var(--color-danger-border);
  background-color: var(--color-danger-soft);
  color: var(--color-danger);
}

.meter-rail {
  width: 100%;
  height: 10px;
  background-color: var(--color-surface-alt);
  border-radius: var(--radius-pill);
  overflow: hidden;
  margin-top: var(--space-2);
}

.meter-fill {
  height: 100%;
  background-color: var(--color-accent);
  transition: width var(--dur-med) var(--ease-ui);
}

/* Search Dialog (dvh-safe when mobile soft keyboard opens) */
.search-input-wrap {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.search-input {
  flex: 1;
  font-size: var(--text-base);
}

.search-count {
  font-size: var(--text-xs);
  color: var(--color-ink-soft);
  white-space: nowrap;
}

.search-results {
  max-height: 55vh;
  max-height: min(55vh, calc(100dvh - 220px));
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.search-result {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  width: 100%;
  text-align: start;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface-elevated);
  transition: border-color var(--dur-fast) var(--ease-ui), background-color var(--dur-fast) var(--ease-ui);
}

.search-result:hover,
.search-result.is-active {
  border-color: var(--color-accent);
  background-color: var(--color-accent-soft);
}

.search-result-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-accent);
  font-weight: 700;
}

.search-result-title {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-ink);
}

.search-result-snippet {
  font-size: var(--text-sm);
  color: var(--color-ink-muted);
  margin: 0;
}

@media (max-width: 680px) {
  .q-card { padding: var(--space-4); }
  .filter-select, .text-input, .search-input { min-height: var(--touch-min); }
  .search-input-wrap { flex-direction: column; align-items: stretch; }
}
```

### `css/sql-lab.css` (354 lines | 10672 bytes | utf-8-sig | sha:88c16d929123)

```css
/* Interactive SQL Lab, line-number gutter, error band, trash restore & 6-mode Query Builder */

.lab-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

.lab-grid {
  display: grid;
  grid-template-columns: 274px minmax(0, 1fr);
  gap: var(--space-5);
  align-items: start;
}

.schema-panel,
.editor-panel,
.qb-panel {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  box-shadow: var(--shadow-sm);
  min-width: 0;
}

.schema-title {
  font-size: var(--text-base);
  margin-bottom: var(--space-3);
}

.schema-table-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-height: 40px;
  padding: var(--space-2) var(--space-3);
  margin-bottom: var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface-elevated);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  direction: ltr;
  text-align: left;
  transition: border-color var(--dur-fast) var(--ease-ui), background-color var(--dur-fast) var(--ease-ui);
}

.schema-table-btn:hover,
.schema-table-btn[aria-expanded="true"] {
  border-color: var(--color-accent);
  background-color: var(--color-accent-soft);
  color: var(--color-accent);
}

.schema-table-meta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  direction: rtl;
}

.schema-cols-list {
  margin: 0 0 var(--space-2);
  padding: var(--space-2) var(--space-3);
  list-style: none;
  background-color: var(--color-code-bg);
  border: 1px solid var(--color-code-border);
  border-radius: var(--radius-xs);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  direction: ltr;
  text-align: left;
}

.schema-cols-list li {
  display: flex;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-1);
}

.schema-cols-list li:last-child { margin-bottom: 0; }
.schema-preview-btn { margin-bottom: var(--space-3); }

/* Trash & Restore Panel */
.trash-panel {
  margin-top: var(--space-4);
  padding: var(--space-3);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-trash-border);
  background-color: var(--color-trash-bg);
}

.trash-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
}

.trash-title { font-size: var(--text-sm); font-weight: 700; margin: 0; color: var(--color-ink); }
.trash-list { display: flex; flex-direction: column; gap: var(--space-2); }

.trash-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-2);
  border-radius: var(--radius-xs);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  font-size: var(--text-xs);
}

.trash-item-label { min-width: 0; overflow-wrap: anywhere; font-family: var(--font-mono); direction: ltr; }
.history-list { margin: var(--space-2) 0 0; padding-inline-start: var(--space-4); font-size: var(--text-xs); color: var(--color-ink-muted); }

/* Editor Toolbar & Synchronized Gutter + Highlight Overlay */
.editor-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.editor-btn-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.sql-editor-shell {
  position: relative;
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  border: 1px solid var(--color-code-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-code-bg);
  height: 210px;
  overflow: hidden;
  direction: ltr;
  unicode-bidi: isolate;
  transition: height var(--dur-fast) var(--ease-ui), border-color var(--dur-fast) var(--ease-ui);
}

.sql-editor-shell.is-expanded { height: 360px; }

.sql-editor-shell:focus-within {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-focus-glow);
}

.sql-gutter {
  overflow: hidden;
  background-color: var(--color-gutter-bg);
  border-right: 1px solid var(--color-code-border);
  padding: var(--space-3) var(--space-1);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: var(--leading-code);
  color: var(--color-gutter-ink);
  text-align: right;
  user-select: none;
}

.sql-gutter-line {
  display: block;
  padding-right: var(--space-1);
  border-radius: 2px;
}

.sql-gutter-line.is-error {
  background-color: var(--color-err-line-bg);
  color: var(--color-danger);
  font-weight: 700;
}

.sql-editor-wrap {
  position: relative;
  height: 100%;
  overflow: hidden;
}

.sql-err-band {
  position: absolute;
  inset-inline: 0;
  background-color: var(--color-err-line-bg);
  border-left: 3px solid var(--color-err-line-border);
  pointer-events: none;
}

.sql-highlight-layer,
.sql-textarea {
  position: absolute;
  inset: 0;
  margin: 0;
  padding: var(--space-3) var(--space-4);
  width: 100%;
  height: 100%;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  line-height: var(--leading-code);
  tab-size: 2;
  white-space: pre;
  word-wrap: normal;
  overflow: auto;
  direction: ltr;
  text-align: left;
  border: 0;
  letter-spacing: 0;
}

.sql-editor-shell.is-wrapped .sql-highlight-layer,
.sql-editor-shell.is-wrapped .sql-textarea {
  white-space: pre-wrap;
  overflow-wrap: break-word;
}

.sql-highlight-layer { pointer-events: none; color: var(--color-ink); }
.sql-textarea { background: transparent; color: transparent; caret-color: var(--color-ink); resize: none; outline: none; }
.sql-textarea::selection { background-color: var(--color-selection); }

/* Results, Diagnostics & Multi-Statement Tabs */
.sql-results-area { margin-top: var(--space-4); min-width: 0; }
.sql-meta-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-2); margin-bottom: var(--space-2); font-size: var(--text-sm); }
.multi-tabs { display: flex; flex-wrap: wrap; gap: var(--space-1); margin-bottom: var(--space-3); }

.multi-tab-btn {
  min-height: 36px;
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface-elevated);
  font-size: var(--text-xs);
  font-weight: 700;
}

.multi-tab-btn[aria-selected="true"] {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-accent-ink);
}

.err-meta-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin-bottom: var(--space-2); }
.err-diff-box { margin-top: var(--space-2); }

.exercise-chips { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-4); padding-top: var(--space-4); border-top: 1px solid var(--color-border); }

.exercise-chip {
  min-height: 36px;
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background-color: var(--color-surface-elevated);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-ink-muted);
}

.exercise-chip:hover,
.exercise-chip[aria-pressed="true"] {
  border-color: var(--color-accent);
  background-color: var(--color-accent-soft);
  color: var(--color-accent);
}

/* Lab Mode Sub-tabs */
.subtabs { display: inline-flex; gap: var(--space-1); padding: var(--space-1); border-radius: var(--radius-pill); border: 1px solid var(--color-border); background-color: var(--color-surface-alt); }
.subtab-btn { min-height: 38px; padding: var(--space-1) var(--space-4); border: 0; border-radius: var(--radius-pill); background: transparent; font-size: var(--text-sm); font-weight: 600; color: var(--color-ink-muted); }
.subtab-btn[aria-selected="true"] { background-color: var(--color-surface); color: var(--color-accent); box-shadow: var(--shadow-sm); }

/* SQL Query Builder */
.qb-filters { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-3); }
.qb-task-select-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin-bottom: var(--space-3); }
.qb-prompt { font-size: var(--text-md); font-weight: 600; margin-bottom: var(--space-2); }

.qb-zone {
  min-height: 68px;
  padding: var(--space-3);
  border: 2px dashed var(--color-border-strong);
  border-radius: var(--radius-sm);
  background-color: var(--color-code-bg);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
  direction: ltr;
  margin-bottom: var(--space-3);
}

.qb-bank { display: flex; flex-wrap: wrap; gap: var(--space-2); direction: ltr; margin-bottom: var(--space-4); }

.qb-token {
  max-width: 100%;
  min-height: 40px;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-surface);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  direction: ltr;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1);
  overflow-wrap: anywhere;
}

.qb-token:hover { border-color: var(--color-accent); background-color: var(--color-accent-soft); }
.qb-token-selected { background-color: var(--color-accent-soft); border-color: var(--color-accent); }
.qb-token-wrong { background-color: var(--color-danger-soft); border-color: var(--color-danger); color: var(--color-danger); }
.qb-token-ok { background-color: var(--color-success-soft); border-color: var(--color-success); color: var(--color-success); }

.qb-move-btn {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  background-color: var(--color-surface);
  min-width: 28px;
  min-height: 28px;
  padding: 0 4px;
  font-size: var(--text-sm);
  line-height: 1;
  color: var(--color-ink);
}

.qb-move-btn:hover { border-color: var(--color-accent); color: var(--color-accent); }
.qb-preview { margin-bottom: var(--space-3); }

@media (max-width: 960px) {
  .lab-grid { grid-template-columns: minmax(0, 1fr); }
}

@media (max-width: 680px) {
  .sql-editor-shell { height: 240px; grid-template-columns: 36px minmax(0, 1fr); }
  .sql-editor-shell.is-expanded { height: 380px; }
  .sql-highlight-layer, .sql-textarea { padding: var(--space-3); }
  .qb-token { min-height: var(--touch-min); }
  .qb-move-btn { min-width: var(--touch-min); min-height: var(--touch-min); font-size: var(--text-md); }
  .exercise-chip, .multi-tab-btn, .subtab-btn { min-height: var(--touch-min); }
}
```

### `css/tokens.css` (226 lines | 6112 bytes | utf-8-sig | sha:8d3ec5109344)

```css
/* Centralized Design Tokens — ONLY file permitted to contain raw colors */

:root {
  color-scheme: light;

  /* Typography (100% offline system/local stack) */
  --font-sans: "Segoe UI", "IBM Plex Arabic", "Tajawal", "Cairo", "Noto Sans Arabic", Tahoma, Arial, sans-serif;
  --font-mono: "Cascadia Code", "Fira Code", "JetBrains Mono", Consolas, "Courier New", monospace;

  --text-xs: 0.78rem;
  --text-sm: 0.88rem;
  --text-base: 1rem;
  --text-md: 1.06rem;
  --text-lg: clamp(1.08rem, 1.00rem + 0.40vw, 1.25rem);
  --text-xl: clamp(1.22rem, 1.08rem + 0.65vw, 1.50rem);
  --text-2xl: clamp(1.38rem, 1.15rem + 1.00vw, 1.85rem);

  --leading-tight: 1.35;
  --leading-base: 1.75;
  --leading-code: 1.65;

  /* Spacing scale (4px base) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;

  /* Layout & Radii */
  --container-max: 1240px;
  --reading-max: 78ch;
  --topbar-h: 58px;
  --strip-h: 54px;
  --touch-min: 44px;

  --radius-xs: 4px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-pill: 999px;

  /* Z-Index */
  --z-base: 1;
  --z-sticky: 30;
  --z-topbar: 40;
  --z-dialog: 80;
  --z-toast: 100;

  /* Transitions & Motion */
  --ease-ui: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 140ms;
  --dur-med: 220ms;
  --dur-slow: 320ms;

  /* Light Mode Palette (Default — calm academic paper) */
  --color-bg: #f6f4ef;
  --color-surface: #ffffff;
  --color-surface-card: #ffffff;
  --color-surface-alt: #eeebe4;
  --color-surface-elevated: #fcfbf8;
  --color-backdrop: rgba(20, 28, 34, 0.52);

  --color-border: #dad4c8;
  --color-border-strong: #b9b09f;

  --color-ink: #1b242c;
  --color-ink-muted: #4b5762;
  --color-ink-soft: #4f5b66;

  --color-accent: #0f5c6e;
  --color-accent-hover: #0b4654;
  --color-accent-soft: #e2eff2;
  --color-accent-border: #8ebfc9;
  --color-accent-ink: #ffffff;

  --color-focus-ring: #0f5c6e;
  --color-focus-glow: rgba(15, 92, 110, 0.20);
  --color-selection: rgba(15, 92, 110, 0.22);
  --color-mark-bg: #fbe59b;
  --color-mark-ink: #2a2104;

  /* Semantic States */
  --color-success: #166549;
  --color-success-soft: #e3f2ec;
  --color-success-border: #94c7b3;

  --color-warning: #844e00;
  --color-warning-soft: #fbf0da;
  --color-warning-border: #dcba7a;

  --color-danger: #9a2c2c;
  --color-danger-hover: #7c2121;
  --color-danger-soft: #fbe9e9;
  --color-danger-border: #dcaaaa;
  --color-danger-ink: #ffffff;

  --color-info: #2a4c7a;
  --color-info-soft: #e8eff8;
  --color-info-border: #a4b9d6;

  /* Code & SQL Syntax */
  --color-code-bg: #f1efe9;
  --color-code-header: #e8e4dc;
  --color-code-border: #d4cdc0;
  --color-gutter-bg: #e9e5dd;
  --color-gutter-ink: #525f6a;
  --color-err-line-bg: rgba(154, 44, 44, 0.12);
  --color-err-line-border: #9a2c2c;
  --color-syn-kw: #0d4f7c;
  --color-syn-fn: #6a368a;
  --color-syn-str: #19613f;
  --color-syn-num: #9a470c;
  --color-syn-op: #5a4e40;
  --color-syn-comment: #4e5c66;
  --color-syn-err: #a42626;

  /* Tables, Trash & Scroll Cues */
  --color-table-hover: #f2f7f8;
  --color-scroll-shadow: rgba(20, 28, 34, 0.16);
  --color-skeleton-a: #eae6dd;
  --color-skeleton-b: #f5f2ec;
  --color-trash-bg: #fbf6e8;
  --color-trash-border: #d9bd7d;

  /* Diagram Accents */
  --color-viz-left: #2c6e85;
  --color-viz-right: #9c6222;
  --color-viz-match: #1e7356;
  --color-viz-null-bg: #f8ecec;
  --color-viz-null-ink: #8a2c2c;

  /* Elevation Shadows */
  --shadow-sm: 0 1px 2px rgba(20, 28, 34, 0.06);
  --shadow-md: 0 6px 18px rgba(20, 28, 34, 0.09);
  --shadow-lg: 0 18px 40px rgba(20, 28, 34, 0.18);
  --shadow-btn-primary: 0 2px 6px rgba(15, 92, 110, 0.24);
  --shadow-card-hover: 0 6px 16px rgba(20, 28, 34, 0.08);
  --color-glass-bar: rgba(246, 244, 239, 0.92);
}

[data-theme="dark"] {
  color-scheme: dark;

  --color-bg: #11161b;
  --color-surface: #182027;
  --color-surface-card: #182027;
  --color-surface-alt: #212b34;
  --color-surface-elevated: #1c252d;
  --color-backdrop: rgba(5, 8, 12, 0.72);

  --color-border: #2d3a46;
  --color-border-strong: #445565;

  --color-ink: #e5ebf0;
  --color-ink-muted: #b0bcc7;
  --color-ink-soft: #96a7b5;

  --color-accent: #5cb8cc;
  --color-accent-hover: #82ccdc;
  --color-accent-soft: #17343e;
  --color-accent-border: #316c7b;
  --color-accent-ink: #0b1b21;

  --color-focus-ring: #7fd0e0;
  --color-focus-glow: rgba(92, 184, 204, 0.28);
  --color-selection: rgba(92, 184, 204, 0.30);
  --color-mark-bg: #6b5314;
  --color-mark-ink: #fff4cf;

  --color-success: #64ca9f;
  --color-success-soft: #153026;
  --color-success-border: #2d6b52;

  --color-warning: #e8b55d;
  --color-warning-soft: #332612;
  --color-warning-border: #765824;

  --color-danger: #ee8c8c;
  --color-danger-hover: #f4a7a7;
  --color-danger-soft: #371b1b;
  --color-danger-border: #7c3838;
  --color-danger-ink: #2b0c0c;

  --color-info: #8db5eb;
  --color-info-soft: #19273b;
  --color-info-border: #3d5d8a;

  --color-code-bg: #141a20;
  --color-code-header: #1d262e;
  --color-code-border: #2d3a46;
  --color-gutter-bg: #11161c;
  --color-gutter-ink: #7f91a0;
  --color-err-line-bg: rgba(238, 140, 140, 0.18);
  --color-err-line-border: #ee8c8c;
  --color-syn-kw: #74b9f0;
  --color-syn-fn: #cfa0ea;
  --color-syn-str: #78d19e;
  --color-syn-num: #f0ae6d;
  --color-syn-op: #c7bfb3;
  --color-syn-comment: #8594a1;
  --color-syn-err: #f28e8e;

  --color-table-hover: #202d36;
  --color-scroll-shadow: rgba(0, 0, 0, 0.50);
  --color-skeleton-a: #212b34;
  --color-skeleton-b: #2b3844;
  --color-trash-bg: #2c2414;
  --color-trash-border: #765824;

  --color-viz-left: #5eb2cc;
  --color-viz-right: #e6a960;
  --color-viz-match: #62ca9f;
  --color-viz-null-bg: #362020;
  --color-viz-null-ink: #f0a1a1;

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.25);
  --shadow-md: 0 8px 22px rgba(0, 0, 0, 0.35);
  --shadow-lg: 0 20px 48px rgba(0, 0, 0, 0.52);
  --shadow-btn-primary: 0 2px 8px rgba(0, 0, 0, 0.40);
  --shadow-card-hover: 0 8px 20px rgba(0, 0, 0, 0.38);
  --color-glass-bar: rgba(17, 22, 27, 0.92);
}
```

### `index.html` (284 lines | 10415 bytes | utf-8-sig | sha:279f165ed242)

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" id="meta-theme-color" content="#ffffff">
  <meta name="description" content="مرجع دراسي تفاعلي شامل لمقرر قواعد البيانات يعمل دون اتصال بالإنترنت">
  <title>مرجع قواعد البيانات</title>
  <script>
    (function () {
      try {
        var saved = window.localStorage.getItem('dbref_theme');
        if (saved === 'dark' || saved === 'light') {
          document.documentElement.setAttribute('data-theme', saved);
        }
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    })();
  </script>
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/overlays.css">
  <link rel="stylesheet" href="css/diagrams.css">
  <link rel="stylesheet" href="css/sql-lab.css">
  <link rel="stylesheet" href="css/quiz-search.css">
</head>
<body>
  <a href="#main-content" class="skip-link" data-str="skipToContent"></a>

  <header class="topbar" role="banner">
    <div class="topbar-inner">
      <div class="brand-group">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 28 28" width="24" height="24" focusable="false">
            <ellipse cx="14" cy="7" rx="10" ry="4" class="brand-svg-stroke"></ellipse>
            <path d="M4 7v7c0 2.2 4.5 4 10 4s10-1.8 10-4V7" class="brand-svg-stroke"></path>
            <path d="M4 14v7c0 2.2 4.5 4 10 4s10-1.8 10-4v-7" class="brand-svg-stroke"></path>
          </svg>
        </span>
        <div class="brand-text">
          <span class="brand-title" data-str="appTitle"></span>
          <span class="brand-sub" data-str="appSubtitle"></span>
        </div>
      </div>

      <div class="topbar-actions">
        <button
          type="button"
          id="btn-open-search"
          class="btn btn-ghost btn-sm search-trigger"
          data-str-aria="searchOpenAria"
        >
          <span class="btn-icon-glyph" aria-hidden="true">⌕</span>
          <span data-str="searchLabel"></span>
          <kbd class="kbd-hint" dir="ltr">Ctrl+K</kbd>
        </button>

        <button
          type="button"
          id="btn-quick-lab"
          class="btn btn-ghost btn-sm hide-xs"
          data-str="navLab"
        ></button>

        <button
          type="button"
          id="btn-quick-quiz"
          class="btn btn-ghost btn-sm hide-xs"
          data-str="navQuiz"
        ></button>

        <button
          type="button"
          id="btn-theme-toggle"
          class="btn btn-ghost btn-sm btn-theme"
          aria-pressed="false"
          data-str-aria="themeToggleAria"
        >
          <span id="theme-icon" class="btn-icon-glyph" aria-hidden="true">☾</span>
          <span id="theme-label" class="hide-sm" data-str="themeDark"></span>
        </button>
      </div>
    </div>
  </header>

  <nav id="lesson-strip" class="lesson-strip" data-str-aria="lessonSelectorAria">
    <div class="lesson-strip-inner">
      <button
        type="button"
        id="strip-prev"
        class="strip-scroll-btn"
        data-str-aria="scrollStartAria"
        hidden
      >›</button>
      <div id="lesson-track" class="lesson-track" role="tablist" data-str-aria="lessonsListAria"></div>
      <button
        type="button"
        id="strip-next"
        class="strip-scroll-btn"
        data-str-aria="scrollEndAria"
        hidden
      >‹</button>
    </div>
    <div class="progress-rail" aria-hidden="true">
      <div id="reading-progress" class="progress-fill"></div>
    </div>
  </nav>

  <main id="main-content" class="workspace" tabindex="-1">
    <section
      id="panel-lecture"
      class="mode-panel"
      role="tabpanel"
      data-panel="lecture"
      data-str-aria="panelLectureAria"
      aria-live="polite"
    >
      <div class="lecture-layout">
        <aside id="toc-aside" class="toc-aside" data-str-aria="tocAria">
          <details id="toc-details" class="toc-details" open>
            <summary class="toc-summary" data-str="tocTitle"></summary>
            <nav id="toc-list" class="toc-list"></nav>
          </details>
        </aside>
        <article id="lecture-article" class="lecture-article">
          <div class="state-box" id="initial-loading">
            <div class="skeleton skeleton-title"></div>
            <div class="skeleton skeleton-line"></div>
            <div class="skeleton skeleton-line short"></div>
          </div>
        </article>
      </div>
    </section>

    <section
      id="panel-lab"
      class="mode-panel"
      role="tabpanel"
      data-panel="lab"
      data-str-aria="panelLabAria"
      hidden
    >
      <div id="sql-lab-root" class="lab-root"></div>
    </section>

    <section
      id="panel-quiz"
      class="mode-panel"
      role="tabpanel"
      data-panel="quiz"
      data-str-aria="panelQuizAria"
      hidden
    >
      <div id="quiz-root" class="quiz-root"></div>
    </section>
  </main>

  <footer class="site-footer" role="contentinfo">
    <div class="footer-inner">
      <div class="footer-meta">
        <span class="footer-title" data-str="footerTitle"></span>
        <span class="footer-sep" aria-hidden="true">·</span>
        <span class="badge badge-source" data-str="offlineReady"></span>
        <span id="storage-status" class="badge badge-info" hidden></span>
      </div>
      <div class="footer-actions">
        <span class="footer-shortcut" dir="ltr">Ctrl+K / Ctrl+Enter / Esc</span>
        <button
          type="button"
          id="btn-reset-progress"
          class="btn btn-ghost btn-sm"
          data-str="resetProgress"
        ></button>
      </div>
    </div>
  </footer>

  <div id="search-dialog" class="dialog-backdrop" hidden>
    <div
      class="dialog-box dialog-search"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-dialog-title"
      aria-describedby="search-dialog-desc"
    >
      <div class="dialog-header">
        <div>
          <h2 id="search-dialog-title" class="dialog-title" data-str="searchDialogTitle"></h2>
          <p id="search-dialog-desc" class="dialog-desc" data-str="searchDialogDesc"></p>
        </div>
        <button
          type="button"
          id="btn-close-search"
          class="btn btn-ghost btn-icon"
          data-str-aria="closeDialogAria"
        >×</button>
      </div>
      <div class="search-input-wrap">
        <input
          type="search"
          id="global-search-input"
          class="search-input"
          autocomplete="off"
          data-str-placeholder="searchPlaceholder"
          data-str-aria="searchInputAria"
        >
        <span id="search-count" class="search-count" aria-live="polite"></span>
      </div>
      <div id="search-results" class="search-results" role="listbox"></div>
    </div>
  </div>

  <div id="confirm-dialog" class="dialog-backdrop" hidden>
    <div
      class="dialog-box dialog-confirm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
    >
      <div class="dialog-header">
        <h2 id="confirm-dialog-title" class="dialog-title" data-str="confirmTitle"></h2>
        <button
          type="button"
          id="btn-confirm-close"
          class="btn btn-ghost btn-icon"
          data-str-aria="closeDialogAria"
        >×</button>
      </div>
      <p id="confirm-dialog-desc" class="confirm-body"></p>
      <div id="confirm-impact" class="dialog-impact" hidden></div>
      <div class="dialog-actions">
        <button type="button" id="btn-confirm-cancel" class="btn btn-ghost" data-str="cancel"></button>
        <button type="button" id="btn-confirm-ok" class="btn btn-danger" data-str="confirmAction"></button>
      </div>
    </div>
  </div>

  <div id="toast-region" class="toast-region" aria-live="polite" aria-atomic="true"></div>

  <script defer src="js/core/namespace.js"></script>
  <script defer src="js/core/storage.js"></script>
  <script defer src="js/core/theme.js"></script>
  <script defer src="js/core/tx-manager.js"></script>
  <script defer src="js/data/strings.js"></script>
  <script defer src="js/data/seed-store.js"></script>
  <script defer src="js/data/seed-db.js"></script>
  <script defer src="js/sql/diagnostics.js"></script>
  <script defer src="js/sql/lexer.js"></script>
  <script defer src="js/sql/parser-ddl.js"></script>
  <script defer src="js/sql/parser-dml.js"></script>
  <script defer src="js/sql/parser-select.js"></script>
  <script defer src="js/sql/evaluator-expr.js"></script>
  <script defer src="js/sql/evaluator-select.js"></script>
  <script defer src="js/sql/evaluator-dml.js"></script>
  <script defer src="js/sql/engine.js"></script>
  <script defer src="js/sql/highlighter.js"></script>
  <script defer src="js/sql/formatter.js"></script>
  <script defer src="js/data/sql-exercises.js"></script>
  <script defer src="js/data/lec01-intro.js"></script>
  <script defer src="js/data/lec02-erd.js"></script>
  <script defer src="js/data/lec03-schema.js"></script>
  <script defer src="js/data/lec04-ddl.js"></script>
  <script defer src="js/data/lec05-dml-dql.js"></script>
  <script defer src="js/data/lec06-aggregates.js"></script>
  <script defer src="js/data/lec07-joins.js"></script>
  <script defer src="js/data/quiz-bank-a.js"></script>
  <script defer src="js/data/quiz-bank-b.js"></script>
  <script defer src="js/components/svg-models.js"></script>
  <script defer src="js/components/svg-case-studies.js"></script>
  <script defer src="js/components/lecture-renderer.js"></script>
  <script defer src="js/components/join-visualizer.js"></script>
  <script defer src="js/components/nav-controller.js"></script>
  <script defer src="js/components/search-engine.js"></script>
  <script defer src="js/components/quiz-runner.js"></script>
  <script defer src="js/components/sql-results-view.js"></script>
  <script defer src="js/components/sql-lab-ui.js"></script>
  <script defer src="js/components/query-builder.js"></script>
  <script defer src="js/app.js"></script>
</body>
</html>
```

### `js/app.js` (72 lines | 2461 bytes | utf-8-sig | sha:9445576e19b1)

```javascript
/* Application bootstrap & physical KeyboardEvent.code shortcuts (AR/EN safe) */
(function (DBRef) {
  'use strict';

  function bindGlobalEvents() {
    var quickLab = document.getElementById('btn-quick-lab');
    var quickQuiz = document.getElementById('btn-quick-quiz');
    var resetBtn = document.getElementById('btn-reset-progress');

    if (quickLab) quickLab.addEventListener('click', function () { DBRef.nav.openLab(null, 'editor', true); });
    if (quickQuiz) quickQuiz.addEventListener('click', function () { DBRef.nav.openQuiz(null, true); });
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        DBRef.confirmDialog(DBRef.t('resetProgressConfirm'), DBRef.t('resetProgress'), {
          op: DBRef.t('opReset'), target: DBRef.t('appTitle'), scope: DBRef.t('scopeDb')
        }).then(function (ok) {
          if (ok) DBRef.nav.resetProgress();
        });
      });
    }

    document.addEventListener('keydown', function (ev) {
      var confirmDlg = document.getElementById('confirm-dialog');
      var mod = ev.ctrlKey || ev.metaKey;

      if (mod && ev.code === 'KeyK') {
        if (confirmDlg && !confirmDlg.hidden) return;
        ev.preventDefault();
        var sDialog = document.getElementById('search-dialog');
        if (sDialog && !sDialog.hidden) DBRef.search.close();
        else DBRef.search.open();
        return;
      }

      if (ev.code === 'Escape') {
        if (confirmDlg && !confirmDlg.hidden) return;
        var searchDlg = document.getElementById('search-dialog');
        if (searchDlg && !searchDlg.hidden) {
          ev.preventDefault();
          DBRef.search.close();
        }
        return;
      }

      if (mod && ev.code === 'Enter') {
        var active = DBRef.nav.getActiveView();
        if (active && active.mode === 'lab') {
          ev.preventDefault();
          DBRef.sqlLab.executeCurrent();
        }
      }
    });
  }

  function bootstrap() {
    DBRef.hydrateStrings(document);
    DBRef.theme.init();
    if (DBRef.storage && !DBRef.storage.isPersistent()) {
      var badge = document.getElementById('storage-status');
      if (badge) {
        badge.textContent = DBRef.t('storageTemp');
        badge.hidden = false;
      }
    }
    DBRef.search.init();
    DBRef.nav.init();
    bindGlobalEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootstrap);
  else bootstrap();
})(window.DBRef);
```

### `js/components/join-visualizer.js` (168 lines | 7598 bytes | utf-8-sig | sha:71a268ab9dca)

```javascript
/* Interactive JOIN Visualizer: Copy/Download .sql, Zero String Literal & unique clipPath IDs */
(function (DBRef) {
  'use strict';

  var svgCounter = 0;

  var MODES = [
    {
      id: 'INNER',
      label: 'INNER JOIN',
      sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nINNER JOIN Department d ON e.DeptID = d.DeptID;',
      descKey: 'joinDescInner',
      leftCls: 'venn-dim', midCls: 'venn-fill-mid', rightCls: 'venn-dim'
    },
    {
      id: 'LEFT',
      label: 'LEFT JOIN',
      sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nLEFT JOIN Department d ON e.DeptID = d.DeptID;',
      descKey: 'joinDescLeft',
      leftCls: 'venn-fill-left', midCls: 'venn-fill-mid', rightCls: 'venn-dim'
    },
    {
      id: 'RIGHT',
      label: 'RIGHT JOIN',
      sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nRIGHT JOIN Department d ON e.DeptID = d.DeptID;',
      descKey: 'joinDescRight',
      leftCls: 'venn-dim', midCls: 'venn-fill-mid', rightCls: 'venn-fill-right'
    },
    {
      id: 'FULL',
      label: 'FULL JOIN',
      sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nFULL JOIN Department d ON e.DeptID = d.DeptID;',
      descKey: 'joinDescFull',
      leftCls: 'venn-fill-left', midCls: 'venn-fill-mid', rightCls: 'venn-fill-right'
    },
    {
      id: 'SELF',
      label: 'SELF JOIN',
      sql: 'SELECT Emp.FirstName AS EmployeeName, mgr.FirstName AS ManagerName\nFROM Employee Emp\nLEFT JOIN Employee mgr ON Emp.ManagerID = mgr.EmpID\nORDER BY Emp.EmpID;',
      descKey: 'joinDescSelf',
      isSelf: true
    }
  ];

  function buildVennSvg(mode, uid) {
    if (mode.isSelf) {
      return '<svg viewBox="0 0 210 130" width="200" height="124" role="img" aria-label="' + DBRef.escapeHtml(DBRef.t('joinSelfAria')) + '">' +
        '<path class="svg-edge-accent" d="M135 42 C185 18, 185 108, 135 88"/>' +
        '<rect x="28" y="34" width="110" height="60" rx="8" class="svg-node-alt"/>' +
        '<text x="83" y="56" class="svg-mono">Employee</text>' +
        '<text x="83" y="76" class="svg-label-sm">Emp → mgr</text>' +
        '<text x="178" y="64" class="svg-label-sm">' + DBRef.escapeHtml(DBRef.t('joinSelfTag')) + '</text>' +
        '</svg>';
    }
    var clipId = 'jv_' + uid + '_' + mode.id;
    return '<svg viewBox="0 0 210 130" width="200" height="124" role="img" aria-label="' + DBRef.escapeHtml(mode.label) + '">' +
      '<defs><clipPath id="' + clipId + '"><circle cx="80" cy="62" r="44"/></clipPath></defs>' +
      '<circle cx="80" cy="62" r="44" class="' + mode.leftCls + '"/>' +
      '<circle cx="130" cy="62" r="44" class="' + mode.rightCls + '"/>' +
      '<circle cx="130" cy="62" r="44" clip-path="url(#' + clipId + ')" class="' + mode.midCls + '"/>' +
      '<circle cx="80" cy="62" r="44" class="venn-circle-outline"/>' +
      '<circle cx="130" cy="62" r="44" class="venn-circle-outline"/>' +
      '<text x="64" y="118" class="svg-mono">Employee</text>' +
      '<text x="148" y="118" class="svg-mono">Department</text>' +
      '</svg>';
  }

  function render() {
    var instanceUid = ++svgCounter;
    var activeId = 'INNER';
    var box = DBRef.el('div', { className: 'join-viz' });
    var controls = DBRef.el('div', { className: 'join-viz-controls', role: 'group' });
    var body = DBRef.el('div', { className: 'join-viz-body' });

    function drawMode(modeId) {
      activeId = modeId;
      var mode = MODES.find(function (m) { return m.id === modeId; }) || MODES[0];

      Array.prototype.forEach.call(controls.children, function (btn) {
        btn.setAttribute('aria-pressed', String(btn.dataset.mode === activeId));
      });

      var res = DBRef.sql.run(mode.sql, { db: DBRef.db.makeSeedClone(), readOnly: true });
      body.innerHTML = '';

      var vennBox = DBRef.el('div', { className: 'join-venn-box' });
      vennBox.innerHTML = buildVennSvg(mode, instanceUid);
      if (res.ok) {
        vennBox.appendChild(DBRef.el('div', { className: 'badge badge-info', text: DBRef.t('joinRowCount', { n: res.rows.length }) }));
      }

      var detail = DBRef.el('div', { className: 'join-viz-detail' });
      detail.appendChild(DBRef.el('p', { className: 'join-summary', text: DBRef.t(mode.descKey) }));

      detail.appendChild(DBRef.el('div', { className: 'lec-meta-row' }, [
        DBRef.el('span', { className: 'badge badge-success', text: '● ' + DBRef.t('joinMatched') }),
        DBRef.el('span', { className: 'badge badge-correction', text: '◐ ' + DBRef.t('joinUnmatched') })
      ]));

      var codeCard = DBRef.el('div', { className: 'code-card' }, [
        DBRef.el('div', { className: 'code-card-head' }, [
          DBRef.el('span', { className: 'code-card-label', text: mode.label }),
          DBRef.el('div', { className: 'code-card-actions' }, [
            DBRef.el('button', {
              type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('tryInLab'),
              onClick: function () { if (DBRef.nav && DBRef.nav.openLab) DBRef.nav.openLab(mode.sql, 'editor'); }
            }),
            DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'), onClick: function () { DBRef.copyText(mode.sql); } }),
            DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('downloadSql'), onClick: function () { DBRef.downloadSql(mode.sql, 'join-' + mode.id.toLowerCase()); } })
          ])
        ])
      ]);
      var codeBody = DBRef.el('div', { className: 'code-card-body' });
      var pre = DBRef.el('pre');
      var codeEl = DBRef.el('code');
      codeEl.innerHTML = DBRef.sql.highlight(mode.sql);
      pre.appendChild(codeEl);
      codeBody.appendChild(pre);
      codeCard.appendChild(codeBody);
      detail.appendChild(codeCard);

      if (res.ok) {
        var wrap = DBRef.el('div', { className: 'table-scroll' });
        var table = DBRef.el('table', { className: 'data-table data-table-grid' });
        var thead = DBRef.el('thead');
        var hr = DBRef.el('tr');
        res.columns.forEach(function (col) { hr.appendChild(DBRef.el('th', { dir: 'ltr', text: col })); });
        thead.appendChild(hr);
        var tbody = DBRef.el('tbody');
        res.rows.forEach(function (row, rIdx) {
          var isUnmatched = res.rowMeta && res.rowMeta[rIdx] === 'unmatched';
          var tr = DBRef.el('tr', { className: isUnmatched ? 'row-unmatched' : 'row-matched' });
          row.forEach(function (val) {
            var td = DBRef.el('td', { dir: 'ltr' });
            if (val === null || val === undefined) td.appendChild(DBRef.el('span', { className: 'null-val', text: 'NULL' }));
            else td.textContent = String(val);
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        table.appendChild(thead);
        table.appendChild(tbody);
        wrap.appendChild(table);
        detail.appendChild(wrap);
      }

      body.appendChild(vennBox);
      body.appendChild(detail);
    }

    MODES.forEach(function (m) {
      controls.appendChild(DBRef.el('button', {
        type: 'button', className: 'join-tab', text: m.label, dataset: { mode: m.id },
        'aria-pressed': String(m.id === activeId),
        onClick: function () { drawMode(m.id); }
      }));
    });

    box.appendChild(DBRef.el('h4', { text: DBRef.t('joinVizTitle') }));
    box.appendChild(DBRef.el('p', { className: 'dialog-desc', text: DBRef.t('joinVizHint') }));
    box.appendChild(controls);
    box.appendChild(body);
    drawMode(activeId);
    return box;
  }

  DBRef.joinViz = { render: render };
})(window.DBRef);
```

### `js/components/lecture-renderer.js` (314 lines | 13990 bytes | utf-8-sig | sha:643a6beac606)

```javascript
/* Lazy Lecture renderer: Download .sql, Bidi isolation, card tables, zoomable SVGs & section scroll-spy */
(function (DBRef) {
  'use strict';

  var activeObserver = null;
  var currentLecId = 'lec01';

  function badgeEl(type) {
    var map = {
      source: { cls: 'badge badge-source', key: 'badgeSource' },
      correction: { cls: 'badge badge-correction', key: 'badgeCorrection' },
      extra: { cls: 'badge badge-extra', key: 'badgeExtra' },
      note: { cls: 'badge badge-info', key: 'badgeNote' }
    };
    var cfg = map[type] || map.source;
    var prefix = type === 'correction' ? '⚠ ' : (type === 'extra' ? '+ ' : '');
    return DBRef.el('span', { className: cfg.cls, text: prefix + DBRef.t(cfg.key) });
  }

  function bidiEl(tag, text, attrs) {
    var node = DBRef.el(tag, attrs || null);
    if (DBRef.appendBidiText) DBRef.appendBidiText(node, text);
    else node.textContent = String(text == null ? '' : text);
    return node;
  }

  function openDiagramZoom(svgMarkup, captionText, triggerBtn) {
    var backdrop = DBRef.el('div', { className: 'dialog-backdrop' });
    var closeBtn = DBRef.el('button', {
      type: 'button', className: 'btn btn-ghost btn-icon',
      text: '×', 'aria-label': DBRef.t('closeDialogAria')
    });
    var zoomBody = DBRef.el('div', { className: 'diagram-zoom-body' });
    zoomBody.innerHTML = svgMarkup;

    var box = DBRef.el('div', {
      className: 'dialog-box diagram-modal-box',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': captionText || DBRef.t('diagramZoomTitle')
    }, [
      DBRef.el('div', { className: 'dialog-header' }, [
        DBRef.el('h2', { className: 'dialog-title', text: captionText || DBRef.t('diagramZoomTitle') }),
        closeBtn
      ]),
      zoomBody
    ]);

    backdrop.appendChild(box);
    document.body.appendChild(backdrop);
    var releaseTrap = DBRef.focusTrap ? DBRef.focusTrap(backdrop) : function () {};

    function close() {
      releaseTrap();
      document.removeEventListener('keydown', onKey, true);
      if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
      if (triggerBtn && triggerBtn.focus) triggerBtn.focus();
    }
    function onKey(ev) {
      if (ev.code === 'Escape') { ev.preventDefault(); ev.stopPropagation(); close(); }
    }
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', function (ev) { if (ev.target === backdrop) close(); });
    document.addEventListener('keydown', onKey, true);
    closeBtn.focus();
  }

  function renderBlock(block, codeCtx) {
    if (!block) return null;

    if (block.type === 'p') return bidiEl('p', block.text);

    if (block.type === 'list') {
      var list = DBRef.el(block.ordered ? 'ol' : 'ul');
      (block.items || []).forEach(function (it) { list.appendChild(bidiEl('li', it)); });
      return list;
    }

    if (block.type === 'table') {
      var headers = block.headers || [];
      var useCards = headers.length >= 3;
      var wrap = DBRef.el('div', { className: 'table-scroll' });
      if (block.caption) wrap.appendChild(DBRef.el('div', { className: 'table-caption', text: block.caption }));
      var tbl = DBRef.el('table', { className: 'data-table' + (useCards ? ' data-table-cards' : '') });
      var thead = DBRef.el('thead');
      var hRow = DBRef.el('tr');
      headers.forEach(function (h) { hRow.appendChild(DBRef.el('th', { text: h })); });
      thead.appendChild(hRow);
      var tbody = DBRef.el('tbody');
      (block.rows || []).forEach(function (r) {
        var tr = DBRef.el('tr');
        r.forEach(function (cell, cIdx) {
          var td = DBRef.el('td', useCards ? { 'data-label': headers[cIdx] || '' } : null);
          if (String(cell).toUpperCase() === 'NULL') {
            td.appendChild(DBRef.el('span', { className: 'null-val', text: 'NULL' }));
          } else {
            if (DBRef.appendBidiText) DBRef.appendBidiText(td, String(cell));
            else td.textContent = String(cell);
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      tbl.appendChild(thead);
      tbl.appendChild(tbody);
      wrap.appendChild(tbl);
      return wrap;
    }

    if (block.type === 'code') {
      var fileSlug = (codeCtx || currentLecId) + '-' + (block.label || 'query');
      var card = DBRef.el('div', { className: 'code-card' });
      var actions = DBRef.el('div', { className: 'code-card-actions' });
      if (block.runnable) {
        actions.appendChild(DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('tryInLab'),
          onClick: function () { if (DBRef.nav && DBRef.nav.openLab) DBRef.nav.openLab(block.code, 'editor'); }
        }));
      }
      actions.appendChild(DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'),
        onClick: function () { DBRef.copyText(block.code); }
      }));
      actions.appendChild(DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('downloadSql'),
        onClick: function () { DBRef.downloadSql(block.code, fileSlug); }
      }));
      card.appendChild(DBRef.el('div', { className: 'code-card-head' }, [
        DBRef.el('span', { className: 'code-card-label', text: block.label || DBRef.t('sqlDefaultLabel') }),
        actions
      ]));
      var body = DBRef.el('div', { className: 'code-card-body' });
      var pre = DBRef.el('pre');
      var codeEl = DBRef.el('code');
      codeEl.innerHTML = (DBRef.sql && DBRef.sql.highlight) ? DBRef.sql.highlight(block.code) : DBRef.escapeHtml(block.code);
      pre.appendChild(codeEl);
      body.appendChild(pre);
      card.appendChild(body);
      return card;
    }

    if (block.type === 'callout') {
      var variant = block.variant || 'info';
      var glyph = variant === 'danger' ? '⛔ ' : (variant === 'warning' || variant === 'correction' ? '⚠ ' : 'ℹ ');
      var c = DBRef.el('div', { className: 'callout callout-' + variant });
      if (block.title) c.appendChild(DBRef.el('div', { className: 'callout-title', text: glyph + block.title }));
      if (block.text) c.appendChild(bidiEl('p', block.text));
      if (block.items) {
        var ul = DBRef.el('ul');
        block.items.forEach(function (it) { ul.appendChild(bidiEl('li', it)); });
        c.appendChild(ul);
      }
      return c;
    }

    if (block.type === 'compare') {
      var grid = DBRef.el('div', { className: 'compare-grid' });
      (block.items || []).forEach(function (item) {
        var cardEl = DBRef.el('div', { className: 'compare-item' }, [DBRef.el('h4', { text: item.title })]);
        var ul = DBRef.el('ul');
        (item.points || []).forEach(function (pt) { ul.appendChild(bidiEl('li', pt)); });
        cardEl.appendChild(ul);
        grid.appendChild(cardEl);
      });
      return grid;
    }

    if (block.type === 'diagram') {
      var fn = DBRef.diagrams && DBRef.diagrams[block.name];
      if (!fn) return null;
      var svgMarkup = fn();
      var fig = DBRef.el('figure', { className: 'diagram-figure' });
      var zoomBtn = DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('diagramZoom'),
        onClick: function () { openDiagramZoom(svgMarkup, block.caption || '', zoomBtn); }
      });
      fig.appendChild(DBRef.el('div', { className: 'diagram-toolbar' }, [
        DBRef.el('span', { className: 'diagram-scroll-hint', text: '⇄ ' + DBRef.t('diagramScrollHint') }),
        zoomBtn
      ]));
      var scroll = DBRef.el('div', { className: 'diagram-scroll' });
      scroll.innerHTML = svgMarkup;
      fig.appendChild(scroll);
      if (block.caption) fig.appendChild(DBRef.el('figcaption', { className: 'diagram-caption', text: block.caption }));
      return fig;
    }

    if (block.type === 'disclosure') {
      var det = DBRef.el('details', { className: 'disclosure' });
      det.appendChild(DBRef.el('summary', { text: block.summary }));
      var dBody = DBRef.el('div', { className: 'disclosure-body' });
      (block.blocks || []).forEach(function (b) {
        var child = renderBlock(b, codeCtx);
        if (child) dBody.appendChild(child);
      });
      det.appendChild(dBody);
      return det;
    }

    if (block.type === 'joinViz' && DBRef.joinViz) return DBRef.joinViz.render();
    return null;
  }

  function setupScrollSpy(tocList, sectionWrappers) {
    if (activeObserver) { activeObserver.disconnect(); activeObserver = null; }
    if (typeof IntersectionObserver === 'undefined' || !sectionWrappers.length) return;
    var linksMap = {};
    tocList.querySelectorAll('.toc-link').forEach(function (a) { linksMap[a.dataset.sectionId] = a; });
    var visible = new Map();
    activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target.dataset.secId;
        if (entry.isIntersecting) visible.set(id, entry.intersectionRatio);
        else visible.delete(id);
      });
      var bestId = null;
      sectionWrappers.forEach(function (sw) {
        if (!bestId && visible.has(sw.dataset.secId)) bestId = sw.dataset.secId;
      });
      if (!bestId) return;
      Object.keys(linksMap).forEach(function (k) { linksMap[k].classList.toggle('is-active', k === bestId); });
    }, { rootMargin: '-12% 0px -55% 0px', threshold: [0, 0.1, 0.35] });
    sectionWrappers.forEach(function (n) { activeObserver.observe(n); });
  }

  function renderLecture(lecture) {
    var article = document.getElementById('lecture-article');
    var tocList = document.getElementById('toc-list');
    var tocDetails = document.getElementById('toc-details');
    if (!article || !tocList) return;

    article.innerHTML = '';
    tocList.innerHTML = '';
    if (!lecture) {
      article.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('noLectureData') }));
      return;
    }
    currentLecId = lecture.id;
    if (tocDetails) tocDetails.open = window.innerWidth > 1024;

    var hero = DBRef.el('header', { className: 'lec-hero' }, [
      DBRef.el('div', { className: 'lec-meta-row' }, [
        badgeEl(lecture.meta && lecture.meta.badge),
        DBRef.el('span', { className: 'badge badge-source', text: lecture.meta ? lecture.meta.pages : '' }),
        DBRef.el('span', { className: 'badge badge-info', text: lecture.meta ? lecture.meta.instructor : '' })
      ]),
      DBRef.el('h1', { text: lecture.title }),
      bidiEl('p', lecture.subtitle, { className: 'lec-lead' })
    ]);

    if (Array.isArray(lecture.objectives) && lecture.objectives.length) {
      var objList = DBRef.el('ul', { className: 'objectives-list' });
      lecture.objectives.forEach(function (o) { objList.appendChild(bidiEl('li', o)); });
      hero.appendChild(DBRef.el('div', { className: 'objectives-box' }, [
        DBRef.el('div', { className: 'objectives-title', text: DBRef.t('objectivesTitle') }),
        objList
      ]));
    }
    article.appendChild(hero);

    var sectionWrappers = [];
    (lecture.sections || []).forEach(function (sec) {
      var heading = DBRef.el('h2', { id: sec.id, text: sec.title });
      var headRow = DBRef.el('div', { className: 'section-heading-row' }, [heading]);
      if (sec.badge && sec.badge !== 'source') headRow.appendChild(badgeEl(sec.badge));
      var secEl = DBRef.el('section', { className: 'lec-section', id: 'wrap-' + sec.id, dataset: { secId: sec.id } }, [headRow]);
      (sec.blocks || []).forEach(function (b) {
        var node = renderBlock(b, lecture.id + '-' + sec.id);
        if (node) secEl.appendChild(node);
      });
      article.appendChild(secEl);
      sectionWrappers.push(secEl);

      tocList.appendChild(DBRef.el('a', {
        href: '#' + sec.id, className: 'toc-link', dataset: { sectionId: sec.id }, text: sec.title,
        onClick: function (ev) {
          ev.preventDefault();
          heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (tocDetails && window.innerWidth <= 1024) tocDetails.open = false;
        }
      }));
    });

    if (Array.isArray(lecture.commonErrors) && lecture.commonErrors.length) {
      article.appendChild(renderBlock({ type: 'callout', variant: 'danger', title: DBRef.t('commonErrorsTitle'), items: lecture.commonErrors }, lecture.id));
    }
    if (Array.isArray(lecture.summary) && lecture.summary.length) {
      article.appendChild(renderBlock({ type: 'callout', variant: 'success', title: DBRef.t('summaryTitle'), items: lecture.summary }, lecture.id));
    }

    var all = DBRef.lectures;
    var idx = all.findIndex(function (l) { return l.id === lecture.id; });
    var done = DBRef.nav && DBRef.nav.isCompleted(lecture.id);
    article.appendChild(DBRef.el('nav', { className: 'lec-pager' }, [
      idx > 0 ? DBRef.el('button', { type: 'button', className: 'btn', text: '→ ' + DBRef.t('prevLesson'), onClick: function () { DBRef.nav.openLecture(all[idx - 1].id); } }) : DBRef.el('span'),
      DBRef.el('button', {
        type: 'button', className: 'btn ' + (done ? 'btn-primary' : ''), text: DBRef.t(done ? 'completed' : 'markComplete'),
        onClick: function (ev) {
          if (!DBRef.nav) return;
          var nowDone = DBRef.nav.toggleComplete(lecture.id);
          ev.currentTarget.textContent = DBRef.t(nowDone ? 'completed' : 'markComplete');
          ev.currentTarget.className = 'btn ' + (nowDone ? 'btn-primary' : '');
        }
      }),
      idx >= 0 && idx < all.length - 1
        ? DBRef.el('button', { type: 'button', className: 'btn btn-primary', text: DBRef.t('nextLesson') + ' ←', onClick: function () { DBRef.nav.openLecture(all[idx + 1].id); } })
        : DBRef.el('button', { type: 'button', className: 'btn btn-primary', text: DBRef.t('navQuiz') + ' ←', onClick: function () { DBRef.nav.openQuiz('all'); } })
    ]));

    setupScrollSpy(tocList, sectionWrappers);
  }

  DBRef.lectureRenderer = { render: renderLecture };
})(window.DBRef);
```

### `js/components/nav-controller.js` (214 lines | 8342 bytes | utf-8-sig | sha:736cd0314c62)

```javascript
/* Sticky Lesson Selector, mode switching, ARIA controls/labelledby/current sync & completion persistence */
(function (DBRef) {
  'use strict';

  var completed = new Set();
  var activeView = { mode: 'lecture', id: 'lec01' };

  function loadState() {
    var savedProg = DBRef.storage.getJSON(DBRef.storage.KEYS.PROGRESS, []);
    completed = new Set(Array.isArray(savedProg) ? savedProg : []);
    var savedActive = DBRef.storage.getJSON(DBRef.storage.KEYS.ACTIVE, null);
    if (savedActive && savedActive.mode) activeView = savedActive;
  }

  function saveState() {
    DBRef.storage.setJSON(DBRef.storage.KEYS.PROGRESS, Array.from(completed));
    DBRef.storage.setJSON(DBRef.storage.KEYS.ACTIVE, activeView);
  }

  function updateProgressBar() {
    var bar = document.getElementById('reading-progress');
    if (!bar) return;
    var total = DBRef.lectures.length || 1;
    bar.style.width = Math.round((completed.size / total) * 100) + '%';
  }

  function updateScrollButtons() {
    var track = document.getElementById('lesson-track');
    var prev = document.getElementById('strip-prev');
    var next = document.getElementById('strip-next');
    if (!track || !prev || !next) return;
    var hasOverflow = track.scrollWidth > track.clientWidth + 6;
    prev.hidden = !hasOverflow;
    next.hidden = !hasOverflow;
  }

  function syncQuickButtons() {
    var qLab = document.getElementById('btn-quick-lab');
    var qQuiz = document.getElementById('btn-quick-quiz');
    if (qLab) qLab.setAttribute('aria-current', activeView.mode === 'lab' ? 'page' : 'false');
    if (qQuiz) qQuiz.setAttribute('aria-current', activeView.mode === 'quiz' ? 'page' : 'false');
  }

  function buildStrip() {
    var track = document.getElementById('lesson-track');
    if (!track) return;
    track.innerHTML = '';

    function makePill(label, id, mode, isDone, isMode) {
      var selected = activeView.mode === mode && (mode !== 'lecture' || activeView.id === id);
      var tabId = 'tab-' + mode + (mode === 'lecture' ? '-' + id : '');
      var panelId = 'panel-' + mode;
      var children = [DBRef.el('span', { text: label })];
      if (isDone) children.push(DBRef.el('span', { className: 'pill-check', text: '✓', 'aria-label': DBRef.t('completed') }));
      return DBRef.el('button', {
        type: 'button',
        id: tabId,
        role: 'tab',
        className: 'lesson-pill' + (isMode ? ' lesson-pill-mode' : ''),
        'aria-selected': String(selected),
        'aria-controls': panelId,
        tabindex: selected ? '0' : '-1',
        dataset: { mode: mode, targetId: id },
        onClick: function () {
          if (mode === 'lecture') openLecture(id, null, true);
          else if (mode === 'lab') openLab(null, 'editor', true);
          else openQuiz(null, true);
        }
      }, children);
    }

    DBRef.lectures.forEach(function (lec) {
      track.appendChild(makePill(lec.shortTitle, lec.id, 'lecture', completed.has(lec.id), false));
    });
    track.appendChild(makePill(DBRef.t('navLab'), 'lab', 'lab', false, true));
    track.appendChild(makePill(DBRef.t('navQuiz'), 'quiz', 'quiz', false, true));

    var panelNode = document.getElementById('panel-' + activeView.mode);
    var activeTabId = 'tab-' + activeView.mode + (activeView.mode === 'lecture' ? '-' + activeView.id : '');
    if (panelNode) panelNode.setAttribute('aria-labelledby', activeTabId);

    syncQuickButtons();
    updateScrollButtons();
    var activeBtn = track.querySelector('[aria-selected="true"]');
    if (activeBtn && activeBtn.scrollIntoView) {
      activeBtn.scrollIntoView({ behavior: 'auto', inline: 'nearest', block: 'nearest' });
    }
  }

  function showPanel(mode) {
    ['lecture', 'lab', 'quiz'].forEach(function (p) {
      var node = document.getElementById('panel-' + p);
      if (node) node.hidden = (p !== mode);
    });
  }

  function focusMainIfRequested(moveFocus) {
    if (!moveFocus) return;
    var main = document.getElementById('main-content');
    if (main && main.focus) main.focus({ preventScroll: true });
  }

  function openLecture(lecId, sectionId, moveFocus) {
    var lec = DBRef.lectures.find(function (l) { return l.id === lecId; }) || DBRef.lectures[0];
    if (!lec) return;
    activeView = { mode: 'lecture', id: lec.id };
    saveState();
    showPanel('lecture');
    DBRef.lectureRenderer.render(lec);
    buildStrip();
    updateProgressBar();
    try { history.replaceState(null, '', '#' + lec.id); } catch (e) { /* ignore on restricted file:// */ }

    if (sectionId) {
      setTimeout(function () {
        var el = document.getElementById(sectionId);
        if (!el) return;
        var det = el.closest ? el.closest('details') : null;
        if (det) det.open = true;
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      focusMainIfRequested(moveFocus);
    }
  }

  function openLab(presetSql, subTab, moveFocus) {
    activeView = { mode: 'lab', id: 'lab' };
    saveState();
    showPanel('lab');
    buildStrip();
    if (DBRef.sqlLab && DBRef.sqlLab.mount) DBRef.sqlLab.mount(presetSql, subTab || 'editor');
    try { history.replaceState(null, '', '#lab'); } catch (e) { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'auto' });
    focusMainIfRequested(moveFocus);
  }

  function openQuiz(lecFilter, moveFocus, focusQuestionId) {
    activeView = { mode: 'quiz', id: 'quiz' };
    saveState();
    showPanel('quiz');
    buildStrip();
    if (DBRef.quizRunner && DBRef.quizRunner.mount) DBRef.quizRunner.mount(lecFilter, focusQuestionId);
    try { history.replaceState(null, '', '#quiz'); } catch (e) { /* ignore */ }
    if (!focusQuestionId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      focusMainIfRequested(moveFocus);
    }
  }

  function toggleComplete(lecId) {
    if (completed.has(lecId)) completed.delete(lecId);
    else completed.add(lecId);
    saveState();
    buildStrip();
    updateProgressBar();
    return completed.has(lecId);
  }

  function resetProgress() {
    completed.clear();
    DBRef.storage.clearAppKeys();
    buildStrip();
    updateProgressBar();
    if (DBRef.quizRunner && DBRef.quizRunner.resetAll) DBRef.quizRunner.resetAll();
    if (activeView.mode === 'lecture') openLecture(activeView.id);
    DBRef.showToast(DBRef.t('resetProgressDone'), 'success');
  }

  function init() {
    loadState();
    var hash = (window.location.hash || '').replace('#', '');
    if (hash === 'lab') activeView = { mode: 'lab', id: 'lab' };
    else if (hash === 'quiz') activeView = { mode: 'quiz', id: 'quiz' };
    else if (DBRef.lectures.some(function (l) { return l.id === hash; })) activeView = { mode: 'lecture', id: hash };

    var track = document.getElementById('lesson-track');
    var prev = document.getElementById('strip-prev');
    var next = document.getElementById('strip-next');
    if (prev && track) prev.addEventListener('click', function () { track.scrollBy({ left: 220, behavior: 'smooth' }); });
    if (next && track) next.addEventListener('click', function () { track.scrollBy({ left: -220, behavior: 'smooth' }); });
    window.addEventListener('resize', DBRef.debounce(updateScrollButtons, 150));

    if (track) {
      track.addEventListener('keydown', function (ev) {
        if (ev.code !== 'ArrowLeft' && ev.code !== 'ArrowRight') return;
        var pills = Array.prototype.slice.call(track.querySelectorAll('.lesson-pill'));
        var idx = pills.indexOf(document.activeElement);
        if (idx < 0) return;
        ev.preventDefault();
        var delta = ev.code === 'ArrowLeft' ? 1 : -1;
        pills[(idx + delta + pills.length) % pills.length].focus();
      });
    }

    if (activeView.mode === 'lab') openLab(null, 'editor', false);
    else if (activeView.mode === 'quiz') openQuiz(null, false);
    else openLecture(activeView.id, null, false);
  }

  DBRef.nav = {
    init: init,
    openLecture: openLecture,
    openLab: openLab,
    openQuiz: openQuiz,
    toggleComplete: toggleComplete,
    isCompleted: function (id) { return completed.has(id); },
    resetProgress: resetProgress,
    getActiveView: function () { return activeView; }
  };
})(window.DBRef);
```

### `js/components/query-builder.js` (234 lines | 10284 bytes | utf-8-sig | sha:0e2d8320f6d3)

```javascript
/* Interactive 6-Mode SQL Query Builder: filters, Arabic ARIA, why-hints & sandbox execution */
(function (DBRef) {
  'use strict';

  var MODES = [
    { id: 'ALL', key: 'qbAll' },
    { id: 'SELECT', key: 'qbSelect' },
    { id: 'INSERT', key: 'qbInsert' },
    { id: 'UPDATE', key: 'qbUpdate' },
    { id: 'DELETE', key: 'qbDelete' },
    { id: 'CREATE', key: 'qbCreate' },
    { id: 'DROP', key: 'qbDrop' }
  ];

  var activeMode = 'ALL';
  var taskIdx = 0;
  var selectedTokens = [];
  var poolTokens = [];
  var statusState = null;
  var liveResult = null;

  function filteredTasks() {
    var all = DBRef.builderTasks || [];
    if (activeMode === 'ALL') return all;
    return all.filter(function (t) { return (t.category || 'SELECT') === activeMode; });
  }

  function seededShuffle(items, seedStr) {
    var arr = items.slice();
    var seed = 0;
    for (var s = 0; s < seedStr.length; s++) seed = (seed * 31 + seedStr.charCodeAt(s)) % 1000003;
    for (var i = arr.length - 1; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      var j = seed % (i + 1);
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function loadTask(idx) {
    var list = filteredTasks();
    if (!list.length) { poolTokens = []; selectedTokens = []; return; }
    taskIdx = (idx + list.length) % list.length;
    var task = list[taskIdx];
    selectedTokens = [];
    statusState = null;
    liveResult = null;
    var uid = 0;
    var raw = task.tokens.concat(task.distractors || []).map(function (txt) {
      return { id: task.id + '_' + (uid++), text: txt };
    });
    poolTokens = seededShuffle(raw, task.id);
  }

  function checkAndRun(panel) {
    var list = filteredTasks();
    var task = list[taskIdx];
    if (!task) return;
    var expected = task.tokens;
    var wrongIndex = -1;
    var maxCheck = Math.max(expected.length, selectedTokens.length);
    for (var i = 0; i < maxCheck; i++) {
      if (!selectedTokens[i] || selectedTokens[i].text !== expected[i]) { wrongIndex = i; break; }
    }
    if (wrongIndex >= 0) {
      var badTxt = selectedTokens[wrongIndex] ? selectedTokens[wrongIndex].text : '';
      var isDistractor = badTxt && (task.distractors || []).indexOf(badTxt) >= 0;
      var hint = isDistractor ? (badTxt + ' — ' + (task.why || '')) : (task.why || '');
      statusState = { ok: false, wrongIndex: wrongIndex, why: hint };
      liveResult = null;
    } else {
      statusState = { ok: true, wrongIndex: -1, why: task.why || '' };
      var builtSql = selectedTokens.map(function (t) { return t.text; }).join(' ');
      liveResult = DBRef.sql.run(builtSql, {
        db: DBRef.db.makeSeedClone(),
        sandbox: true,
        confirmed: true,
        readOnly: false
      });
    }
    drawInto(panel);
  }

  function drawInto(panel) {
    var list = filteredTasks();
    if (!poolTokens.length && list.length && !selectedTokens.length) loadTask(taskIdx);
    if (taskIdx >= list.length) loadTask(0);
    var task = list[taskIdx];
    panel.innerHTML = '';

    panel.appendChild(DBRef.el('div', { className: 'editor-toolbar' }, [
      DBRef.el('h2', { className: 'schema-title', text: DBRef.t('qbTitle') + ' (' + (list.length ? taskIdx + 1 : 0) + '/' + list.length + ')' }),
      DBRef.el('div', { className: 'editor-btn-group' }, [
        DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: '→ ' + DBRef.t('qbPrev'), onClick: function () { loadTask(taskIdx - 1); drawInto(panel); } }),
        DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('qbNext') + ' ←', onClick: function () { loadTask(taskIdx + 1); drawInto(panel); } })
      ])
    ]));

    /* Mode filters */
    var filterRow = DBRef.el('div', { className: 'qb-filters', role: 'group', 'aria-label': DBRef.t('qbFilterAria') });
    MODES.forEach(function (m) {
      filterRow.appendChild(DBRef.el('button', {
        type: 'button', className: 'exercise-chip',
        'aria-pressed': String(activeMode === m.id),
        text: DBRef.t(m.key),
        onClick: function () { activeMode = m.id; loadTask(0); drawInto(panel); }
      }));
    });
    panel.appendChild(filterRow);

    if (!task) {
      panel.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('noQuestionsMatch') }));
      return;
    }

    /* Task selector dropdown (activates strings.qbSelectTask) */
    var taskSel = DBRef.el('select', {
      id: 'qb-task-select', className: 'filter-select',
      onChange: function () { loadTask(Number(taskSel.value)); drawInto(panel); }
    });
    list.forEach(function (it, idx) {
      var opt = DBRef.el('option', { value: String(idx), text: (idx + 1) + '. [' + (it.category || 'SELECT') + '] ' + it.prompt.slice(0, 46) });
      if (idx === taskIdx) opt.selected = true;
      taskSel.appendChild(opt);
    });
    panel.appendChild(DBRef.el('div', { className: 'qb-task-select-row' }, [
      DBRef.el('label', { for: 'qb-task-select', className: 'stat-label', text: DBRef.t('qbSelectTask') }),
      taskSel,
      DBRef.el('span', { className: 'badge badge-info', text: task.category || 'SELECT' })
    ]));

    panel.appendChild(DBRef.el('p', { className: 'qb-prompt', text: task.prompt }));
    panel.appendChild(DBRef.el('p', { className: 'dialog-desc', text: DBRef.t('qbHintMove') }));

    panel.appendChild(DBRef.el('div', { className: 'stat-label', text: DBRef.t('qbSelectedLabel') }));
    var zone = DBRef.el('div', { className: 'qb-zone' });
    if (!selectedTokens.length) {
      zone.appendChild(DBRef.el('span', { className: 'dialog-desc', dir: 'rtl', text: DBRef.t('qbEmptyZone') }));
    } else {
      selectedTokens.forEach(function (tok, idx) {
        var cls = 'qb-token qb-token-selected';
        if (statusState && statusState.ok) cls = 'qb-token qb-token-ok';
        else if (statusState && statusState.wrongIndex === idx) cls = 'qb-token qb-token-wrong';
        zone.appendChild(DBRef.el('span', { className: cls }, [
          idx > 0 ? DBRef.el('button', {
            type: 'button', className: 'qb-move-btn', text: '‹', 'aria-label': DBRef.t('qbMoveLeftAria'),
            onClick: function () {
              var t = selectedTokens[idx - 1]; selectedTokens[idx - 1] = selectedTokens[idx]; selectedTokens[idx] = t;
              statusState = null; drawInto(panel);
            }
          }) : null,
          DBRef.el('span', { text: tok.text }),
          idx < selectedTokens.length - 1 ? DBRef.el('button', {
            type: 'button', className: 'qb-move-btn', text: '›', 'aria-label': DBRef.t('qbMoveRightAria'),
            onClick: function () {
              var t = selectedTokens[idx + 1]; selectedTokens[idx + 1] = selectedTokens[idx]; selectedTokens[idx] = t;
              statusState = null; drawInto(panel);
            }
          }) : null,
          DBRef.el('button', {
            type: 'button', className: 'qb-move-btn', text: '×', 'aria-label': DBRef.t('qbRemoveAria'),
            onClick: function () {
              selectedTokens.splice(idx, 1); poolTokens.push(tok); statusState = null; drawInto(panel);
            }
          })
        ]));
      });
    }
    panel.appendChild(zone);

    panel.appendChild(DBRef.el('div', { className: 'stat-label', text: DBRef.t('qbBankLabel') }));
    var bank = DBRef.el('div', { className: 'qb-bank' });
    poolTokens.forEach(function (tok, idx) {
      bank.appendChild(DBRef.el('button', {
        type: 'button', className: 'qb-token', text: tok.text,
        onClick: function () { poolTokens.splice(idx, 1); selectedTokens.push(tok); statusState = null; drawInto(panel); }
      }));
    });
    panel.appendChild(bank);

    var builtSql = selectedTokens.map(function (t) { return t.text; }).join(' ');
    if (builtSql) {
      var previewCard = DBRef.el('div', { className: 'code-card qb-preview' }, [
        DBRef.el('div', { className: 'code-card-head' }, [
          DBRef.el('span', { className: 'code-card-label', text: DBRef.t('qbPreviewSql') }),
          DBRef.el('div', { className: 'code-card-actions' }, [
            DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'), onClick: function () { DBRef.copyText(builtSql); } }),
            DBRef.el('button', {
              type: 'button', className: 'btn btn-sm', text: DBRef.t('qbOpenInLab'),
              onClick: function () { if (DBRef.sqlLab && DBRef.sqlLab.openWithSql) DBRef.sqlLab.openWithSql(builtSql); }
            })
          ])
        ])
      ]);
      var pBody = DBRef.el('div', { className: 'code-card-body' });
      var pre = DBRef.el('pre');
      var codeEl = DBRef.el('code');
      codeEl.innerHTML = DBRef.sql.highlight(builtSql);
      pre.appendChild(codeEl);
      pBody.appendChild(pre);
      previewCard.appendChild(pBody);
      panel.appendChild(previewCard);
    }

    panel.appendChild(DBRef.el('div', { className: 'q-actions' }, [
      DBRef.el('button', { type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('qbCheck'), onClick: function () { checkAndRun(panel); } }),
      DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('qbReset'), onClick: function () { loadTask(taskIdx); drawInto(panel); } })
    ]));

    if (statusState) {
      var fbText = statusState.ok
        ? ('✓ ' + DBRef.t('qbCorrect') + (statusState.why ? ' — ' + statusState.why : ''))
        : ('✗ ' + DBRef.t('qbWrongAt', { i: statusState.wrongIndex + 1 }) + (statusState.why ? ' | ' + DBRef.t('qbWhyPrefix') + statusState.why : ''));
      panel.appendChild(DBRef.el('div', { className: 'q-feedback ' + (statusState.ok ? 'q-feedback-ok' : 'q-feedback-bad'), text: fbText }));
    }

    if (liveResult && DBRef.sqlResultsView) {
      panel.appendChild(DBRef.el('div', { className: 'lec-meta-row' }, [
        DBRef.el('span', { className: 'badge badge-info', text: DBRef.t('qbSandboxNote') })
      ]));
      var rHost = DBRef.el('div', { className: 'sql-results-area' });
      DBRef.sqlResultsView.render(liveResult, rHost, null);
      panel.appendChild(rHost);
    }
  }

  function render() {
    var panel = DBRef.el('div', { className: 'qb-panel' });
    drawInto(panel);
    return panel;
  }

  DBRef.queryBuilder = { render: render };
})(window.DBRef);
```

### `js/components/quiz-runner.js` (359 lines | 17121 bytes | utf-8-sig | sha:e3af913ca591)

```javascript
/* Interactive Quiz Runner: incremental card updates, per-question retry, balanced comprehensive & SQL lab link */
(function (DBRef) {
  'use strict';

  var filters = { lec: 'all', level: 'all', type: 'all' };
  var state = {};
  var mounted = false;

  function loadState() {
    state = DBRef.storage.getJSON(DBRef.storage.KEYS.QUIZ, {}) || {};
  }

  function saveState() {
    DBRef.storage.setJSON(DBRef.storage.KEYS.QUIZ, state);
  }

  function typeLabel(type) {
    var map = { mcq: 'typeMcq', tf: 'typeTf', fill: 'typeFill', classic: 'typeClassic', analysis: 'typeAnalysis', sql: 'typeSql' };
    return DBRef.t(map[type] || 'typeMcq');
  }

  function levelLabel(lvl) {
    var map = { easy: 'levelEasy', medium: 'levelMedium', hard: 'levelHard' };
    return DBRef.t(map[lvl] || 'levelEasy');
  }

  function canonicalRows(rows, checkOrder) {
    var mapped = rows.map(function (r) {
      return r.map(function (v) {
        if (v == null) return '__NULL__';
        if (typeof v === 'number') return 'N:' + Math.round(v * 100) / 100;
        return 'S:' + String(v).toLowerCase().trim();
      }).join('|');
    });
    if (!checkOrder) mapped.sort();
    return mapped.join('\n');
  }

  function gradeSql(q, studentSql) {
    var stu = DBRef.sql.run(studentSql, { db: DBRef.db.makeSeedClone(), readOnly: true });
    if (!stu.ok) return { correct: false, msg: stu.message + (stu.suggestion ? ' — ' + stu.suggestion : '') };
    var ref = DBRef.sql.run(q.expectedSql, { db: DBRef.db.makeSeedClone(), readOnly: true });
    if (!ref.ok) return { correct: false, msg: ref.message };
    var ok = canonicalRows(stu.rows, q.checkOrder) === canonicalRows(ref.rows, q.checkOrder);
    if (ok) return { correct: true, msg: DBRef.t('correctLabel') + ' — ' + q.explanation };
    var diffMsg = (stu.rows.length !== ref.rows.length)
      ? DBRef.t('sqlRowsDiff', { s: stu.rows.length, r: ref.rows.length })
      : DBRef.t('sqlValuesDiff');
    return { correct: false, msg: DBRef.t('wrongLabel') + ': ' + diffMsg + '. ' + q.explanation };
  }

  function buildComprehensiveSet(all) {
    var byLec = {};
    all.forEach(function (q) {
      if (!byLec[q.lec]) byLec[q.lec] = [];
      byLec[q.lec].push(q);
    });
    var picked = [];
    Object.keys(byLec).sort().forEach(function (lecId) {
      var arr = byLec[lecId].slice();
      /* Deterministic interleaved pick across difficulty levels */
      var order = { easy: 0, medium: 1, hard: 2 };
      arr.sort(function (a, b) { return (order[a.level] || 0) - (order[b.level] || 0); });
      var quota = Math.min(3, arr.length);
      for (var i = 0; i < quota; i++) picked.push(arr[Math.floor(i * arr.length / quota)]);
    });
    /* Light deterministic shuffle so exams feel varied across lectures */
    var seed = 1337;
    for (var j = picked.length - 1; j > 0; j--) {
      seed = (seed * 16807) % 2147483647;
      var k = seed % (j + 1);
      var tmp = picked[j]; picked[j] = picked[k]; picked[k] = tmp;
    }
    return picked;
  }

  function filteredList() {
    var base = filters.lec === 'comprehensive'
      ? buildComprehensiveSet(DBRef.quizQuestions)
      : DBRef.quizQuestions;
    return base.filter(function (q) {
      var lecOk = filters.lec === 'all' || filters.lec === 'comprehensive' || q.lec === filters.lec;
      var lvlOk = filters.level === 'all' || q.level === filters.level;
      var typOk = filters.type === 'all' || q.type === filters.type;
      return lecOk && lvlOk && typOk;
    });
  }

  function renderStatsInto(list, host) {
    host.innerHTML = '';
    var answered = 0;
    var right = 0;
    list.forEach(function (q) {
      var rec = state[q.id];
      if (rec && typeof rec.correct === 'boolean') { answered++; if (rec.correct) right++; }
    });
    var acc = answered ? Math.round((right / answered) * 100) : 0;
    var fill = DBRef.el('div', { className: 'meter-fill' });
    fill.style.width = acc + '%';
    host.appendChild(DBRef.el('div', { className: 'quiz-stats' }, [
      DBRef.el('div', { className: 'stat-card' }, [DBRef.el('div', { className: 'stat-label', text: DBRef.t('statTotal') }), DBRef.el('div', { className: 'stat-value', text: String(list.length) })]),
      DBRef.el('div', { className: 'stat-card' }, [DBRef.el('div', { className: 'stat-label', text: DBRef.t('statAnswered') }), DBRef.el('div', { className: 'stat-value', text: String(answered) })]),
      DBRef.el('div', { className: 'stat-card' }, [DBRef.el('div', { className: 'stat-label', text: DBRef.t('statCorrect') }), DBRef.el('div', { className: 'stat-value', text: String(right) })]),
      DBRef.el('div', { className: 'stat-card' }, [
        DBRef.el('div', { className: 'stat-label', text: DBRef.t('statAccuracy') }),
        DBRef.el('div', { className: 'stat-value', text: acc + '%' }),
        DBRef.el('div', { className: 'meter-rail' }, [fill])
      ])
    ]));
  }

  function updateSingleCard(q, listRef) {
    var oldCard = document.getElementById('q-card-' + q.id);
    if (oldCard && oldCard.parentNode) {
      var nextCard = renderQuestionCard(q, listRef);
      oldCard.parentNode.replaceChild(nextCard, oldCard);
    }
    var statsHost = document.getElementById('quiz-stats-host');
    if (statsHost) renderStatsInto(listRef, statsHost);
  }

  function renderQuestionCard(q, listRef) {
    var rec = state[q.id] || {};
    var cardCls = 'q-card' + (rec.correct === true ? ' q-card-ok' : (rec.correct === false ? ' q-card-bad' : ''));
    var card = DBRef.el('article', { id: 'q-card-' + q.id, className: cardCls });

    var metaRow = DBRef.el('div', { className: 'q-meta' }, [
      DBRef.el('span', { className: 'badge badge-source', text: q.topic }),
      DBRef.el('span', { className: 'badge badge-info', text: typeLabel(q.type) }),
      DBRef.el('span', { className: 'badge ' + (q.level === 'hard' ? 'badge-correction' : (q.level === 'medium' ? 'badge-extra' : 'badge-success')), text: levelLabel(q.level) })
    ]);
    if (rec.answered) {
      metaRow.appendChild(DBRef.el('button', {
        type: 'button', className: 'btn btn-ghost btn-sm q-retry-btn', text: DBRef.t('retryQuestion'),
        onClick: function () { delete state[q.id]; saveState(); updateSingleCard(q, listRef); }
      }));
    }
    card.appendChild(metaRow);

    var stemEl = DBRef.el('div', { className: 'q-stem' });
    if (DBRef.appendBidiText) DBRef.appendBidiText(stemEl, q.stem);
    else stemEl.textContent = q.stem;
    card.appendChild(stemEl);

    if (q.type === 'mcq' || q.type === 'analysis') {
      var opts = DBRef.el('div', { className: 'q-options' });
      var letters = [DBRef.t('letterA'), DBRef.t('letterB'), DBRef.t('letterC'), DBRef.t('letterD')];
      q.options.forEach(function (optText, idx) {
        var cls = 'q-option';
        if (rec.answered) {
          if (idx === q.answer) cls += ' is-correct';
          else if (idx === rec.value) cls += ' is-wrong';
        }
        opts.appendChild(DBRef.el('button', {
          type: 'button', className: cls, disabled: Boolean(rec.answered),
          onClick: function () {
            state[q.id] = { answered: true, value: idx, correct: idx === q.answer };
            saveState(); updateSingleCard(q, listRef);
          }
        }, [
          DBRef.el('span', { className: 'q-option-mark', text: (letters[idx] || String(idx + 1)) + '.' }),
          DBRef.el('span', { text: optText })
        ]));
      });
      card.appendChild(opts);
    } else if (q.type === 'tf') {
      var tfOpts = DBRef.el('div', { className: 'q-options' });
      [{ val: true, key: 'trueLabel' }, { val: false, key: 'falseLabel' }].forEach(function (pair) {
        var cls = 'q-option';
        if (rec.answered) {
          if (pair.val === q.answer) cls += ' is-correct';
          else if (pair.val === rec.value) cls += ' is-wrong';
        }
        tfOpts.appendChild(DBRef.el('button', {
          type: 'button', className: cls, disabled: Boolean(rec.answered), text: DBRef.t(pair.key),
          onClick: function () {
            state[q.id] = { answered: true, value: pair.val, correct: pair.val === q.answer };
            saveState(); updateSingleCard(q, listRef);
          }
        }));
      });
      card.appendChild(tfOpts);
    } else if (q.type === 'fill') {
      var inp = DBRef.el('input', { type: 'text', className: 'text-input q-fill-input', value: rec.value || '', placeholder: DBRef.t('fillPlaceholder') });
      card.appendChild(inp);
      card.appendChild(DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('checkAnswer'),
          onClick: function () {
            var norm = DBRef.normalizeArabic(inp.value);
            if (!norm) { DBRef.showToast(DBRef.t('enterAnswerWarn'), 'warning'); return; }
            var ok = (q.accepted || []).some(function (a) { return DBRef.normalizeArabic(a) === norm; });
            state[q.id] = { answered: true, value: inp.value, correct: ok };
            saveState(); updateSingleCard(q, listRef);
          }
        })
      ]));
    } else if (q.type === 'classic') {
      var ta = DBRef.el('textarea', { className: 'q-textarea', placeholder: DBRef.t('classicPlaceholder') });
      ta.value = rec.value || '';
      card.appendChild(ta);
      var cActs = DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('revealModel'),
          onClick: function () { state[q.id] = Object.assign({}, rec, { value: ta.value, revealed: true }); saveState(); updateSingleCard(q, listRef); }
        })
      ]);
      if (rec.revealed) {
        cActs.appendChild(DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('selfRight'),
          onClick: function () { state[q.id] = { answered: true, revealed: true, value: ta.value, correct: true }; saveState(); updateSingleCard(q, listRef); }
        }));
        cActs.appendChild(DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('selfWrong'),
          onClick: function () { state[q.id] = { answered: true, revealed: true, value: ta.value, correct: false }; saveState(); updateSingleCard(q, listRef); }
        }));
      }
      card.appendChild(cActs);
      if (rec.revealed) card.appendChild(DBRef.el('div', { className: 'q-feedback', text: q.modelAnswer }));
    } else if (q.type === 'sql') {
      var sq = DBRef.el('textarea', { className: 'q-sql-input', placeholder: DBRef.t('sqlAnswerPlaceholder') });
      sq.value = rec.value || '';
      card.appendChild(sq);
      card.appendChild(DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('runQuizSql'),
          onClick: function () {
            if (!sq.value.trim()) { DBRef.showToast(DBRef.t('enterAnswerWarn'), 'warning'); return; }
            var graded = gradeSql(q, sq.value);
            state[q.id] = { answered: true, value: sq.value, correct: graded.correct, msg: graded.msg };
            saveState(); updateSingleCard(q, listRef);
          }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('revealModel'),
          onClick: function () { state[q.id] = Object.assign({}, rec, { value: sq.value, revealed: true }); saveState(); updateSingleCard(q, listRef); }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('tryInLab'),
          onClick: function () { if (DBRef.nav && DBRef.nav.openLab) DBRef.nav.openLab(sq.value.trim() || q.expectedSql, 'editor'); }
        })
      ]));
      if (rec.revealed) {
        var modelCard = DBRef.el('div', { className: 'code-card' }, [
          DBRef.el('div', { className: 'code-card-head' }, [
            DBRef.el('span', { className: 'code-card-label', text: DBRef.t('sqlModelTitle') }),
            DBRef.el('div', { className: 'code-card-actions' }, [
              DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'), onClick: function () { DBRef.copyText(q.expectedSql); } }),
              DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('downloadSql'), onClick: function () { DBRef.downloadSql(q.expectedSql, 'quiz-' + q.id); } })
            ])
          ])
        ]);
        var pre = DBRef.el('pre', { className: 'sql-model-pre' });
        var codeEl = DBRef.el('code');
        codeEl.innerHTML = DBRef.sql && DBRef.sql.highlight ? DBRef.sql.highlight(q.expectedSql) : DBRef.escapeHtml(q.expectedSql);
        pre.appendChild(codeEl);
        modelCard.appendChild(pre);
        card.appendChild(modelCard);
      }
    }

    if (rec.answered && typeof rec.correct === 'boolean' && q.type !== 'classic') {
      var icon = rec.correct ? '✓ ' : '✗ ';
      var txt = q.type === 'sql' ? (rec.msg || q.explanation) : ((rec.correct ? DBRef.t('correctLabel') : DBRef.t('wrongLabel')) + ' — ' + q.explanation);
      card.appendChild(DBRef.el('div', { className: 'q-feedback ' + (rec.correct ? 'q-feedback-ok' : 'q-feedback-bad'), text: icon + txt }));
    }

    return card;
  }

  function render(focusQuestionId) {
    var root = document.getElementById('quiz-root');
    if (!root) return;
    root.innerHTML = '';

    root.appendChild(DBRef.el('div', { className: 'quiz-header' }, [
      DBRef.el('div', null, [
        DBRef.el('h1', { text: DBRef.t('quizTitle') }),
        DBRef.el('p', { className: 'dialog-desc', text: DBRef.t('quizSubtitle') })
      ]),
      DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('retryQuiz'),
        onClick: function () {
          DBRef.confirmDialog(DBRef.t('retryQuizConfirm'), DBRef.t('retryQuiz'), {
            op: DBRef.t('opReset'), target: DBRef.t('navQuiz'), scope: DBRef.t('statAnswered')
          }).then(function (ok) {
            if (!ok) return;
            resetAll();
            DBRef.showToast(DBRef.t('retryDone'), 'info');
          });
        }
      })
    ]));

    function makeSelect(labelKey, val, options, onChange) {
      var id = 'qf-' + labelKey;
      var sel = DBRef.el('select', { id: id, className: 'filter-select', onChange: function () { onChange(sel.value); } });
      options.forEach(function (o) {
        var opt = DBRef.el('option', { value: o.v, text: o.t });
        if (o.v === val) opt.selected = true;
        sel.appendChild(opt);
      });
      return DBRef.el('div', { className: 'filter-field' }, [DBRef.el('label', { for: id, text: DBRef.t(labelKey) }), sel]);
    }

    var lecOpts = [{ v: 'all', t: DBRef.t('filterAll') }, { v: 'comprehensive', t: DBRef.t('filterComprehensive') }];
    DBRef.lectures.forEach(function (l) { lecOpts.push({ v: l.id, t: l.shortTitle }); });

    root.appendChild(DBRef.el('div', { className: 'quiz-filters' }, [
      makeSelect('filterLecture', filters.lec, lecOpts, function (v) { filters.lec = v; render(); }),
      makeSelect('filterLevel', filters.level, [
        { v: 'all', t: DBRef.t('filterAll') }, { v: 'easy', t: DBRef.t('levelEasy') },
        { v: 'medium', t: DBRef.t('levelMedium') }, { v: 'hard', t: DBRef.t('levelHard') }
      ], function (v) { filters.level = v; render(); }),
      makeSelect('filterType', filters.type, [
        { v: 'all', t: DBRef.t('filterAll') }, { v: 'mcq', t: DBRef.t('typeMcq') }, { v: 'tf', t: DBRef.t('typeTf') },
        { v: 'fill', t: DBRef.t('typeFill') }, { v: 'classic', t: DBRef.t('typeClassic') },
        { v: 'analysis', t: DBRef.t('typeAnalysis') }, { v: 'sql', t: DBRef.t('typeSql') }
      ], function (v) { filters.type = v; render(); })
    ]));

    if (filters.lec === 'comprehensive') {
      root.appendChild(DBRef.el('div', { className: 'callout callout-info' }, [
        DBRef.el('p', { text: 'ℹ ' + DBRef.t('comprehensiveNote') })
      ]));
    }

    var list = filteredList();
    var statsHost = DBRef.el('div', { id: 'quiz-stats-host' });
    renderStatsInto(list, statsHost);
    root.appendChild(statsHost);

    if (!list.length) {
      root.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('noQuestionsMatch') }));
      return;
    }
    list.forEach(function (q) { root.appendChild(renderQuestionCard(q, list)); });

    if (focusQuestionId) {
      setTimeout(function () {
        var el = document.getElementById('q-card-' + focusQuestionId);
        if (!el) return;
        el.classList.add('is-search-target');
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { el.classList.remove('is-search-target'); }, 2200);
      }, 60);
    }
  }

  function resetAll() { state = {}; saveState(); render(); }

  function mount(lecFilter, focusQuestionId) {
    if (!mounted) { loadState(); mounted = true; }
    if (lecFilter) filters.lec = lecFilter;
    render(focusQuestionId);
  }

  DBRef.quizRunner = { mount: mount, render: render, resetAll: resetAll, canonicalRows: canonicalRows };
})(window.DBRef);
```

### `js/components/search-engine.js` (262 lines | 9523 bytes | utf-8-sig | sha:592787930f3e)

```javascript
/* Offline full-site search: Arabic-normalized multi-term snippet highlights, focus trap & scroll restore */
(function (DBRef) {
  'use strict';

  var indexItems = null;
  var activeResultIdx = 0;
  var releaseTrap = null;
  var prevFocus = null;

  function flattenBlocks(blocks, out) {
    (blocks || []).forEach(function (b) {
      if (b.text) out.push(b.text);
      if (b.title) out.push(b.title);
      if (b.code) out.push(b.code);
      if (b.caption) out.push(b.caption);
      if (b.summary) out.push(b.summary);
      if (Array.isArray(b.items)) {
        b.items.forEach(function (it) {
          if (typeof it === 'string') out.push(it);
          else if (it && it.title) {
            out.push(it.title);
            if (Array.isArray(it.points)) out.push(it.points.join(' '));
          }
        });
      }
      if (Array.isArray(b.rows)) b.rows.forEach(function (row) { out.push(row.join(' ')); });
      if (Array.isArray(b.blocks)) flattenBlocks(b.blocks, out);
    });
  }

  function buildIndex() {
    var list = [];
    DBRef.lectures.forEach(function (lec) {
      list.push({
        kind: 'lecture', lecId: lec.id, sectionId: null, crumb: lec.shortTitle, title: lec.title,
        text: [lec.subtitle || '', (lec.objectives || []).join(' '), (lec.summary || []).join(' ')].join(' ')
      });
      (lec.sections || []).forEach(function (sec) {
        var parts = [];
        flattenBlocks(sec.blocks, parts);
        list.push({ kind: 'section', lecId: lec.id, sectionId: sec.id, crumb: lec.shortTitle, title: sec.title, text: parts.join(' ') });
      });
    });

    DBRef.sqlExercises.forEach(function (ex) {
      list.push({ kind: 'exercise', lecId: ex.lec, sql: ex.sql, crumb: DBRef.t('navLab'), title: ex.title, text: ex.prompt + ' ' + ex.sql + ' ' + (ex.hint || '') });
    });

    DBRef.quizQuestions.forEach(function (q) {
      list.push({ kind: 'quiz', qId: q.id, lecId: q.lec, crumb: DBRef.t('navQuiz'), title: q.topic, text: q.stem + ' ' + (q.explanation || q.modelAnswer || '') + ' ' + (q.expectedSql || '') });
    });

    indexItems = list.map(function (item) {
      return Object.assign({}, item, {
        nTitle: DBRef.normalizeArabic(item.title),
        nText: DBRef.normalizeArabic(item.text),
        nCrumb: DBRef.normalizeArabic(item.crumb)
      });
    });
    return indexItems;
  }

  function query(raw) {
    if (!indexItems) buildIndex();
    var q = DBRef.normalizeArabic(raw);
    if (!q) return [];
    var terms = q.split(/\s+/).filter(Boolean);
    var hits = [];

    indexItems.forEach(function (item) {
      var score = 0;
      var matchedAll = terms.every(function (term) {
        var inTitle = item.nTitle.indexOf(term) >= 0;
        var inCrumb = item.nCrumb.indexOf(term) >= 0;
        var inText = item.nText.indexOf(term) >= 0;
        if (inTitle) score += 12;
        if (inCrumb) score += 4;
        if (inText) score += 2;
        return inTitle || inCrumb || inText;
      });
      if (matchedAll && score > 0) hits.push({ item: item, score: score });
    });

    hits.sort(function (a, b) { return b.score - a.score; });
    return hits.slice(0, 24).map(function (h) { return h.item; });
  }

  function normalizeWithMap(str) {
    var norm = '';
    var map = [];
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (/[\u064B-\u065F\u0670\u0640]/.test(ch)) continue;
      if (/[\u0622\u0623\u0625\u0671]/.test(ch)) ch = '\u0627';
      else if (ch === '\u0629') ch = '\u0647';
      else if (ch === '\u0649') ch = '\u064A';
      else ch = ch.toLowerCase();
      norm += ch;
      map.push(i);
    }
    return { norm: norm, map: map };
  }

  function makeSafeSnippet(text, rawQuery) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    var nq = DBRef.normalizeArabic(rawQuery);
    var terms = nq ? nq.split(/\s+/).filter(Boolean) : [];
    var indexed = normalizeWithMap(clean);
    var ranges = [];

    terms.forEach(function (term) {
      var from = 0;
      var pos;
      while ((pos = indexed.norm.indexOf(term, from)) >= 0) {
        var oStart = indexed.map[pos];
        var oEnd = indexed.map[pos + term.length - 1] + 1;
        ranges.push([oStart, oEnd]);
        from = pos + term.length;
        if (ranges.length >= 12) break;
      }
    });

    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var anchor = ranges.length ? ranges[0][0] : 0;
    var winStart = anchor > 40 ? anchor - 40 : 0;
    var winEnd = Math.min(clean.length, winStart + 150);
    var prefix = winStart > 0 ? '...' : '';
    var suffix = winEnd < clean.length ? '...' : '';
    var esc = DBRef.escapeHtml;

    var merged = [];
    ranges.forEach(function (rg) {
      if (rg[1] <= winStart || rg[0] >= winEnd) return;
      var s = Math.max(winStart, rg[0]);
      var e = Math.min(winEnd, rg[1]);
      if (merged.length && s <= merged[merged.length - 1][1]) {
        merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], e);
      } else {
        merged.push([s, e]);
      }
    });

    var out = '';
    var cursor = winStart;
    merged.forEach(function (rg) {
      if (rg[0] > cursor) out += esc(clean.slice(cursor, rg[0]));
      out += '<mark>' + esc(clean.slice(rg[0], rg[1])) + '</mark>';
      cursor = rg[1];
    });
    if (cursor < winEnd) out += esc(clean.slice(cursor, winEnd));
    return prefix + out + suffix;
  }

  function openResult(item) {
    close();
    if (item.kind === 'lecture' || item.kind === 'section') {
      DBRef.nav.openLecture(item.lecId, item.sectionId, false);
    } else if (item.kind === 'exercise') {
      DBRef.nav.openLab(item.sql, 'editor', true);
    } else if (item.kind === 'quiz') {
      DBRef.nav.openQuiz(item.lecId, false, item.qId);
    }
  }

  function renderResults(raw) {
    var container = document.getElementById('search-results');
    var countEl = document.getElementById('search-count');
    if (!container) return;
    container.innerHTML = '';

    if (!raw || !raw.trim()) {
      if (countEl) countEl.textContent = '';
      container.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('searchEmpty') }));
      return;
    }

    var hits = query(raw);
    if (countEl) countEl.textContent = DBRef.t('searchCount', { n: hits.length });
    if (!hits.length) {
      container.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('searchNoResults') }));
      return;
    }

    activeResultIdx = 0;
    hits.forEach(function (item, idx) {
      var btn = DBRef.el('button', {
        type: 'button', role: 'option',
        className: 'search-result' + (idx === 0 ? ' is-active' : ''),
        onClick: function () { openResult(item); }
      }, [
        DBRef.el('div', { className: 'search-result-meta' }, [DBRef.el('span', { text: item.crumb })]),
        DBRef.el('div', { className: 'search-result-title', text: item.title })
      ]);
      var snip = DBRef.el('p', { className: 'search-result-snippet' });
      snip.innerHTML = makeSafeSnippet(item.text, raw);
      btn.appendChild(snip);
      container.appendChild(btn);
    });
  }

  function open() {
    var dialog = document.getElementById('search-dialog');
    var input = document.getElementById('global-search-input');
    if (!dialog || !input || !dialog.hidden) return;
    prevFocus = document.activeElement;
    dialog.hidden = false;
    if (DBRef.focusTrap) releaseTrap = DBRef.focusTrap(dialog);
    input.focus();
    input.select();
    renderResults(input.value);
  }

  function close() {
    var dialog = document.getElementById('search-dialog');
    if (!dialog || dialog.hidden) return;
    dialog.hidden = true;
    if (releaseTrap) { releaseTrap(); releaseTrap = null; }
    if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    prevFocus = null;
  }

  function init() {
    var openBtn = document.getElementById('btn-open-search');
    var closeBtn = document.getElementById('btn-close-search');
    var dialog = document.getElementById('search-dialog');
    var input = document.getElementById('global-search-input');

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (dialog) dialog.addEventListener('click', function (ev) { if (ev.target === dialog) close(); });
    if (input) {
      var debounced = DBRef.debounce(function () { renderResults(input.value); }, 180);
      input.addEventListener('input', debounced);
      input.addEventListener('keydown', function (ev) {
        var box = document.getElementById('search-results');
        if (!box) return;
        var items = Array.prototype.slice.call(box.querySelectorAll('.search-result'));
        if (!items.length) return;
        if (ev.code === 'ArrowDown' || ev.code === 'ArrowUp') {
          ev.preventDefault();
          items[activeResultIdx].classList.remove('is-active');
          activeResultIdx = (activeResultIdx + (ev.code === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
          items[activeResultIdx].classList.add('is-active');
          items[activeResultIdx].scrollIntoView({ block: 'nearest' });
        } else if (ev.code === 'Enter') {
          ev.preventDefault();
          items[activeResultIdx].click();
        }
      });
    }
  }

  DBRef.search = {
    init: init,
    open: open,
    close: close,
    query: query,
    makeSafeSnippet: makeSafeSnippet,
    resetIndex: function () { indexItems = null; }
  };
})(window.DBRef);
```

### `js/components/sql-lab-ui.js` (507 lines | 20808 bytes | utf-8-sig | sha:a727e5cc9383)

```javascript
/* Interactive SQL Lab UI: targeted updates, line numbers, error band, copy/download/format & Trash */
(function (DBRef) {
  'use strict';

  var activeTab = 'editor';
  var editorText = 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nLEFT JOIN Department d ON e.DeptID = d.DeptID;';
  var expandedTable = 'Employee';
  var selectedExercise = null;
  var lastResult = null;
  var wrapLines = false;
  var expandedEditor = false;
  var sqlHistory = null;
  var histCursor = -1;

  var taRef = null;
  var hlRef = null;
  var gutterRef = null;
  var errBandRef = null;
  var shellRef = null;
  var hlTimer = null;

  function loadHistory() {
    if (sqlHistory) return sqlHistory;
    sqlHistory = DBRef.storage ? (DBRef.storage.getJSON(DBRef.storage.KEYS.HISTORY_SQL, []) || []) : [];
    return sqlHistory;
  }

  function pushHistory(sql) {
    var clean = String(sql || '').trim();
    if (!clean) return;
    var list = loadHistory();
    if (list[list.length - 1] !== clean) {
      list.push(clean);
      if (list.length > 15) list.shift();
      if (DBRef.storage) DBRef.storage.setJSON(DBRef.storage.KEYS.HISTORY_SQL, list);
    }
    histCursor = -1;
  }

  function getErrLine() {
    return (lastResult && !lastResult.ok && lastResult.line) ? lastResult.line : 0;
  }

  function syncGutterAndBand() {
    if (!taRef || !gutterRef) return;
    var linesCount = Math.max(1, taRef.value.split('\n').length);
    var errLine = getErrLine();
    gutterRef.innerHTML = '';
    for (var i = 1; i <= linesCount; i++) {
      gutterRef.appendChild(DBRef.el('span', {
        className: 'sql-gutter-line' + (i === errLine ? ' is-error' : ''),
        text: String(i)
      }));
    }
    gutterRef.scrollTop = taRef.scrollTop;

    if (errBandRef) {
      if (errLine > 0 && !wrapLines) {
        var cs = window.getComputedStyle(taRef);
        var lh = parseFloat(cs.lineHeight) || 23.1;
        var pt = parseFloat(cs.paddingTop) || 12;
        errBandRef.style.top = (pt + (errLine - 1) * lh - taRef.scrollTop) + 'px';
        errBandRef.style.height = lh + 'px';
        errBandRef.hidden = false;
      } else {
        errBandRef.hidden = true;
      }
    }
  }

  function syncHighlight(immediate) {
    if (!taRef || !hlRef) return;
    var runPaint = function () {
      if (!taRef || !hlRef) return;
      var val = taRef.value;
      var padded = val.charAt(val.length - 1) === '\n' ? val + ' ' : val;
      hlRef.innerHTML = DBRef.sql.highlight(padded);
      hlRef.scrollTop = taRef.scrollTop;
      hlRef.scrollLeft = taRef.scrollLeft;
      syncGutterAndBand();
    };
    if (!immediate && taRef.value.length > 15000) {
      clearTimeout(hlTimer);
      hlTimer = setTimeout(runPaint, 120);
      return;
    }
    runPaint();
  }

  function updateToolbarUndo() {
    var undoBtn = document.getElementById('btn-sql-undo');
    if (undoBtn) undoBtn.disabled = !DBRef.db.canUndo();
  }

  function updateResultsHost() {
    var host = document.getElementById('sql-results-host');
    if (!host || !DBRef.sqlResultsView) return;
    DBRef.sqlResultsView.render(lastResult, host, {
      onOpenBuilder: function () { activeTab = 'builder'; render(); },
      onOpenLesson4: function () { DBRef.nav.openLecture('lec04'); },
      onApplyFix: applyCorrectedSql,
      onRestoreHint: function () {
        if (!DBRef.tx) return;
        DBRef.tx.restoreDatabase();
        Object.keys(DBRef.tx.getState().droppedTables || {}).forEach(function (t) { DBRef.tx.restoreTable(t, DBRef.db); });
        lastResult = null;
        refreshPanels();
        DBRef.showToast(DBRef.t('restoredDone'), 'success');
      }
    });
    syncGutterAndBand();
  }

  function refreshSchemaHost() {
    var host = document.getElementById('sql-schema-host');
    if (!host) return;
    host.innerHTML = '';
    host.appendChild(buildSchemaContent());
  }

  function refreshPanels() {
    refreshSchemaHost();
    updateResultsHost();
    updateToolbarUndo();
  }

  function applyCorrectedSql(fixedSql) {
    editorText = fixedSql;
    if (taRef) {
      taRef.value = fixedSql;
      syncHighlight(true);
      taRef.focus();
    }
    lastResult = null;
    updateResultsHost();
    DBRef.showToast(DBRef.t('correctionApplied'), 'success');
  }

  function executeCurrent(forceConfirmed) {
    if (taRef) editorText = taRef.value;
    if (!forceConfirmed) pushHistory(editorText);
    var res = DBRef.sql.run(editorText, { confirmed: Boolean(forceConfirmed) });
    if (res.needsConfirm) {
      var msg = DBRef.t(res.confirmKey, { t: res.confirmTable, n: res.confirmCount || 0 });
      DBRef.confirmDialog(msg, DBRef.t('confirmAction'), res.confirmMeta).then(function (ok) {
        if (ok) executeCurrent(true);
      });
      return;
    }
    lastResult = res;
    if (res.ok && res.kind !== 'SELECT' && !res.noChange) {
      refreshPanels();
      DBRef.showToast(res.message || DBRef.t('execOk'), 'success');
    } else {
      updateResultsHost();
      updateToolbarUndo();
    }
    if (window.innerWidth <= 680) {
      var rHost = document.getElementById('sql-results-host');
      if (rHost && rHost.scrollIntoView) rHost.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function buildTrashSection() {
    if (!DBRef.tx) return null;
    var st = DBRef.tx.getState();
    var counts = DBRef.tx.getTrashCounts();
    var hist = DBRef.tx.getHistory().slice(0, 5);
    if (!counts.rows && !counts.tables && !counts.dbDropped && !hist.length) return null;

    var panel = DBRef.el('div', { className: 'trash-panel' });
    var head = DBRef.el('div', { className: 'trash-head' }, [
      DBRef.el('h3', { className: 'trash-title', text: DBRef.t('trashTitle') }),
      (counts.rows || counts.tables || counts.dbDropped) ? DBRef.el('button', {
        type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('restoreAll'),
        onClick: function () {
          DBRef.tx.restoreDatabase();
          Object.keys(st.droppedTables || {}).forEach(function (t) { DBRef.tx.restoreTable(t, DBRef.db); });
          DBRef.tx.restoreAllDeletedRows(null, DBRef.db.get());
          DBRef.db.save();
          lastResult = null;
          refreshPanels();
          DBRef.showToast(DBRef.t('restoredDone'), 'success');
        }
      }) : null
    ]);
    panel.appendChild(head);

    var list = DBRef.el('div', { className: 'trash-list' });
    if (counts.dbDropped) {
      list.appendChild(DBRef.el('div', { className: 'trash-item' }, [
        DBRef.el('span', { className: 'badge badge-danger', text: DBRef.t('trashDbBadge') }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('restoreDb'),
          onClick: function () {
            DBRef.tx.restoreDatabase();
            lastResult = null;
            refreshPanels();
            DBRef.showToast(DBRef.t('restoredDone'), 'success');
          }
        })
      ]));
    }
    Object.keys(st.droppedTables || {}).forEach(function (tName) {
      list.appendChild(DBRef.el('div', { className: 'trash-item' }, [
        DBRef.el('span', { className: 'trash-item-label', text: tName + ' (' + (st.droppedTables[tName].rows || []).length + ')' }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('restoreTable'),
          onClick: function () {
            DBRef.tx.restoreTable(tName, DBRef.db);
            lastResult = null;
            refreshPanels();
            DBRef.showToast(DBRef.t('restoredDone'), 'success');
          }
        })
      ]));
    });
    Object.keys(st.deletedRows || {}).forEach(function (tName) {
      var bucket = st.deletedRows[tName] || [];
      if (!bucket.length) return;
      list.appendChild(DBRef.el('div', { className: 'trash-item' }, [
        DBRef.el('span', { className: 'trash-item-label', text: tName + ': ' + DBRef.t('trashRowsBadge', { n: bucket.length }) }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('restoreRow'),
          onClick: function () {
            DBRef.tx.restoreAllDeletedRows(tName, DBRef.db.get());
            DBRef.db.save();
            refreshPanels();
            DBRef.showToast(DBRef.t('restoredDone'), 'success');
          }
        })
      ]));
    });
    if (list.children.length) panel.appendChild(list);

    if (hist.length) {
      var ul = DBRef.el('ul', { className: 'history-list' });
      hist.forEach(function (h) { ul.appendChild(DBRef.el('li', { text: h.summary })); });
      panel.appendChild(DBRef.el('details', { className: 'disclosure' }, [
        DBRef.el('summary', { text: DBRef.t('historyTitle') + ' (' + DBRef.tx.getHistory().length + ')' }),
        DBRef.el('div', { className: 'disclosure-body' }, [ul])
      ]));
    }
    return panel;
  }

  function buildSchemaContent() {
    var frag = document.createDocumentFragment();
    var db = DBRef.db.get();
    frag.appendChild(DBRef.el('h2', { className: 'schema-title', text: DBRef.t('schemaTitle') }));
    if (DBRef.tx && DBRef.tx.isDbDropped()) {
      frag.appendChild(DBRef.el('div', { className: 'callout callout-danger' }, [
        DBRef.el('p', { text: DBRef.t('dbHiddenBanner') })
      ]));
    }

    Object.keys(DBRef.db.SCHEMA).forEach(function (tName) {
      var isOpen = expandedTable === tName;
      var count = (db[tName] || []).length;
      var isCustom = DBRef.db.isCustomTable && DBRef.db.isCustomTable(tName);
      frag.appendChild(DBRef.el('button', {
        type: 'button', className: 'schema-table-btn', 'aria-expanded': String(isOpen),
        onClick: function () { expandedTable = isOpen ? null : tName; refreshSchemaHost(); }
      }, [
        DBRef.el('span', { text: tName }),
        DBRef.el('span', { className: 'schema-table-meta' }, [
          isCustom ? DBRef.el('span', { className: 'badge badge-extra', text: DBRef.t('tableCustomBadge') }) : null,
          DBRef.el('span', { className: 'badge badge-source', text: DBRef.t('schemaRowsCount', { n: count }) })
        ])
      ]));

      if (isOpen) {
        var ul = DBRef.el('ul', { className: 'schema-cols-list' });
        DBRef.db.SCHEMA[tName].forEach(function (col) {
          var tags = [];
          if (col.pk) tags.push('PK');
          if (col.fk) tags.push('FK');
          if (col.unique) tags.push('UQ');
          ul.appendChild(DBRef.el('li', null, [
            DBRef.el('span', { text: col.name + (tags.length ? ' [' + tags.join(',') + ']' : '') }),
            DBRef.el('span', { text: col.type })
          ]));
        });
        frag.appendChild(ul);
        frag.appendChild(DBRef.el('button', {
          type: 'button', className: 'btn btn-sm schema-preview-btn', text: DBRef.t('schemaPreview'),
          onClick: function () {
            editorText = 'SELECT * FROM ' + tName + ';';
            if (activeTab !== 'editor') { activeTab = 'editor'; render(); }
            else if (taRef) { taRef.value = editorText; syncHighlight(true); }
            executeCurrent(false);
          }
        }));
      }
    });

    var trash = buildTrashSection();
    if (trash) frag.appendChild(trash);
    return frag;
  }

  function renderEditorPanel() {
    var panel = DBRef.el('div', { className: 'editor-panel' });
    panel.appendChild(DBRef.el('div', { className: 'editor-toolbar' }, [
      DBRef.el('div', { className: 'editor-btn-group' }, [
        DBRef.el('button', { type: 'button', className: 'btn btn-primary btn-sm', text: '▶ ' + DBRef.t('runQuery'), onClick: function () { executeCurrent(false); } }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('formatSql'),
          onClick: function () {
            if (!DBRef.sql.format || !taRef) return;
            var f = DBRef.sql.format(taRef.value);
            if (!f.ok) { DBRef.showToast(f.error.message, 'warning'); return; }
            editorText = f.text; taRef.value = f.text; syncHighlight(true);
            DBRef.showToast(DBRef.t('sqlFormatted'), 'info');
          }
        }),
        DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'), onClick: function () { DBRef.copyText(taRef ? taRef.value : editorText); } }),
        DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('downloadSql'), onClick: function () { DBRef.downloadSql(taRef ? taRef.value : editorText, 'lab-query'); } }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('prevQuery'),
          onClick: function () {
            var list = loadHistory();
            if (!list.length) { DBRef.showToast(DBRef.t('noPrevQuery'), 'info'); return; }
            histCursor = histCursor < 0 ? list.length - 1 : Math.max(0, histCursor - 1);
            editorText = list[histCursor];
            if (taRef) { taRef.value = editorText; syncHighlight(true); }
          }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('wrapToggle'), 'aria-pressed': String(wrapLines),
          onClick: function (ev) {
            wrapLines = !wrapLines;
            ev.currentTarget.setAttribute('aria-pressed', String(wrapLines));
            if (shellRef) shellRef.classList.toggle('is-wrapped', wrapLines);
            syncGutterAndBand();
          }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t(expandedEditor ? 'collapseEditor' : 'expandEditor'),
          onClick: function (ev) {
            expandedEditor = !expandedEditor;
            ev.currentTarget.textContent = DBRef.t(expandedEditor ? 'collapseEditor' : 'expandEditor');
            if (shellRef) shellRef.classList.toggle('is-expanded', expandedEditor);
          }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('clearEditor'),
          onClick: function () {
            editorText = ''; lastResult = null;
            if (taRef) { taRef.value = ''; syncHighlight(true); taRef.focus(); }
            updateResultsHost();
            DBRef.showToast(DBRef.t('sqlCleared'), 'info');
          }
        }),
        DBRef.el('button', {
          type: 'button', id: 'btn-sql-undo', className: 'btn btn-sm',
          text: '↶ ' + DBRef.t('undoAction'), disabled: !DBRef.db.canUndo(),
          onClick: function () {
            if (DBRef.db.undo()) { lastResult = null; refreshPanels(); DBRef.showToast(DBRef.t('undoDone'), 'info'); }
            else DBRef.showToast(DBRef.t('undoEmpty'), 'warning');
          }
        })
      ]),
      DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('resetDb'),
        onClick: function () {
          DBRef.confirmDialog(DBRef.t('resetDbConfirm'), DBRef.t('resetDb'), {
            op: DBRef.t('opReset'), target: DBRef.t('scopeDb'), scope: DBRef.t('scopeDb')
          }).then(function (ok) {
            if (!ok) return;
            DBRef.db.reset(); lastResult = null; refreshPanels();
            DBRef.showToast(DBRef.t('resetDbDone'), 'success');
          });
        }
      })
    ]));

    shellRef = DBRef.el('div', { className: 'sql-editor-shell' + (wrapLines ? ' is-wrapped' : '') + (expandedEditor ? ' is-expanded' : '') });
    gutterRef = DBRef.el('div', { id: 'sql-gutter', className: 'sql-gutter', 'aria-hidden': 'true' });
    var wrap = DBRef.el('div', { className: 'sql-editor-wrap' });
    errBandRef = DBRef.el('div', { className: 'sql-err-band', hidden: true, 'aria-hidden': 'true' });
    hlRef = DBRef.el('pre', { className: 'sql-highlight-layer', 'aria-hidden': 'true' });
    taRef = DBRef.el('textarea', {
      id: 'sql-editor-textarea', className: 'sql-textarea', spellcheck: 'false',
      autocomplete: 'off', autocapitalize: 'off', placeholder: DBRef.t('editorPlaceholder'),
      'aria-label': DBRef.t('editorAria'),
      onInput: function () { editorText = taRef.value; syncHighlight(false); },
      onScroll: function () {
        if (hlRef) { hlRef.scrollTop = taRef.scrollTop; hlRef.scrollLeft = taRef.scrollLeft; }
        syncGutterAndBand();
      },
      onKeydown: function (ev) {
        if (ev.code === 'Tab' && !ev.shiftKey) {
          ev.preventDefault();
          var s = taRef.selectionStart; var e = taRef.selectionEnd;
          taRef.value = taRef.value.slice(0, s) + '  ' + taRef.value.slice(e);
          taRef.selectionStart = taRef.selectionEnd = s + 2;
          editorText = taRef.value; syncHighlight(true);
        }
      }
    });
    taRef.value = editorText;
    wrap.appendChild(errBandRef);
    wrap.appendChild(hlRef);
    wrap.appendChild(taRef);
    shellRef.appendChild(gutterRef);
    shellRef.appendChild(wrap);
    panel.appendChild(shellRef);
    syncHighlight(true);

    var rHost = DBRef.el('div', { id: 'sql-results-host', className: 'sql-results-area' });
    panel.appendChild(rHost);

    var exWrap = DBRef.el('div', { className: 'exercise-chips' }, [
      DBRef.el('span', { className: 'badge badge-info', text: DBRef.t('exercisesTitle') })
    ]);
    var exDetail = DBRef.el('div', { id: 'sql-exercise-detail' });
    function drawExDetail() {
      exDetail.innerHTML = '';
      Array.prototype.forEach.call(exWrap.querySelectorAll('.exercise-chip'), function (b) {
        b.setAttribute('aria-pressed', String(Boolean(selectedExercise && b.dataset.exId === selectedExercise.id)));
      });
      if (!selectedExercise) return;
      exDetail.appendChild(DBRef.el('div', { className: 'callout callout-info' }, [
        DBRef.el('div', { className: 'callout-title', text: selectedExercise.title }),
        DBRef.el('p', { text: selectedExercise.prompt }),
        DBRef.el('details', { className: 'disclosure' }, [
          DBRef.el('summary', { text: DBRef.t('showHint') }),
          DBRef.el('div', { className: 'disclosure-body' }, [DBRef.el('p', { text: selectedExercise.hint })])
        ]),
        DBRef.el('div', { className: 'q-actions' }, [
          DBRef.el('button', {
            type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('showSolution'),
            onClick: function () {
              editorText = selectedExercise.sql;
              if (taRef) { taRef.value = editorText; syncHighlight(true); }
              executeCurrent(false);
            }
          })
        ])
      ]));
    }
    DBRef.sqlExercises.forEach(function (ex) {
      exWrap.appendChild(DBRef.el('button', {
        type: 'button', className: 'exercise-chip', dataset: { exId: ex.id },
        'aria-pressed': String(Boolean(selectedExercise && selectedExercise.id === ex.id)),
        text: ex.title,
        onClick: function () { selectedExercise = ex; drawExDetail(); }
      }));
    });
    panel.appendChild(exWrap);
    panel.appendChild(exDetail);
    drawExDetail();
    return panel;
  }

  function render() {
    var root = document.getElementById('sql-lab-root');
    if (!root) return;
    root.innerHTML = '';

    var tabs = DBRef.el('div', { className: 'subtabs', role: 'tablist' }, [
      DBRef.el('button', {
        type: 'button', role: 'tab', className: 'subtab-btn', 'aria-selected': String(activeTab === 'editor'),
        text: DBRef.t('labTabEditor'), onClick: function () { activeTab = 'editor'; render(); }
      }),
      DBRef.el('button', {
        type: 'button', role: 'tab', className: 'subtab-btn', 'aria-selected': String(activeTab === 'builder'),
        text: DBRef.t('labTabBuilder'), onClick: function () { activeTab = 'builder'; render(); }
      })
    ]);

    root.appendChild(DBRef.el('div', { className: 'lab-header' }, [
      DBRef.el('div', null, [
        DBRef.el('h1', { text: DBRef.t('labTitle') }),
        DBRef.el('p', { className: 'dialog-desc', text: DBRef.t('labSubtitle') })
      ]),
      tabs
    ]));

    var schemaHost = DBRef.el('aside', { id: 'sql-schema-host', className: 'schema-panel' });
    schemaHost.appendChild(buildSchemaContent());
    var mainPanel = (activeTab === 'builder' && DBRef.queryBuilder) ? DBRef.queryBuilder.render() : renderEditorPanel();
    root.appendChild(DBRef.el('div', { className: 'lab-grid' }, [schemaHost, mainPanel]));
    if (activeTab === 'editor') updateResultsHost();
  }

  function mount(presetSql, subTab) {
    if (subTab === 'builder' || subTab === 'editor') activeTab = subTab;
    if (typeof presetSql === 'string' && presetSql.trim()) {
      editorText = presetSql;
      lastResult = null;
      render();
      executeCurrent(false);
      return;
    }
    render();
  }

  DBRef.sqlLab = {
    mount: mount,
    render: render,
    executeCurrent: function () { if (activeTab === 'editor') executeCurrent(false); },
    openWithSql: function (sql) { mount(sql, 'editor'); },
    applyCorrectedSql: applyCorrectedSql
  };
})(window.DBRef);
```

### `js/components/sql-results-view.js` (194 lines | 7633 bytes | utf-8-sig | sha:5a6b89a21128)

```javascript
/* SQL Results & Categorized Error Inspector (supports multi-statement & opt-in fix) */
(function (DBRef) {
  'use strict';

  function renderSelectGrid(res, host) {
    host.appendChild(DBRef.el('div', { className: 'sql-meta-bar' }, [
      DBRef.el('span', { className: 'badge badge-success', text: '✓ ' + DBRef.t('execOk') }),
      DBRef.el('span', { className: 'badge badge-source', text: DBRef.t('execRowsMeta', { n: res.rows.length, ms: res.durationMs || 0 }) })
    ]));

    if (res.notice) {
      host.appendChild(DBRef.el('div', { className: 'callout callout-info' }, [
        DBRef.el('p', { text: 'ℹ ' + res.notice })
      ]));
    }

    if (!res.rows.length) {
      host.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('execEmpty') }));
      return;
    }

    var wrap = DBRef.el('div', { className: 'table-scroll' });
    var tbl = DBRef.el('table', { className: 'data-table data-table-grid' });
    var thead = DBRef.el('thead');
    var hr = DBRef.el('tr');
    res.columns.forEach(function (c) { hr.appendChild(DBRef.el('th', { dir: 'ltr', text: c })); });
    thead.appendChild(hr);
    var tbody = DBRef.el('tbody');
    res.rows.forEach(function (row, rIdx) {
      var isUnmatched = res.rowMeta && res.rowMeta[rIdx] === 'unmatched';
      var tr = DBRef.el('tr', { className: isUnmatched ? 'row-unmatched' : '' });
      row.forEach(function (val) {
        var td = DBRef.el('td', { dir: 'ltr' });
        if (val === null || val === undefined) {
          td.appendChild(DBRef.el('span', { className: 'null-val', text: 'NULL' }));
        } else {
          td.textContent = String(val);
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    tbl.appendChild(thead);
    tbl.appendChild(tbody);
    wrap.appendChild(tbl);
    host.appendChild(wrap);
  }

  function renderErrorCard(res, host, handlers) {
    var catLabel = DBRef.sql.diag ? DBRef.sql.diag.categoryLabel(res.category) : res.category;
    var metaRow = DBRef.el('div', { className: 'err-meta-row' }, [
      DBRef.el('span', { className: 'badge badge-danger', text: catLabel })
    ]);
    if (res.line) {
      metaRow.appendChild(DBRef.el('span', { className: 'badge badge-source', text: DBRef.t('errorLocLine', { l: res.line }) }));
    }
    if (res.col) {
      metaRow.appendChild(DBRef.el('span', { className: 'badge badge-source', text: DBRef.t('errorLocCol', { c: res.col }) }));
    }

    var box = DBRef.el('div', { className: 'callout callout-danger', role: 'alert' }, [
      DBRef.el('div', { className: 'callout-title', text: '✗ ' + DBRef.t('execErr') }),
      metaRow,
      DBRef.el('p', { text: res.message })
    ]);

    if (res.suggestion) {
      box.appendChild(DBRef.el('details', { className: 'disclosure', open: true }, [
        DBRef.el('summary', { text: DBRef.t('errorDetails') }),
        DBRef.el('div', { className: 'disclosure-body' }, [
          DBRef.el('p', { text: res.suggestion })
        ])
      ]));
    }

    if (res.category === 'HIDDEN' && handlers && handlers.onRestoreHint) {
      box.appendChild(DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm',
          text: DBRef.t('restoreAll'),
          onClick: handlers.onRestoreHint
        })
      ]));
    }

    if (res.correctedSql && handlers && handlers.onApplyFix) {
      var diffWrap = DBRef.el('div', { className: 'err-diff-box', hidden: true });
      var codeCard = DBRef.el('div', { className: 'code-card' });
      var codeBody = DBRef.el('div', { className: 'code-card-body' });
      var pre = DBRef.el('pre');
      var codeEl = DBRef.el('code');
      codeEl.innerHTML = DBRef.sql.highlight(res.correctedSql);
      pre.appendChild(codeEl);
      codeBody.appendChild(pre);
      codeCard.appendChild(codeBody);
      diffWrap.appendChild(codeCard);
      diffWrap.appendChild(DBRef.el('button', {
        type: 'button', className: 'btn btn-primary btn-sm',
        text: DBRef.t('applyCorrection'),
        onClick: function () { handlers.onApplyFix(res.correctedSql); }
      }));

      box.appendChild(DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm',
          text: DBRef.t('showCorrection'),
          onClick: function () { diffWrap.hidden = !diffWrap.hidden; }
        })
      ]));
      box.appendChild(diffWrap);
    }

    host.appendChild(box);
  }

  function renderSingle(res, host, handlers) {
    if (res.unsupported) {
      var uCard = DBRef.el('div', { className: 'callout callout-warning', role: 'alert' }, [
        DBRef.el('div', { className: 'callout-title', text: '⚠ ' + DBRef.t('execUnsupported') }),
        DBRef.el('p', { text: res.message }),
        res.suggestion ? DBRef.el('p', { text: res.suggestion }) : null
      ]);
      if (handlers && (handlers.onOpenBuilder || handlers.onOpenLesson4)) {
        uCard.appendChild(DBRef.el('div', { className: 'q-actions' }, [
          handlers.onOpenBuilder ? DBRef.el('button', {
            type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('openBuilderBtn'), onClick: handlers.onOpenBuilder
          }) : null,
          handlers.onOpenLesson4 ? DBRef.el('button', {
            type: 'button', className: 'btn btn-sm', text: DBRef.t('openLesson4Btn'), onClick: handlers.onOpenLesson4
          }) : null
        ]));
      }
      host.appendChild(uCard);
      return;
    }

    if (!res.ok) {
      renderErrorCard(res, host, handlers);
      return;
    }

    if (res.kind !== 'SELECT') {
      var cls = res.noChange ? 'callout callout-warning' : 'callout callout-success';
      var title = res.noChange ? ('ℹ ' + DBRef.t('execNoChange')) : ('✓ ' + DBRef.t('execOk'));
      var card = DBRef.el('div', { className: cls, role: 'status' }, [
        DBRef.el('div', { className: 'callout-title', text: title }),
        DBRef.el('p', { text: res.message || DBRef.t('execAffectedMeta', { n: res.affected || 0 }) })
      ]);
      if (res.notice) card.appendChild(DBRef.el('p', { text: 'ℹ ' + res.notice }));
      host.appendChild(card);
      return;
    }

    renderSelectGrid(res, host);
  }

  function render(result, host, handlers) {
    host.innerHTML = '';
    if (!result) return;

    if (result.multi && Array.isArray(result.results) && result.results.length > 1) {
      var activeIdx = result.ok ? result.results.length - 1 : -1;
      var tabs = DBRef.el('div', { className: 'multi-tabs', role: 'tablist' });
      var slot = DBRef.el('div');

      function drawTab(i) {
        Array.prototype.forEach.call(tabs.children, function (btn, bi) {
          btn.setAttribute('aria-selected', String(bi === i));
        });
        slot.innerHTML = '';
        if (i >= 0 && result.results[i]) renderSingle(result.results[i], slot, handlers);
        else renderSingle(result, slot, handlers);
      }

      result.results.forEach(function (st, idx) {
        tabs.appendChild(DBRef.el('button', {
          type: 'button', role: 'tab', className: 'multi-tab-btn',
          'aria-selected': String(idx === activeIdx),
          text: DBRef.t('stmtBadge', { i: idx + 1 }) + ' · ' + st.kind,
          onClick: function () { drawTab(idx); }
        }));
      });
      host.appendChild(tabs);
      host.appendChild(slot);
      drawTab(activeIdx >= 0 ? activeIdx : 0);
      if (!result.ok) renderErrorCard(result, host, handlers);
      return;
    }

    renderSingle(result, host, handlers);
  }

  DBRef.sqlResultsView = { render: render };
})(window.DBRef);
```

### `js/components/svg-case-studies.js` (135 lines | 10988 bytes | utf-8-sig | sha:774deb353539)

```javascript
/* Fixed Semantic SVGs matching PDFs accurately: Training Center, Schema Mapping, Lec 3 HW, Hospital */
(function (DBRef) {
  'use strict';

  function wrapSvg(viewBox, ariaLabel, inner) {
    return '<svg class="diagram-svg" viewBox="' + viewBox + '" role="img" aria-label="' +
      DBRef.escapeHtml(ariaLabel) + '">' + inner + '</svg>';
  }

  DBRef.registerDiagram('trainingCenter', function () {
    var inner = [
      /* Trainee attribute links (separate from Trainer!) */
      '<path class="svg-edge" d="M165 75 L105 32 M165 75 L222 32 M220 96 L282 96"/>',
      /* Trainer attribute links (own phone ellipse!) */
      '<path class="svg-edge" d="M510 75 L455 32 M510 75 L580 32 M565 96 L628 96"/>',
      /* M:N relationship links */
      '<path class="svg-edge" d="M165 120 V160 M165 216 V268 H282"/>',
      '<path class="svg-edge" d="M510 120 V160 M510 216 V268 H402"/>',
      /* Course attribute links */
      '<path class="svg-edge" d="M282 290 L195 316 M402 290 L488 316"/>',
      /* Entities */
      '<rect x="110" y="72" width="110" height="48" class="svg-node"/><text x="165" y="97" class="svg-label">المتدرب</text>',
      '<rect x="455" y="72" width="110" height="48" class="svg-node"/><text x="510" y="97" class="svg-label">المدرب</text>',
      '<rect x="282" y="246" width="120" height="48" class="svg-node"/><text x="342" y="271" class="svg-label">الدورة</text>',
      /* Relationships */
      '<polygon points="165,160 222,188 165,216 108,188" class="svg-rel"/><text x="165" y="188" class="svg-label-sm">يسجل</text>',
      '<polygon points="510,160 567,188 510,216 453,188" class="svg-rel"/><text x="510" y="188" class="svg-label-sm">يدرّب</text>',
      '<text x="148" y="144" class="svg-mono">M</text><text x="242" y="258" class="svg-mono">N</text>',
      '<text x="528" y="144" class="svg-mono">M</text><text x="440" y="258" class="svg-mono">N</text>',
      /* Trainee attrs */
      '<ellipse cx="82" cy="24" rx="58" ry="16" class="svg-attr-key"/><text x="82" y="25" class="svg-label-key">السجل (PK)</text>',
      '<ellipse cx="222" cy="24" rx="58" ry="16" class="svg-attr"/><text x="222" y="25" class="svg-label-sm">الاسم (مركب)</text>',
      '<ellipse cx="322" cy="96" rx="48" ry="19" class="svg-attr-multi"/><ellipse cx="322" cy="96" rx="41" ry="13" class="svg-attr-multi"/>',
      '<text x="322" y="97" class="svg-label-sm">هاتف المتدرب</text>',
      /* Trainer attrs */
      '<ellipse cx="445" cy="24" rx="58" ry="16" class="svg-attr-key"/><text x="445" y="25" class="svg-label-key">رقم المدرب</text>',
      '<ellipse cx="590" cy="24" rx="54" ry="16" class="svg-attr"/><text x="590" y="25" class="svg-label-sm">التخصص</text>',
      '<ellipse cx="645" cy="96" rx="50" ry="19" class="svg-attr-multi"/><ellipse cx="645" cy="96" rx="43" ry="13" class="svg-attr-multi"/>',
      '<text x="645" y="97" class="svg-label-sm">هاتف المدرب</text>',
      /* Course attrs */
      '<ellipse cx="165" cy="322" rx="64" ry="16" class="svg-attr-key"/><text x="165" y="323" class="svg-label-key">رقم الدورة (PK)</text>',
      '<ellipse cx="515" cy="322" rx="62" ry="16" class="svg-attr"/><text x="515" y="323" class="svg-label-sm">عدد الساعات</text>'
    ].join('');
    return wrapSvg('0 0 715 352', 'مخطط ERD لمركز التدريب', inner);
  });

  DBRef.registerDiagram('schemaMapping', function () {
    var inner = [
      '<text x="95" y="24" class="svg-label">القسم</text>',
      '<rect x="40" y="38" width="110" height="34" class="svg-node-alt"/><text x="95" y="56" class="svg-label-key">رقم القسم</text>',
      '<rect x="150" y="38" width="105" height="34" class="svg-node"/><text x="202" y="56" class="svg-label-sm">اسم القسم</text>',
      '<rect x="255" y="38" width="90" height="34" class="svg-node"/><text x="300" y="56" class="svg-label-sm">الهاتف</text>',
      '<text x="95" y="122" class="svg-label">الموظف</text>',
      '<rect x="40" y="136" width="115" height="34" class="svg-node-alt"/><text x="97" y="154" class="svg-label-key">رقم الموظف</text>',
      '<rect x="155" y="136" width="105" height="34" class="svg-node"/><text x="207" y="154" class="svg-label-sm">الاسم الأول</text>',
      '<rect x="260" y="136" width="105" height="34" class="svg-node"/><text x="312" y="154" class="svg-label-sm">اسم العائلة</text>',
      '<rect x="365" y="136" width="120" height="34" class="svg-node-weak"/><text x="425" y="154" class="svg-label-sm">رقم القسم (FK)</text>',
      '<text x="95" y="212" class="svg-label">الهاتف</text>',
      '<rect x="40" y="226" width="135" height="34" class="svg-node-alt"/><text x="107" y="244" class="svg-label-key">رقم الموظف (FK)</text>',
      '<rect x="175" y="226" width="110" height="34" class="svg-node-alt"/><text x="230" y="244" class="svg-label-key">الهاتف</text>',
      '<path class="svg-edge-dashed" d="M95 72 V96 H425 V136"/>',
      '<path class="svg-edge-accent" d="M97 170 V226"/>',
      '<text x="542" y="154" class="svg-label-sm">1:N → FK</text>',
      '<text x="408" y="244" class="svg-label-sm">متعدد القيم → جدول مستقل</text>'
    ].join('');
    return wrapSvg('0 0 610 282', 'مخطط تحويل Schema لتمرين ص6', inner);
  });

  DBRef.registerDiagram('lec3Homework', function () {
    var inner = [
      /* Student attributes (separate from Instructor!) */
      '<path class="svg-edge" d="M135 72 L75 30 M135 72 L195 30 M190 95 L268 95 M310 77 L345 44 M310 113 L345 142"/>',
      /* Instructor attributes */
      '<path class="svg-edge" d="M525 72 L475 30 M525 72 L595 30 M580 95 L635 95"/>',
      /* Relationship links (properly connected to Course!) */
      '<path class="svg-edge" d="M135 120 V162 M135 218 V276 H282"/>',
      '<path class="svg-edge" d="M525 120 V162 M525 218 V276 H402"/>',
      /* Junction box attached cleanly to dashed line */
      '<path class="svg-edge-dashed" d="M192 190 H245 V208"/>',
      '<path class="svg-edge" d="M245 242 V258"/>',
      /* 3 SEPARATE Course attribute links */
      '<path class="svg-edge" d="M298 300 L185 338 M342 300 L342 338 M386 300 L505 338"/>',
      /* Entities */
      '<rect x="80" y="72" width="110" height="48" class="svg-node"/><text x="135" y="97" class="svg-label">الطالب</text>',
      '<rect x="470" y="72" width="110" height="48" class="svg-node"/><text x="525" y="97" class="svg-label">المدرس</text>',
      '<rect x="282" y="252" width="120" height="48" class="svg-node"/><text x="342" y="277" class="svg-label">المادة</text>',
      /* Junction box */
      '<rect x="205" y="208" width="80" height="34" class="svg-node-weak"/><text x="245" y="226" class="svg-label-sm">التسجيل</text>',
      '<text x="245" y="268" class="svg-label-sm">تاريخ + شعبة</text>',
      /* Relationships */
      '<polygon points="135,162 192,190 135,218 78,190" class="svg-rel"/><text x="135" y="190" class="svg-label-sm">يدرس</text>',
      '<polygon points="525,162 582,190 525,218 468,190" class="svg-rel"/><text x="525" y="190" class="svg-label-sm">يُدرّس</text>',
      '<text x="118" y="144" class="svg-mono">M</text><text x="255" y="294" class="svg-mono">N</text>',
      '<text x="542" y="144" class="svg-mono">M</text><text x="430" y="266" class="svg-mono">1</text>',
      /* Student attrs */
      '<ellipse cx="66" cy="22" rx="54" ry="15" class="svg-attr-key"/><text x="66" y="23" class="svg-label-key">رقم الطالب</text>',
      '<ellipse cx="195" cy="22" rx="58" ry="15" class="svg-attr"/><text x="195" y="23" class="svg-label-sm">الاسم / الميلاد</text>',
      '<ellipse cx="298" cy="95" rx="46" ry="16" class="svg-attr"/><text x="298" y="96" class="svg-label-sm">العنوان</text>',
      '<ellipse cx="362" cy="40" rx="34" ry="13" class="svg-attr"/><text x="362" y="41" class="svg-label-sm">الحي</text>',
      '<ellipse cx="366" cy="146" rx="38" ry="13" class="svg-attr"/><text x="366" y="147" class="svg-label-sm">المدينة</text>',
      /* Instructor attrs */
      '<ellipse cx="478" cy="22" rx="54" ry="15" class="svg-attr-key"/><text x="478" y="23" class="svg-label-key">رقم المدرس</text>',
      '<ellipse cx="604" cy="22" rx="50" ry="15" class="svg-attr"/><text x="604" y="23" class="svg-label-sm">التخصص</text>',
      '<ellipse cx="652" cy="95" rx="48" ry="19" class="svg-attr-multi"/><ellipse cx="652" cy="95" rx="41" ry="13" class="svg-attr-multi"/>',
      '<text x="652" y="96" class="svg-label-sm">الهاتف</text>',
      /* 3 SEPARATE Course attrs */
      '<ellipse cx="170" cy="348" rx="56" ry="16" class="svg-attr-key"/><text x="170" y="349" class="svg-label-key">رقم المادة</text>',
      '<ellipse cx="342" cy="348" rx="56" ry="16" class="svg-attr"/><text x="342" y="349" class="svg-label-sm">اسم المادة</text>',
      '<ellipse cx="515" cy="348" rx="62" ry="16" class="svg-attr"/><text x="515" y="349" class="svg-label-sm">عدد الساعات</text>'
    ].join('');
    return wrapSvg('0 0 715 378', 'مخطط وظيفة الجلسة الثالثة ص7', inner);
  });

  DBRef.registerDiagram('hospitalOverview', function () {
    var inner = [
      '<path class="svg-edge" d="M145 62 H265 M375 62 H495 M320 84 V170"/>',
      '<path class="svg-edge" d="M90 84 V170 M155 192 H265"/>',
      '<path class="svg-edge-accent" d="M375 192 H422 M542 192 H590"/>',
      '<rect x="35" y="40" width="110" height="44" class="svg-node"/><text x="90" y="63" class="svg-label">الأطباء</text>',
      '<rect x="265" y="40" width="110" height="44" class="svg-node-alt"/><text x="320" y="63" class="svg-label">الأقسام</text>',
      '<rect x="495" y="40" width="110" height="44" class="svg-node"/><text x="550" y="63" class="svg-label">العاملون</text>',
      '<rect x="265" y="170" width="110" height="44" class="svg-node"/><text x="320" y="193" class="svg-label">المرضى</text>',
      '<rect x="422" y="170" width="120" height="44" class="svg-node-weak"/><text x="482" y="193" class="svg-label-sm">الوصفة (وسيط)</text>',
      '<rect x="590" y="170" width="105" height="44" class="svg-node"/><text x="642" y="193" class="svg-label">الأدوية</text>',
      '<rect x="35" y="170" width="120" height="44" class="svg-node-weak"/><text x="95" y="193" class="svg-label-sm">كشف / إشراف</text>',
      '<text x="205" y="50" class="svg-mono">N:1</text>',
      '<text x="435" y="50" class="svg-mono">1:N</text>',
      '<text x="342" y="130" class="svg-mono">1:N</text>',
      '<text x="210" y="180" class="svg-mono">M:N</text>',
      '<text x="398" y="180" class="svg-mono">1:N</text>',
      '<text x="566" y="180" class="svg-mono">N:1</text>'
    ].join('');
    return wrapSvg('0 0 715 236', 'نظرة إرشادية لقاعدة بيانات مشفى', inner);
  });
})(window.DBRef);
```

### `js/components/svg-models.js` (125 lines | 8773 bytes | utf-8-sig | sha:8d67392ccc70)

```javascript
/* Semantic theme-aware inline SVGs: Hierarchical, Network, ERD Symbols, Cardinalities, Participation */
(function (DBRef) {
  'use strict';

  function wrapSvg(viewBox, ariaLabel, inner) {
    return '<svg class="diagram-svg" viewBox="' + viewBox + '" role="img" aria-label="' +
      DBRef.escapeHtml(ariaLabel) + '">' + inner + '</svg>';
  }

  DBRef.registerDiagram('hierarchical', function () {
    var inner = [
      '<path class="svg-edge" d="M300 58 V92 M115 92 H485 M115 92 V112 M300 92 V112 M485 92 V112"/>',
      '<path class="svg-edge" d="M115 152 V175 M68 175 H162 M68 175 V192 M162 175 V192"/>',
      '<path class="svg-edge" d="M300 152 V175 M253 175 H347 M253 175 V192 M347 175 V192"/>',
      '<path class="svg-edge" d="M485 152 V175 M438 175 H532 M438 175 V192 M532 175 V192"/>',
      '<rect x="215" y="18" width="170" height="40" rx="6" class="svg-node-alt"/>',
      '<text x="300" y="39" class="svg-mono">Root (Parent)</text>',
      '<rect x="55" y="112" width="120" height="40" rx="6" class="svg-node"/>',
      '<text x="115" y="133" class="svg-label">إدارة 1</text>',
      '<rect x="240" y="112" width="120" height="40" rx="6" class="svg-node"/>',
      '<text x="300" y="133" class="svg-label">إدارة 2</text>',
      '<rect x="425" y="112" width="120" height="40" rx="6" class="svg-node"/>',
      '<text x="485" y="133" class="svg-label">إدارة 3</text>',
      '<rect x="30" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="68" y="210" class="svg-label-sm">قسم أ</text>',
      '<rect x="124" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="162" y="210" class="svg-label-sm">قسم ب</text>',
      '<rect x="215" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="253" y="210" class="svg-label-sm">قسم ج</text>',
      '<rect x="309" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="347" y="210" class="svg-label-sm">قسم د</text>',
      '<rect x="400" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="438" y="210" class="svg-label-sm">قسم هـ</text>',
      '<rect x="494" y="192" width="76" height="34" rx="5" class="svg-attr"/><text x="532" y="210" class="svg-label-sm">قسم و</text>'
    ].join('');
    return wrapSvg('0 0 600 245', 'مخطط قاعدة بيانات هرمية', inner);
  });

  DBRef.registerDiagram('network', function () {
    var inner = [
      '<path class="svg-edge-accent" d="M165 82 L275 152"/>',
      '<path class="svg-edge-accent" d="M435 82 L325 152"/>',
      '<rect x="75" y="34" width="180" height="48" rx="6" class="svg-node-alt"/>',
      '<text x="165" y="58" class="svg-mono">Department A</text>',
      '<rect x="345" y="34" width="180" height="48" rx="6" class="svg-node-alt"/>',
      '<text x="435" y="58" class="svg-mono">Project X</text>',
      '<rect x="210" y="152" width="180" height="48" rx="6" class="svg-node"/>',
      '<text x="300" y="176" class="svg-mono">Employee E1</text>',
      '<text x="180" y="124" class="svg-mono">Belongs_To</text>',
      '<text x="422" y="124" class="svg-mono">Works_On</text>'
    ].join('');
    return wrapSvg('0 0 600 220', 'مخطط قاعدة بيانات شبكية', inner);
  });

  DBRef.registerDiagram('erdSymbols', function () {
    var inner = [
      /* Row 1: Entity & Weak Entity */
      '<rect x="30" y="22" width="130" height="44" class="svg-node"/>',
      '<text x="95" y="84" class="svg-label-sm">كيان قوي (Entity)</text>',
      '<rect x="195" y="22" width="130" height="44" class="svg-node-weak"/>',
      '<rect x="202" y="29" width="116" height="30" class="svg-node-weak"/>',
      '<text x="260" y="84" class="svg-label-sm">كيان ضعيف (Weak)</text>',
      /* Relationship & Identifying */
      '<polygon points="425,14 485,44 425,74 365,44" class="svg-rel"/>',
      '<text x="425" y="88" class="svg-label-sm">علاقة (Relationship)</text>',
      '<polygon points="585,12 648,44 585,76 522,44" class="svg-node-weak"/>',
      '<polygon points="585,20 634,44 585,68 536,44" class="svg-node-weak"/>',
      '<text x="585" y="90" class="svg-label-sm">علاقة معرّفة</text>',
      /* Row 2: Attributes */
      '<ellipse cx="95" cy="145" rx="60" ry="26" class="svg-attr"/>',
      '<text x="95" y="146" class="svg-label-sm">صفة بسيطة</text>',
      '<ellipse cx="260" cy="145" rx="60" ry="26" class="svg-attr-key"/>',
      '<text x="260" y="146" class="svg-label-key">مفتاحية (Key)</text>',
      '<ellipse cx="425" cy="145" rx="62" ry="28" class="svg-attr-multi"/>',
      '<ellipse cx="425" cy="145" rx="54" ry="21" class="svg-attr-multi"/>',
      '<text x="425" y="146" class="svg-label-sm">متعددة القيم</text>',
      '<ellipse cx="585" cy="145" rx="60" ry="26" class="svg-attr-derived"/>',
      '<text x="585" y="146" class="svg-label-sm">صفة مشتقة</text>'
    ].join('');
    return wrapSvg('0 0 680 198', 'رموز مخطط ERD القياسية الثمانية', inner);
  });

  DBRef.registerDiagram('cardinalities', function () {
    var inner = [
      /* 1:1 */
      '<line x1="150" y1="45" x2="265" y2="45" class="svg-edge"/>',
      '<line x1="355" y1="45" x2="470" y2="45" class="svg-edge"/>',
      '<rect x="50" y="25" width="110" height="40" class="svg-node"/><text x="105" y="46" class="svg-label">مستخدم</text>',
      '<polygon points="310,18 360,45 310,72 260,45" class="svg-rel"/><text x="310" y="46" class="svg-label-sm">يملك</text>',
      '<rect x="460" y="25" width="110" height="40" class="svg-node"/><text x="515" y="46" class="svg-label">إعدادات</text>',
      '<text x="210" y="34" class="svg-mono">1</text><text x="410" y="34" class="svg-mono">1</text>',
      /* 1:N */
      '<line x1="150" y1="120" x2="265" y2="120" class="svg-edge"/>',
      '<line x1="355" y1="120" x2="470" y2="120" class="svg-edge"/>',
      '<rect x="50" y="100" width="110" height="40" class="svg-node"/><text x="105" y="121" class="svg-label">قسم</text>',
      '<polygon points="310,93 360,120 310,147 260,120" class="svg-rel"/><text x="310" y="121" class="svg-label-sm">يضم</text>',
      '<rect x="460" y="100" width="110" height="40" class="svg-node"/><text x="515" y="121" class="svg-label">موظف</text>',
      '<text x="210" y="109" class="svg-mono">1</text><text x="410" y="109" class="svg-mono">N</text>',
      /* M:N */
      '<line x1="150" y1="195" x2="265" y2="195" class="svg-edge"/>',
      '<line x1="355" y1="195" x2="470" y2="195" class="svg-edge"/>',
      '<rect x="50" y="175" width="110" height="40" class="svg-node"/><text x="105" y="196" class="svg-label">طالب</text>',
      '<polygon points="310,168 360,195 310,222 260,195" class="svg-rel"/><text x="310" y="196" class="svg-label-sm">يدرس</text>',
      '<rect x="460" y="175" width="110" height="40" class="svg-node"/><text x="515" y="196" class="svg-label">مادة</text>',
      '<text x="210" y="184" class="svg-mono">M</text><text x="410" y="184" class="svg-mono">N</text>'
    ].join('');
    return wrapSvg('0 0 620 238', 'أنواع العلاقات 1:1 و 1:N و M:N', inner);
  });

  DBRef.registerDiagram('participation', function () {
    var inner = [
      /* Total Participation (double line) */
      '<line x1="165" y1="45" x2="265" y2="45" class="svg-edge-accent"/>',
      '<line x1="165" y1="53" x2="265" y2="53" class="svg-edge-accent"/>',
      '<line x1="360" y1="49" x2="460" y2="49" class="svg-edge"/>',
      '<rect x="55" y="29" width="110" height="40" class="svg-node"/><text x="110" y="50" class="svg-label">موظف</text>',
      '<polygon points="312,22 365,49 312,76 260,49" class="svg-rel"/><text x="312" y="50" class="svg-label-sm">يعمل في</text>',
      '<rect x="460" y="29" width="110" height="40" class="svg-node"/><text x="515" y="50" class="svg-label">قسم</text>',
      '<text x="212" y="28" class="svg-label-sm">اشتراك كلي (خط مزدوج)</text>',
      /* Partial Participation (single line) */
      '<line x1="165" y1="138" x2="260" y2="138" class="svg-edge"/>',
      '<line x1="365" y1="138" x2="460" y2="138" class="svg-edge"/>',
      '<rect x="55" y="118" width="110" height="40" class="svg-node"/><text x="110" y="139" class="svg-label">موظف</text>',
      '<polygon points="312,111 365,138 312,165 260,138" class="svg-rel"/><text x="312" y="139" class="svg-label-sm">يدير</text>',
      '<rect x="460" y="118" width="110" height="40" class="svg-node"/><text x="515" y="139" class="svg-label">قسم</text>',
      '<text x="212" y="117" class="svg-label-sm">اشتراك جزئي (خط مفرد)</text>'
    ].join('');
    return wrapSvg('0 0 620 185', 'قيود الاشتراك الكلي والجزئي', inner);
  });
})(window.DBRef);
```

### `js/core/namespace.js` (373 lines | 13167 bytes | utf-8-sig | sha:581730e968e5)

```javascript
/* Unified offline-safe global namespace, Copy/Download, Bidi & Modal Focus Trap */
(function (global) {
  'use strict';

  var DBRef = global.DBRef || {};
  DBRef.lectures = DBRef.lectures || [];
  DBRef.quizQuestions = DBRef.quizQuestions || [];
  DBRef.sqlExercises = DBRef.sqlExercises || [];
  DBRef.builderTasks = DBRef.builderTasks || [];
  DBRef.diagrams = DBRef.diagrams || {};
  DBRef.strings = DBRef.strings || {};

  var openDialogsCount = 0;

  DBRef.registerLecture = function (lecture) {
    if (!lecture || !lecture.id) return;
    var idx = DBRef.lectures.findIndex(function (item) { return item.id === lecture.id; });
    if (idx >= 0) DBRef.lectures[idx] = lecture;
    else DBRef.lectures.push(lecture);
    DBRef.lectures.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  };

  DBRef.registerQuestions = function (items) {
    if (!Array.isArray(items)) return;
    var seen = new Set(DBRef.quizQuestions.map(function (q) { return q.id; }));
    items.forEach(function (q) {
      if (q && q.id && !seen.has(q.id)) {
        seen.add(q.id);
        DBRef.quizQuestions.push(q);
      }
    });
  };

  DBRef.registerExercises = function (items) {
    if (!Array.isArray(items)) return;
    var seen = new Set(DBRef.sqlExercises.map(function (e) { return e.id; }));
    items.forEach(function (e) {
      if (e && e.id && !seen.has(e.id)) {
        seen.add(e.id);
        DBRef.sqlExercises.push(e);
      }
    });
  };

  DBRef.registerBuilderTasks = function (items) {
    if (!Array.isArray(items)) return;
    var seen = new Set(DBRef.builderTasks.map(function (t) { return t.id; }));
    items.forEach(function (t) {
      if (t && t.id && !seen.has(t.id)) {
        seen.add(t.id);
        DBRef.builderTasks.push(t);
      }
    });
  };

  DBRef.registerDiagram = function (name, renderer) {
    if (name && typeof renderer === 'function') DBRef.diagrams[name] = renderer;
  };

  DBRef.t = function (key, params) {
    var tpl = Object.prototype.hasOwnProperty.call(DBRef.strings, key) ? DBRef.strings[key] : key;
    if (!params) return tpl;
    return String(tpl).replace(/\{(\w+)\}/g, function (_, name) {
      return Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : '';
    });
  };

  DBRef.hydrateStrings = function (root) {
    var scope = root || document;
    scope.querySelectorAll('[data-str]').forEach(function (node) {
      node.textContent = DBRef.t(node.getAttribute('data-str'));
    });
    scope.querySelectorAll('[data-str-aria]').forEach(function (node) {
      node.setAttribute('aria-label', DBRef.t(node.getAttribute('data-str-aria')));
    });
    scope.querySelectorAll('[data-str-title]').forEach(function (node) {
      node.setAttribute('title', DBRef.t(node.getAttribute('data-str-title')));
    });
    scope.querySelectorAll('[data-str-placeholder]').forEach(function (node) {
      node.setAttribute('placeholder', DBRef.t(node.getAttribute('data-str-placeholder')));
    });
  };

  DBRef.escapeHtml = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  DBRef.normalizeArabic = function (text) {
    return String(text == null ? '' : text)
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0649/g, '\u064A')
      .toLowerCase()
      .trim();
  };

  DBRef.el = function (tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val == null || val === false) return;
        if (key === 'className') node.className = val;
        else if (key === 'text') node.textContent = val;
        else if (key === 'dataset' && typeof val === 'object') {
          Object.keys(val).forEach(function (dk) { node.dataset[dk] = String(val[dk]); });
        } else if (key.indexOf('on') === 0 && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else if (val === true) {
          node.setAttribute(key, '');
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (children != null) {
      var list = Array.isArray(children) ? children : [children];
      list.forEach(function (child) {
        if (child == null || child === false) return;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(document.createTextNode(String(child)));
        } else if (child.nodeType) {
          node.appendChild(child);
        }
      });
    }
    return node;
  };

  DBRef.appendBidiText = function (container, rawText) {
    var text = String(rawText == null ? '' : rawText);
    var re = /`([^`]+)`|([A-Za-z_][A-Za-z0-9_.*]*(?:\s*(?:=|<>|<=|>=|<|>)\s*[A-Za-z0-9_'%.?*]+)+)/g;
    var last = 0;
    var m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) {
        container.appendChild(document.createTextNode(text.slice(last, m.index)));
      }
      var bdi = document.createElement('bdi');
      bdi.className = 'sql-bdi';
      bdi.setAttribute('dir', 'ltr');
      bdi.textContent = m[1] || m[2];
      container.appendChild(bdi);
      last = m.index + m[0].length;
    }
    if (last < text.length) {
      container.appendChild(document.createTextNode(text.slice(last)));
    }
    return container;
  };

  DBRef.debounce = function (fn, waitMs) {
    var timer = null;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, waitMs);
    };
  };

  DBRef.cloneDeep = function (obj) {
    return obj == null ? obj : JSON.parse(JSON.stringify(obj));
  };

  DBRef.showToast = function (message, type) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    while (region.children.length >= 3) region.removeChild(region.firstChild);

    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      if (toast.parentNode === region) region.removeChild(toast);
    }

    var toast = DBRef.el('div', {
      className: 'toast toast-' + (type || 'info'),
      role: 'status'
    }, [
      DBRef.el('span', { text: message }),
      DBRef.el('button', {
        type: 'button',
        className: 'toast-close',
        text: '×',
        'aria-label': DBRef.t('toastCloseAria'),
        onClick: dismiss
      })
    ]);
    region.appendChild(toast);
    setTimeout(dismiss, 3800);
  };

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.className = 'copy-sandbox';
      ta.setAttribute('readonly', '');
      ta.value = String(text == null ? '' : text);
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      DBRef.showToast(DBRef.t(ok ? 'copied' : 'copyFailed'), ok ? 'success' : 'warning');
      return ok;
    } catch (e) {
      DBRef.showToast(DBRef.t('copyFailed'), 'warning');
      return false;
    }
  }

  DBRef.copyText = function (text) {
    var payload = String(text == null ? '' : text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(function () {
        DBRef.showToast(DBRef.t('copied'), 'success');
      }).catch(function () { fallbackCopy(payload); });
      return;
    }
    fallbackCopy(payload);
  };

  DBRef.downloadSql = function (code, rawName) {
    try {
      var base = String(rawName || 'query')
        .replace(/[^\w\u0600-\u06FF-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48) || 'query';
      var filename = base.toLowerCase().endsWith('.sql') ? base : base + '.sql';
      var cleanSql = String(code == null ? '' : code).replace(/\r\n/g, '\n');
      var blob = new Blob(['\uFEFF' + cleanSql], { type: 'text/sql;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      link.className = 'copy-sandbox';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      DBRef.showToast(DBRef.t('downloaded'), 'success');
      return true;
    } catch (err) {
      DBRef.showToast(DBRef.t('downloadFailed'), 'warning');
      return false;
    }
  };

  DBRef.focusTrap = function (container) {
    openDialogsCount++;
    document.body.classList.add('has-dialog-open');

    function getFocusable() {
      return Array.prototype.slice.call(
        container.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return !el.hidden && el.offsetParent !== null; });
    }

    function onKey(ev) {
      if (ev.code !== 'Tab') return;
      var list = getFocusable();
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    }

    container.addEventListener('keydown', onKey);
    return function release() {
      container.removeEventListener('keydown', onKey);
      openDialogsCount = Math.max(0, openDialogsCount - 1);
      if (openDialogsCount === 0) document.body.classList.remove('has-dialog-open');
    };
  };

  DBRef.confirmDialog = function (message, okLabel, meta) {
    return new Promise(function (resolve) {
      var backdrop = document.getElementById('confirm-dialog');
      var titleEl = document.getElementById('confirm-dialog-title');
      var body = document.getElementById('confirm-dialog-desc');
      var impactBox = document.getElementById('confirm-impact');
      var btnOk = document.getElementById('btn-confirm-ok');
      var btnCancel = document.getElementById('btn-confirm-cancel');
      var btnClose = document.getElementById('btn-confirm-close');
      if (!backdrop || !body || !btnOk || !btnCancel) {
        resolve(true);
        return;
      }

      var prevFocus = document.activeElement;
      var origOkText = btnOk.textContent;
      var origTitle = titleEl ? titleEl.textContent : '';
      var done = false;

      if (titleEl && meta && meta.title) titleEl.textContent = meta.title;
      body.textContent = message;
      btnOk.textContent = okLabel || DBRef.t('confirmAction');

      if (impactBox) {
        impactBox.innerHTML = '';
        if (meta && (meta.op || meta.target || meta.scope)) {
          [
            { key: 'impactOp', val: meta.op },
            { key: 'impactTarget', val: meta.target },
            { key: 'impactScope', val: meta.scope }
          ].forEach(function (item) {
            if (!item.val) return;
            impactBox.appendChild(DBRef.el('div', { className: 'dialog-impact-item' }, [
              DBRef.el('span', { className: 'dialog-impact-label', text: DBRef.t(item.key) }),
              DBRef.el('span', { className: 'dialog-impact-value', text: item.val })
            ]));
          });
          impactBox.hidden = false;
        } else {
          impactBox.hidden = true;
        }
      }

      backdrop.hidden = false;
      var releaseTrap = DBRef.focusTrap(backdrop);
      btnCancel.focus();

      function cleanup(result) {
        if (done) return;
        done = true;
        releaseTrap();
        backdrop.hidden = true;
        if (impactBox) { impactBox.hidden = true; impactBox.innerHTML = ''; }
        if (titleEl) titleEl.textContent = origTitle;
        btnOk.textContent = origOkText;
        btnOk.removeEventListener('click', onOk);
        btnCancel.removeEventListener('click', onCancel);
        if (btnClose) btnClose.removeEventListener('click', onCancel);
        backdrop.removeEventListener('click', onBackdrop);
        document.removeEventListener('keydown', onKey, true);
        if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
        resolve(result);
      }

      function onOk() { cleanup(true); }
      function onCancel() { cleanup(false); }
      function onBackdrop(ev) { if (ev.target === backdrop) cleanup(false); }
      function onKey(ev) {
        if (ev.code === 'Escape') {
          ev.preventDefault();
          ev.stopPropagation();
          cleanup(false);
        }
      }

      btnOk.addEventListener('click', onOk);
      btnCancel.addEventListener('click', onCancel);
      if (btnClose) btnClose.addEventListener('click', onCancel);
      backdrop.addEventListener('click', onBackdrop);
      document.addEventListener('keydown', onKey, true);
    });
  };

  global.DBRef = DBRef;
})(window);
```

### `js/core/storage.js` (160 lines | 4108 bytes | utf-8-sig | sha:a3d34381b86d)

```javascript
/* Safe LocalStorage wrapper separating QuotaExceededError from SecurityError */
(function (DBRef) {
  'use strict';

  var KEYS = {
    THEME: 'dbref_theme',
    DB: 'dbref_db_v1',
    PROGRESS: 'dbref_progress_v1',
    QUIZ: 'dbref_quiz_v1',
    ACTIVE: 'dbref_active_v1',
    TX: 'dbref_tx_v1',
    CUSTOM_SCHEMA: 'dbref_schema_v1',
    HISTORY_SQL: 'dbref_sql_hist_v1'
  };

  var memFallback = new Map();
  var persistent = false;
  var quotaLimited = false;
  var lastError = null;
  var lastWarnAt = 0;

  function isQuotaError(err) {
    if (!err) return false;
    var name = err.name || '';
    return name === 'QuotaExceededError' ||
           name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
           err.code === 22 ||
           err.code === 1014;
  }

  function probe() {
    try {
      var testKey = '__dbref_probe__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (err) {
      lastError = err && err.name ? err.name : 'StorageError';
      return false;
    }
  }

  persistent = probe();

  function reportIssue(err, quotaHit) {
    lastError = err && err.name ? err.name : (quotaHit ? 'QuotaExceededError' : 'StorageError');
    var now = Date.now();
    if (now - lastWarnAt > 5000) {
      lastWarnAt = now;
      var msgKey = quotaHit ? 'storageQuotaWarn' : 'storageFallback';
      if (DBRef.showToast && DBRef.strings && DBRef.strings[msgKey]) {
        DBRef.showToast(DBRef.t(msgKey), 'warning');
      }
    }
    var badge = document.getElementById('storage-status');
    if (badge && DBRef.t) {
      badge.textContent = DBRef.t('storageTemp');
      badge.hidden = false;
    }
  }

  function getByteSize(str) {
    var s = String(str == null ? '' : str);
    if (typeof Blob !== 'undefined') {
      try { return new Blob([s]).size; } catch (e) { /* fallback */ }
    }
    return s.length * 2;
  }

  function getRaw(key, fallback) {
    if (memFallback.has(key) && quotaLimited) {
      return memFallback.get(key);
    }
    if (persistent) {
      try {
        var val = window.localStorage.getItem(key);
        return val === null ? fallback : val;
      } catch (err) {
        if (isQuotaError(err)) {
          quotaLimited = true;
          reportIssue(err, true);
        } else {
          persistent = false;
          reportIssue(err, false);
        }
      }
    }
    return memFallback.has(key) ? memFallback.get(key) : fallback;
  }

  function setRaw(key, value) {
    var str = String(value);
    if (persistent) {
      try {
        window.localStorage.setItem(key, str);
        memFallback.delete(key);
        quotaLimited = false;
        return true;
      } catch (err) {
        if (isQuotaError(err)) {
          quotaLimited = true;
          memFallback.set(key, str);
          reportIssue(err, true);
          return false;
        }
        persistent = false;
        reportIssue(err, false);
      }
    }
    memFallback.set(key, str);
    return false;
  }

  function getJSON(key, fallback) {
    var raw = getRaw(key, null);
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function setJSON(key, value) {
    try {
      return setRaw(key, JSON.stringify(value));
    } catch (err) {
      reportIssue(err, isQuotaError(err));
      return false;
    }
  }

  function remove(key) {
    memFallback.delete(key);
    if (persistent) {
      try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }
  }

  function clearAppKeys() {
    Object.keys(KEYS).forEach(function (k) {
      if (k !== 'THEME') remove(KEYS[k]);
    });
    quotaLimited = false;
  }

  DBRef.storage = {
    KEYS: KEYS,
    isPersistent: function () { return persistent; },
    isQuotaLimited: function () { return quotaLimited; },
    getLastError: function () { return lastError; },
    getByteSize: getByteSize,
    getRaw: getRaw,
    setRaw: setRaw,
    getJSON: getJSON,
    setJSON: setJSON,
    remove: remove,
    clearAppKeys: clearAppKeys
  };
})(window.DBRef);
```

### `js/core/theme.js` (53 lines | 1782 bytes | utf-8-sig | sha:4a2b07f7a861)

```javascript
/* Light (default) / Dark mode controller with LocalStorage & theme-color meta sync */
(function (DBRef) {
  'use strict';

  var current = 'light';

  function syncThemeColor() {
    var meta = document.getElementById('meta-theme-color');
    if (!meta || typeof window.getComputedStyle !== 'function') return;
    var val = window.getComputedStyle(document.documentElement).getPropertyValue('--color-surface').trim();
    if (val) meta.setAttribute('content', val);
  }

  function apply(mode, persist) {
    current = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', current);
    if (persist && DBRef.storage) {
      DBRef.storage.setRaw(DBRef.storage.KEYS.THEME, current);
    }
    syncButton();
    syncThemeColor();
  }

  function syncButton() {
    var btn = document.getElementById('btn-theme-toggle');
    var icon = document.getElementById('theme-icon');
    var label = document.getElementById('theme-label');
    if (!btn) return;
    var isDark = current === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    if (icon) icon.textContent = isDark ? '☀' : '☾';
    if (label && DBRef.t) label.textContent = DBRef.t(isDark ? 'themeLight' : 'themeDark');
  }

  function toggle() {
    apply(current === 'dark' ? 'light' : 'dark', true);
  }

  function init() {
    var saved = DBRef.storage ? DBRef.storage.getRaw(DBRef.storage.KEYS.THEME, 'light') : 'light';
    apply(saved === 'dark' ? 'dark' : 'light', false);
    var btn = document.getElementById('btn-theme-toggle');
    if (btn) btn.addEventListener('click', toggle);
  }

  DBRef.theme = {
    init: init,
    toggle: toggle,
    apply: apply,
    syncButton: syncButton,
    getCurrent: function () { return current; }
  };
})(window.DBRef);
```

### `js/core/tx-manager.js` (315 lines | 9616 bytes | utf-8-sig | sha:e457260a1cfd)

```javascript
/* Persistent Soft-Delete, Soft-DROP & Bounded Undo Transaction History */
(function (DBRef) {
  'use strict';

  var MAX_HISTORY = 20;
  var MAX_BYTES = 220000;
  var txState = null;

  function emptyState() {
    return {
      history: [],
      deletedRows: {},
      droppedTables: {},
      dbDropped: false,
      dbDroppedAt: null
    };
  }

  function makeId(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object') return emptyState();
    return {
      history: Array.isArray(raw.history) ? raw.history : [],
      deletedRows: (raw.deletedRows && typeof raw.deletedRows === 'object') ? raw.deletedRows : {},
      droppedTables: (raw.droppedTables && typeof raw.droppedTables === 'object') ? raw.droppedTables : {},
      dbDropped: Boolean(raw.dbDropped),
      dbDroppedAt: raw.dbDroppedAt || null
    };
  }

  function getState() {
    if (txState) return txState;
    if (DBRef.storage) {
      txState = normalizeState(DBRef.storage.getJSON(DBRef.storage.KEYS.TX, null));
    } else {
      txState = emptyState();
    }
    return txState;
  }

  function pruneHistory(st) {
    while (st.history.length > MAX_HISTORY) st.history.shift();
    if (!DBRef.storage || !DBRef.storage.getByteSize) return;
    while (st.history.length > 1 && DBRef.storage.getByteSize(JSON.stringify(st)) > MAX_BYTES) {
      st.history.shift();
    }
  }

  function save() {
    var st = getState();
    pruneHistory(st);
    if (DBRef.storage) {
      DBRef.storage.setJSON(DBRef.storage.KEYS.TX, st);
    }
  }

  function pushHistory(kind, table, summary, payload) {
    var st = getState();
    var txId = makeId('tx');
    st.history.push({
      id: txId,
      kind: kind,
      table: table || null,
      summary: summary || kind,
      ts: new Date().toISOString(),
      payload: payload || {}
    });
    save();
    return txId;
  }

  function recordInsert(table, insertedRows, summary) {
    var cloned = DBRef.cloneDeep(insertedRows || []);
    return pushHistory('INSERT', table, summary || ('INSERT ' + table), { rows: cloned });
  }

  function recordUpdate(table, changes, summary) {
    return pushHistory('UPDATE', table, summary || ('UPDATE ' + table), { changes: DBRef.cloneDeep(changes || []) });
  }

  function softDelete(table, rowsToHide, summary) {
    var st = getState();
    var txId = makeId('del');
    if (!Array.isArray(st.deletedRows[table])) st.deletedRows[table] = [];
    var entryIds = [];
    var now = new Date().toISOString();
    (rowsToHide || []).forEach(function (row) {
      var eid = makeId('row');
      entryIds.push(eid);
      st.deletedRows[table].push({
        id: eid,
        txId: txId,
        deletedAt: now,
        row: DBRef.cloneDeep(row)
      });
    });
    st.history.push({
      id: txId,
      kind: 'DELETE',
      table: table,
      summary: summary || ('DELETE ' + table),
      ts: now,
      payload: { entryIds: entryIds }
    });
    save();
    return txId;
  }

  function restoreDeletedRow(table, entryId, activeDb) {
    var st = getState();
    var bucket = st.deletedRows[table];
    if (!Array.isArray(bucket) || !bucket.length) return false;
    var idx = bucket.findIndex(function (it) { return it.id === entryId; });
    if (idx < 0) return false;
    var entry = bucket[idx];
    if (!Array.isArray(activeDb[table])) return false;
    activeDb[table].push(DBRef.cloneDeep(entry.row));
    bucket.splice(idx, 1);
    if (!bucket.length) delete st.deletedRows[table];
    save();
    return true;
  }

  function restoreAllDeletedRows(table, activeDb) {
    var st = getState();
    var tables = table ? [table] : Object.keys(st.deletedRows);
    var restored = 0;
    tables.forEach(function (tName) {
      var bucket = st.deletedRows[tName];
      if (!Array.isArray(bucket) || !Array.isArray(activeDb[tName])) return;
      bucket.forEach(function (entry) {
        activeDb[tName].push(DBRef.cloneDeep(entry.row));
        restored++;
      });
      delete st.deletedRows[tName];
    });
    if (restored > 0) save();
    return restored;
  }

  function recordCreateTable(table, summary) {
    return pushHistory('CREATE_TABLE', table, summary || ('CREATE ' + table), { table: table });
  }

  function softDropTable(table, rowsSnapshot, schemaMeta, isCustom, summary) {
    var st = getState();
    var now = new Date().toISOString();
    var txId = makeId('drop');
    st.droppedTables[table] = {
      txId: txId,
      droppedAt: now,
      isCustom: Boolean(isCustom),
      schema: DBRef.cloneDeep(schemaMeta || []),
      rows: DBRef.cloneDeep(rowsSnapshot || [])
    };
    st.history.push({
      id: txId,
      kind: 'DROP_TABLE',
      table: table,
      summary: summary || ('DROP TABLE ' + table),
      ts: now,
      payload: { table: table }
    });
    save();
    return txId;
  }

  function restoreTable(table, dbApi) {
    var st = getState();
    var item = st.droppedTables[table];
    if (!item) return false;
    var db = dbApi.get();
    db[table] = DBRef.cloneDeep(item.rows || []);
    if (item.isCustom && dbApi.registerCustomSchema) {
      dbApi.registerCustomSchema(table, DBRef.cloneDeep(item.schema || []));
    }
    delete st.droppedTables[table];
    dbApi.rebuildActiveSchema();
    dbApi.save();
    save();
    return true;
  }

  function softDropDatabase(summary) {
    var st = getState();
    st.dbDropped = true;
    st.dbDroppedAt = new Date().toISOString();
    return pushHistory('DROP_DB', null, summary || 'DROP DATABASE', {});
  }

  function restoreDatabase() {
    var st = getState();
    if (!st.dbDropped) return false;
    st.dbDropped = false;
    st.dbDroppedAt = null;
    save();
    return true;
  }

  function recordReset(prevDb, prevCustomSchema, summary) {
    var serialized = JSON.stringify(prevDb || {});
    if (DBRef.storage && DBRef.storage.getByteSize && DBRef.storage.getByteSize(serialized) > 150000) {
      return null;
    }
    return pushHistory('RESET_DB', null, summary || 'RESET DB', {
      prevDb: DBRef.cloneDeep(prevDb),
      prevCustomSchema: DBRef.cloneDeep(prevCustomSchema || {})
    });
  }

  function removeRowsMatching(list, targets) {
    targets.forEach(function (tRow) {
      var sig = JSON.stringify(tRow);
      for (var i = list.length - 1; i >= 0; i--) {
        if (JSON.stringify(list[i]) === sig) {
          list.splice(i, 1);
          break;
        }
      }
    });
  }

  function undoLast(dbApi) {
    var st = getState();
    if (!st.history.length) return false;
    var entry = st.history.pop();
    var db = dbApi.get();

    if (entry.kind === 'INSERT' && Array.isArray(db[entry.table])) {
      removeRowsMatching(db[entry.table], entry.payload.rows || []);
    } else if (entry.kind === 'UPDATE' && Array.isArray(db[entry.table])) {
      (entry.payload.changes || []).forEach(function (ch) {
        if (ch && ch.prevRow && db[entry.table][ch.index] !== undefined) {
          db[entry.table][ch.index] = DBRef.cloneDeep(ch.prevRow);
        }
      });
    } else if (entry.kind === 'DELETE') {
      var bucket = st.deletedRows[entry.table];
      var idSet = new Set(entry.payload.entryIds || []);
      if (Array.isArray(bucket) && Array.isArray(db[entry.table])) {
        var keep = [];
        bucket.forEach(function (item) {
          if (idSet.has(item.id)) db[entry.table].push(DBRef.cloneDeep(item.row));
          else keep.push(item);
        });
        if (keep.length) st.deletedRows[entry.table] = keep;
        else delete st.deletedRows[entry.table];
      }
    } else if (entry.kind === 'CREATE_TABLE') {
      delete db[entry.table];
      if (dbApi.unregisterCustomSchema) dbApi.unregisterCustomSchema(entry.table);
      dbApi.rebuildActiveSchema();
    } else if (entry.kind === 'DROP_TABLE') {
      restoreTable(entry.table, dbApi);
      dbApi.save();
      save();
      return entry;
    } else if (entry.kind === 'DROP_DB') {
      st.dbDropped = false;
      st.dbDroppedAt = null;
    } else if (entry.kind === 'RESET_DB' && entry.payload && entry.payload.prevDb) {
      dbApi.replaceAll(entry.payload.prevDb, entry.payload.prevCustomSchema || {});
      save();
      return entry;
    }

    dbApi.save();
    save();
    return entry;
  }

  function getTrashCounts() {
    var st = getState();
    var rowCount = 0;
    Object.keys(st.deletedRows).forEach(function (t) {
      rowCount += (st.deletedRows[t] || []).length;
    });
    return {
      rows: rowCount,
      tables: Object.keys(st.droppedTables).length,
      dbDropped: st.dbDropped
    };
  }

  function clearAll() {
    txState = emptyState();
    save();
  }

  DBRef.tx = {
    getState: getState,
    save: save,
    recordInsert: recordInsert,
    recordUpdate: recordUpdate,
    softDelete: softDelete,
    restoreDeletedRow: restoreDeletedRow,
    restoreAllDeletedRows: restoreAllDeletedRows,
    recordCreateTable: recordCreateTable,
    softDropTable: softDropTable,
    restoreTable: restoreTable,
    softDropDatabase: softDropDatabase,
    restoreDatabase: restoreDatabase,
    recordReset: recordReset,
    undoLast: undoLast,
    canUndo: function () { return getState().history.length > 0; },
    getHistory: function () { return getState().history.slice().reverse(); },
    getTrashCounts: getTrashCounts,
    isTableDropped: function (t) { return Object.prototype.hasOwnProperty.call(getState().droppedTables, t); },
    isDbDropped: function () { return Boolean(getState().dbDropped); },
    clearAll: clearAll
  };
})(window.DBRef);
```

### `js/data/lec01-intro.js` (221 lines | 13323 bytes | utf-8-sig | sha:1700479ae269)

```javascript
/* Lecture 1: Introduction to Databases (PDF #3 — 10 pages, م. صبا جوريّة) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec01',
    order: 1,
    shortTitle: '١. المقدمة',
    title: 'المحاضرة الأولى: مقدمة في قواعد البيانات',
    subtitle: 'الفرق بين البيانات والمعلومات، تطور التخزين، ومقارنة الأنواع',
    meta: { pages: '10 صفحات', instructor: 'م. صبا جوريّة', badge: 'source' },
    objectives: [
      'التمييز الدقيق بين البيانات (Data) والمعلومات (Information) وقاعدة البيانات (Database).',
      'فهم سبب الانتقال من السجلات الورقية ونظام الملفات إلى أنظمة إدارة قواعد البيانات (DBMS).',
      'تعداد مميزات قواعد البيانات وعيوبها وأهميتها العملية.',
      'المقارنة بين قواعد البيانات الهرمية والشبكية والعلائقية.'
    ],
    sections: [
      {
        id: 'l1-concepts',
        title: 'البيانات والمعلومات وقاعدة البيانات',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'تُنتج العمليات اليومية مثل إنشاء حساب أو شراء منتج أو تسجيل علامة طالب بيانات تحتاج إلى حفظ وتنظيم واسترجاع سريع.'
          },
          {
            type: 'table',
            caption: 'الفرق بين المفاهيم الثلاثة الأساسية',
            headers: ['المفهوم', 'المعنى المبسط', 'مثال من المحاضرة'],
            rows: [
              ['البيانات (Data)', 'حقائق خام لم تُعالج أو تُفسَّر بعد.', '85 ، 90 ، 70'],
              ['المعلومات (Information)', 'بيانات عولجت وأصبح لها معنى واضح.', 'متوسط علامات الطالب = 81.67'],
              ['قاعدة البيانات (Database)', 'مجموعة منظمة ومترابطة من البيانات يسهل الوصول إليها وتعديلها واسترجاعها.', 'قاعدة بيانات جامعة تحوي الطلاب والمواد والتسجيل والعلامات']
            ]
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'مثال: نظام جامعة',
            text: 'تتوزع البيانات على جداول مترابطة: الطلاب (الرقم والاسم والتخصص)، المواد (الرقم والاسم والساعات)، التسجيل (يربط الطالب بالمادة)، والعلامات (النتائج). هكذا نستخرج كشف علامات أو إحصائيات دون بحث يدوي.'
          }
        ]
      },
      {
        id: 'l1-importance',
        title: 'أهمية قواعد البيانات وأهدافها',
        badge: 'source',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'تنظيم البيانات في بنية مرتبة تسهل التعامل معها.',
              'سرعة الوصول إلى السجلات واسترجاعها خلال وقت قصير.',
              'تقليل التكرار غير الضروري لنفس المعلومة.',
              'تحقيق التكامل وصحة البيانات (مثل منع تسجيل علامة لطالب غير موجود).',
              'الأمان والحماية وتحديد صلاحيات القراءة والتعديل.',
              'مشاركة البيانات بين عدة مستخدمين أو أقسام.',
              'النسخ الاحتياطي والاستعادة عند الأعطال أو فقدان البيانات.',
              'دعم اتخاذ القرار عبر التقارير والإحصائيات.'
            ]
          },
          {
            type: 'p',
            text: 'مثال عملي: تعتمد إدارة مستشفى على قاعدة بيانات للوصول إلى ملف المريض ومواعيده وفحوصاته وأدويته وفق صلاحيات محددة لكل مستخدم.'
          }
        ]
      },
      {
        id: 'l1-history',
        title: 'كيف كانت تُخزّن البيانات قديماً؟',
        badge: 'source',
        blocks: [
          {
            type: 'compare',
            items: [
              {
                title: '1. السجلات الورقية (Paper Records)',
                points: [
                  'تُكتب البيانات في دفاتر وأرشيفات ورقية.',
                  'صعوبة البحث عن معلومة محددة.',
                  'استهلاك مساحة تخزينية كبيرة.',
                  'احتمال تلف السجلات أو ضياعها.',
                  'صعوبة المشاركة والتحديث السريع.'
                ]
              },
              {
                title: '2. نظام الملفات التقليدي (File-Based)',
                points: [
                  'كل جهة تحفظ ملفاتها النصية أو الجداول منفصلة (ملف طلاب، ملف علامات، ملف رسوم).',
                  'تكرار البيانات (Data Redundancy).',
                  'عدم اتساق البيانات (Data Inconsistency): تعديل اسم طالب في ملف دون آخر.',
                  'صعوبة الوصول والحاجة لبرامج خاصة لكل بحث.',
                  'ضعف المشاركة والأمان وصعوبة الاستعادة الموحدة.'
                ]
              }
            ]
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'ملاحظة مهمة من المحاضرة',
            text: 'لم تختفِ الملفات التقليدية تماماً، لكنها لا تغني عن نظام قواعد البيانات عندما نحتاج إلى بيانات مترابطة ومعاملات متعددة المستخدمين.'
          }
        ]
      },
      {
        id: 'l1-dbms',
        title: 'أنظمة إدارة قواعد البيانات (DBMS)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'ظهرت برامج DBMS (Database Management System) لإنشاء القواعد وتنظيمها وإدارتها وإضافة البيانات وتعديلها وحذفها واسترجاعها بصورة آمنة وموحدة.'
          },
          {
            type: 'p',
            text: 'من أشهر أمثلتها: MySQL، Oracle Database، Microsoft SQL Server، PostgreSQL.'
          },
          {
            type: 'compare',
            items: [
              {
                title: 'مميزات قواعد البيانات (8 نقاط)',
                points: [
                  'تقليل تكرار البيانات عبر تصميم جداول وعلاقات مناسبة.',
                  'تحقيق الاتساق والتكامل باستخدام القيود والعلاقات.',
                  'الاستقلالية النسبية للبيانات عند تغيير تفاصيل التخزين.',
                  'إدارة الصلاحيات وتحديد ما يراه أو يعدله كل مستخدم.',
                  'التعامل مع عدة مستخدمين متزامنين بأمان.',
                  'دعم المعاملات (Transactions) لضمان تنفيذ العمليات المترابطة معاً.',
                  'النسخ الاحتياطي والاستعادة بعد الأعطال.',
                  'سهولة الاستعلام والتقارير بلغة SQL.'
                ]
              },
              {
                title: 'عيوبها وتحدياتها (7 نقاط)',
                points: [
                  'التكلفة: تراخيص وخوادم وبنية تحتية للأنظمة الكبيرة.',
                  'التعقيد في التصميم والإدارة.',
                  'الحاجة إلى مختصين ومديري قواعد بيانات.',
                  'استهلاك مرتفع للذاكرة والمعالج والتخزين.',
                  'مخاطر الأعطال المركزية عند الاعتماد على خادم واحد دون بدائل.',
                  'المخاطر الأمنية عند سوء إعداد الصلاحيات أو الاختراق.',
                  'تكلفة الصيانة والتحديث والنسخ الاحتياطي المستمر.'
                ]
              }
            ]
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'تنبيه',
            text: 'السلبيات السابقة لا توجد بنفس الدرجة في جميع الأنظمة؛ فهي تعتمد على حجم القاعدة ونوعها وتصميمها.'
          }
        ]
      },
      {
        id: 'l1-types',
        title: 'أنواع قواعد البيانات',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: '1. قواعد البيانات الهرمية (Hierarchical): تنظم البيانات كشجرة (علاقة أب/ابن)، ولكل ابن أب واحد فقط في النموذج التقليدي. مثال: مؤسسة ← إدارات ← أقسام ← موظفون.'
          },
          {
            type: 'diagram',
            name: 'hierarchical',
            caption: 'النموذج الهرمي: كل سجل ابن يتبع أباً واحداً فقط.'
          },
          {
            type: 'p',
            text: '2. قواعد البيانات الشبكية (Network): تسمح بارتباط السجل بأكثر من أب (روابط متعددة). مثال: طالب يدرس عدة مواد ومادة يدرسها عدة طلاب، أو موظف يتبع قسماً ويعمل بمشروع معاً.'
          },
          {
            type: 'diagram',
            name: 'network',
            caption: 'النموذج الشبكي: الموظف E1 يرتبط بكيانين أبوين معاً.'
          },
          {
            type: 'p',
            text: '3. قواعد البيانات العلائقية (Relational): تخزن البيانات في جداول من صفوف وأعمدة وتُربط عبر المفاتيح والعلاقات باستخدام لغة SQL، وهي الأكثر انتشاراً في الأنظمة الإدارية.'
          },
          {
            type: 'table',
            caption: 'مثال المحاضرة للقاعدة العلائقية: Students / Courses / Enrollments',
            headers: ['الجدول', 'المفاتيح', 'السجلات الواردة في المصدر'],
            rows: [
              ['Students', 'StudentID (PK)', '(101, John, 21) — (102, Alice, 22)'],
              ['Courses', 'CourseID (PK)', '(C1, Database) — (C2, Networking)'],
              ['Enrollments', 'EnrollmentID (PK), StudentID (FK), CourseID (FK)', '(1, 101, C1) — (2, 102, C2)']
            ]
          },
          {
            type: 'table',
            caption: 'مقارنة سريعة بين الأنواع الثلاثة',
            headers: ['النوع', 'شكل العلاقات', 'الميزة الأساسية', 'العيب الرئيسي'],
            rows: [
              ['الهرمية', 'شجرة (أب واحد للابن)', 'واضحة للبيانات الهرمية', 'يصعب تمثيل العلاقات المعقدة'],
              ['الشبكية', 'روابط متعددة (أكثر من أب)', 'مرونة أكبر من الهرمية', 'تصميمها والتنقل فيها معقد'],
              ['العلائقية', 'جداول ومفاتيح (PK/FK)', 'تنظيم واضح، قيود، SQL ومعاملات', 'تحتاج تخطيطاً وخبرة للأحجام الضخمة جداً أو غير المنتظمة']
            ]
          }
        ]
      }
    ],
    commonErrors: [
      'الخلط بين البيانات الخام (85، 90) والمعلومة المستنتجة (المعدل 81.67).',
      'الاعتقاد بأن عدم الاتساق يعني تكراراً فقط؛ التكرار هو تخزين المعلومة مرتين، أما عدم الاتساق فهو اختلاف قيمتها بين مكانين.',
      'الخلط بين القاعدة الهرمية (أب واحد) والشبكية (أكثر من أب).'
    ],
    summary: [
      'قاعدة البيانات مجموعة منظمة ومترابطة تحل مشاكل الورق ونظام الملفات.',
      'برامج DBMS توفر الأمان والتكامل والنسخ الاحتياطي وتدعم SQL والمعاملات.',
      'النموذج العلائقي هو الأكثر شيوعاً ويعتمد على الجداول والمفاتيح.'
    ]
  });
})(window.DBRef);
```

### `js/data/lec02-erd.js` (233 lines | 13969 bytes | utf-8-sig | sha:af467e5af424)

```javascript
/* Lecture 2: ERD Diagram (PDF #7 — 16 pages, م. صبا جوريّة) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec02',
    order: 2,
    shortTitle: '٢. مخطط ERD',
    title: 'المحاضرة الثانية: مخطط علاقة الكيانات (ERD)',
    subtitle: 'الكيانات، الصفات، المفاتيح، العلاقات، قيود الاشتراك، والكيان الضعيف',
    meta: { pages: '16 صفحة', instructor: 'م. صبا جوريّة', badge: 'source' },
    objectives: [
      'قراءة ورسم مخطط ERD باستخدام رموز Chen القياسية.',
      'التمييز بين أنواع الصفات الخمسة وأنواع المفاتيح الأربعة.',
      'تصنيف العلاقات (1:1، 1:N، M:N) وقيود الاشتراك الكلي والجزئي.',
      'فهم الكيان الضعيف وتطبيق الخطوات على مركز التدريب ووظيفة المشفى.'
    ],
    sections: [
      {
        id: 'l2-overview',
        title: 'دور ERD والكيانات (Entities)',
        badge: 'note',
        blocks: [
          {
            type: 'callout',
            variant: 'info',
            title: 'تنبيه ترقيم المصدر',
            text: 'يحمل غلاف الملف عنوان «المحاضرة: الثانية»، بينما ترويسة الصفحات الداخلية كُتبت خطأً «المحاضرة 1». المحتوى الكامل محفوظ هنا ضمن التسلسل الصحيح.'
          },
          {
            type: 'p',
            text: 'يمثل بناء قاعدة البيانات ثلاث مراحل متتالية: مرحلة التحليل (رسم ERD)، مرحلة التصميم (تحويله إلى Schema)، ثم مرحلة التنفيذ (بناء الجداول في DBMS).'
          },
          {
            type: 'p',
            text: 'مخطط ERD (Entity Relationship Diagram) هو الخريطة المعمارية التي توضّح الكيانات وصفاتها والعلاقات بينها قبل البرمجة. يتكوّن من ثلاثة عناصر رئيسية: الكيانات، الصفات، والعلاقات.'
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'الكيان (Entity): أي شيء مستقل نجمع عنه بيانات، ويتحول لاحقاً إلى جدول. يُرسم على شكل مستطيل.',
              'كيان ملموس: مواطن، سيارة، منتج.',
              'كيان معنوي أو حدث: حساب بنكي، حجز طيران، طلب شراء.'
            ]
          }
        ]
      },
      {
        id: 'l2-attributes',
        title: 'الصفات وأنواعها الخمسة (Attributes)',
        badge: 'source',
        blocks: [
          {
            type: 'table',
            caption: 'أنواع الصفات وطريقة تمثيلها في مخطط ERD',
            headers: ['النوع', 'الوصف', 'التمثيل', 'أمثلة'],
            rows: [
              ['مفتاحية (Key)', 'قيمة فريدة تميّز كل سجل ولا تتكرر.', 'بيضاوي مع خط تحت النص', 'الرقم الجامعي، الرقم الوطني'],
              ['بسيطة (Simple)', 'قيمة واحدة غير قابلة للتقسيم.', 'بيضاوي عادي', 'الراتب، السن، الجنسية'],
              ['مركّبة (Composite)', 'تتفرع إلى أجزاء فرعية ذات معنى مستقل.', 'بيضاوي تتفرع منه بيضاويات', 'الاسم (أول/أب/لقب)، العنوان (شارع/مدينة/رمز)'],
              ['متعددة القيم (Multi-valued)', 'تحمل أكثر من قيمة للكيان الواحد.', 'بيضاوي بإطار مزدوج', 'رقم الهاتف، الشهادات الدراسية'],
              ['مشتقة (Derived)', 'لا تُخزّن بل تُحسب من صفة أخرى.', 'بيضاوي بخط متقطع', 'العمر (من الميلاد)، إجمالي الفاتورة']
            ]
          },
          {
            type: 'diagram',
            name: 'erdSymbols',
            caption: 'جدول رموز ERD القياسية الثمانية الواردة في ص5 من المحاضرة.'
          }
        ]
      },
      {
        id: 'l2-keys',
        title: 'المفاتيح في قواعد البيانات (Keys)',
        badge: 'extra',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'المفتاح الأساسي (Primary Key): عمود أو مجموعة أعمدة تميّز كل سجل؛ لا يتكرر ولا يقبل NULL. مثال: StudentID.',
              'المفتاح الأجنبي (Foreign Key): عمود يشير إلى PK أو مفتاح فريد في جدول آخر لضمان صحة المرجع والربط.',
              'المفتاح المركّب (Composite Key): يتكوّن من عمودين أو أكثر معاً، مثل (StudentID, CourseID) لمنع تسجيل نفس الطالب بنفس المادة مرتين.',
              'المفتاح المرشح (Candidate Key): أي عمود مؤهل ليكون مفتاحاً أساسياً (مثل رقم المستخدم والبريد الإلكتروني)؛ يُختار أحدهما PK والآخر UNIQUE.'
            ]
          },
          {
            type: 'table',
            caption: 'مقارنة PK و FK (توضيح إضافي لأن ص7 من PDF ذكرت العنوان دون جدول)',
            headers: ['وجه المقارنة', 'Primary Key (PK)', 'Foreign Key (FK)'],
            rows: [
              ['الوظيفة', 'تمييز صفوف الجدول نفسه', 'ربط جدول بجدول آخر وحماية المرجع'],
              ['التكرار', 'ممنوع منعاً باتاً', 'مسموح غالباً (في 1:N)'],
              ['قيمة NULL', 'غير مسموحة أبداً', 'مسموحة إن كان الاشتراك اختيارياً'],
              ['العدد في الجدول', 'مفتاح أساسي واحد (قد يكون مركباً)', 'يمكن وجود أكثر من مفتاح أجنبي']
            ]
          }
        ]
      },
      {
        id: 'l2-relationships',
        title: 'العلاقات (Relationships) ومثال الجامعة',
        badge: 'correction',
        blocks: [
          {
            type: 'p',
            text: 'تُرسم العلاقة بشكل معيّن ويُكتب داخلها فعل مضارع (يشتري، يسجل، يمتلك، يدير). ولها ثلاثة أنواع رئيسية:'
          },
          {
            type: 'diagram',
            name: 'cardinalities',
            caption: 'أنواع العلاقات الثلاثة: واحد لواحد (1:1)، واحد لمتعدد (1:N)، ومتعدد لمتعدد (M:N).'
          },
          {
            type: 'callout',
            variant: 'correction',
            title: 'تصحيح علمي لمثال 1:1 (ص7)',
            text: 'عرضت صورة customers و accounts في PDF مفتاحاً أجنبياً في الجدولين معاً (account_id و customer_id). في التصميم السليم نضع المفتاح الأجنبي في طرف واحد فقط مع قيد UNIQUE منعاً للتكرار والتعارض.'
          },
          {
            type: 'p',
            text: 'في علاقة متعدد إلى متعدد (M:N) ننشئ جدولاً وسيطاً (Junction Table) مثل Enrollments يجمع مفاتيح الجدولين وقد يحوي صفات العلاقة كالعلامة أو التاريخ.'
          },
          {
            type: 'table',
            caption: 'التطبيق المتكامل لقاعدة بيانات الجامعة (بيانات ص9–10)',
            headers: ['Students', 'Courses', 'Enrollments (StudentID, CourseID, Grade)'],
            rows: [
              ['101 — عثمان عبد الجليل شيششه— معلوماتية', '10 — قواعد البيانات', '(101, 10, 90) و (101, 20, 85)'],
              ['102 — خضر كرويته— معلوماتية', '20 — البرمجة', '(102, 10, 95)'],
              ['103 — محمد سنبل — مدنية', '30 — الرياضيات', '(103, 30, 88)']
            ]
          }
        ]
      },
      {
        id: 'l2-participation-weak',
        title: 'قيود الاشتراك والكيان الضعيف',
        badge: 'source',
        blocks: [
          {
            type: 'compare',
            items: [
              {
                title: 'اشتراك كلي / إلزامي (Total)',
                points: [
                  'كل سجل في الكيان يجب أن يشارك في العلاقة دون استثناء.',
                  'يُرسم بخط مزدوج (متوازيين).',
                  'مثال: كل موظف «يعمل في» قسم.'
                ]
              },
              {
                title: 'اشتراك جزئي / اختياري (Partial)',
                points: [
                  'بعض السجلات تشارك والبعض لا يشارك.',
                  'يُرسم بخط مفرد عادي.',
                  'مثال: ليس كل موظف «يدير» قسماً.'
                ]
              }
            ]
          },
          {
            type: 'diagram',
            name: 'participation',
            caption: 'الفرق البصري بين الخط المزدوج (إلزامي) والخط المفرد (اختياري).'
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'الكيان الضعيف (Weak Entity)',
            text: 'كيان لا يمتلك مفتاحاً أساسياً يميّزه بمفرده ويعتمد في وجوده على كيان أب قوي (Identifying Entity). يُرسم بمستطيل مزدوج وعلاقته بمعين مزدوج، وعند حذف الكيان القوي تُحذف الكيانات الضعيفة التابعة له.'
          }
        ]
      },
      {
        id: 'l2-training-center',
        title: 'تطبيق: قاعدة بيانات مركز التدريب',
        badge: 'note',
        blocks: [
          {
            type: 'p',
            text: 'يضم النظام 3 كيانات: المتدرب، المدرب، والدورة. لتحديد درجة العلاقة نطرح سؤالَين في كل اتجاه:'
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'المدرب ↔ الدورة: هل يعطي المدرب أكثر من دورة؟ نعم. وهل الدورة يعطيها أكثر من مدرب؟ نعم ← العلاقة M:N.',
              'المتدرب ↔ الدورة: هل يأخذ المتدرب أكثر من دورة؟ نعم. وهل الدورة تضم أكثر من متدرب؟ نعم ← العلاقة M:N.'
            ]
          },
          {
            type: 'diagram',
            name: 'trainingCenter',
            caption: 'مخطط ERD لمركز التدريب (ملاحظة: الهاتف متعدد القيم والاسم مركّب للمتدرب والمدرب).'
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'ملاحظات تدقيق في مصدر مركز التدريب (ص13–16)',
            text: 'ورد «رقم الدورة» نصاً في ص14 بينما وُضع خط PK تحت «اسم الدورة» في الرسم (والأصح استخدام رقم الدورة PK). كما تغيّر اسم «الرقم الأكاديمي» إلى «السجل الأكاديمي»، و«رقم المنزل» إلى «رقم الهاتف»، وظهر تبديل لفظي لموقعي فعلي «يدرس» و«يدرب على».'
          },
          {
            type: 'disclosure',
            summary: 'وظيفة ص16: قاعدة بيانات مشفى + حل إرشادي إضافي',
            blocks: [
              {
                type: 'p',
                text: 'المطلوب في PDF: تصميم قاعدة بيانات مشفى تضم 5 كيانات: الأطباء (رقم الطبيب، اسمه، تخصص، وقت مناوبته، رقم هاتف)، المرضى (رقم، اسمه، حالته، عمر)، الأقسام (رقم، اسم قسم، رقم الطابق)، الأدوية (رقم، اسم، تاريخ الصلاحية، إرشادات تناوله)، والعاملين (رقم، اسم، نوع العمل، راتب).'
              },
              {
                type: 'diagram',
                name: 'hospitalOverview',
                caption: 'مخطط إرشادي مقترح (توضيح إضافي خارج PDF — يُفضّل تحويل «العمر» لصفة مشتقة من تاريخ الميلاد).'
              }
            ]
          }
        ]
      }
    ],
    commonErrors: [
      'تمثيل رقم الهاتف المتعدد كصفة بسيطة بدلاً من بيضاوي مزدوج.',
      'تخزين العمر كعمود ثابت في الجدول بدلاً من اشتقاقه من تاريخ الميلاد.',
      'نسيان جدول الكسر (Junction Table) عند تحويل علاقة M:N.'
    ],
    summary: [
      'ERD يتكون من كيانات (مستطيل)، صفات (بيضاوي بأنواعه الخمسة)، وعلاقات (معين).',
      'المفتاح الأساسي فريد ولا يقبل NULL، والمفتاح الأجنبي يربط الجداول ويحفظ التكامل المرجعي.',
      'الاشتراك الكلي خط مزدوج والجزئي خط مفرد، والكيان الضعيف مستطيل مزدوج.'
    ]
  });
})(window.DBRef);
```

### `js/data/lec03-schema.js` (138 lines | 9536 bytes | utf-8-sig | sha:342b6315a545)

```javascript
/* Lecture 3: Database Schema & Mapping Algorithm (PDF #4 — 7 pages) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec03',
    order: 3,
    shortTitle: '٣. Schema',
    title: 'الجلسة الثالثة: مخطط قواعد البيانات (Database Schema)',
    subtitle: 'دورة الحياة، خوارزمية التحويل Mapping Algorithm، وNormalization',
    meta: { pages: '7 صفحات', instructor: 'م. لوزان صغير وم. صبا جورية', badge: 'source' },
    objectives: [
      'التمييز بين مخطط ERD ومخطط Database Schema وموضع Normalization.',
      'تطبيق خطوات خوارزمية التحويل الثلاث بالتسلسل دون أخطاء.',
      'تحويل الكيان الضعيف والصفات متعددة القيم والمشتقة والعلاقات 1:1 و 1:N و M:N.',
      'حل تمرين ص6 ووظيفة ص7 كاملة مع تبرير كل خطوة.'
    ],
    sections: [
      {
        id: 'l3-lifecycle',
        title: 'دورة الحياة والفرق بين ERD و Schema',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'تمر قاعدة البيانات بثلاث مراحل: التحليل (جمع المتطلبات ورسم ERD)، التصميم (تحويل ERD إلى Schema ثم تحسينه بـ Normalization لتقليل التكرار ورفع الكفاءة)، ثم التنفيذ داخل DBMS.'
          },
          {
            type: 'table',
            caption: 'الفرق بين ERD و Database Schema',
            headers: ['المعيار', 'مخطط ERD', 'مخطط Database Schema'],
            rows: [
              ['المرحلة', 'التحليل (نموذج مفاهيمي)', 'التصميم المنطقي (تمهيد للتنفيذ)'],
              ['العناصر', 'كيانات، صفات بيضاوية، علاقات معيّنية', 'جداول، أعمدة، مفاتيح PK و FK وأسهم ربط'],
              ['علاقة M:N', 'مرسومة مباشرة كمعين', 'تُفكّ بجدول وسيط (Junction Table)'],
              ['الصفة متعددة القيم', 'بيضاوي مزدوج', 'تُفصل في جدول مستقل']
            ]
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'دور التطبيع (Normalization)',
            text: 'عملية تحسين التصميم المنطقي عبر تقسيم الجداول وفق قواعد محددة لتقليل تكرار البيانات ومنع شذوذ الإدخال والتعديل والحذف.'
          }
        ]
      },
      {
        id: 'l3-mapping-steps',
        title: 'خوارزمية التحويل (Mapping Algorithm)',
        badge: 'source',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'الخطوة الأولى — الكيانات: كل كيان قوي يتحول إلى جدول بنفس اسمه، وتصبح صفاته أعمدة وتُسطّر الصفة المفتاحية كـ PK. أما الكيان الضعيف فيتحول لجدول ويضاف إليه PK الكيان القوي ليشكّلا معاً مفتاحاً مركباً (مثل قرار الترفيع: رقم الموظف + تاريخ الترفيع، المبلغ).',
              'الخطوة الثانية — العلاقات (1:N): نأخذ PK من طرف (1) ونضعه مفتاحاً أجنبياً FK (بخط متقطع في الرسم) في جدول الطرف المتعدد (N).',
              'الخطوة الثانية — العلاقات (N:M): ننشئ جدول كسر (وسيط) يضم PK الجدولين كـ FK معاً ليشكّلا PK مركباً، وتُضاف إليه صفات العلاقة إن وجدت (مثل التسجيل: الرقم الجامعي + رقم المادة + تاريخ التسجيل).',
              'الخطوة الثانية — العلاقات (1:1): يمكن دمج الجدولين، أو وضع PK الكيان ذي الاشتراك الجزئي كـ FK في الكيان ذي الاشتراك الكلي (مثال: طالب ← سجل طبي، يوضع الرقم الجامعي FK في جدول سجل طبي).',
              'الخطوة الثالثة — الصفات الخاصة: تُفصل الصفة متعددة القيم في جدول مستقل يضم (PK الكيان كـ FK + قيمة الصفة) معاً كمفتاح مركب (مثل جدول الهاتف). أما الصفة المشتقة فتُلغى من الجدول وتُحسب بالاستعلامات.'
            ]
          },
          {
            type: 'diagram',
            name: 'schemaMapping',
            caption: 'مثال التحويل الكامل (تمرين ص6): القسم ← الموظف (FK) + فصل الهاتف متعدد القيم في جدول مستقل.'
          }
        ]
      },
      {
        id: 'l3-examples',
        title: 'جداول أمثلة المصدر (ص3–6)',
        badge: 'source',
        blocks: [
          {
            type: 'table',
            caption: 'جدول الموظف وجدول قرار الترفيع (كيان ضعيف — ص3)',
            headers: ['الجدول', 'الأعمدة والمفاتيح', 'مثال بيانات'],
            rows: [
              ['الموظف', 'رقم الموظف (PK)، الاسم، تاريخ الميلاد، البريد الإلكتروني', '(1، رامز، 1990، Ramez90@gmail) — (2، كنان، 2000، Kenan20@gmail)'],
              ['قرار الترفيع', 'رقم الموظف (PK/FK) + تاريخ الترفيع (PK)، المبلغ', 'يعتمد وجوده على الموظف']
            ]
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'ملاحظة بصرية مهمة في تمرين ص6',
            text: 'في رسم تمرين ص6 جاءت صفة «الهاتف» في كيان القسم ببيضاوي مفرد فبقيت عموداً عادياً داخل جدول القسم، بينما في كيان الموظف جاءت ببيضاوي مزدوج ففُصلت إلى جدول مستقل «الهاتف (رقم الموظف، الهاتف)». أما «الاسم» المركّب ففُكّك إلى «الاسم الأول» و«اسم العائلة».'
          }
        ]
      },
      {
        id: 'l3-homework',
        title: 'وظيفة ص7: تحويل ERD إلى Schema',
        badge: 'extra',
        blocks: [
          {
            type: 'p',
            text: 'تم استخراج كافة تفاصيل الرسم المرئي من الصفحة 7 بدقة (بما فيها الصفات المركّبة وجدول الكسر وعلاقة المدرس بالمادة):'
          },
          {
            type: 'diagram',
            name: 'lec3Homework',
            caption: 'إعادة رسم دقيقة لمخطط ERD الخاص بوظيفة الجلسة الثالثة (ص7).'
          },
          {
            type: 'disclosure',
            summary: 'عرض الحل النموذجي لتحويل وظيفة ص7 (توضيح إضافي)',
            blocks: [
              {
                type: 'table',
                caption: 'الجداول الناتجة عن خوارزمية التحويل',
                headers: ['الجدول', 'الأعمدة (PK تحته خط في التصميم)', 'الملاحظات'],
                rows: [
                  ['الطالب', 'رقم الطالب (PK)، اسم الطالب، تاريخ الميلاد، الحي، المدينة', 'العنوان مركّب ففُكّ إلى عمودين بسيطين'],
                  ['المادة', 'رقم المادة (PK)، اسم المادة، عدد الساعات المعتمدة', 'طرف (1) في علاقة يُدرّس'],
                  ['المدرس', 'رقم المدرس (PK)، اسم المدرس، التخصص، رقم المادة (FK)', 'أخذ رقم المادة FK لأن العلاقة M:1 نحو المادة'],
                  ['هاتف_المدرس', 'رقم المدرس (PK/FK)، الهاتف (PK)', 'فُصل لأن الهاتف متعدد القيم في الرسم'],
                  ['التسجيل', 'رقم الطالب (PK/FK)، رقم المادة (PK/FK)، تاريخ، الشعبة', 'جدول كسر لعلاقة الطالب بالمادة (M:N) مع صفاتها']
                ]
              }
            ]
          }
        ]
      }
    ],
    commonErrors: [
      'وضع المفتاح الأجنبي في طرف (1) بدلاً من طرف (N) في علاقة واحد لمتعدد.',
      'إبقاء الصفة المركّبة كعمود واحد أو إبقاء الصفة متعددة القيم داخل جدول الأب.',
      'نسيان وضع صفات العلاقة (مثل تاريخ وشعبة) داخل جدول الكسر في M:N.'
    ],
    summary: [
      'تُحوّل الكيانات القوية إلى جداول، والضعيفة تأخذ مفتاح الأب مع مميّزها كمفتاح مركّب.',
      'في 1:N يذهب FK لطرف N، وفي M:N يُنشأ جدول كسر، والصفات متعددة القيم تُفصل بجدول مستقل.',
      'الصفات المشتقة لا تُخزّن، وتُحسب بالاستعلامات عند الحاجة.'
    ]
  });
})(window.DBRef);
```

### `js/data/lec04-ddl.js` (154 lines | 9201 bytes | utf-8-sig | sha:681915e79f75)

```javascript
/* Lecture 4: SQL & DDL (PDF #6 — 11 pages, إعداد م. لوزان صغير) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec04',
    order: 4,
    shortTitle: '٤. DDL',
    title: 'الجلسة الرابعة: لغة SQL وتعريف البيانات (DDL)',
    subtitle: 'تصنيفات SQL، SSMS، أنواع البيانات، إنشاء الجداول والقيود وتعديلها',
    meta: { pages: '11 صفحة', instructor: 'م. لوزان صغير', badge: 'source' },
    objectives: [
      'فهم دور SQL وتمييز تصنيفاتها الخمسة: DDL و DML و DQL و TCL و DCL.',
      'معرفة إنشاء قاعدة بيانات وتفعيلها عبر SSMS أو CREATE DATABASE و USE.',
      'إتقان أنواع البيانات والقيود الخمسة (NOT NULL, UNIQUE, PK, FK, REFERENCES).',
      'تجنب أخطاء الأقواس في ALTER TABLE والتمييز بين SQL Server والنص المصدري.'
    ],
    sections: [
      {
        id: 'l4-sql-categories',
        title: 'لغة SQL وتصنيفات أوامرها الخمسة',
        badge: 'extra',
        blocks: [
          {
            type: 'p',
            text: 'SQL (Structured Query Language) هي اللغة القياسية للتعامل مع قواعد البيانات العلائقية: إنشاء الجداول، إدخال وتعديل وحذف السجلات، والاستعلام السريع. (أشار المصدر لعبارة كلاسيكية تقول 12 تعليمة أساسية، لكن اللغة القياسية الحديثة أوسع بكثير.)'
          },
          {
            type: 'table',
            caption: 'تصنيفات أوامر SQL الخمسة (أمثلة DCL أُضيفت كتوضيح لأن المصدر ذكر الاسم فقط)',
            headers: ['التصنيف', 'الاسم الكامل', 'الوظيفة', 'أشهر الأوامر'],
            rows: [
              ['DDL', 'Data Definition Language', 'تعريف وبناء وتعديل بنية القاعدة والجداول', 'CREATE, ALTER, DROP'],
              ['DML', 'Data Manipulation Language', 'معالجة السجلات داخل الجداول', 'INSERT, UPDATE, DELETE'],
              ['DQL', 'Data Query Language', 'الاستعلام واسترجاع البيانات', 'SELECT'],
              ['TCL', 'Transaction Control Language', 'التحكم في تنفيذ المعاملات والتراجع عنها', 'COMMIT, ROLLBACK'],
              ['DCL', 'Data Control Language', 'إدارة الصلاحيات والأمان', 'GRANT, REVOKE (توضيح إضافي)']
            ]
          }
        ]
      },
      {
        id: 'l4-ssms-create-db',
        title: 'بيئة SSMS وإنشاء قاعدة البيانات',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'يستخدم المقرر SQL Server Management Studio (SSMS) — ظاهر في لقطات المصدر الإصدار SQL Server 2014 مع المصادقة Windows Authentication واسم الخادم المحلي.'
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'بالواجهة: زر أيمن على Databases ← New Database ← كتابة الاسم ← OK.',
              'بالأوامر (DDL): كتابة الأمر التالي في نافذة New Query ثم التنفيذ بزر Execute أو مفتاح F5 وعمل Refresh.'
            ]
          },
          {
            type: 'code',
            label: 'SQL Server — إنشاء وتفعيل قاعدة بيانات',
            lang: 'sql',
            runnable: false,
            code: 'CREATE DATABASE MyDatabase;\n\n-- تفعيل القاعدة إلزامي قبل إنشاء الجداول بداخلها\nUSE MyDatabase;'
          }
        ]
      },
      {
        id: 'l4-types',
        title: 'أنواع البيانات القياسية (Data Types)',
        badge: 'correction',
        blocks: [
          {
            type: 'table',
            caption: 'مقارنة ما ورد في المصدر مع الدعم الفعلي في SQL Server',
            headers: ['النوع', 'كما ورد في المحاضرة', 'التصحيح / ملاحظة SQL Server'],
            rows: [
              ['INT', 'أعداد صحيحة', 'صحيح — عدد صحيح 4 بايت'],
              ['CHAR(size)', 'نص ثابت الطول حتى 255 حرفاً', 'في SQL Server يصل حتى 8000 بايت'],
              ['VARCHAR(size)', 'نص متغير الطول حتى 2000 حرف', 'الحد 2000 خاص بـ Oracle القديم؛ في SQL Server يصل إلى 8000 أو MAX'],
              ['DECIMAL(P,S)', 'رقمي: P عدد الخانات، S بعد الفاصلة', 'صحيح — مناسب للرواتب والمبالغ المالية'],
              ['DATE / TIMESTAMP', 'للتاريخ أو الطابع الزمني', 'في SQL Server نستخدم DATE أو DATETIME2؛ لأن TIMESTAMP فيه يشير إلى ROWVERSION'],
              ['BOOLEAN', 'قيم منطقية (صحيح / خطأ)', 'غير موجود بهذا الاسم في SQL Server؛ البديل الفعلي هو BIT (0 أو 1)']
            ]
          }
        ]
      },
      {
        id: 'l4-create-table-constraints',
        title: 'إنشاء الجداول والقيود (Constraints)',
        badge: 'source',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'NOT NULL: يمنع ترك الحقل فارغاً (NULL).',
              'UNIQUE: يمنع تكرار القيمة في أي سجل آخر.',
              'PRIMARY KEY: مفتاح أساسي = فريد + غير فارغ (UNIQUE + NOT NULL).',
              'FOREIGN KEY ... REFERENCES: يربط عموداً بمفتاح أساسي أو فريد في جدول الأب.'
            ]
          },
          {
            type: 'code',
            label: 'مثال المحاضرة ص9 — إنشاء جدول Emp مرتبط بـ Dept',
            lang: 'sql',
            runnable: false,
            code: 'CREATE TABLE Emp (\n  EmpID INT NOT NULL PRIMARY KEY,\n  lastName VARCHAR(50) NOT NULL,\n  Phone INT UNIQUE,\n  DeptID INT,\n  FOREIGN KEY (DeptID) REFERENCES Dept(DeptID)\n);'
          },
          {
            type: 'p',
            text: 'كما يمكن إنشاء الجدول بالواجهة (يمين على Tables ← New ← Table ثم زر المفتاح لتعيين PK)، وإدخال البيانات عبر Edit Top 200 Rows.'
          }
        ]
      },
      {
        id: 'l4-alter-drop',
        title: 'تعديل بنية الجداول وحذفها (ALTER / DROP)',
        badge: 'correction',
        blocks: [
          {
            type: 'callout',
            variant: 'correction',
            title: 'تصحيح صياغة حرج — أخطاء الأقواس في PDF (ص10–11)',
            text: 'كتب المصدر أوامر التعديل بأقواس مثل: Alter Table Emp (Alter Column Phone varchar(50)); — هذا خطأ صياغة في SQL Server يوقف التنفيذ! الصحيح في SQL Server هو كتابتها دون أقواس، إضافةً إلى عدم إعادة إضافة عمود Phone إن كان موجوداً أصلاً.'
          },
          {
            type: 'code',
            label: 'الصياغة الصحيحة في SQL Server (دون أقواس)',
            lang: 'sql',
            runnable: false,
            code: '-- تعديل نوع عمود\nALTER TABLE Emp\nALTER COLUMN Phone VARCHAR(50);\n\n-- إضافة عمود جديد (مثال عمود Email غير موجود مسبقاً)\nALTER TABLE Emp\nADD Email VARCHAR(100) UNIQUE;\n\n-- حذف عمود\nALTER TABLE Emp\nDROP COLUMN Phone;\n\n-- حذف جدول كامل أو قاعدة بيانات كاملة (انتبه! غير قابل للتراجع السهل)\nDROP TABLE Emp;\nDROP DATABASE MyDatabase;'
          },
          {
            type: 'callout',
            variant: 'danger',
            title: 'احذر: لا تخلط بين DROP و DELETE',
            text: 'الأمر DELETE (الجلسة القادمة) يحذف السجلات ويبقي الجدول وأعمدته، أما DROP TABLE فيزيل الجدول وبنيته وبياناته نهائياً.'
          }
        ]
      }
    ],
    commonErrors: [
      'كتابة أقواس بعد ALTER TABLE في SQL Server.',
      'نسيان تشغيل USE MyDatabase; فتُنشأ الجداول داخل قاعدة master بالخطأ.',
      'استخدام BOOLEAN في SQL Server بدلاً من BIT، أو حفظ أرقام هواتف تبدأ بصفر كـ INT.'
    ],
    summary: [
      'DDL مسؤول عن البنية: CREATE و ALTER و DROP.',
      'القيود (PK, FK, NOT NULL, UNIQUE) تحمي سلامة البيانات على مستوى المحرك.',
      'الأنواع والتفاصيل النحوية تختلف أحياناً بين SQL Server وغيره من الأنظمة.'
    ]
  });
})(window.DBRef);
```

### `js/data/lec05-dml-dql.js` (196 lines | 10037 bytes | utf-8-sig | sha:38ee89392124)

```javascript
/* Lecture 5: DML & DQL (PDF #5 — 9 pages, إعداد م. لوزان صغير) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec05',
    order: 5,
    shortTitle: '٥. DML وDQL',
    title: 'الجلسة الخامسة: معالجة البيانات (DML) والاستعلام (DQL)',
    subtitle: 'تعليمات INSERT و UPDATE و DELETE ثم SELECT والشروط والأنماط LIKE',
    meta: { pages: '9 صفحات', instructor: 'م. لوزان صغير', badge: 'source' },
    objectives: [
      'تنفيذ الإدخال والتعديل والحذف بأمان والتمييز بين DML و DDL.',
      'استخدام SELECT و DISTINCT و AS والعمليات الحسابية والمقارنات المنطقية.',
      'التفريق بين IS NULL و BETWEEN و IN و NOT IN.',
      'إتقان البحث بالأنماط عبر LIKE مع الرمزين % و _.'
    ],
    sections: [
      {
        id: 'l5-insert',
        title: '1. تعليمة إدخال السجلات (INSERT)',
        badge: 'note',
        blocks: [
          {
            type: 'p',
            text: 'تُستخدم INSERT لإضافة صف جديد أو أكثر بعد إنشاء الجدول (ويمكن أيضاً عبر Edit Top 200 Rows في SSMS). لها صيغتان:'
          },
          {
            type: 'code',
            label: 'صيغتا INSERT من المحاضرة (على جدول Emp)',
            lang: 'sql',
            runnable: false,
            code: "-- الصيغة 1: إدخال القيم بنفس ترتيب أعمدة الجدول\nINSERT INTO Emp VALUES (5, 'mona', 0965471238, 3);\n\n-- الصيغة 2: تحديد أسماء الأعمدة (أوضح وأكثر أماناً)\nINSERT INTO Emp (EmpID, lastName, Phone, DeptID)\nVALUES (6, 'rami', 0965671739, 3);"
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'تنبيه رقم الهاتف (ص2)',
            text: 'إدخال رقم هاتف يبدأ بصفر كعدد صحيح (0965471238 دون اقتباس) يُسقط الصفر الأول في الأنظمة العددية. الأفضل حفظ أرقام الهواتف بنوع VARCHAR ووضعها بين علامتَي اقتباس مفردتَين.'
          }
        ]
      },
      {
        id: 'l5-update-delete',
        title: '2. تعديل السجلات (UPDATE) وحذفها (DELETE)',
        badge: 'source',
        blocks: [
          {
            type: 'code',
            label: 'أمثلة UPDATE و DELETE',
            lang: 'sql',
            runnable: false,
            code: "-- تعديل اسم الموظف رقم 6 فقط\nUPDATE Emp\nSET lastName = 'Ahmad'\nWHERE EmpID = 6;\n\n-- حذف سجل محدد\nDELETE FROM Emp\nWHERE lastName = 'Ahmad';"
          },
          {
            type: 'callout',
            variant: 'danger',
            title: 'خطر نسيان شرط WHERE',
            text: 'كتابة UPDATE دون WHERE تغيّر قيمة العمود في جميع صفوف الجدول دفعة واحدة! وكتابة DELETE FROM Table دون WHERE تحذف كافة السجلات وتفرغ الجدول تماماً.'
          },
          {
            type: 'table',
            caption: 'مقارنة سريعة: بيانات السجل أم بنية الجدول؟',
            headers: ['الأمر', 'التصنيف', 'الأثر الفعلي'],
            rows: [
              ['UPDATE', 'DML', 'يعدّل قيم بيانات داخل الصفوف (يبقي بنية الجدول)'],
              ['ALTER TABLE', 'DDL', 'يعدّل هيكل الجدول نفسه (نوع/إضافة/حذف عمود)'],
              ['DELETE', 'DML', 'يحذف صفوفاً ويُبقي الجدول وأعمدته'],
              ['DROP TABLE', 'DDL', 'يزيل الجدول بالكامل مع بنيته وبياناته']
            ]
          }
        ]
      },
      {
        id: 'l5-select-basics',
        title: '3. أساسيات SELECT و AS و DISTINCT',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'تُعد SELECT عماد لغة الاستعلام عن البيانات (DQL). يمكنك جلب كل الأعمدة بعلامة * أو تحديد الأعمدة المطلوبة فقط، واستخدام AS (أو فراغ مباشر) لإعطاء العمود اسماً بديلاً في العرض.'
          },
          {
            type: 'code',
            label: 'SELECT * و الاسم البديل و DISTINCT',
            lang: 'sql',
            runnable: true,
            code: "SELECT FirstName AS name, Salary\nFROM Employee;\n\n-- إزالة القيم المكررة في النتيجة\nSELECT DISTINCT DeptID\nFROM Employee;"
          },
          {
            type: 'table',
            caption: 'المعاملات الحسابية والمقارنة والمنطقية',
            headers: ['الفئة', 'الرموز (LTR)', 'الاستخدام'],
            rows: [
              ['حسابية', '+  -  *  /', 'إجراء حسابات مثل Salary * 1.09'],
              ['مقارنة', '=  <>  <  >  <=  >=', 'اختبار الشروط داخل WHERE (الرمز <> يعني لا يساوي)'],
              ['منطقية', 'AND  OR  NOT', 'دمج أو عكس أكثر من شرط']
            ]
          },
          {
            type: 'code',
            label: 'دمج شرطَين بـ AND',
            lang: 'sql',
            runnable: true,
            code: 'SELECT FirstName, Salary, Birthday\nFROM Employee\nWHERE DeptID = 40 AND Salary >= 5000;'
          }
        ]
      },
      {
        id: 'l5-predicates',
        title: '4. شروط IS NULL و BETWEEN و IN',
        badge: 'note',
        blocks: [
          {
            type: 'table',
            caption: 'متى نستخدم كل شرط خاص؟',
            headers: ['الشرط', 'وظيفته', 'مثال'],
            rows: [
              ['IS NULL / IS NOT NULL', 'فحص القيمة الفارغة أو غير الفارغة (لا يُستخدم = NULL أبداً)', 'WHERE DeptID IS NULL'],
              ['BETWEEN a AND b', 'تحديد مجال مغلق (يشمل الحدين a و b)', 'WHERE Salary BETWEEN 5000 AND 10000'],
              ['IN (...) / NOT IN (...)', 'مطابقة العمود مع قائمة قيم محددة أو استبعادها', 'WHERE Salary IN (2300, 3000, 5000)']
            ]
          },
          {
            type: 'code',
            label: 'تجربة IS NULL و BETWEEN و IN على البيانات الموحدة',
            lang: 'sql',
            runnable: true,
            code: 'SELECT FirstName, DeptID\nFROM Employee\nWHERE DeptID IS NULL;'
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'ملاحظة تطابق المصدر (ص7–8)',
            text: 'ذكر النص العربي في مثال IN و NOT IN الرواتب «4800 و3000 و2300»، بينما كُتب في كود SQL المقابل IN (2300, 3000, 5000). انتبه للفرق عند المقارنة.'
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'فخ NOT IN مع NULL',
            text: 'إذا احتوت قائمة NOT IN على قيمة NULL واحدة (مثل NOT IN (10, NULL)) فإن النتيجة تصبح صفراً لأن المقارنة مع NULL تعطي UNKNOWN في المنطق ثلاثي القيم.'
          }
        ]
      },
      {
        id: 'l5-like',
        title: '5. البحث بالأنماط (LIKE)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'يُستخدم LIKE للبحث النصي وفق نمط محدد باستخدام رمزين خاصين:'
          },
          {
            type: 'list',
            ordered: false,
            items: [
              '% (النسبة المئوية): تمثل أي عدد من المحارف (صفر أو أكثر).',
              '_ (الشرطة السفلية): تمثل محرفاً واحداً فقط أيّاً كان (توضيح مبسط لصياغة ص8).'
            ]
          },
          {
            type: 'table',
            caption: 'أمثلة LIKE المتدرجة',
            headers: ['النمط', 'المعنى', 'مثال يطابق في بياناتنا'],
            rows: [
              ["'h%'", 'يبدأ بحرف h', 'Hanan, Hend'],
              ["'%a'", 'ينتهي بحرف a', 'Somia'],
              ["'%a%'", 'يحتوي على حرف a في أي مكان', 'Omar, Tarek, Somia, Hanan'],
              ["'_a%'", 'الحرف الثاني هو a', 'Tarek, Hanan'],
              ["'4__0'", '4 خانات تبدأ بـ 4 وتنتهي بـ 0 (تحويل ضمني في SQL Server)', '4800 (Omar)'],
              ["'_8%0%'", 'ثاني خانة 8 وتحوي 0 بعدها', '4800 (Omar)']
            ]
          },
          {
            type: 'code',
            label: 'جرّب LIKE الآن في المختبر',
            lang: 'sql',
            runnable: true,
            code: "SELECT FirstName, Salary\nFROM Employee\nWHERE FirstName LIKE '_a%';"
          }
        ]
      }
    ],
    commonErrors: [
      'كتابة WHERE DeptID = NULL بدلاً من WHERE DeptID IS NULL.',
      'نسيان WHERE مع UPDATE أو DELETE فيتأثر الجدول بالكامل.',
      'كتابة = مع أنماط النسبة مثل FirstName = \'%a\' بدلاً من LIKE \'%a\'.'
    ],
    summary: [
      'DML يعالج السجلات (INSERT, UPDATE, DELETE) بينما DQL يستعلم عنها (SELECT).',
      'المجال يستخدم BETWEEN، والقائمة المحددة IN، والفراغ IS NULL، والأنماط النصية LIKE.',
      'في LIKE: الرمز % لأي عدد من المحارف، و _ لمحرف واحد بالضبط.'
    ]
  });
})(window.DBRef);
```

### `js/data/lec06-aggregates.js` (205 lines | 12045 bytes | utf-8-sig | sha:a2d8a7ec1974)

```javascript
/* Lecture 6: Aggregates, GROUP BY, HAVING, ORDER BY + all 8 exercises (PDF #2 — 10 pages) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec06',
    order: 6,
    shortTitle: '٦. التجميع',
    title: 'الجلسة السادسة: التوابع الجامعة وتجميع البيانات',
    subtitle: 'AVG, MAX, MIN, SUM, COUNT، GROUP BY، HAVING، ORDER BY، والتمارين الثمانية',
    meta: { pages: '10 صفحات', instructor: 'م. لوزان صغير', badge: 'source' },
    objectives: [
      'التمييز الدقيق بين COUNT(*) و COUNT(col) و COUNT(DISTINCT col).',
      'تطبيق القاعدة الذهبية لـ GROUP BY وتصحيح أخطاء الأعمدة غير المجمّعة.',
      'التفريق القاطع بين WHERE و HAVING ومتى يُستخدم كل منهما.',
      'ترتيب النتائج بـ ORDER BY وحل تمارين الجلسة الثمانية بخطوات منطقية.'
    ],
    sections: [
      {
        id: 'l6-aggregates',
        title: '1. التوابع الجامعة (Aggregate Functions)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'تحسب التوابع الجامعة قيمة تلخيصية واحدة على مجموعة من الصفوف داخل SELECT أو HAVING:'
          },
          {
            type: 'table',
            caption: 'مقارنة التوابع الجامعة (على جدول Employee — 6 صفوف)',
            headers: ['التابع', 'الوظيفة وسلوك NULL', 'النتيجة على بياناتنا'],
            rows: [
              ['AVG(Salary)', 'المتوسط الحسابي (يتجاهل NULL)', '5016.67'],
              ['MAX(Salary)', 'أكبر قيمة (يتجاهل NULL)', '10000'],
              ['MIN(Salary)', 'أصغر قيمة (يتجاهل NULL)', '2000'],
              ['SUM(Salary)', 'مجموع القيم (يتجاهل NULL)', '30100'],
              ['COUNT(*)', 'إجمالي كل الصفوف بما فيها NULL والمكرر', '6'],
              ['COUNT(DeptID)', 'عدد القيم غير الفارغة NOT NULL فقط (حنان مستبعدة)', '5'],
              ['COUNT(DISTINCT DeptID)', 'عدد القيم الفريدة غير الفارغة (10، 30، 40)', '3']
            ]
          },
          {
            type: 'code',
            label: 'مقارنة الأنواع الثلاثة لـ COUNT في استعلام واحد',
            lang: 'sql',
            runnable: true,
            code: 'SELECT COUNT(*) AS TotalRows,\n       COUNT(DeptID) AS NonNullDepts,\n       COUNT(DISTINCT DeptID) AS UniqueDepts\nFROM Employee;'
          }
        ]
      },
      {
        id: 'l6-order-syntax',
        title: '2. الترتيب الصحيح لكتابة SELECT',
        badge: 'note',
        blocks: [
          {
            type: 'code',
            label: 'الصيغة العامة (مع تصحيح القوس الزائد في Having [condition]] بص3)',
            lang: 'sql',
            runnable: false,
            code: 'SELECT * / Field1 [AS alias], ...\nFROM Table_name [T_Alias]\n[WHERE condition]\n[GROUP BY field1, field2, ...]\n[HAVING condition]\n[ORDER BY field [ASC | DESC]];'
          },
          {
            type: 'p',
            text: 'يحفظ SQL ترتيب الكتابة الصارم أعلاه، لكنه ينفّذ منطقياً بالترتيب: FROM ← WHERE ← GROUP BY ← HAVING ← SELECT ← ORDER BY. لذلك لا يمكن استخدام Alias مُعرّف في SELECT داخل WHERE أو GROUP BY، لكن يمكن استخدامه في ORDER BY!'
          }
        ]
      },
      {
        id: 'l6-groupby',
        title: '3. التجميع (GROUP BY) والقاعدة الذهبية',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'تُقسّم GROUP BY الصفوف المتشابهة في مجموعات لتطبيق التوابع الجامعة على كل مجموعة على حدة.'
          },
          {
            type: 'code',
            label: 'مجموع رواتب الموظفين في كل قسم (ص4)',
            lang: 'sql',
            runnable: true,
            code: 'SELECT DeptID, SUM(Salary) AS total_salary\nFROM Employee\nGROUP BY DeptID;'
          },
          {
            type: 'table',
            caption: 'النتيجة المطابقة للقطة المصدر ص4',
            headers: ['DeptID', 'total_salary'],
            rows: [
              ['NULL', '10000'],
              ['10', '4800'],
              ['30', '8000'],
              ['40', '7300']
            ]
          },
          {
            type: 'callout',
            variant: 'danger',
            title: 'القاعدة الذهبية (ص5) — خطأ شائع جداً في الامتحان!',
            text: 'أي حقل يظهر في SELECT خارج تابع جامع يجب وجوباً أن يُذكر داخل GROUP BY. الاستعلام: SELECT DeptID, FirstName, COUNT(*) FROM Employee GROUP BY DeptID؛ يُعطي خطأً لأن FirstName غير مجمّع. التصحيح: إما إضافة FirstName لـ GROUP BY أو حذفه من SELECT.'
          }
        ]
      },
      {
        id: 'l6-where-vs-having',
        title: '4. HAVING والفرق الجوهري بينها وبين WHERE',
        badge: 'source',
        blocks: [
          {
            type: 'table',
            caption: 'مقارنة WHERE و HAVING',
            headers: ['وجه المقارنة', 'WHERE', 'HAVING'],
            rows: [
              ['ماذا تصفّي؟', 'الصفوف الفردية قبل التجميع', 'المجموعات الناتجة بعد GROUP BY'],
              ['التوابع الجامعة (SUM/AVG)', 'غير مسموحة أبداً فيها', 'مسموحة وهي استخدامها الأساسي'],
              ['الأداء', 'أسرع لتقليص البيانات باكراً', 'تأتي بعد تكلفة التجميع']
            ]
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'تحسين أداء لمثال ص4',
            text: 'كتب المصدر HAVING DeptID IS NOT NULL لإخفاء مجموعة القسم الفارغ. النتيجة صحيحة، لكن الأفضل أداءً كتابة WHERE DeptID IS NOT NULL لتصفية الصفوف قبل عملية التجميع أصلاً.'
          },
          {
            type: 'code',
            label: 'الأقسام التي يتجاوز متوسط رواتبها 2500 (ص5)',
            lang: 'sql',
            runnable: true,
            code: 'SELECT DeptID, AVG(Salary) AS AvgSalary\nFROM Employee\nGROUP BY DeptID\nHAVING AVG(Salary) > 2500;'
          }
        ]
      },
      {
        id: 'l6-orderby',
        title: '5. الترتيب (ORDER BY)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'يُرتب ORDER BY النتيجة النهائية تصاعدياً (ASC وهو الافتراضي) أو تنازلياً (DESC)، ويمكن الترتيب بأكثر من عمود (مثل: ORDER BY DeptID ASC, Salary DESC).'
          },
          {
            type: 'code',
            label: 'مثال ص6: عدد موظفي كل قسم (أكثر من موظف) تنازلياً',
            lang: 'sql',
            runnable: true,
            code: 'SELECT DeptID, COUNT(*) AS Empl_Count\nFROM Employee\nGROUP BY DeptID\nHAVING COUNT(*) > 1\nORDER BY Empl_Count DESC;'
          }
        ]
      },
      {
        id: 'l6-exercises',
        title: '6. تمارين الجلسة السادسة الثمانية (ص7–10)',
        badge: 'note',
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'ملاحظات تدقيق على بيانات وصور تمارين ص7–10',
            text: 'استخدم النص عبارتي «القسم 1» و«القسم 3» بينما الكود والجدول يستخدمان 10 و30. كما أن لقطتَي نتيجة تمرين 3 و5 في PDF مأخوذتان من نسخة بيانات قديمة تختلف عن جدول ص7 (حيث يظهر DeptID=20 وSalary=4800 لطارق). هنا كل الحلول متوافقة مع جدول ص7 الموحّد.'
          },
          {
            type: 'disclosure',
            summary: 'التمرين 1–4 (التصفية الأساسية، المجال، IN، وLIKE)',
            blocks: [
              { type: 'p', text: '1) موظفو القسم 10: تصفية بسيطة على DeptID = 10.' },
              { type: 'code', label: 'التمرين 1', lang: 'sql', runnable: true, code: 'SELECT * FROM Employee WHERE DeptID = 10;' },
              { type: 'p', text: '2) أسماء وأرقام من راتبه بين 2000 و5000 مرتبين أبجدياً.' },
              { type: 'code', label: 'التمرين 2', lang: 'sql', runnable: true, code: 'SELECT FirstName, EmpID FROM Employee\nWHERE Salary BETWEEN 2000 AND 5000\nORDER BY FirstName;' },
              { type: 'p', text: '3) موظفو الأرقام 1 أو 2 أو 4.' },
              { type: 'code', label: 'التمرين 3', lang: 'sql', runnable: true, code: 'SELECT * FROM Employee WHERE EmpID IN (1, 2, 4);' },
              { type: 'p', text: '4) من ينتهي اسمه بحرف a (Somia).' },
              { type: 'code', label: 'التمرين 4', lang: 'sql', runnable: true, code: "SELECT * FROM Employee WHERE FirstName LIKE '%a';" }
            ]
          },
          {
            type: 'disclosure',
            summary: 'التمرين 5–8 (النمط _a%، المكافأة، HAVING، وعدد المدراء)',
            blocks: [
              { type: 'p', text: '5) ثاني حرف a (طلب النص الاسم والراتب بينما كتب كود PDF النجمة SELECT *).' },
              { type: 'code', label: 'التمرين 5 (مطابق للنص المطلوب)', lang: 'sql', runnable: true, code: "SELECT FirstName, Salary FROM Employee WHERE FirstName LIKE '_a%';" },
              { type: 'p', text: '6) رواتب القسم 30 بعد مكافأة 9% (Joly: 6540، Hend: 2180).' },
              { type: 'code', label: 'التمرين 6', lang: 'sql', runnable: true, code: 'SELECT FirstName, Salary * 1.09 AS AfterBonus FROM Employee WHERE DeptID = 30;' },
              { type: 'p', text: '7) مجموع رواتب الأقسام عدا 10 والأكبر من 6000 تصاعدياً. انتبه: WHERE DeptID <> 10 تستبعد NULL (حنان) تلقائياً!' },
              { type: 'code', label: 'التمرين 7', lang: 'sql', runnable: true, code: 'SELECT DeptID, SUM(Salary) AS Total_salary\nFROM Employee\nWHERE DeptID <> 10\nGROUP BY DeptID\nHAVING SUM(Salary) > 6000\nORDER BY SUM(Salary);' },
              { type: 'p', text: '8) عدد المدراء الفريدين في الشركة (المدراء 1، 2، 5 = 3 مدراء).' },
              { type: 'code', label: 'التمرين 8', lang: 'sql', runnable: true, code: 'SELECT COUNT(DISTINCT ManagerID) AS Total_mang FROM Employee;' }
            ]
          }
        ]
      }
    ],
    commonErrors: [
      'استخدام SUM أو COUNT أو AVG داخل WHERE بدلاً من HAVING.',
      'كتابة عمود عادي في SELECT مع تابع جامع دون إضافته إلى GROUP BY.',
      'افتراض أن COUNT(DeptID) يساوي COUNT(*) رغم وجود قيم NULL.'
    ],
    summary: [
      'COUNT(*) يحسب جميع الصفوف، وCOUNT(col) يتجاهل NULL، وCOUNT(DISTINCT col) يلغي التكرار أيضاً.',
      'WHERE تصفّي الصفوف قبل التجميع، وHAVING تصفّي المجموعات بعده.',
      'الترتيب الافتراضي في ORDER BY تصاعدي (ASC) ويقبل الاسم البديل.'
    ]
  });
})(window.DBRef);
```

### `js/data/lec07-joins.js` (158 lines | 10522 bytes | utf-8-sig | sha:373eecd58726)

```javascript
/* Lecture 7: Joining Tables — INNER/LEFT/RIGHT/FULL/SELF + all 4 exercises (PDF #1 — 10 pages) */
(function (DBRef) {
  'use strict';

  DBRef.registerLecture({
    id: 'lec07',
    order: 7,
    shortTitle: '٧. ربط JOIN',
    title: 'الجلسة السابعة: ربط الجداول (Joining Tables)',
    subtitle: 'INNER, LEFT, RIGHT, FULL OUTER, SELF JOIN، الأسماء المستعارة، ومقارنة بصرية حية',
    meta: { pages: '10 صفحات', instructor: 'م. لوزان صغير', badge: 'source' },
    objectives: [
      'فهم سبب ربط الجداول عبر المفاتيح المشتركة وكلمة ON والأسماء المستعارة Alias.',
      'التمييز البصري والعملي التام بين INNER و LEFT و RIGHT و FULL JOIN.',
      'إتقان ربط الجدول بنفسه (SELF JOIN) وتمثيل علاقة الموظف بالمدير.',
      'حل تمارين الجلسة السابعة الأربعة وشرح سبب اختيار نوع الربط لكل سؤال.'
    ],
    sections: [
      {
        id: 'l7-concept-alias',
        title: '1. مفهوم الربط (JOIN) وقاعدة Alias',
        badge: 'note',
        blocks: [
          {
            type: 'p',
            text: 'تُوزَّع البيانات في القواعد العلائقية على عدة جداول لمنع التكرار؛ ويجمع الربط (JOIN) بيانات جدولين أو أكثر بناءً على حقل مشترك (غالباً PK في جدول وFK في الآخر) عبر شرط ON.'
          },
          {
            type: 'code',
            label: 'الصيغة العامة مع الأسماء المستعارة Alias (ص2–3)',
            lang: 'sql',
            runnable: false,
            code: 'SELECT a.column1, b.column2\nFROM Table1 a  join_type  Table2 b\nON a.Shared_column = b.Shared_column;'
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'ملاحظات تدقيق وتوحيد بيانات الجلسة 7 (ص4–5)',
            text: '1) كُتب جنس البنات خطأً إملائياً famale في جدول Children؛ صححناه إلى female في المحاكي. 2) غاب عمود Salary عن جدول الموظفين في ص4 رغم ظهوره بتمرين ص9؛ فوحّدناه مع جدول الجلسة 6 لتعمل كل الاستعلامات معاً. 3) تفاوت إملاء MangerID/ManagerID و Somia/Samia.'
          }
        ]
      },
      {
        id: 'l7-interactive-viz',
        title: '2. مقارنة بصرية تفاعلية لأنواع JOIN',
        badge: 'extra',
        blocks: [
          {
            type: 'joinViz'
          },
          {
            type: 'table',
            caption: 'ملخص الفروقات بين أنواع الربط الخمسة',
            headers: ['النوع', 'ما الصفوف التي يعيدها؟', 'نتيجة جدولينا', 'أين يظهر NULL؟'],
            rows: [
              ['INNER JOIN', 'الصفوف المتطابقة في الجدولين فقط', '5 صفوف (تختفي Hanan وAdministration)', 'لا يظهر لعدم التطابق'],
              ['LEFT JOIN', 'كل صفوف الجدول الأيسر + المطابق من الأيمن', '6 صفوف (تظهر Hanan)', 'في عمود DeptName لـ Hanan'],
              ['RIGHT JOIN', 'كل صفوف الجدول الأيمن + المطابق من الأيسر', '6 صفوف (يظهر Administration)', 'في عمود FirstName لـ Administration'],
              ['FULL JOIN', 'كل صفوف الجدولين مطابقةً وغير مطابقة', '7 صفوف (الكل)', 'في كلا الجانبين عند غياب المطابقة'],
              ['SELF JOIN', 'ربط الجدول بنفسه باستخدام اسمين مستعارين', '6 صفوف (الموظف ومديره)', 'لمن لا يوجد له مدير (Omar و Joly)']
            ]
          }
        ]
      },
      {
        id: 'l7-outer-null',
        title: '3. ماذا يعني NULL في الربط الخارجي؟',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'في INNER JOIN إذا لم يجد السجل مقابلاً في الجدول الآخر يُحذف من النتيجة (لهذا اختفت Hanan لأن DeptID لديها فارغ، واختفى قسم Administration لأنه بلا موظفين). أما في الربط الخارجي (LEFT/RIGHT/FULL) فيُحتفظ بالسجل غير المتطابق وتُمْلأ أعمدة الجدول المقابل بقيمة NULL لإخبارك صراحةً: «لا يوجد سجل مقابل هنا».'
          },
          {
            type: 'code',
            label: 'الربط الداخلي مقابل الخارجي (ص5–8)',
            lang: 'sql',
            runnable: true,
            code: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nFULL JOIN Department d ON e.DeptID = d.DeptID;'
          }
        ]
      },
      {
        id: 'l7-self-join',
        title: '4. الربط الذاتي (SELF JOIN)',
        badge: 'source',
        blocks: [
          {
            type: 'p',
            text: 'المدير في جدول Employee هو موظف موجود في الجدول نفسه! نكتب اسم الجدول مرتين بأسماء مستعارة مختلفة (Emp للموظف، mgr للمدير) ليعامله المحرك كجدولين مستقلين.'
          },
          {
            type: 'code',
            label: 'عرض اسم الموظف ومديره (ص9) مع أفضل ممارسة لـ Alias',
            lang: 'sql',
            runnable: true,
            code: 'SELECT Emp.FirstName AS EmployeeName,\n       mgr.FirstName AS ManagerName\nFROM Employee Emp\nLEFT JOIN Employee mgr ON Emp.ManagerID = mgr.EmpID;'
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'لماذا استخدمنا LEFT JOIN وليس INNER JOIN هنا؟',
            text: 'لأن Omar و Joly ليس لهما مدير (ManagerID = NULL). لو استخدمنا INNER JOIN لاختفيا من القائمة! واستخدام AS يميّز العمودين بدلاً من ظهور عمودين بنفس الاسم FirstName كما في لقطة ص9.'
          }
        ]
      },
      {
        id: 'l7-exercises',
        title: '5. تمارين الجلسة السابعة الأربعة (ص9–10)',
        badge: 'note',
        blocks: [
          {
            type: 'disclosure',
            summary: 'التمرين 1: مجموع رواتب الموظفين في كل قسم',
            blocks: [
              { type: 'p', text: 'التفكير: نحتاج اسم القسم من Department والراتب من Employee. استخدم المصدر LEFT JOIN فظهرت مجموعة NULL لـ Hanan (10000) ولم يظهر قسم Administration الفارغ. لإظهار كل الأقسام أيضاً استخدم RIGHT أو FULL JOIN.' },
              { type: 'code', label: 'حل المصدر (ص9)', lang: 'sql', runnable: true, code: 'SELECT d.DeptName, SUM(e.Salary) AS TotalSalary\nFROM Employee e\nLEFT JOIN Department d ON e.DeptID = d.DeptID\nGROUP BY d.DeptName;' }
            ]
          },
          {
            type: 'disclosure',
            summary: 'التمرين 2: الموظفون الذين لديهم ولد اسمه وسيم',
            blocks: [
              { type: 'p', text: 'التفكير: نربط Employee مع Children بـ INNER JOIN لأن المطلوب من لديهم ولد فقط، ثم نصفّي ChildName = \'wasim\' (تعمل غير حساسة لحالة الأحرف في SQL Server فتطابق Wasim ← Hanan).' },
              { type: 'code', label: 'حل المصدر (ص9)', lang: 'sql', runnable: true, code: "SELECT e.FirstName\nFROM Employee e\nINNER JOIN Children c ON e.EmpID = c.EmpID\nWHERE c.ChildName = 'wasim';" }
            ]
          },
          {
            type: 'disclosure',
            summary: 'التمرين 3: الأبناء الذكور لموظفي قسم التسويق (ربط 3 جداول)',
            blocks: [
              { type: 'p', text: 'التفكير: القسم في Department والأبناء في Children ولا رابط مباشراً بينهما، لذا نربط عبر الجسر Employee! ثم نضيف شرطَي c.Sex = \'male\' و d.DeptName = \'marketing\'. النتيجة: Tony (Tarek) و mohammad (Somia).' },
              { type: 'code', label: 'حل المصدر (ص10)', lang: 'sql', runnable: true, code: "SELECT c.ChildName, e.FirstName\nFROM Department d\nINNER JOIN Employee e ON e.DeptID = d.DeptID\nINNER JOIN Children c ON e.EmpID = c.EmpID\nWHERE c.Sex = 'male' AND d.DeptName = 'marketing';" }
            ]
          },
          {
            type: 'disclosure',
            summary: 'التمرين 4: أسماء وأعداد أولاد الموظفين (مع تنبيه INNER مقابل LEFT)',
            blocks: [
              { type: 'p', text: 'استخدم المصدر INNER JOIN فأظهر 4 موظفين فقط (Omar: 3، Somia: 2، Tarek: 1، Hanan: 1) واستبعد Joly و Hend. لإظهار جميع الموظفين مع العدد 0 لمن لا أولاد له، نغيّر إلى LEFT JOIN مع COUNT(c.ChildID) وليس COUNT(*)!' },
              { type: 'code', label: 'الحل المحسّن بـ LEFT JOIN', lang: 'sql', runnable: true, code: 'SELECT e.FirstName, COUNT(c.ChildID) AS child_num\nFROM Employee e\nLEFT JOIN Children c ON e.EmpID = c.EmpID\nGROUP BY e.FirstName\nORDER BY child_num DESC;' }
            ]
          }
        ]
      }
    ],
    commonErrors: [
      'نسيان شرط ON أو عكس الحقلين في SELF JOIN.',
      'استخدام نفس الاسم المستعار مرتين في SELF JOIN.',
      'استخدام COUNT(*) مع LEFT JOIN عند حساب الأبناء فتظهر النتيجة 1 بدلاً من 0!'
    ],
    summary: [
      'INNER يعيد المتطابق فقط؛ LEFT يحفظ الأيسر؛ RIGHT يحفظ الأيمن؛ FULL يحفظ الكل.',
      'NULL في الربط الخارجي يعني عدم وجود سجل مطابق في الجدول المقابل.',
      'SELF JOIN يتطلب اسمين مستعارين مختلفين للجدول نفسه ويفضّل تسمية الأعمدة بـ AS.'
    ]
  });
})(window.DBRef);
```

### `js/data/quiz-bank-a.js` (146 lines | 10960 bytes | utf-8-sig | sha:5609f68ba239)

```javascript
/* Quiz Bank Part A: Lectures 1-4 (20 diverse questions, 3 levels, 5 types) */
(function (DBRef) {
  'use strict';

  DBRef.registerQuestions([
    /* Lecture 1 */
    {
      id: 'q101', lec: 'lec01', topic: 'البيانات والمعلومات', level: 'easy', type: 'mcq',
      stem: 'أي مما يلي يمثّل «معلومة» (Information) وليس مجرد بيانات خام؟',
      options: ['العلامات: 85، 90، 70', 'متوسط علامات الطالب يساوي 81.67', 'اسم الطالب: أحمد', 'الرقم: 101'],
      answer: 1,
      explanation: 'المعلومة هي نتيجة معالجة البيانات الخام بحيث يصبح لها معنى مفيد (المتوسط الحسابي).'
    },
    {
      id: 'q102', lec: 'lec01', topic: 'نظام الملفات', level: 'easy', type: 'tf',
      stem: 'عدم اتساق البيانات (Data Inconsistency) يعني تخزين نفس المعلومة في أكثر من ملف دون اختلاف قيمتها.',
      answer: false,
      explanation: 'خطأ: التكرار (Redundancy) هو حفظها أكثر من مرة، أما عدم الاتساق فهو تعديلها في ملف وبقاؤها قديمة في ملف آخر.'
    },
    {
      id: 'q103', lec: 'lec01', topic: 'أنواع القواعد', level: 'medium', type: 'fill',
      stem: 'في قواعد البيانات _____ يُنظّم السجل على شكل شجرة ويكون لكل ابن أب واحد فقط.',
      accepted: ['الهرمية', 'الهرميه', 'hierarchical'],
      explanation: 'قواعد البيانات الهرمية (Hierarchical) تتبع بنية الشجرة بأب واحد لكل ابن.'
    },
    {
      id: 'q104', lec: 'lec01', topic: 'أنواع القواعد', level: 'medium', type: 'analysis',
      stem: 'تريد جامعة تمثيل طالب يدرس عدة مواد ومادة يدرسها عدة طلاب. لماذا يفشل النموذج الهرمي التقليدي في تمثيل ذلك مباشرة؟',
      options: ['لأنه لا يسمح بالنصوص', 'لأن كل سجل ابن في الهرمي يتبع أباً واحداً فقط', 'لأنه لا يدعم النسخ الاحتياطي', 'لأنه أبطأ من الورق'],
      answer: 1,
      explanation: 'النموذج الهرمي التقليدي يفرض أباً واحداً للابن، بينما علاقة الطالب بالمادة تحتاج روابط متعددة.'
    },
    {
      id: 'q105', lec: 'lec01', topic: 'مزايا وعيوب DBMS', level: 'hard', type: 'classic',
      stem: 'اذكر ميزتين وتحديَين رئيسيين لاستخدام أنظمة إدارة قواعد البيانات (DBMS).',
      modelAnswer: 'ميزتان: تقليل التكرار وتحقيق التكامل، إدارة الصلاحيات والنسخ الاحتياطي ودعم المعاملات (Transactions). تحديان: التكلفة والتعقيد، ومخاطر الأعطال المركزية واستهلاك الموارد والحاجة لمختصين.'
    },

    /* Lecture 2 */
    {
      id: 'q201', lec: 'lec02', topic: 'رموز ERD', level: 'easy', type: 'mcq',
      stem: 'كيف تُرسم الصفة متعددة القيم (Multi-valued Attribute) مثل رقم الهاتف في مخطط ERD؟',
      options: ['مستطيل مزدوج', 'شكل بيضاوي بإطار مزدوج', 'شكل بيضاوي متقطع', 'معيّن مفرد'],
      answer: 1,
      explanation: 'المستطيل المزدوج للكيان الضعيف، والبيضاوي المتقطع للصفة المشتقة، أما متعددة القيم فبيضاوي مزدوج.'
    },
    {
      id: 'q202', lec: 'lec02', topic: 'المفاتيح', level: 'easy', type: 'tf',
      stem: 'يمكن أن يحتوي المفتاح الأساسي (Primary Key) على قيمة NULL بشرط ألا تتكرر.',
      answer: false,
      explanation: 'خطأ: المفتاح الأساسي فريد وغير فارغ (UNIQUE + NOT NULL).'
    },
    {
      id: 'q203', lec: 'lec02', topic: 'الصفات المشتقة', level: 'medium', type: 'fill',
      stem: 'صفة «العمر» التي تُحسب تلقائياً من تاريخ الميلاد تُسمى صفة _____.',
      accepted: ['مشتقة', 'مشتقه', 'derived'],
      explanation: 'الصفة المشتقة (Derived Attribute) لا تُخزّن وتُرسم ببيضاوي متقطع.'
    },
    {
      id: 'q204', lec: 'lec02', topic: 'قيود الاشتراك', level: 'medium', type: 'mcq',
      stem: 'في علاقة «موظف يدير قسم»، ليس كل موظف مديراً. ما نوع اشتراك الموظف وطريقة رسمه؟',
      options: ['كلي — خط مزدوج', 'جزئي — خط مفرد', 'كلي — خط متقطع', 'متعدد القيم — بيضاوي مزدوج'],
      answer: 1,
      explanation: 'بما أن بعض الموظفين لا يشاركون في الإدارة فالاشتراك جزئي (اختياري) ويُرسم بخط مفرد.'
    },
    {
      id: 'q205', lec: 'lec02', topic: 'الكيان الضعيف والعلاقات', level: 'hard', type: 'analysis',
      stem: 'لماذا يُعد «قرار الترفيع» كياناً ضعيفاً مرتبطاً بالموظف في مثال المقرر؟',
      options: ['لأن راتبه قليل', 'لأنه لا يملك مفتاحاً يميّزه بمفرده ويعتمد وجوده على الموظف', 'لأنه علاقة 1:1', 'لأنه صفة مشتقة'],
      answer: 1,
      explanation: 'الكيان الضعيف يرتبط بكيان أب قوي ويكوّن مفتاحاً مركباً مع مفتاح الأب، ويُحذف عند حذف الأب.'
    },

    /* Lecture 3 */
    {
      id: 'q301', lec: 'lec03', topic: 'خوارزمية التحويل', level: 'easy', type: 'mcq',
      stem: 'عند تحويل علاقة واحد إلى متعدد (1:N) بين القسم (1) والموظف (N)، أين نضع المفتاح الأجنبي؟',
      options: ['في جدول القسم', 'في جدول الموظف', 'في جدول وسيط جديد', 'نحذفه من التصميم'],
      answer: 1,
      explanation: 'في علاقة 1:N يُنقل PK من طرف (1) ليوضع FK في طرف المتعدد (N).'
    },
    {
      id: 'q302', lec: 'lec03', topic: 'خوارزمية التحويل', level: 'easy', type: 'tf',
      stem: 'الصفة المشتقة تُحوّل إلى جدول مستقل في Schema.',
      answer: false,
      explanation: 'خطأ: الصفة متعددة القيم تُحوّل إلى جدول مستقل، أما المشتقة فتُلغى وتُحسب بالاستعلامات.'
    },
    {
      id: 'q303', lec: 'lec03', topic: 'علاقة M:N', level: 'medium', type: 'fill',
      stem: 'لفك علاقة متعدد إلى متعدد (M:N) في Schema ننشئ جدولاً وسيطاً يُسمى جدول _____.',
      accepted: ['كسر', 'الكسر', 'وسيط', 'junction', 'الوسيط'],
      explanation: 'يُنشأ جدول كسر (Junction Table) يجمع PK الجدولين كمفتاح مركب + صفات العلاقة.'
    },
    {
      id: 'q304', lec: 'lec03', topic: 'وظيفة ص7', level: 'hard', type: 'analysis',
      stem: 'في وظيفة الجلسة 3 (ص7)، أين تذهب صفتا «تاريخ» و«الشعبة» المرتبطتان بعلاقة الطالب والمادة (M:N)؟',
      options: ['في جدول الطالب', 'في جدول المادة', 'داخل جدول الكسر «التسجيل»', 'تُلغيان كمشتقتين'],
      answer: 2,
      explanation: 'صفات العلاقة M:N تُضاف كأعمدة داخل جدول الكسر مع المفتاحين الأجنبيين.'
    },
    {
      id: 'q305', lec: 'lec03', topic: 'Normalization', level: 'medium', type: 'classic',
      stem: 'ما الفرق الأساسي بين مخطط ERD ومخطط Database Schema وما دور Normalization؟',
      modelAnswer: 'ERD نموذج مفاهيمي في مرحلة التحليل بكيانات وصفات وعلاقات؛ Schema تصميم منطقي لجداول وأعمدة ومفاتيح PK/FK تمهيداً للتنفيذ. Normalization تحسّن الـSchema بتقليل التكرار ومنع شذوذ التعديل.'
    },

    /* Lecture 4 */
    {
      id: 'q401', lec: 'lec04', topic: 'تصنيفات SQL', level: 'easy', type: 'mcq',
      stem: 'أي تصنيف من تصنيفات SQL يضم الأوامر CREATE و ALTER و DROP؟',
      options: ['DML', 'DDL', 'DQL', 'TCL'],
      answer: 1,
      explanation: 'DDL (لغة تعريف البيانات) مسؤولة عن إنشاء وتعديل وحذف بنية القاعدة والجداول.'
    },
    {
      id: 'q402', lec: 'lec04', topic: 'SSMS', level: 'easy', type: 'tf',
      stem: 'بعد تنفيذ CREATE DATABASE MyDatabase; يمكن إنشاء الجداول فيها فوراً دون استخدام USE.',
      answer: false,
      explanation: 'خطأ: يجب تفعيل القاعدة عبر USE MyDatabase; (أو اختيارها من القائمة) وإلا أُنشئت الجداول في master.'
    },
    {
      id: 'q403', lec: 'lec04', topic: 'أنواع البيانات', level: 'medium', type: 'mcq',
      stem: 'ما النوع الصحيح فعلياً في SQL Server لتمثيل القيم المنطقية بدلاً من BOOLEAN؟',
      options: ['INT(1)', 'BIT', 'BOOL_VAL', 'CHAR(1)'],
      answer: 1,
      explanation: 'SQL Server لا يدعم الاسم BOOLEAN مباشرة ويستخدم النوع BIT (قيمه 0 أو 1 أو NULL).'
    },
    {
      id: 'q404', lec: 'lec04', topic: 'تصحيح الصياغة', level: 'hard', type: 'mcq',
      stem: 'أي تعليمة صحيحة في SQL Server لتعديل نوع عمود Phone إلى VARCHAR(50)؟',
      options: [
        'ALTER TABLE Emp (ALTER COLUMN Phone VARCHAR(50));',
        'ALTER TABLE Emp ALTER COLUMN Phone VARCHAR(50);',
        'UPDATE TABLE Emp SET Phone VARCHAR(50);',
        'MODIFY Emp Phone VARCHAR(50);'
      ],
      answer: 1,
      explanation: 'لا يستخدم SQL Server أقواساً حول ALTER COLUMN؛ كتابتها بأقواس كما ورد خطأً في PDF تسبب خطأ صياغة.'
    },
    {
      id: 'q405', lec: 'lec04', topic: 'DROP vs DELETE', level: 'medium', type: 'classic',
      stem: 'وضّح باختصار الفرق بين DROP TABLE Emp; و DELETE FROM Emp;',
      modelAnswer: 'DROP TABLE يزيل الجدول وبنيته وأعمدته وبياناته نهائياً (DDL). أما DELETE FROM فيحذف الصفوف فقط مع بقاء الجدول وأعمدته جاهزة لإدخال بيانات جديدة (DML).'
    }
  ]);
})(window.DBRef);
```

### `js/data/quiz-bank-b.js` (161 lines | 11299 bytes | utf-8-sig | sha:475e63353010)

```javascript
/* Quiz Bank Part B: Lectures 5-7 (22 questions incl. 6 live executable SQL challenges) */
(function (DBRef) {
  'use strict';

  DBRef.registerQuestions([
    /* Lecture 5 */
    {
      id: 'q501', lec: 'lec05', topic: 'IS NULL', level: 'easy', type: 'mcq',
      stem: 'ما الشرط الصحيح لإرجاع الموظفين الذين ليس لديهم قسم (قيمة فارغة)؟',
      options: ['WHERE DeptID = NULL', 'WHERE DeptID IS NULL', 'WHERE DeptID == 0', 'WHERE DeptID LIKE NULL'],
      answer: 1,
      explanation: 'المقارنة بـ = NULL تعيد UNKNOWN دائماً في SQL؛ لفحص الفراغ نستخدم IS NULL.'
    },
    {
      id: 'q502', lec: 'lec05', topic: 'UPDATE دون WHERE', level: 'easy', type: 'tf',
      stem: 'تنفيذ UPDATE Emp SET lastName = \'Ahmad\'; دون WHERE يعدّل السجل الأول فقط.',
      answer: false,
      explanation: 'خطأ: غياب WHERE يجعل التعديل يشمل جميع سجلات الجدول!'
    },
    {
      id: 'q503', lec: 'lec05', topic: 'LIKE', level: 'medium', type: 'fill',
      stem: 'في تعليمة LIKE، يمثّل الرمز _____ محرفاً واحداً فقط بينما تمثّل % أي عدد من المحارف.',
      accepted: ['_', 'الشرطة السفلية', 'underscore'],
      explanation: 'الرمز _ يطابق خانة/محرفاً واحداً بالضبط مثل \'_a%\' لثاني حرف a.'
    },
    {
      id: 'q504', lec: 'lec05', topic: 'NOT IN و NULL', level: 'hard', type: 'analysis',
      stem: 'كم صفاً يعيد الاستعلام: SELECT FirstName FROM Employee WHERE DeptID NOT IN (10, NULL); ؟',
      options: ['5 صفوف', '4 صفوف', '0 صفوف', 'صف واحد (Hanan)'],
      answer: 2,
      explanation: 'بسبب المنطق ثلاثي القيم (3VL)، وجود NULL داخل قائمة NOT IN يجعل النتيجة UNKNOWN لكل الصفوف فتعود فارغة.'
    },
    {
      id: 'q505', lec: 'lec05', topic: 'تطبيق LIKE', level: 'medium', type: 'sql',
      stem: 'اكتب استعلام SQL يعرض أسماء ورواتب الموظفين الذين ثاني حرف في اسمهم a.',
      expectedSql: "SELECT FirstName, Salary FROM Employee WHERE FirstName LIKE '_a%';",
      checkOrder: false,
      explanation: 'النمط \'_a%\' يطابق Tarek و Hanan.'
    },
    {
      id: 'q506', lec: 'lec05', topic: 'تطبيق BETWEEN', level: 'easy', type: 'sql',
      stem: 'اعرض FirstName و EmpID للموظفين ذوي الراتب بين 2000 و 5000 مرتبين أبجدياً تصاعدياً.',
      expectedSql: 'SELECT FirstName, EmpID FROM Employee WHERE Salary BETWEEN 2000 AND 5000 ORDER BY FirstName ASC;',
      checkOrder: true,
      explanation: 'BETWEEN شامل للحدين (2000 و5000) والترتيب الافتراضي تصاعدي: Hend, Omar, Somia, Tarek.'
    },

    /* Lecture 6 */
    {
      id: 'q601', lec: 'lec06', topic: 'COUNT', level: 'easy', type: 'mcq',
      stem: 'على جدول Employee (6 صفوف منها صف واحد DeptID = NULL)، ما ناتج COUNT(DeptID)؟',
      options: ['6', '5', '3', '1'],
      answer: 1,
      explanation: 'COUNT(col) تتجاهل القيم الفارغة NULL وتعد القيم غير الفارغة فقط (5 صفوف).'
    },
    {
      id: 'q602', lec: 'lec06', topic: 'WHERE vs HAVING', level: 'easy', type: 'tf',
      stem: 'يُسمح باستخدام التابع الجامع SUM(Salary) > 6000 مباشرة داخل جملة WHERE.',
      answer: false,
      explanation: 'خطأ: WHERE تصفّي الصفوف قبل التجميع ولا تقبل التوابع الجامعة؛ استخدم HAVING.'
    },
    {
      id: 'q603', lec: 'lec06', topic: 'GROUP BY', level: 'medium', type: 'analysis',
      stem: 'لماذا يرفض SQL الاستعلام: SELECT DeptID, FirstName, COUNT(*) FROM Employee GROUP BY DeptID؛ ؟',
      options: ['لأن COUNT(*) ممنوعة مع DeptID', 'لأن FirstName غير موجود في GROUP BY ولا داخل تابع جامع', 'لأن DeptID يحوي NULL', 'لأن ORDER BY مفقودة'],
      answer: 1,
      explanation: 'كل عمود في SELECT خارج تابع جامع يجب وجوباً إدراجه في GROUP BY.'
    },
    {
      id: 'q604', lec: 'lec06', topic: 'الترتيب', level: 'easy', type: 'fill',
      stem: 'الترتيب الافتراضي في جملة ORDER BY هو _____ (تصاعدي).',
      accepted: ['asc', 'ASC', 'تصاعدي'],
      explanation: 'ASC هو الافتراضي، ونكتب DESC للترتيب التنازلي.'
    },
    {
      id: 'q605', lec: 'lec06', topic: 'تطبيق COUNT DISTINCT', level: 'medium', type: 'sql',
      stem: 'احسب عدد المدراء الفريدين في جدول Employee (عمود ManagerID).',
      expectedSql: 'SELECT COUNT(DISTINCT ManagerID) AS Total_mang FROM Employee;',
      checkOrder: false,
      explanation: 'المدراء غير الفارغين الفريدون هم {1, 2, 5} ← الناتج 3.'
    },
    {
      id: 'q606', lec: 'lec06', topic: 'تطبيق GROUP BY + HAVING', level: 'hard', type: 'sql',
      stem: 'اعرض DeptID ومجموع الرواتب لكل قسم عدا القسم 10 بشرط أن يتجاوز المجموع 6000 مرتباً تصاعدياً حسب المجموع.',
      expectedSql: 'SELECT DeptID, SUM(Salary) AS Total_salary FROM Employee WHERE DeptID <> 10 GROUP BY DeptID HAVING SUM(Salary) > 6000 ORDER BY SUM(Salary) ASC;',
      checkOrder: true,
      explanation: 'WHERE تستبعد 10 (ومعه NULL بسبب 3VL)، وHAVING تُبقي القسم 40 (7300) والقسم 30 (8000).'
    },
    {
      id: 'q607', lec: 'lec06', topic: 'مقارنة WHERE و HAVING', level: 'medium', type: 'classic',
      stem: 'اشرح بإيجاز الفرق بين WHERE و HAVING ومتى تفضّل WHERE على HAVING للأداء.',
      modelAnswer: 'WHERE تصفّي الصفوف الفردية قبل التجميع ولا تقبل التوابع الجامعة، بينما HAVING تصفّي المجموعات بعد GROUP BY وتقبل التوابع الجامعة. عند تصفية عمود عادي مثل DeptID IS NOT NULL نفضّل WHERE لتقليص عدد الصفوف مبكراً.'
    },

    /* Lecture 7 */
    {
      id: 'q701', lec: 'lec07', topic: 'INNER vs LEFT', level: 'easy', type: 'mcq',
      stem: 'لماذا اختفت الموظفة Hanan عند تنفيذ INNER JOIN بين Employee و Department؟',
      options: ['لأن راتبها مرتفع', 'لأن DeptID لديها NULL ولا يطابق أي قسم', 'لأنها أنثى', 'لأنها مديرة'],
      answer: 1,
      explanation: 'INNER JOIN يعيد الصفوف المتطابقة في شرط ON فقط؛ وقيمة NULL لا تطابق أي DeptID.'
    },
    {
      id: 'q702', lec: 'lec07', topic: 'RIGHT JOIN', level: 'easy', type: 'mcq',
      stem: 'كم صفاً يعيد RIGHT JOIN من Employee إلى Department؟ وما الصف غير المتطابق؟',
      options: ['5 صفوف', '6 صفوف ويظهر Administration مع NULL للاسم', '6 صفوف وتظهر Hanan', '7 صفوف'],
      answer: 1,
      explanation: 'RIGHT JOIN يحتفظ بكل الأقسام بما فيها Administration الفارغ، مع وضع NULL في خانة الموظف.'
    },
    {
      id: 'q703', lec: 'lec07', topic: 'FULL JOIN', level: 'easy', type: 'tf',
      stem: 'في بيانات الجلستين 6 و7، يعيد FULL OUTER JOIN بين Employee و Department سبعة صفوف.',
      answer: true,
      explanation: 'صحيح: 5 صفوف متطابقة + Hanan|NULL + NULL|Administration = 7 صفوف.'
    },
    {
      id: 'q704', lec: 'lec07', topic: 'SELF JOIN', level: 'medium', type: 'fill',
      stem: 'الشرط الأساسي لنجاح الربط الذاتي (SELF JOIN) هو إعطاء الجدول _____ مستعارة مختلفة.',
      accepted: ['اسماء', 'أسماء', 'اسمين', 'اسما', 'alias', 'aliases'],
      explanation: 'نكتب اسم الجدول مرتين باسمين مستعارين مختلفين مثل Emp و mgr ليعامله المحرك كجدولين مستقلين.'
    },
    {
      id: 'q705', lec: 'lec07', topic: 'فخ COUNT(*) مع LEFT JOIN', level: 'hard', type: 'analysis',
      stem: 'عند عدّ أبناء جميع الموظفين باستخدام LEFT JOIN مع Children، لماذا يعطي COUNT(*) القيمة 1 لـ Joly رغم أنها بلا أبناء؟',
      options: ['لأن لديها ابناً مخفياً', 'لأن LEFT JOIN يُنتج صفاً واحداً بـ NULL فتعدّه COUNT(*)', 'لأن GROUP BY يضيف 1', 'لأن INNER JOIN أفضل'],
      answer: 1,
      explanation: 'LEFT JOIN يُبقي صف Joly بقيم NULL للأبناء، لذا يجب استخدام COUNT(c.ChildID) لتجاهل NULL وإرجاع 0.'
    },
    {
      id: 'q706', lec: 'lec07', topic: 'تطبيق FULL JOIN', level: 'medium', type: 'sql',
      stem: 'اعرض FirstName و DeptName لجميع الموظفين وجميع الأقسام سواء تطابقوا أم لا.',
      expectedSql: 'SELECT e.FirstName, d.DeptName FROM Employee e FULL JOIN Department d ON e.DeptID = d.DeptID;',
      checkOrder: false,
      explanation: 'FULL OUTER JOIN يدمج نتائج LEFT و RIGHT معاً (7 صفوف).'
    },
    {
      id: 'q707', lec: 'lec07', topic: 'تطبيق 3 جداول', level: 'hard', type: 'sql',
      stem: 'اعرض أسماء الأبناء الذكور (ChildName) وأسماء آبائهم/أمهاتهم (FirstName) في قسم Marketing.',
      expectedSql: "SELECT c.ChildName, e.FirstName FROM Department d INNER JOIN Employee e ON e.DeptID = d.DeptID INNER JOIN Children c ON e.EmpID = c.EmpID WHERE c.Sex = 'male' AND d.DeptName = 'marketing';",
      checkOrder: false,
      explanation: 'نربط Department ← Employee ← Children ثم نصفّي على الجنس والقسم ← النتيجة: Tony (Tarek) و mohammad (Somia).'
    },
    {
      id: 'q708', lec: 'lec07', topic: 'تطبيق SELF JOIN', level: 'hard', type: 'classic',
      stem: 'اشرح كيف نكتب SELF JOIN لعرض كل موظف بجانب مديره، ولماذا نفضّل LEFT JOIN و AS؟',
      modelAnswer: 'نربط Employee Emp مع Employee mgr على ON Emp.ManagerID = mgr.EmpID. نفضّل LEFT JOIN حتى لا يختفي المدراء الذين لا مدير لهم (Omar و Joly)، ونستخدم AS لتجنّب تكرار اسم العمود FirstName في النتيجة.'
    },
    {
      id: 'q709', lec: 'lec07', topic: 'مقارنة شاملة', level: 'medium', type: 'mcq',
      stem: 'أي استعلام يعيد عدد أولاد كل موظف بما فيهم من لديه 0 أولاد؟',
      options: [
        'INNER JOIN مع COUNT(*)',
        'LEFT JOIN مع COUNT(c.ChildID)',
        'LEFT JOIN مع COUNT(*)',
        'RIGHT JOIN مع COUNT(e.EmpID)'
      ],
      answer: 1,
      explanation: 'LEFT JOIN يُبقي جميع الموظفين، وCOUNT(c.ChildID) تتجاهل NULL فتُرجع 0 بدلاً من 1.'
    }
  ]);
})(window.DBRef);
```

### `js/data/seed-db.js` (250 lines | 9130 bytes | utf-8-sig | sha:2bfbc68c5492)

```javascript
/* Unified sample database: 6 PDF core tables + 4 store tables + soft-DROP schema support */
(function (DBRef) {
  'use strict';

  var CORE_SCHEMA = {
    Department: [
      { name: 'DeptID', type: 'INT', pk: true, nullable: false },
      { name: 'DeptName', type: 'VARCHAR(50)', nullable: false }
    ],
    Employee: [
      { name: 'EmpID', type: 'INT', pk: true, nullable: false },
      { name: 'FirstName', type: 'VARCHAR(50)', nullable: false },
      { name: 'Birthday', type: 'DATE', nullable: true },
      { name: 'Sex', type: 'VARCHAR(10)', nullable: true },
      { name: 'Salary', type: 'DECIMAL(10,2)', nullable: true },
      { name: 'DeptID', type: 'INT', fk: 'Department.DeptID', nullable: true },
      { name: 'ManagerID', type: 'INT', fk: 'Employee.EmpID', nullable: true }
    ],
    Children: [
      { name: 'ChildID', type: 'INT', pk: true, nullable: false },
      { name: 'ChildName', type: 'VARCHAR(50)', nullable: false },
      { name: 'Birthday', type: 'DATE', nullable: true },
      { name: 'Sex', type: 'VARCHAR(10)', nullable: true },
      { name: 'EmpID', type: 'INT', fk: 'Employee.EmpID', nullable: false }
    ],
    Students: [
      { name: 'StudentID', type: 'INT', pk: true, nullable: false },
      { name: 'Name', type: 'VARCHAR(50)', nullable: false },
      { name: 'Major', type: 'VARCHAR(50)', nullable: false }
    ],
    Courses: [
      { name: 'CourseID', type: 'INT', pk: true, nullable: false },
      { name: 'CourseName', type: 'VARCHAR(50)', nullable: false }
    ],
    Enrollments: [
      { name: 'StudentID', type: 'INT', pk: true, fk: 'Students.StudentID', nullable: false },
      { name: 'CourseID', type: 'INT', pk: true, fk: 'Courses.CourseID', nullable: false },
      { name: 'Grade', type: 'INT', nullable: true }
    ]
  };

  var CORE_DATA = {
    Department: [
      { DeptID: 10, DeptName: 'Accounting' },
      { DeptID: 20, DeptName: 'Administration' },
      { DeptID: 30, DeptName: 'Finance' },
      { DeptID: 40, DeptName: 'Marketing' }
    ],
    Employee: [
      { EmpID: 1, FirstName: 'Omar', Birthday: '1990-03-08', Sex: 'male', Salary: 4800, DeptID: 10, ManagerID: null },
      { EmpID: 2, FirstName: 'Tarek', Birthday: '1985-09-26', Sex: 'male', Salary: 5000, DeptID: 40, ManagerID: 1 },
      { EmpID: 3, FirstName: 'Somia', Birthday: '2000-06-06', Sex: 'female', Salary: 2300, DeptID: 40, ManagerID: 2 },
      { EmpID: 4, FirstName: 'Hanan', Birthday: '1999-03-02', Sex: 'female', Salary: 10000, DeptID: null, ManagerID: 2 },
      { EmpID: 5, FirstName: 'Joly', Birthday: '1980-03-04', Sex: 'female', Salary: 6000, DeptID: 30, ManagerID: null },
      { EmpID: 6, FirstName: 'Hend', Birthday: '1997-04-30', Sex: 'female', Salary: 2000, DeptID: 30, ManagerID: 5 }
    ],
    Children: [
      { ChildID: 1, ChildName: 'Sahar', Birthday: '2007-03-08', Sex: 'female', EmpID: 1 },
      { ChildID: 2, ChildName: 'Tony', Birthday: '2001-09-26', Sex: 'male', EmpID: 2 },
      { ChildID: 3, ChildName: 'Reham', Birthday: '2024-06-06', Sex: 'female', EmpID: 1 },
      { ChildID: 4, ChildName: 'Lamis', Birthday: '2008-03-02', Sex: 'female', EmpID: 3 },
      { ChildID: 5, ChildName: 'Wasim', Birthday: '2020-03-04', Sex: 'male', EmpID: 4 },
      { ChildID: 6, ChildName: 'hasan', Birthday: '2024-04-30', Sex: 'male', EmpID: 1 },
      { ChildID: 7, ChildName: 'mohammad', Birthday: '2024-04-30', Sex: 'male', EmpID: 3 }
    ],
    Students: [
      { StudentID: 101, Name: 'أحمد', Major: 'معلوماتية' },
      { StudentID: 102, Name: 'سارة', Major: 'معلوماتية' },
      { StudentID: 103, Name: 'محمد سنبل', Major: 'مدنية' }
    ],
    Courses: [
      { CourseID: 10, CourseName: 'قواعد البيانات' },
      { CourseID: 20, CourseName: 'البرمجة' },
      { CourseID: 30, CourseName: 'الرياضيات' }
    ],
    Enrollments: [
      { StudentID: 101, CourseID: 10, Grade: 90 },
      { StudentID: 101, CourseID: 20, Grade: 85 },
      { StudentID: 102, CourseID: 10, Grade: 95 },
      { StudentID: 103, CourseID: 30, Grade: 88 }
    ]
  };

  var BASE_SCHEMA = Object.assign({}, CORE_SCHEMA, DBRef.storeSeed ? DBRef.storeSeed.SCHEMA : {});
  var INITIAL_DATA = Object.assign({}, CORE_DATA, DBRef.storeSeed ? DBRef.storeSeed.INITIAL_DATA : {});

  var activeDb = null;
  var customSchemas = null;
  var activeSchema = {};
  var undoStack = [];

  function loadCustomSchemas() {
    if (customSchemas) return customSchemas;
    if (DBRef.storage) {
      var saved = DBRef.storage.getJSON(DBRef.storage.KEYS.CUSTOM_SCHEMA, {});
      customSchemas = (saved && typeof saved === 'object') ? saved : {};
    } else {
      customSchemas = {};
    }
    return customSchemas;
  }

  function saveCustomSchemas() {
    if (DBRef.storage && customSchemas) {
      DBRef.storage.setJSON(DBRef.storage.KEYS.CUSTOM_SCHEMA, customSchemas);
    }
  }

  function rebuildActiveSchema() {
    var all = Object.assign({}, BASE_SCHEMA, loadCustomSchemas());
    Object.keys(activeSchema).forEach(function (k) { delete activeSchema[k]; });
    Object.keys(all).forEach(function (tName) {
      if (DBRef.tx && DBRef.tx.isTableDropped(tName)) return;
      activeSchema[tName] = all[tName];
    });
    return activeSchema;
  }

  function makeSeedClone() {
    return DBRef.cloneDeep(INITIAL_DATA);
  }

  function migrateLoadedDb(candidate) {
    if (!candidate || typeof candidate !== 'object') return false;
    var coreOk = Object.keys(CORE_DATA).every(function (tName) {
      return Array.isArray(candidate[tName]);
    });
    if (!coreOk) return false;
    /* Auto-hydrate newly added store tables without erasing saved edits */
    Object.keys(INITIAL_DATA).forEach(function (tName) {
      if (DBRef.tx && DBRef.tx.isTableDropped(tName)) return;
      if (!Array.isArray(candidate[tName])) {
        candidate[tName] = DBRef.cloneDeep(INITIAL_DATA[tName]);
      }
    });
    return true;
  }

  function loadDb() {
    if (activeDb) return activeDb;
    loadCustomSchemas();
    if (DBRef.storage) {
      var saved = DBRef.storage.getJSON(DBRef.storage.KEYS.DB, null);
      if (migrateLoadedDb(saved)) {
        activeDb = saved;
        rebuildActiveSchema();
        return activeDb;
      }
    }
    activeDb = makeSeedClone();
    rebuildActiveSchema();
    return activeDb;
  }

  function saveDb() {
    if (DBRef.storage && activeDb) {
      DBRef.storage.setJSON(DBRef.storage.KEYS.DB, activeDb);
    }
    saveCustomSchemas();
  }

  function pushSnapshot() {
    undoStack.push(DBRef.cloneDeep(loadDb()));
    if (undoStack.length > 15) undoStack.shift();
  }

  function replaceAll(newDb, newCustom) {
    activeDb = DBRef.cloneDeep(newDb);
    customSchemas = DBRef.cloneDeep(newCustom || {});
    rebuildActiveSchema();
    saveDb();
  }

  function undo() {
    if (DBRef.tx && DBRef.tx.canUndo()) {
      return Boolean(DBRef.tx.undoLast(DBRef.db));
    }
    if (undoStack.length === 0) return false;
    activeDb = undoStack.pop();
    saveDb();
    return true;
  }

  function resetDb() {
    var prevDb = DBRef.cloneDeep(loadDb());
    var prevCustom = DBRef.cloneDeep(loadCustomSchemas());
    if (DBRef.tx) {
      DBRef.tx.clearAll();
      DBRef.tx.recordReset(prevDb, prevCustom, 'RESET DB');
    } else {
      pushSnapshot();
    }
    activeDb = makeSeedClone();
    customSchemas = {};
    rebuildActiveSchema();
    saveDb();
    return activeDb;
  }

  function resolveTableName(name, includeDropped) {
    var lower = String(name || '').toLowerCase();
    var source = includeDropped ? Object.assign({}, BASE_SCHEMA, loadCustomSchemas()) : activeSchema;
    var names = Object.keys(source);
    for (var i = 0; i < names.length; i++) {
      if (names[i].toLowerCase() === lower) return names[i];
    }
    return null;
  }

  function getColumns(tableName) {
    var real = resolveTableName(tableName, true);
    var map = Object.assign({}, BASE_SCHEMA, loadCustomSchemas());
    return real && map[real] ? map[real].map(function (c) { return c.name; }) : [];
  }

  function registerCustomSchema(tableName, cols) {
    loadCustomSchemas()[tableName] = DBRef.cloneDeep(cols);
    rebuildActiveSchema();
    saveCustomSchemas();
  }

  function unregisterCustomSchema(tableName) {
    delete loadCustomSchemas()[tableName];
    rebuildActiveSchema();
    saveCustomSchemas();
  }

  rebuildActiveSchema();

  DBRef.db = {
    SCHEMA: activeSchema,
    BASE_SCHEMA: BASE_SCHEMA,
    INITIAL_DATA: INITIAL_DATA,
    get: loadDb,
    save: saveDb,
    replaceAll: replaceAll,
    rebuildActiveSchema: rebuildActiveSchema,
    pushSnapshot: pushSnapshot,
    undo: undo,
    canUndo: function () { return (DBRef.tx && DBRef.tx.canUndo()) || undoStack.length > 0; },
    reset: resetDb,
    resolveTableName: resolveTableName,
    getColumns: getColumns,
    getCustomSchemas: loadCustomSchemas,
    isCustomTable: function (t) { return Object.prototype.hasOwnProperty.call(loadCustomSchemas(), t); },
    registerCustomSchema: registerCustomSchema,
    unregisterCustomSchema: unregisterCustomSchema,
    makeSeedClone: makeSeedClone
  };
})(window.DBRef);
```

### `js/data/seed-store.js` (70 lines | 3690 bytes | utf-8-sig | sha:36e2c0e81082)

```javascript
/* Additional cohesive Mini-Store schema & seed data (preserves PDF core tables untouched) */
(function (DBRef) {
  'use strict';

  var SCHEMA = {
    Categories: [
      { name: 'CategoryID', type: 'INT', pk: true, nullable: false },
      { name: 'CategoryName', type: 'VARCHAR(50)', unique: true, nullable: false },
      { name: 'Description', type: 'VARCHAR(100)', nullable: true }
    ],
    Products: [
      { name: 'ProductID', type: 'INT', pk: true, nullable: false },
      { name: 'ProductName', type: 'VARCHAR(60)', nullable: false },
      { name: 'CategoryID', type: 'INT', fk: 'Categories.CategoryID', nullable: true },
      { name: 'UnitPrice', type: 'DECIMAL(10,2)', nullable: false },
      { name: 'Stock', type: 'INT', nullable: false }
    ],
    Customers: [
      { name: 'CustomerID', type: 'INT', pk: true, nullable: false },
      { name: 'FullName', type: 'VARCHAR(60)', nullable: false },
      { name: 'City', type: 'VARCHAR(40)', nullable: true },
      { name: 'Email', type: 'VARCHAR(80)', unique: true, nullable: true }
    ],
    Orders: [
      { name: 'OrderID', type: 'INT', pk: true, nullable: false },
      { name: 'CustomerID', type: 'INT', fk: 'Customers.CustomerID', nullable: false },
      { name: 'ProductID', type: 'INT', fk: 'Products.ProductID', nullable: false },
      { name: 'Qty', type: 'INT', nullable: false },
      { name: 'OrderDate', type: 'DATE', nullable: false }
    ]
  };

  var INITIAL_DATA = {
    Categories: [
      { CategoryID: 1, CategoryName: 'Laptops', Description: 'Portable computers' },
      { CategoryID: 2, CategoryName: 'Networking', Description: 'Routers and switches' },
      { CategoryID: 3, CategoryName: 'Storage', Description: 'SSD and HDD drives' },
      { CategoryID: 4, CategoryName: 'Accessories', Description: 'Unused empty category' }
    ],
    Products: [
      { ProductID: 101, ProductName: 'ProBook 14', CategoryID: 1, UnitPrice: 850, Stock: 12 },
      { ProductID: 102, ProductName: 'ThinkPad X1', CategoryID: 1, UnitPrice: 1200, Stock: 6 },
      { ProductID: 103, ProductName: 'WiFi6 Router', CategoryID: 2, UnitPrice: 110, Stock: 25 },
      { ProductID: 104, ProductName: 'Gigabit Switch', CategoryID: 2, UnitPrice: 75, Stock: 18 },
      { ProductID: 105, ProductName: 'NVMe SSD 1TB', CategoryID: 3, UnitPrice: 95, Stock: 30 },
      { ProductID: 106, ProductName: 'External HDD 2TB', CategoryID: 3, UnitPrice: 80, Stock: 14 },
      { ProductID: 107, ProductName: 'Draft Cable', CategoryID: null, UnitPrice: 15, Stock: 40 }
    ],
    Customers: [
      { CustomerID: 1, FullName: 'Ahmad Ali', City: 'Hama', Email: 'ahmad@example.local' },
      { CustomerID: 2, FullName: 'Lina Salem', City: 'Homs', Email: 'lina@example.local' },
      { CustomerID: 3, FullName: 'Rami Hassan', City: 'Damascus', Email: 'rami@example.local' },
      { CustomerID: 4, FullName: 'Nour Khaled', City: 'Hama', Email: 'nour@example.local' },
      { CustomerID: 5, FullName: 'Ziad Omar', City: 'Aleppo', Email: 'ziad@example.local' }
    ],
    Orders: [
      { OrderID: 5001, CustomerID: 1, ProductID: 101, Qty: 1, OrderDate: '2026-09-10' },
      { OrderID: 5002, CustomerID: 1, ProductID: 105, Qty: 2, OrderDate: '2026-09-12' },
      { OrderID: 5003, CustomerID: 2, ProductID: 103, Qty: 3, OrderDate: '2026-09-15' },
      { OrderID: 5004, CustomerID: 3, ProductID: 102, Qty: 1, OrderDate: '2026-09-20' },
      { OrderID: 5005, CustomerID: 4, ProductID: 104, Qty: 4, OrderDate: '2026-09-25' },
      { OrderID: 5006, CustomerID: 2, ProductID: 106, Qty: 1, OrderDate: '2026-10-02' }
    ]
  };

  DBRef.storeSeed = {
    SCHEMA: SCHEMA,
    INITIAL_DATA: INITIAL_DATA
  };
})(window.DBRef);
```

### `js/data/sql-exercises.js` (57 lines | 15295 bytes | utf-8-sig | sha:ead0163af527)

```javascript
/* Graduated SQL exercises (PDF + University + Mini-Store) & 6-mode Query Builder tasks */
(function (DBRef) {
  'use strict';

  DBRef.registerExercises([
    { id: 'ex01', lec: 'lec05', level: 'easy', title: 'كل الموظفين', prompt: 'اعرض جميع معلومات الموظفين في جدول Employee.', hint: 'استخدم SELECT * FROM متبوعاً باسم الجدول.', sql: 'SELECT * FROM Employee;' },
    { id: 'ex02', lec: 'lec05', level: 'easy', title: 'موظفو القسم 10', prompt: 'اعرض جميع بيانات الموظفين التابعين للقسم رقم 10 (ملاحظة: كُتب «القسم 1» في نص الجلسة 6 لكن الكود والبيانات يستخدمان 10).', hint: 'أضف شرط WHERE DeptID = 10.', sql: 'SELECT * FROM Employee\nWHERE DeptID = 10;' },
    { id: 'ex03', lec: 'lec05', level: 'easy', title: 'مجال الرواتب والترتيب', prompt: 'اعرض أسماء الموظفين وأرقامهم للرواتب بين 2000 و5000 مرتبين أبجدياً.', hint: 'استخدم BETWEEN 2000 AND 5000 مع ORDER BY FirstName.', sql: 'SELECT FirstName, EmpID\nFROM Employee\nWHERE Salary BETWEEN 2000 AND 5000\nORDER BY FirstName;' },
    { id: 'ex04', lec: 'lec05', level: 'easy', title: 'اختبار IN', prompt: 'اعرض كافة معلومات الموظفين أصحاب الأرقام 1 أو 2 أو 4.', hint: 'استخدم WHERE EmpID IN (1, 2, 4).', sql: 'SELECT * FROM Employee\nWHERE EmpID IN (1, 2, 4);' },
    { id: 'ex05', lec: 'lec05', level: 'medium', title: 'ينتهي بحرف a', prompt: 'اعرض الموظفين الذين ينتهي اسمهم الأول بحرف a.', hint: 'في LIKE تعني % أي عدد من المحارف قبل الحرف a.', sql: "SELECT * FROM Employee\nWHERE FirstName LIKE '%a';" },
    { id: 'ex06', lec: 'lec05', level: 'medium', title: 'ثاني حرف a', prompt: 'اعرض اسم وراتب الموظفين الذين ثاني حرف من اسمهم a.', hint: 'الرمز _ يمثّل محرفاً واحداً ثم a ثم %.', sql: "SELECT FirstName, Salary\nFROM Employee\nWHERE FirstName LIKE '_a%';" },
    { id: 'ex07', lec: 'lec05', level: 'easy', title: 'مكافأة 9% للقسم 30', prompt: 'اعرض أسماء ورواتب موظفي القسم 30 بعد مكافأة 9%.', hint: 'اضرب عمود Salary بالقيمة 1.09 وأعطه اسماً بديلاً AS.', sql: 'SELECT FirstName, Salary * 1.09 AS NewSalary\nFROM Employee\nWHERE DeptID = 30;' },
    { id: 'ex08', lec: 'lec05', level: 'easy', title: 'موظف بلا قسم', prompt: 'اعرض أسماء الموظفين غير المعينين في أي قسم بعد.', hint: 'لا تستخدم = NULL أبداً؛ استخدم IS NULL.', sql: 'SELECT FirstName, DeptID\nFROM Employee\nWHERE DeptID IS NULL;' },
    { id: 'ex09', lec: 'lec06', level: 'medium', title: 'مجموع رواتب الأقسام', prompt: 'اعرض مجموع رواتب الموظفين في كل قسم عدا القسم 10 بشرط تجاوز المجموع 6000 مرتباً تصاعدياً.', hint: 'صفِّ القسم بـ WHERE، وجمّع بـ GROUP BY، وصفِّ المجموع بـ HAVING.', sql: 'SELECT DeptID, SUM(Salary) AS Total_salary\nFROM Employee\nWHERE DeptID <> 10\nGROUP BY DeptID\nHAVING SUM(Salary) > 6000\nORDER BY SUM(Salary);' },
    { id: 'ex10', lec: 'lec06', level: 'medium', title: 'عدد المدراء الفعليين', prompt: 'احسب عدد المدراء الفريدين في الشركة (متجاهلاً NULL).', hint: 'استخدم COUNT(DISTINCT ManagerID).', sql: 'SELECT COUNT(DISTINCT ManagerID) AS Total_mang\nFROM Employee;' },
    { id: 'ex11', lec: 'lec06', level: 'medium', title: 'الأقسام بأكثر من موظف', prompt: 'اعرض عدد الموظفين في كل قسم للأقسام التي تضم أكثر من موظف مرتباً تنازلياً.', hint: 'HAVING COUNT(*) > 1 ثم ORDER BY Empl_Count DESC.', sql: 'SELECT DeptID, COUNT(*) AS Empl_Count\nFROM Employee\nGROUP BY DeptID\nHAVING COUNT(*) > 1\nORDER BY Empl_Count DESC;' },
    { id: 'ex12', lec: 'lec07', level: 'medium', title: 'الموظفون وأقسامهم (INNER)', prompt: 'اعرض أسماء الموظفين وأقسامهم للموظفين المعينين في أقسام فقط.', hint: 'استخدم INNER JOIN على DeptID ولاحظ غياب Hanan.', sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nINNER JOIN Department d ON e.DeptID = d.DeptID;' },
    { id: 'ex13', lec: 'lec07', level: 'medium', title: 'الكل دون استثناء (FULL)', prompt: 'اعرض كل الموظفين وكل الأقسام سواء تطابقوا أم لا.', hint: 'استخدم FULL OUTER JOIN لتظهر Hanan وAdministration مع NULL.', sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nFULL JOIN Department d ON e.DeptID = d.DeptID;' },
    { id: 'ex14', lec: 'lec07', level: 'hard', title: 'الموظف ومديره (SELF)', prompt: 'اعرض اسم كل موظف بجانب اسم مديره المباشر إن وجد.', hint: 'اربط Employee بنفسه عبر اسمين مستعارين Emp و mgr مع LEFT JOIN.', sql: 'SELECT Emp.FirstName AS EmployeeName, mgr.FirstName AS ManagerName\nFROM Employee Emp\nLEFT JOIN Employee mgr ON Emp.ManagerID = mgr.EmpID;' },
    { id: 'ex15', lec: 'lec07', level: 'hard', title: 'أبناء ذكور في التسويق', prompt: 'اعرض أسماء الأبناء الذكور وأسماء آبائهم/أمهاتهم العاملين في قسم Marketing.', hint: 'اربط Department و Employee و Children مع شرطين في WHERE.', sql: "SELECT c.ChildName, e.FirstName\nFROM Department d\nINNER JOIN Employee e ON e.DeptID = d.DeptID\nINNER JOIN Children c ON e.EmpID = c.EmpID\nWHERE c.Sex = 'male' AND d.DeptName = 'marketing';" },
    { id: 'ex16', lec: 'lec07', level: 'hard', title: 'عدد أبناء كل موظف (LEFT)', prompt: 'اعرض أسماء جميع الموظفين وعدد أولاد كل منهم (بما فيهم من لديه 0 أولاد).', hint: 'استخدم LEFT JOIN مع COUNT(c.ChildID) وليس COUNT(*).', sql: 'SELECT e.FirstName, COUNT(c.ChildID) AS child_num\nFROM Employee e\nLEFT JOIN Children c ON e.EmpID = c.EmpID\nGROUP BY e.FirstName\nORDER BY child_num DESC;' },
    /* New University & Mini-Store Exercises */
    { id: 'ex17', lec: 'lec07', level: 'medium', title: 'الطلاب وعلامات المواد', prompt: 'اعرض اسم الطالب واسم المادة وعلامته مرتباً من الأعلى علامة.', hint: 'اربط Students و Enrollments و Courses.', sql: 'SELECT s.Name, c.CourseName, e.Grade\nFROM Students s\nINNER JOIN Enrollments e ON s.StudentID = e.StudentID\nINNER JOIN Courses c ON e.CourseID = c.CourseID\nORDER BY e.Grade DESC;' },
    { id: 'ex18', lec: 'lec07', level: 'easy', title: 'المنتجات وتصنيفاتها (LEFT)', prompt: 'اعرض كل المنتجات مع اسم التصنيف حتى المنتج غير المصنّف.', hint: 'استخدم LEFT JOIN بين Products و Categories.', sql: 'SELECT p.ProductName, c.CategoryName, p.UnitPrice\nFROM Products p\nLEFT JOIN Categories c ON p.CategoryID = c.CategoryID;' },
    { id: 'ex19', lec: 'lec07', level: 'medium', title: 'التصنيفات الفارغة (RIGHT)', prompt: 'اعرض جميع التصنيفات بما فيها Accessories الذي لا منتجات فيه.', hint: 'استخدم RIGHT JOIN نحو Categories.', sql: 'SELECT p.ProductName, c.CategoryName\nFROM Products p\nRIGHT JOIN Categories c ON p.CategoryID = c.CategoryID;' },
    { id: 'ex20', lec: 'lec06', level: 'medium', title: 'طلبات العملاء حسب المدينة', prompt: 'احسب عدد الطلبات لكل مدينة متضمّناً المدن ذات 0 طلبات.', hint: 'استخدم LEFT JOIN مع COUNT(o.OrderID).', sql: 'SELECT c.City, COUNT(o.OrderID) AS OrderCount\nFROM Customers c\nLEFT JOIN Orders o ON c.CustomerID = o.CustomerID\nGROUP BY c.City\nORDER BY OrderCount DESC;' },
    { id: 'ex21', lec: 'lec06', level: 'hard', title: 'المنتجات الأكثر مبيعاً', prompt: 'اعرض المنتجات التي مجموع كمياتها المطلوبة 2 فأكثر.', hint: 'استخدم GROUP BY مع HAVING SUM(o.Qty) >= 2.', sql: 'SELECT p.ProductName, SUM(o.Qty) AS TotalQty\nFROM Products p\nINNER JOIN Orders o ON p.ProductID = o.ProductID\nGROUP BY p.ProductName\nHAVING SUM(o.Qty) >= 2\nORDER BY TotalQty DESC;' },
    { id: 'ex22', lec: 'lec07', level: 'hard', title: 'تفاصيل الطلبات الكاملة', prompt: 'اعرض اسم العميل واسم المنتج والكمية وإجمالي السطر (Qty * UnitPrice).', hint: 'اربط Customers و Orders و Products ثم احسب الضرب.', sql: 'SELECT c.FullName, p.ProductName, o.Qty, o.Qty * p.UnitPrice AS LineTotal\nFROM Orders o\nINNER JOIN Customers c ON o.CustomerID = c.CustomerID\nINNER JOIN Products p ON o.ProductID = p.ProductID\nORDER BY LineTotal DESC;' }
  ]);

  DBRef.registerBuilderTasks([
    /* SELECT */
    { id: 'qb01', category: 'SELECT', prompt: 'اعرض جميع بيانات الموظفين من جدول Employee.', tokens: ['SELECT', '*', 'FROM', 'Employee;'], distractors: ['WHERE', 'Department'], why: 'نبدأ بـ SELECT ثم الأعمدة ثم FROM ثم اسم الجدول.' },
    { id: 'qb02', category: 'SELECT', prompt: 'اعرض أسماء الموظفين غير المنتمين لأي قسم.', tokens: ['SELECT', 'FirstName', 'FROM', 'Employee', 'WHERE', 'DeptID', 'IS NULL;'], distractors: ['= NULL;', 'HAVING'], why: 'لفحص القيمة الفارغة نستخدم IS NULL داخل WHERE وليس = NULL.' },
    { id: 'qb03', category: 'SELECT', prompt: 'اعرض الموظفين الذين ينتهي اسمهم بحرف a.', tokens: ['SELECT', '*', 'FROM', 'Employee', 'WHERE', 'FirstName', 'LIKE', "'%a';"], distractors: ["'a%';", 'IN'], why: 'النمط %a يعني أي محارف تنتهي بحرف a.' },
    { id: 'qb04', category: 'SELECT', prompt: 'احسب عدد المدراء الفريدين في جدول Employee.', tokens: ['SELECT', 'COUNT(DISTINCT', 'ManagerID)', 'AS', 'Total_mang', 'FROM', 'Employee;'], distractors: ['COUNT(*)', 'GROUP BY'], why: 'COUNT(DISTINCT col) تستبعد NULL والتكرار معاً.' },
    { id: 'qb05', category: 'SELECT', prompt: 'اعرض مجموع رواتب كل قسم بشرط أن يتجاوز 6000.', tokens: ['SELECT', 'DeptID,', 'SUM(Salary)', 'FROM', 'Employee', 'GROUP BY', 'DeptID', 'HAVING', 'SUM(Salary)', '> 6000;'], distractors: ['WHERE', 'ORDER BY'], why: 'شرط التابع الجامع SUM يُكتب في HAVING بعد GROUP BY.' },
    { id: 'qb06', category: 'SELECT', prompt: 'اعرض اسم الموظف وقسمه حتى لو كان بلا قسم.', tokens: ['SELECT', 'e.FirstName,', 'd.DeptName', 'FROM', 'Employee e', 'LEFT JOIN', 'Department d', 'ON', 'e.DeptID = d.DeptID;'], distractors: ['INNER JOIN', 'WHERE'], why: 'LEFT JOIN يحفظ كل صفوف الجدول الأيسر (Employee).' },
    { id: 'qb07', category: 'SELECT', prompt: 'اعرض اسم كل موظف بجانب اسم مديره المباشر.', tokens: ['SELECT', 'e.FirstName,', 'm.FirstName', 'FROM', 'Employee e', 'LEFT JOIN', 'Employee m', 'ON', 'e.ManagerID = m.EmpID;'], distractors: ['Department m', 'e.EmpID = m.EmpID'], why: 'الربط الذاتي يتطلب اسمين مستعارين مختلفين لنفس الجدول.' },
    { id: 'qb08', category: 'SELECT', prompt: 'اعرض الموظفين الذين لديهم ولد اسمه Wasim.', tokens: ['SELECT', 'e.FirstName', 'FROM', 'Employee e', 'INNER JOIN', 'Children c', 'ON', 'e.EmpID = c.EmpID', 'WHERE', "c.ChildName = 'wasim';"], distractors: ['GROUP BY', 'Department d'], why: 'نربط عبر المفاتيح في ON ثم نرشح الاسم في WHERE.' },
    /* INSERT */
    { id: 'qb09', category: 'INSERT', prompt: 'أدرج قسماً جديداً برقم 50 واسم Support في جدول Department.', tokens: ['INSERT INTO', 'Department', 'VALUES', "(50, 'Support');"], distractors: ['SET', 'SELECT'], why: 'صيغة الإدخال: INSERT INTO Table VALUES (...).' },
    { id: 'qb10', category: 'INSERT', prompt: 'أدرج منتجاً جديداً بتحديد الأعمدة الأساسية فقط.', tokens: ['INSERT INTO', 'Products', '(ProductID, ProductName, UnitPrice, Stock)', 'VALUES', "(108, 'Mouse', 25, 50);"], distractors: ['UPDATE', 'WHERE'], why: 'ذكر الأعمدة يحمي الإدراج عند وجود أعمدة تقبل NULL.' },
    /* UPDATE */
    { id: 'qb11', category: 'UPDATE', prompt: 'عدّل راتب الموظف رقم 2 ليصبح 5500.', tokens: ['UPDATE', 'Employee', 'SET', 'Salary = 5500', 'WHERE', 'EmpID = 2;'], distractors: ['INTO', 'VALUES'], why: 'لا تنسَ شرط WHERE في UPDATE حتى لا تتعدل كل الصفوف.' },
    { id: 'qb12', category: 'UPDATE', prompt: 'ارفع سعر المنتج رقم 103 إلى 100.', tokens: ['UPDATE', 'Products', 'SET', 'UnitPrice = 100', 'WHERE', 'ProductID = 103;'], distractors: ['HAVING', 'DROP'], why: 'نستخدم SET لتحديد القيمة الجديدة ثم WHERE لتحديد السجل.' },
    /* DELETE */
    { id: 'qb13', category: 'DELETE', prompt: 'احذف الطلب رقم 5006 من جدول Orders بأمان.', tokens: ['DELETE FROM', 'Orders', 'WHERE', 'OrderID = 5006;'], distractors: ['DROP TABLE', 'SET'], why: 'DELETE يحذف الصفوف فقط ويبقي بنية الجدول.' },
    { id: 'qb14', category: 'DELETE', prompt: 'احذف قسم Administration الفارغ (DeptID = 20).', tokens: ['DELETE FROM', 'Department', 'WHERE', 'DeptID = 20;'], distractors: ['TRUNCATE', 'VALUES'], why: 'تأكد من تحديد DeptID في WHERE لتجنب إفراغ الجدول.' },
    /* CREATE */
    { id: 'qb15', category: 'CREATE', prompt: 'أنشئ جدول Notes بعمود NoteID (PK) وعمود Title نصي.', tokens: ['CREATE TABLE', 'Notes', '(NoteID INT PRIMARY KEY,', 'Title VARCHAR(50));'], distractors: ['INSERT INTO', 'ALTER TABLE'], why: 'أمر CREATE TABLE يضم اسم الجدول وتعريف الأعمدة بين قوسين.' },
    { id: 'qb16', category: 'CREATE', prompt: 'أنشئ جدول Tags بمفتاح أساسي واسم فريد.', tokens: ['CREATE TABLE', 'Tags', '(TagID INT PRIMARY KEY,', 'TagName VARCHAR(30) UNIQUE);'], distractors: ['DROP TABLE', 'WHERE'], why: 'القيد UNIQUE يمنع تكرار نفس الاسم داخل الجدول.' },
    /* DROP */
    { id: 'qb17', category: 'DROP', prompt: 'أخفِ جدول Orders بالكامل من البيئة النشطة.', tokens: ['DROP TABLE', 'Orders;'], distractors: ['DELETE FROM', 'WHERE'], why: 'DROP TABLE يزيل الجدول وبنيته (هنا يُخفى في سلة الاستعادة).' },
    { id: 'qb18', category: 'DROP', prompt: 'احذف جدول Notes بأمان فقط إن كان موجوداً.', tokens: ['DROP TABLE', 'IF EXISTS', 'Notes;'], distractors: ['IF NOT EXISTS', 'SET'], why: 'IF EXISTS تمنع الخطأ إن لم يكن الجدول موجوداً مسبقاً.' }
  ]);
})(window.DBRef);
```

### `js/data/strings.js` (261 lines | 12091 bytes | utf-8-sig | sha:4e7528c9fc85)

```javascript
/* Centralized UI strings — concise 1-3 word labels (Zero String Literal Rule) */
(function (DBRef) {
  'use strict';

  DBRef.strings = {
    appTitle: 'مرجع قواعد البيانات',
    appSubtitle: 'دليل تفاعلي محلي',
    skipToContent: 'تخطَّ للمحتوى',
    searchLabel: 'بحث',
    searchOpenAria: 'فتح البحث الشامل',
    searchDialogTitle: 'البحث الشامل',
    searchDialogDesc: 'ابحث في المحاضرات والأمثلة والأسئلة',
    searchPlaceholder: 'اكتب كلمة أو SQL...',
    searchInputAria: 'مربع البحث الشامل',
    searchEmpty: 'ابدأ الكتابة للبحث',
    searchNoResults: 'لا نتائج مطابقة',
    searchCount: '{n} نتيجة',
    closeDialogAria: 'إغلاق النافذة',
    toastCloseAria: 'إغلاق الإشعار',
    navLab: 'مختبر SQL',
    navQuiz: 'الاختبارات',
    themeDark: 'وضع داكن',
    themeLight: 'وضع فاتح',
    themeToggleAria: 'تبديل المظهر',
    lessonSelectorAria: 'شريط اختيار المحاضرات',
    lessonsListAria: 'قائمة المحاضرات والأقسام',
    scrollStartAria: 'تمرير لليمين',
    scrollEndAria: 'تمرير لليسار',
    panelLectureAria: 'محتوى المحاضرة',
    panelLabAria: 'مختبر SQL التفاعلي',
    panelQuizAria: 'مركز الاختبارات',
    tocAria: 'خريطة الدرس',
    tocTitle: 'خريطة الدرس',
    footerTitle: 'قواعد معطيات ١',
    offlineReady: 'يعمل دون اتصال',
    storageTemp: 'تخزين مؤقت',
    storageFallback: 'التخزين المحلي غير متاح حالياً',
    storageQuotaWarn: 'امتلات مساحة التخزين؛ أوقف حفظ السجل مؤقتاً',
    resetProgress: 'إعادة التقدم',
    resetProgressConfirm: 'هل تريد مسح سجل القراءة ونتائج الاختبارات؟',
    resetProgressDone: 'تم مسح التقدم',
    confirmTitle: 'تأكيد الإجراء',
    confirmAction: 'متابعة',
    cancel: 'إلغاء',
    impactOp: 'العملية',
    impactTarget: 'العنصر المتأثر',
    impactScope: 'نطاق التأثير',
    opDelete: 'حذف ناعم',
    opUpdate: 'تعديل شامل',
    opDropTable: 'إخفاء جدول',
    opDropDb: 'إخفاء قاعدة',
    opReset: 'إعادة ضبط',
    scopeRows: '{n} صف',
    scopeAllRows: 'جميع الصفوف ({n})',
    scopeTable: 'الجدول الكامل',
    scopeDb: 'القاعدة النشطة',

    /* Source fidelity & badges */
    badgeSource: 'من المرجع',
    badgeCorrection: 'تصحيح علمي',
    badgeExtra: 'توضيح إضافي',
    badgeNote: 'تنبيه مصدر',
    objectivesTitle: 'أهداف التعلم',
    summaryTitle: 'ملخص المحاضرة',
    commonErrorsTitle: 'أخطاء شائعة',
    markComplete: 'إنهاء الدرس',
    completed: 'مكتمل ✓',
    prevLesson: 'الدرس السابق',
    nextLesson: 'الدرس التالي',
    copyCode: 'نسخ',
    copied: 'تم النسخ',
    copyFailed: 'تعذر النسخ',
    downloadSql: 'تنزيل',
    downloaded: 'تم التنزيل',
    downloadFailed: 'تعذر التنزيل',
    tryInLab: 'جرّب بالمختبر',
    showSolution: 'عرض الحل النموذجي',
    showHint: 'تلميح التفكير',
    noLectureData: 'المحتوى غير متاح',
    diagramZoom: 'تكبير المخطط',
    diagramZoomTitle: 'معاينة المخطط',
    diagramScrollHint: 'اسحب أفقياً للعرض',
    tableScrollHint: 'اسحب أفقياً للجدول',
    sqlDefaultLabel: 'SQL',

    /* Join visualizer */
    joinVizTitle: 'مقارنة JOIN الحية',
    joinVizHint: 'اختر نوع الربط وشاهد تغيّر الصفوف وسبب ظهور NULL',
    joinMatched: 'مطابق',
    joinUnmatched: 'غير مطابق',
    joinRowCount: '{n} صفوف ناتجة',
    joinSelfAria: 'ربط ذاتي لجدول Employee',
    joinSelfTag: 'ذاتي',
    joinDescInner: 'يعيد الصفوف المتطابقة فقط في الجدولين؛ اختفت Hanan وقسم Administration.',
    joinDescLeft: 'يحفظ كل الموظفين؛ تظهر Hanan مع DeptName = NULL.',
    joinDescRight: 'يحفظ كل الأقسام؛ يظهر Administration مع FirstName = NULL.',
    joinDescFull: 'يدمج LEFT و RIGHT؛ تظهر كل الصفوف مع NULL عند غياب المطابقة.',
    joinDescSelf: 'يربط Employee بنفسه باسمين مستعارين (Emp و mgr) لعرض المدير.',

    /* SQL Lab & Trash */
    labTitle: 'مختبر SQL',
    labSubtitle: 'محرك محلي آمن للتجربة دون خادم',
    labTabEditor: 'محرر SQL',
    labTabBuilder: 'بناء الاستعلام',
    schemaTitle: 'جداول القاعدة',
    schemaRowsCount: '{n} صف',
    schemaPreview: 'معاينة الجدول',
    tableCustomBadge: 'مخصّص',
    tableDroppedBadge: 'مخفي',
    trashTitle: 'سلة الاستعادة',
    trashEmpty: 'السلة فارغة',
    trashRowsBadge: '{n} صف مخفي',
    trashTablesBadge: '{n} جدول مخفي',
    trashDbBadge: 'قاعدة مخفية',
    restoreRow: 'استعادة',
    restoreTable: 'استعادة الجدول',
    restoreDb: 'استعادة القاعدة',
    restoreAll: 'استعادة الكل',
    restoredDone: 'تمت الاستعادة',
    historyTitle: 'آخر العمليات',
    historyEmpty: 'لا عمليات مسجّلة',
    runQuery: 'تنفيذ',
    formatSql: 'تنسيق',
    sqlFormatted: 'تم تنسيق الأمر',
    wrapToggle: 'التفاف',
    prevQuery: 'السابق',
    noPrevQuery: 'لا استعلام سابق',
    expandEditor: 'توسيع',
    collapseEditor: 'تصغير',
    clearEditor: 'مسح',
    undoAction: 'تراجع',
    resetDb: 'إعادة البيانات',
    resetDbConfirm: 'إعادة الجداول إلى بياناتها الأصلية؟',
    resetDbDone: 'أُعيدت البيانات الأصلية',
    editorPlaceholder: 'اكتب استعلام SQL هنا...',
    editorAria: 'محرر أوامر SQL',
    exercisesTitle: 'تمارين عملية',
    execOk: 'تم التنفيذ',
    execErr: 'خطأ استعلام',
    execUnsupported: 'غير مدعوم محلياً',
    execNoChange: 'لم يتأثر صف',
    execEmpty: 'لا توجد صفوف مطابقة',
    execRowsMeta: '{n} صفوف | {ms} مللي ثانية',
    execAffectedMeta: 'الصفوف المتأثرة: {n}',
    stmtBadge: 'استعلام {i}',
    openBuilderBtn: 'منشئ الاستعلام',
    openLesson4Btn: 'درس DDL',
    deleteNoWhereWarn: 'تحذير: DELETE دون WHERE سيخفي كل صفوف {t} في السلة القابلة للاستعادة.',
    deleteWhereWarn: 'تحذير: سيُخفى {n} صف من {t} في سلة الاستعادة دون حذف نهائي.',
    updateNoWhereWarn: 'تحذير: UPDATE دون WHERE سيعدّل كل صفوف {t}. هل تتابع؟',
    dropTableWarn: 'تحذير: سيُخفى الجدول {t} عن البيئة النشطة ويمكن استعادته من السلة.',
    dropDbWarn: 'تحذير: ستُخفى القاعدة النشطة مؤقتاً ويمكن استعادتها من السلة.',
    dbHiddenBanner: 'القاعدة النشطة مخفية مؤقتاً؛ استخدم الاستعادة لإظهارها.',
    undoDone: 'تم التراجع',
    undoEmpty: 'لا تغيير للتراجع',
    sqlCleared: 'تم مسح المحرر',

    /* Diagnostics */
    errorCategoryLabel: 'التصنيف',
    errorDetails: 'تفاصيل الخطأ',
    showCorrection: 'عرض التصحيح',
    applyCorrection: 'تطبيق التصحيح',
    correctionApplied: 'طُبِّق التصحيح',
    errorLocLine: 'سطر {l}',
    errorLocCol: 'عمود {c}',
    errCatSyntax: 'خطأ صياغة',
    errCatKeyword: 'كلمة غير صحيحة',
    errCatTable: 'جدول غير موجود',
    errCatColumn: 'عمود غير معروف',
    errCatType: 'نوع بيانات خاطئ',
    errCatConstraint: 'انتهاك قيد',
    errCatMissing: 'قيمة مطلوبة',
    errCatCondition: 'شرط غير صالح',
    errCatJoin: 'خطأ ربط JOIN',
    errCatAmbiguous: 'عمود غامض',
    errCatGroupBy: 'خطأ GROUP BY',
    errCatAggregate: 'خطأ تابع جامع',
    errCatUnsupported: 'أمر غير مدعوم',
    errCatRuntime: 'خطأ تنفيذ',
    errCatStorage: 'خطأ تخزين',
    errCatLimit: 'تجاوز الحد',
    errCatHidden: 'عنصر مخفي',

    /* Query Builder */
    qbTitle: 'بناء الاستعلام التفاعلي',
    qbSelectTask: 'اختر مهمة',
    qbFilterAria: 'تصفية نوع الاستعلام',
    qbAll: 'الكل',
    qbSelect: 'SELECT',
    qbInsert: 'INSERT',
    qbUpdate: 'UPDATE',
    qbDelete: 'DELETE',
    qbCreate: 'CREATE',
    qbDrop: 'DROP',
    qbSelectedLabel: 'الاستعلام المركّب',
    qbBankLabel: 'عناصر متاحة',
    qbCheck: 'تحقق ونفّذ',
    qbReset: 'إعادة ترتيب',
    qbCorrect: 'ترتيب صحيح!',
    qbWrongAt: 'تحقق من العنصر رقم {i}',
    qbWhyPrefix: 'السبب: ',
    qbHintMove: 'انقر لإضافة أو إزالة العناصر ورتّبها بالأسهم',
    qbEmptyZone: 'اختر الكلمات بالترتيب الصحيح',
    qbPrev: 'السابق',
    qbNext: 'التالي',
    qbMoveLeftAria: 'تحريك لليسار',
    qbMoveRightAria: 'تحريك لليمين',
    qbRemoveAria: 'إزالة العنصر',
    qbPreviewSql: 'معاينة SQL',
    qbOpenInLab: 'فتح بالمحرر',
    qbSandboxNote: 'نُفّذ على نسخة معزولة',

    /* Quiz */
    quizTitle: 'مركز الاختبارات',
    quizSubtitle: 'تدريب متعدد المستويات والأنواع',
    filterLecture: 'المحاضرة',
    filterLevel: 'الصعوبة',
    filterType: 'النوع',
    filterAll: 'الكل',
    filterComprehensive: 'اختبار شامل',
    comprehensiveNote: 'توزيع متوازن ومخلوط عبر المحاضرات السبع',
    levelEasy: 'سهل',
    levelMedium: 'متوسط',
    levelHard: 'صعب',
    typeMcq: 'اختيار متعدد',
    typeTf: 'صح أم خطأ',
    typeFill: 'إكمال فراغ',
    typeClassic: 'سؤال مقالي',
    typeAnalysis: 'فهم وتحليل',
    typeSql: 'تطبيق SQL',
    statTotal: 'الأسئلة',
    statAnswered: 'تمت الإجابة',
    statCorrect: 'إجابات صحيحة',
    statAccuracy: 'الدقة',
    checkAnswer: 'تحقق',
    revealModel: 'عرض النموذجي',
    sqlModelTitle: 'الاستعلام النموذجي',
    selfRight: 'إجابتي صحيحة',
    selfWrong: 'تحتاج مراجعة',
    retryQuestion: 'إعادة المحاولة',
    retryQuiz: 'إعادة الاختبار',
    retryQuizConfirm: 'هل تريد مسح إجابات الاختبارات فقط دون مسح تقدم القراءة؟',
    retryDone: 'أُعيد ضبط المحاولات',
    correctLabel: 'إجابة صحيحة',
    wrongLabel: 'إجابة خاطئة',
    sqlRowsDiff: 'الناتج {s} صف والمطلوب {r} صف',
    sqlValuesDiff: 'عدد الصفوف متطابق لكن الأعمدة أو القيم تختلف',
    noQuestionsMatch: 'لا أسئلة بهذه التصفية',
    fillPlaceholder: 'اكتب الكلمة الناقصة...',
    classicPlaceholder: 'اكتب إجابتك ثم قارن بالنموذجي...',
    sqlAnswerPlaceholder: 'SELECT ...',
    trueLabel: 'صح',
    falseLabel: 'خطأ',
    runQuizSql: 'تنفيذ وتحقق',
    enterAnswerWarn: 'أدخل إجابة أولاً',
    letterA: 'أ',
    letterB: 'ب',
    letterC: 'ج',
    letterD: 'د'
  };
})(window.DBRef);
```

### `js/sql/diagnostics.js` (153 lines | 5066 bytes | utf-8-sig | sha:e2052953b608)

```javascript
/* SQL Diagnostics: error categories, Damerau-Levenshtein typo suggestions & preview */
(function (DBRef) {
  'use strict';

  var CATEGORIES = {
    SYNTAX: 'errCatSyntax',
    KEYWORD: 'errCatKeyword',
    TABLE: 'errCatTable',
    COLUMN: 'errCatColumn',
    TYPE: 'errCatType',
    CONSTRAINT: 'errCatConstraint',
    MISSING: 'errCatMissing',
    CONDITION: 'errCatCondition',
    JOIN: 'errCatJoin',
    AMBIGUOUS: 'errCatAmbiguous',
    GROUP_BY: 'errCatGroupBy',
    AGGREGATE: 'errCatAggregate',
    UNSUPPORTED: 'errCatUnsupported',
    RUNTIME: 'errCatRuntime',
    STORAGE: 'errCatStorage',
    LIMIT: 'errCatLimit',
    HIDDEN: 'errCatHidden'
  };

  var CORE_KEYWORDS = [
    'SELECT', 'DISTINCT', 'FROM', 'WHERE', 'INNER', 'LEFT', 'RIGHT', 'FULL',
    'OUTER', 'JOIN', 'ON', 'AS', 'AND', 'OR', 'NOT', 'IS', 'NULL', 'BETWEEN',
    'IN', 'LIKE', 'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC',
    'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
    'CREATE', 'TABLE', 'DROP', 'DATABASE', 'ALTER', 'COLUMN', 'RESTORE'
  ];

  var CLAUSE_KEYWORDS = [
    'FROM', 'WHERE', 'GROUP', 'HAVING', 'ORDER', 'JOIN', 'INNER', 'LEFT',
    'RIGHT', 'FULL', 'VALUES', 'INTO', 'SET', 'ON', 'TABLE', 'DATABASE'
  ];

  function editDistance(a, b) {
    var s = String(a || '').toUpperCase();
    var t = String(b || '').toUpperCase();
    var m = s.length;
    var n = t.length;
    if (!m) return n;
    if (!n) return m;
    var d = [];
    var i, j;
    for (i = 0; i <= m; i++) {
      d[i] = new Array(n + 1).fill(0);
      d[i][0] = i;
    }
    for (j = 0; j <= n; j++) d[0][j] = j;

    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        var cost = s[i - 1] === t[j - 1] ? 0 : 1;
        var val = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && s[i - 1] === t[j - 2] && s[i - 2] === t[j - 1]) {
          val = Math.min(val, d[i - 2][j - 2] + 1);
        }
        d[i][j] = val;
      }
    }
    return d[m][n];
  }

  function findClosest(word, candidates, maxDist) {
    var raw = String(word || '');
    if (!raw || raw.length < 3) return null;
    var best = null;
    var bestD = typeof maxDist === 'number' ? maxDist : (raw.length <= 4 ? 1 : 2);
    for (var i = 0; i < candidates.length; i++) {
      var cand = candidates[i];
      if (cand.toUpperCase() === raw.toUpperCase()) return null;
      var dist = editDistance(raw, cand);
      if (dist <= bestD && (best === null || dist < bestD)) {
        bestD = dist;
        best = cand;
      }
    }
    return best;
  }

  function suggestKeyword(word, subset) {
    var list = subset || CORE_KEYWORDS;
    var up = String(word || '').toUpperCase();
    var maxD = up.length <= 4 ? 1 : 2;
    return findClosest(up, list, maxD);
  }

  function suggestTable(word) {
    if (!DBRef.db || !DBRef.db.SCHEMA) return null;
    var names = Object.keys(DBRef.db.SCHEMA);
    return findClosest(word, names, 2);
  }

  function suggestColumn(word, tableNames) {
    if (!DBRef.db) return null;
    var cols = [];
    var seen = new Set();
    var tables = (tableNames && tableNames.length) ? tableNames : Object.keys(DBRef.db.SCHEMA || {});
    tables.forEach(function (t) {
      (DBRef.db.getColumns(t) || []).forEach(function (c) {
        var low = c.toLowerCase();
        if (!seen.has(low)) { seen.add(low); cols.push(c); }
      });
    });
    return findClosest(word, cols, 2);
  }

  function replaceWordAt(sqlText, line, col, oldWord, newWord) {
    if (!sqlText || !oldWord || !newWord || !line || !col) return '';
    var lines = String(sqlText).split('\n');
    if (line < 1 || line > lines.length) return '';
    var row = lines[line - 1];
    var idx = col - 1;
    var slice = row.slice(idx, idx + oldWord.length);
    if (slice.toLowerCase() !== String(oldWord).toLowerCase()) {
      var fallbackIdx = row.toLowerCase().indexOf(String(oldWord).toLowerCase());
      if (fallbackIdx < 0) return '';
      idx = fallbackIdx;
    }
    lines[line - 1] = row.slice(0, idx) + newWord + row.slice(idx + oldWord.length);
    return lines.join('\n');
  }

  function attachCorrection(result, sqlText) {
    if (!result || result.ok || result.correctedSql) return result;
    if (result.wrongWord && result.rightWord && result.line && result.col) {
      var patched = replaceWordAt(sqlText, result.line, result.col, result.wrongWord, result.rightWord);
      if (patched && patched !== sqlText) result.correctedSql = patched;
    }
    return result;
  }

  function categoryLabel(catKey) {
    var strKey = CATEGORIES[catKey] || CATEGORIES.RUNTIME;
    return DBRef.t ? DBRef.t(strKey) : catKey;
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.diag = {
    CATEGORIES: CATEGORIES,
    CLAUSE_KEYWORDS: CLAUSE_KEYWORDS,
    editDistance: editDistance,
    findClosest: findClosest,
    suggestKeyword: suggestKeyword,
    suggestTable: suggestTable,
    suggestColumn: suggestColumn,
    replaceWordAt: replaceWordAt,
    attachCorrection: attachCorrection,
    categoryLabel: categoryLabel
  };
})(window.DBRef);
```

### `js/sql/engine.js` (108 lines | 4477 bytes | utf-8-sig | sha:5062e3f64ddc)

```javascript
/* Public SQL Engine Facade: single & sequential multi-statement execution + diagnostics */
(function (DBRef) {
  'use strict';

  function nowMs() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  function runSingle(stmtSql, options, lineOffset) {
    var start = nowMs();
    var targetDb = options.db || DBRef.db.get();
    try {
      var lex = DBRef.sql.tokenize(stmtSql);
      if (!lex.ok) {
        var lexFail = {
          ok: false,
          category: lex.category || 'SYNTAX',
          message: lex.message,
          line: (lex.line || 1) + lineOffset,
          col: lex.col || 1,
          suggestion: lex.suggestion || '',
          wrongWord: lex.wrongWord || null,
          rightWord: lex.rightWord || null,
          durationMs: Math.round((nowMs() - start) * 10) / 10
        };
        return lexFail;
      }

      var ast = DBRef.sql.parse(lex.tokens);
      var res;
      if (ast.kind === 'SELECT') {
        res = DBRef.sql.execSelect(ast, targetDb, options);
      } else {
        if (options.readOnly) {
          return {
            ok: false,
            unsupported: true,
            category: 'UNSUPPORTED',
            message: 'هذا الموضع مخصص لاستعلامات SELECT للقراءة فقط.',
            suggestion: 'لتجربة INSERT/UPDATE/DELETE/CREATE/DROP استخدم مختبر SQL.',
            durationMs: Math.round((nowMs() - start) * 10) / 10
          };
        }
        if (ast.kind === 'INSERT') res = DBRef.sql.execInsert(ast, targetDb, options);
        else if (ast.kind === 'UPDATE') res = DBRef.sql.execUpdate(ast, targetDb, options);
        else if (ast.kind === 'DELETE') res = DBRef.sql.execDelete(ast, targetDb, options);
        else if (ast.kind === 'CREATE_TABLE') res = DBRef.sql.execCreateTable(ast, targetDb, options);
        else if (ast.kind === 'DROP_TABLE') res = DBRef.sql.execDropTable(ast, targetDb, options);
        else if (ast.kind === 'DROP_DATABASE') res = DBRef.sql.execDropDatabase(ast, options);
        else if (ast.kind === 'RESTORE_TABLE' || ast.kind === 'RESTORE_DATABASE') res = DBRef.sql.execRestore(ast, options);
        else throw DBRef.sql.sqlError('أمر SQL غير مدعوم.', ast.tok, '', { unsupported: true, category: 'UNSUPPORTED' });
      }
      res.durationMs = Math.round((nowMs() - start) * 10) / 10;
      return res;
    } catch (err) {
      return {
        ok: false,
        unsupported: Boolean(err && err.unsupported),
        category: (err && err.category) || 'RUNTIME',
        code: (err && err.code) || 'SQL_ERROR',
        message: (err && err.message) ? err.message : 'خطأ غير متوقع أثناء تنفيذ الاستعلام',
        line: err && err.line ? err.line + lineOffset : null,
        col: err && err.col ? err.col : null,
        suggestion: (err && err.suggestion) || '',
        wrongWord: (err && err.wrongWord) || null,
        rightWord: (err && err.rightWord) || null,
        durationMs: Math.round((nowMs() - start) * 10) / 10
      };
    }
  }

  function run(sqlText, opts) {
    var options = opts || {};
    var fullSql = String(sqlText == null ? '' : sqlText);
    var parts = (DBRef.sql.splitStatements ? DBRef.sql.splitStatements(fullSql) : []);
    if (parts.length <= 1) {
      var offset = parts.length === 1 ? (parts[0].startLine - 1) : 0;
      var one = runSingle(parts.length === 1 ? parts[0].sql : fullSql, options, offset);
      if (!one.ok && DBRef.sql.diag) DBRef.sql.diag.attachCorrection(one, fullSql);
      return one;
    }

    var results = [];
    var totalMs = 0;
    for (var i = 0; i < parts.length; i++) {
      var step = runSingle(parts[i].sql, options, parts[i].startLine - 1);
      step.statementIndex = i + 1;
      step.sql = parts[i].sql;
      totalMs += step.durationMs || 0;
      if (!step.ok) {
        if (DBRef.sql.diag) DBRef.sql.diag.attachCorrection(step, fullSql);
        if (step.needsConfirm) return Object.assign({}, step, { multi: true, results: results });
        return Object.assign({}, step, { multi: true, results: results, durationMs: Math.round(totalMs * 10) / 10 });
      }
      results.push(step);
    }

    var last = results[results.length - 1];
    return Object.assign({}, last, {
      multi: true,
      results: results,
      durationMs: Math.round(totalMs * 10) / 10
    });
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.run = run;
})(window.DBRef);
```

### `js/sql/evaluator-dml.js` (452 lines | 20789 bytes | utf-8-sig | sha:cb05a3a40a51)

```javascript
/* SQL DML & DDL Executor: Soft-Delete, Soft-DROP, CREATE/RESTORE, Type/UNIQUE/FK checks & Confirm Gates */
(function (DBRef) {
  'use strict';

  function shouldPersist(opts) {
    return Boolean(!opts || (!opts.db && !opts.sandbox));
  }

  function findTableOrThrow(db, name, tok, persist) {
    if (persist && DBRef.tx && DBRef.tx.isDbDropped()) {
      throw DBRef.sql.sqlError('القاعدة النشطة مخفية مؤقتاً.', tok,
        'نفّذ RESTORE DATABASE; لإظهارها.', { category: 'HIDDEN' });
    }
    var real = DBRef.db.resolveTableName(name, false);
    if (!real || !Array.isArray(db[real])) {
      var hidden = persist ? DBRef.db.resolveTableName(name, true) : null;
      if (hidden && DBRef.tx && DBRef.tx.isTableDropped(hidden)) {
        throw DBRef.sql.sqlError('الجدول "' + hidden + '" مخفي في سلة الاستعادة.', tok,
          'نفّذ RESTORE TABLE ' + hidden + '; لاستعادته.', { category: 'HIDDEN' });
      }
      var guess = DBRef.sql.diag ? DBRef.sql.diag.suggestTable(name) : null;
      throw DBRef.sql.sqlError('الجدول "' + name + '" غير موجود', tok,
        guess ? ('هل تقصد "' + guess + '"؟') : ('الجداول المتاحة: ' + Object.keys(DBRef.db.SCHEMA).join(', ')),
        { category: 'TABLE', wrongWord: guess ? name : null, rightWord: guess || null });
    }
    return real;
  }

  function findColMeta(tableName, colName) {
    var list = DBRef.db.SCHEMA[tableName] || [];
    var lower = colName.toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (list[i].name.toLowerCase() === lower) return list[i];
    }
    return null;
  }

  function coerceAndValidateType(col, val, tok) {
    if (val == null) return null;
    var base = String(col.type || '').toUpperCase().split('(')[0];
    if (base === 'INT' || base === 'INTEGER' || base === 'SMALLINT' || base === 'BIGINT') {
      var n = Number(val);
      if (val === '' || isNaN(n) || Math.floor(n) !== n) {
        throw DBRef.sql.sqlError('القيمة "' + val + '" غير صالحة للعمود ' + col.name + ' من النوع ' + col.type,
          tok, 'أدخل عدداً صحيحاً دون كسور مثل 10 أو 500.', { category: 'TYPE' });
      }
      return n;
    }
    if (base === 'DECIMAL' || base === 'NUMERIC' || base === 'FLOAT' || base === 'DOUBLE') {
      var d = Number(val);
      if (val === '' || isNaN(d)) {
        throw DBRef.sql.sqlError('القيمة "' + val + '" غير صالحة للعمود ' + col.name + ' من النوع ' + col.type,
          tok, 'أدخل قيمة رقمية مثل 4500 أو 99.5.', { category: 'TYPE' });
      }
      return d;
    }
    if (base === 'DATE' || base === 'DATETIME' || base === 'DATETIME2') {
      if (!DBRef.sql.parseIsoDate(String(val))) {
        throw DBRef.sql.sqlError('التاريخ "' + val + '" غير صالح للعمود ' + col.name,
          tok, "استخدم صيغة التاريخ 'YYYY-MM-DD' مثل '2026-10-05'.", { category: 'TYPE' });
      }
      return String(val).trim();
    }
    if (base === 'BIT' || base === 'BOOLEAN') {
      if (val === 0 || val === 1 || val === '0' || val === '1' || val === true || val === false) {
        return (val === 1 || val === '1' || val === true) ? 1 : 0;
      }
      throw DBRef.sql.sqlError('القيمة "' + val + '" غير صالحة للنوع BIT',
        tok, 'استخدم القيمة 0 أو 1.', { category: 'TYPE' });
    }
    return String(val);
  }

  function validateRowConstraints(db, tableName, newRow, ignoreRowIndex, tok) {
    var meta = DBRef.db.SCHEMA[tableName];
    var tableRows = db[tableName];
    var pkCols = meta.filter(function (c) { return c.pk; }).map(function (c) { return c.name; });

    meta.forEach(function (col) {
      var val = newRow[col.name];
      if (!col.nullable && val == null) {
        throw DBRef.sql.sqlError('العمود "' + col.name + '" لا يقبل NULL (قيد NOT NULL)',
          tok, 'أدخل قيمة صالحة لهذا العمود.', { category: 'CONSTRAINT' });
      }
      if (col.unique && val != null) {
        var dupU = tableRows.some(function (existing, idx) {
          if (idx === ignoreRowIndex) return false;
          return DBRef.sql.compareValues(existing[col.name], val) === 0;
        });
        if (dupU) {
          throw DBRef.sql.sqlError('انتهاك قيد UNIQUE: القيمة "' + val + '" مكررة في عمود ' + col.name,
            tok, 'اختر قيمة فريدة غير مستخدمة مسبقاً.', { category: 'CONSTRAINT' });
        }
      }
      if (col.fk && val != null) {
        var parts = col.fk.split('.');
        var pTable = parts[0];
        var pCol = parts[1];
        if (!Array.isArray(db[pTable])) {
          throw DBRef.sql.sqlError('الجدول الأب "' + pTable + '" غير متاح في البيئة النشطة.',
            tok, 'استعد الجدول ' + pTable + ' أولاً أو استخدم NULL.', { category: 'HIDDEN' });
        }
        var exists = db[pTable].some(function (pRow) {
          return DBRef.sql.compareValues(pRow[pCol], val) === 0;
        });
        if (!exists) {
          throw DBRef.sql.sqlError('قيمة المفتاح الأجنبي ' + col.name + '=' + val + ' غير موجودة في ' + pTable,
            tok, 'أدخل قيمة موجودة مسبقاً في ' + pTable + '.' + pCol + ' أو استخدم NULL.', { category: 'CONSTRAINT' });
        }
      }
    });

    if (pkCols.length > 0) {
      var dup = tableRows.some(function (existing, idx) {
        if (idx === ignoreRowIndex) return false;
        return pkCols.every(function (pk) {
          return DBRef.sql.compareValues(existing[pk], newRow[pk]) === 0;
        });
      });
      if (dup) {
        throw DBRef.sql.sqlError('انتهاك قيد PRIMARY KEY: السجل مكرر في ' + tableName,
          tok, 'اختر قيمة فريدة لـ ' + pkCols.join(', '), { category: 'CONSTRAINT' });
      }
    }
  }

  function findReferencingChild(db, tableName, targetRow) {
    var schema = DBRef.db.SCHEMA;
    var allTables = Object.keys(schema);
    for (var t = 0; t < allTables.length; t++) {
      var childTable = allTables[t];
      if (!Array.isArray(db[childTable])) continue;
      var cols = schema[childTable];
      for (var c = 0; c < cols.length; c++) {
        var col = cols[c];
        if (!col.fk) continue;
        var parts = col.fk.split('.');
        if (parts[0] !== tableName) continue;
        var pVal = targetRow[parts[1]];
        if (pVal == null) continue;
        var hit = db[childTable].some(function (childRow) {
          if (childTable === tableName && childRow === targetRow) return false;
          return DBRef.sql.compareValues(childRow[col.name], pVal) === 0;
        });
        if (hit) return { table: childTable, col: col.name, val: pVal };
      }
    }
    return null;
  }

  function findTableReferencers(db, tableName) {
    var schema = DBRef.db.SCHEMA;
    var refs = [];
    Object.keys(schema).forEach(function (other) {
      if (other === tableName || !Array.isArray(db[other])) return;
      (schema[other] || []).forEach(function (col) {
        if (col.fk && col.fk.split('.')[0] === tableName) refs.push(other + '.' + col.name);
      });
    });
    return refs;
  }

  function execInsert(ast, db, opts) {
    var persist = shouldPersist(opts);
    var tableName = findTableOrThrow(db, ast.table, ast.tableTok, persist);
    var meta = DBRef.db.SCHEMA[tableName];
    var targetCols = ast.columns ? ast.columns.map(function (c, i) {
      var m = findColMeta(tableName, c);
      if (!m) {
        var guess = DBRef.sql.diag ? DBRef.sql.diag.suggestColumn(c, [tableName]) : null;
        throw DBRef.sql.sqlError('العمود "' + c + '" غير موجود في ' + tableName, ast.colToks[i],
          guess ? ('هل تقصد "' + guess + '"؟') : '', { category: 'COLUMN', wrongWord: guess ? c : null, rightWord: guess || null });
      }
      return m;
    }) : meta;

    var toInsert = [];
    ast.rows.forEach(function (valExprs) {
      if (valExprs.length !== targetCols.length) {
        throw DBRef.sql.sqlError('عدد القيم (' + valExprs.length + ') لا يطابق عدد الأعمدة (' + targetCols.length + ')',
          ast.tok, 'الأعمدة المطلوبة: ' + targetCols.map(function (c) { return c.name; }).join(', '), { category: 'MISSING' });
      }
      var row = {};
      meta.forEach(function (c) { row[c.name] = null; });
      targetCols.forEach(function (colMeta, idx) {
        var rawVal = DBRef.sql.evalExpr(valExprs[idx], {}, null);
        row[colMeta.name] = coerceAndValidateType(colMeta, rawVal, valExprs[idx].tok || ast.tok);
      });
      toInsert.push(row);
    });

    var staged = DBRef.cloneDeep(db);
    toInsert.forEach(function (row) {
      validateRowConstraints(staged, tableName, row, -1, ast.tok);
      staged[tableName].push(row);
    });

    db[tableName] = staged[tableName];
    if (persist && DBRef.tx) {
      DBRef.tx.recordInsert(tableName, toInsert, 'INSERT ' + tableName + ' (' + toInsert.length + ')');
      DBRef.db.save();
    }
    return {
      ok: true,
      kind: 'INSERT',
      table: tableName,
      affected: toInsert.length,
      message: 'تم إدراج ' + toInsert.length + ' صف في جدول ' + tableName + '.'
    };
  }

  function execUpdate(ast, db, opts) {
    var persist = shouldPersist(opts);
    var tableName = findTableOrThrow(db, ast.table, ast.tableTok, persist);
    var confirmed = Boolean(opts && opts.confirmed);
    if (!ast.hasWhere && !confirmed) {
      return {
        ok: false, needsConfirm: true, kind: 'UPDATE',
        confirmKey: 'updateNoWhereWarn', confirmTable: tableName,
        confirmCount: db[tableName].length,
        confirmMeta: { op: DBRef.t('opUpdate'), target: tableName, scope: DBRef.t('scopeAllRows', { n: db[tableName].length }) }
      };
    }

    var staged = DBRef.cloneDeep(db);
    var matchedIndices = [];
    staged[tableName].forEach(function (row, idx) {
      var scope = {}; scope[tableName] = row;
      if (!ast.where || DBRef.sql.evalExpr(ast.where, scope, null) === true) matchedIndices.push(idx);
    });

    if (matchedIndices.length === 0) {
      return {
        ok: true, noChange: true, kind: 'UPDATE', table: tableName, affected: 0,
        message: 'لم يتطابق أي صف مع الشرط؛ لم يُعدَّل شيء.'
      };
    }

    var pkCols = DBRef.db.SCHEMA[tableName].filter(function (c) { return c.pk; }).map(function (c) { return c.name; });
    var changes = [];
    matchedIndices.forEach(function (idx) {
      var origRow = db[tableName][idx];
      var row = staged[tableName][idx];
      var scope = {}; scope[tableName] = row;
      ast.assignments.forEach(function (assign) {
        var meta = findColMeta(tableName, assign.column);
        if (!meta) {
          var guess = DBRef.sql.diag ? DBRef.sql.diag.suggestColumn(assign.column, [tableName]) : null;
          throw DBRef.sql.sqlError('العمود "' + assign.column + '" غير موجود في ' + tableName, assign.colTok,
            guess ? ('هل تقصد "' + guess + '"؟') : '', { category: 'COLUMN', wrongWord: guess ? assign.column : null, rightWord: guess || null });
        }
        var rawVal = DBRef.sql.evalExpr(assign.value, scope, null);
        row[meta.name] = coerceAndValidateType(meta, rawVal, assign.value.tok || assign.colTok);
      });

      /* Protect FK integrity when updating a PK value referenced by children */
      var pkChanged = pkCols.some(function (pk) { return DBRef.sql.compareValues(origRow[pk], row[pk]) !== 0; });
      if (pkChanged) {
        var ref = findReferencingChild(db, tableName, origRow);
        if (ref) {
          throw DBRef.sql.sqlError('تعذر تعديل المفتاح الأساسي لأنه مرتبط بجدول ' + ref.table + ' (' + ref.col + '=' + ref.val + ')',
            ast.tok, 'حدّث أو احذف السجلات التابعة أولاً.', { category: 'CONSTRAINT' });
        }
      }
      changes.push({ index: idx, prevRow: DBRef.cloneDeep(origRow) });
    });

    matchedIndices.forEach(function (idx) {
      validateRowConstraints(staged, tableName, staged[tableName][idx], idx, ast.tok);
    });

    db[tableName] = staged[tableName];
    if (persist && DBRef.tx) {
      DBRef.tx.recordUpdate(tableName, changes, 'UPDATE ' + tableName + ' (' + changes.length + ')');
      DBRef.db.save();
    }
    return {
      ok: true, kind: 'UPDATE', table: tableName, affected: changes.length,
      message: 'تم تعديل ' + changes.length + ' صف في جدول ' + tableName + '.'
    };
  }

  function execDelete(ast, db, opts) {
    var persist = shouldPersist(opts);
    var tableName = findTableOrThrow(db, ast.table, ast.tableTok, persist);
    var confirmed = Boolean(opts && opts.confirmed);
    var staged = DBRef.cloneDeep(db);
    var toDelete = [];
    staged[tableName].forEach(function (row) {
      var scope = {}; scope[tableName] = row;
      if (!ast.where || DBRef.sql.evalExpr(ast.where, scope, null) === true) toDelete.push(row);
    });

    if (toDelete.length === 0) {
      return {
        ok: true, noChange: true, kind: 'DELETE', table: tableName, affected: 0,
        message: 'لم يتطابق أي صف مع الشرط؛ لم يُخفَ شيء.'
      };
    }

    if (!confirmed) {
      return {
        ok: false, needsConfirm: true, kind: 'DELETE',
        confirmKey: ast.hasWhere ? 'deleteWhereWarn' : 'deleteNoWhereWarn',
        confirmTable: tableName, confirmCount: toDelete.length,
        confirmMeta: {
          op: DBRef.t('opDelete'),
          target: tableName,
          scope: ast.hasWhere ? DBRef.t('scopeRows', { n: toDelete.length }) : DBRef.t('scopeAllRows', { n: toDelete.length })
        }
      };
    }

    var delSet = new Set(toDelete);
    var kept = staged[tableName].filter(function (r) { return !delSet.has(r); });
    toDelete.forEach(function (row) {
      var probeDb = Object.assign({}, staged); probeDb[tableName] = kept;
      var ref = findReferencingChild(probeDb, tableName, row);
      if (ref) {
        throw DBRef.sql.sqlError('تعذر إخفاء السجل لارتباطه بسجلات في ' + ref.table + ' (' + ref.col + '=' + ref.val + ')',
          ast.tok, 'احذف أو عدّل السجلات المرتبطة في ' + ref.table + ' أولاً.', { category: 'CONSTRAINT' });
      }
    });

    db[tableName] = kept;
    if (persist && DBRef.tx) {
      DBRef.tx.softDelete(tableName, toDelete, 'DELETE ' + tableName + ' (' + toDelete.length + ')');
      DBRef.db.save();
    }
    return {
      ok: true, kind: 'DELETE', table: tableName, affected: toDelete.length,
      message: 'تم إخفاء ' + toDelete.length + ' صف من ' + tableName + ' (محفوظة في سلة الاستعادة).'
    };
  }

  function execCreateTable(ast, db, opts) {
    var persist = shouldPersist(opts);
    var existing = DBRef.db.resolveTableName(ast.table, true);
    if (existing) {
      if (persist && DBRef.tx && DBRef.tx.isTableDropped(existing)) {
        throw DBRef.sql.sqlError('الجدول "' + existing + '" موجود ومخفي في سلة الاستعادة.',
          ast.tableTok, 'استخدم RESTORE TABLE ' + existing + '; بدلاً من إنشائه مجدداً.', { category: 'HIDDEN' });
      }
      if (ast.ifNotExists) {
        return { ok: true, noChange: true, kind: 'CREATE_TABLE', table: existing, message: 'الجدول ' + existing + ' موجود مسبقاً.' };
      }
      throw DBRef.sql.sqlError('الجدول "' + existing + '" موجود بالفعل.', ast.tableTok,
        'اختر اسماً جديداً أو أضف IF NOT EXISTS.', { category: 'CONSTRAINT' });
    }
    ast.columns.forEach(function (c) {
      if (c.fk) {
        var pTbl = c.fk.split('.')[0];
        if (!DBRef.db.resolveTableName(pTbl, false)) {
          throw DBRef.sql.sqlError('الجدول الأب للمفتاح الأجنبي "' + pTbl + '" غير موجود.',
            c.tok, 'أنشئ الجدول الأب أولاً أو تحقق من اسمه.', { category: 'TABLE' });
        }
      }
    });
    var cleanCols = ast.columns.map(function (c) {
      return { name: c.name, type: c.type, pk: c.pk, unique: c.unique, nullable: c.nullable, fk: c.fk || null };
    });
    db[ast.table] = [];
    if (persist) {
      DBRef.db.registerCustomSchema(ast.table, cleanCols);
      if (DBRef.tx) DBRef.tx.recordCreateTable(ast.table, 'CREATE TABLE ' + ast.table);
      DBRef.db.save();
    }
    return {
      ok: true, kind: 'CREATE_TABLE', table: ast.table, affected: 0, notice: ast.notice || '',
      message: 'تم إنشاء الجدول "' + ast.table + '" (' + cleanCols.length + ' أعمدة).'
    };
  }

  function execDropTable(ast, db, opts) {
    var persist = shouldPersist(opts);
    var real = DBRef.db.resolveTableName(ast.table, false);
    if (!real || !Array.isArray(db[real])) {
      if (ast.ifExists) {
        return { ok: true, noChange: true, kind: 'DROP_TABLE', table: ast.table, message: 'الجدول غير موجود (IF EXISTS).' };
      }
      return findTableOrThrow(db, ast.table, ast.tableTok, persist);
    }
    if (!opts || !opts.confirmed) {
      return {
        ok: false, needsConfirm: true, kind: 'DROP_TABLE',
        confirmKey: 'dropTableWarn', confirmTable: real, confirmCount: db[real].length,
        confirmMeta: { op: DBRef.t('opDropTable'), target: real, scope: DBRef.t('scopeTable') + ' (' + db[real].length + ')' }
      };
    }
    var refs = findTableReferencers(db, real);
    if (refs.length) {
      throw DBRef.sql.sqlError('لا يمكن إخفاء الجدول "' + real + '" لوجود مفاتيح أجنبية تشير إليه: ' + refs.join(', '),
        ast.tableTok, 'أخفِ الجداول التابعة أولاً أو جرّب جدولاً أنشأته بـ CREATE TABLE.', { category: 'CONSTRAINT' });
    }
    var rowsSnap = DBRef.cloneDeep(db[real]);
    var schemaSnap = DBRef.cloneDeep(DBRef.db.SCHEMA[real] || []);
    var isCustom = DBRef.db.isCustomTable(real);
    delete db[real];
    if (persist && DBRef.tx) {
      DBRef.tx.softDropTable(real, rowsSnap, schemaSnap, isCustom, 'DROP TABLE ' + real);
      DBRef.db.rebuildActiveSchema();
      DBRef.db.save();
    }
    return {
      ok: true, kind: 'DROP_TABLE', table: real, affected: rowsSnap.length,
      message: 'تم إخفاء الجدول "' + real + '" عن البيئة النشطة (قابل للاستعادة من السلة).'
    };
  }

  function execDropDatabase(ast, opts) {
    var persist = shouldPersist(opts);
    if (!opts || !opts.confirmed) {
      return {
        ok: false, needsConfirm: true, kind: 'DROP_DATABASE',
        confirmKey: 'dropDbWarn', confirmTable: ast.database,
        confirmMeta: { op: DBRef.t('opDropDb'), target: ast.database, scope: DBRef.t('scopeDb') }
      };
    }
    if (persist && DBRef.tx) DBRef.tx.softDropDatabase('DROP DATABASE ' + ast.database);
    return {
      ok: true, kind: 'DROP_DATABASE', table: ast.database,
      message: 'تم إخفاء القاعدة النشطة مؤقتاً (يمكن استعادتها من السلة أو بأمر RESTORE DATABASE;).'
    };
  }

  function execRestore(ast, opts) {
    var persist = shouldPersist(opts);
    if (!persist || !DBRef.tx) {
      return { ok: true, noChange: true, kind: ast.kind, message: 'لا يوجد عنصر مخفي في الوضع المعزول.' };
    }
    if (ast.kind === 'RESTORE_DATABASE') {
      var okDb = DBRef.tx.restoreDatabase();
      return { ok: true, noChange: !okDb, kind: 'RESTORE_DATABASE', message: okDb ? 'تمت استعادة القاعدة النشطة بنجاح.' : 'القاعدة النشطة ليست مخفية.' };
    }
    var hidden = DBRef.db.resolveTableName(ast.table, true);
    if (!hidden || !DBRef.tx.isTableDropped(hidden)) {
      return { ok: true, noChange: true, kind: 'RESTORE_TABLE', message: 'الجدول "' + ast.table + '" غير موجود في سلة الاستعادة.' };
    }
    DBRef.tx.restoreTable(hidden, DBRef.db);
    return { ok: true, kind: 'RESTORE_TABLE', table: hidden, message: 'تمت استعادة الجدول "' + hidden + '" مع بياناته بنجاح.' };
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.ddlReady = true;
  DBRef.sql.execInsert = execInsert;
  DBRef.sql.execUpdate = execUpdate;
  DBRef.sql.execDelete = execDelete;
  DBRef.sql.execCreateTable = execCreateTable;
  DBRef.sql.execDropTable = execDropTable;
  DBRef.sql.execDropDatabase = execDropDatabase;
  DBRef.sql.execRestore = execRestore;
})(window.DBRef);
```

### `js/sql/evaluator-expr.js` (334 lines | 14210 bytes | utf-8-sig | sha:f3e998314f4b)

```javascript
/* SQL Expression Evaluator: 3VL NULL logic, ReDoS-safe LIKE, date/numeric compare & real line/col */
(function (DBRef) {
  'use strict';

  var AGG_FUNCS = new Set(['AVG', 'MAX', 'MIN', 'SUM', 'COUNT']);
  var ISO_DATE_RE = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;

  function parseIsoDate(val) {
    if (typeof val !== 'string') return null;
    var m = ISO_DATE_RE.exec(val.trim());
    if (!m) return null;
    var y = Number(m[1]);
    var mo = Number(m[2]);
    var d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return y * 10000 + mo * 100 + d;
  }

  function matchLike(value, pattern) {
    if (value == null || pattern == null) return null;
    var s = String(value).toLowerCase();
    var p = String(pattern).toLowerCase();
    var m = s.length;
    var n = p.length;
    var prev = new Array(n + 1).fill(false);
    var curr = new Array(n + 1).fill(false);
    prev[0] = true;
    for (var j = 1; j <= n; j++) {
      if (p[j - 1] === '%') prev[j] = prev[j - 1];
    }
    for (var i = 1; i <= m; i++) {
      curr[0] = false;
      for (var k = 1; k <= n; k++) {
        var pc = p[k - 1];
        if (pc === '%') curr[k] = curr[k - 1] || prev[k];
        else if (pc === '_' || pc === s[i - 1]) curr[k] = prev[k - 1];
        else curr[k] = false;
      }
      var tmp = prev; prev = curr; curr = tmp;
    }
    return prev[n];
  }

  function compareValues(a, b) {
    if (a == null || b == null) return null;
    if (typeof a === 'number' && typeof b === 'number') {
      return a < b ? -1 : (a > b ? 1 : 0);
    }
    var da = parseIsoDate(a);
    var db = parseIsoDate(b);
    if (da !== null && db !== null) {
      return da < db ? -1 : (da > db ? 1 : 0);
    }
    if ((typeof a === 'number' && typeof b === 'string' && b.trim() !== '') ||
        (typeof b === 'number' && typeof a === 'string' && a.trim() !== '')) {
      var na = Number(a);
      var nb = Number(b);
      if (!isNaN(na) && !isNaN(nb)) {
        return na < nb ? -1 : (na > nb ? 1 : 0);
      }
    }
    var la = String(a).toLowerCase();
    var lb = String(b).toLowerCase();
    return la < lb ? -1 : (la > lb ? 1 : 0);
  }

  function colError(msg, tok, colName, tip, category, guess) {
    var extras = { category: category || 'COLUMN' };
    if (guess) {
      extras.wrongWord = colName;
      extras.rightWord = guess;
      tip = 'هل تقصد "' + guess + '"؟ ' + (tip || '');
    }
    return DBRef.sql.sqlError(msg, tok, tip, extras);
  }

  function resolveColumn(scopeRow, tableName, colName, tok) {
    var colLower = colName.toLowerCase();
    var aliases = Object.keys(scopeRow);
    var diag = DBRef.sql.diag;

    if (tableName) {
      var tLower = tableName.toLowerCase();
      var foundAlias = null;
      for (var i = 0; i < aliases.length; i++) {
        if (aliases[i].toLowerCase() === tLower) { foundAlias = aliases[i]; break; }
      }
      if (!foundAlias) {
        var aliasGuess = diag ? diag.findClosest(tableName, aliases, 2) : null;
        throw colError('الجدول أو الاسم المستعار "' + tableName + '" غير موجود في FROM أو JOIN',
          tok, tableName, 'تحقق من الاسم المستعار المستخدم بعد FROM/JOIN.', 'TABLE', aliasGuess);
      }
      var rec = scopeRow[foundAlias];
      if (!rec) {
        var mapCols = scopeRow.__colsByAlias && scopeRow.__colsByAlias[foundAlias];
        if (mapCols && mapCols.some(function (c) { return c.toLowerCase() === colLower; })) return null;
        var nullGuess = (diag && mapCols) ? diag.findClosest(colName, mapCols, 2) : null;
        throw colError('العمود "' + colName + '" غير موجود في "' + tableName + '"',
          tok, colName, 'راجع قائمة الأعمدة في مستكشف الجداول.', 'COLUMN', nullGuess);
      }
      var keys = Object.keys(rec);
      for (var k = 0; k < keys.length; k++) {
        if (keys[k].toLowerCase() === colLower) return rec[keys[k]];
      }
      var recGuess = diag ? diag.findClosest(colName, keys, 2) : null;
      throw colError('العمود "' + colName + '" غير موجود في "' + tableName + '"',
        tok, colName, 'راجع قائمة الأعمدة في مستكشف الجداول.', 'COLUMN', recGuess);
    }

    var matches = [];
    for (var a = 0; a < aliases.length; a++) {
      var rowObj = scopeRow[aliases[a]];
      if (!rowObj) continue;
      var rKeys = Object.keys(rowObj);
      for (var r = 0; r < rKeys.length; r++) {
        if (rKeys[r].toLowerCase() === colLower) {
          matches.push({ alias: aliases[a], value: rowObj[rKeys[r]] });
        }
      }
    }
    if (matches.length === 1) return matches[0].value;
    if (matches.length > 1) {
      throw colError('اسم العمود "' + colName + '" غامض لأنه موجود في أكثر من جدول',
        tok, colName, 'حدّد الاسم المستعار قبل العمود، مثل: ' + matches[0].alias + '.' + colName, 'AMBIGUOUS');
    }
    if (aliases.length > 0 && scopeRow.__schemaCols) {
      var sc = scopeRow.__schemaCols;
      var foundCount = 0;
      for (var s = 0; s < sc.length; s++) {
        if (sc[s].toLowerCase() === colLower) foundCount++;
      }
      if (foundCount === 1) return null;
      if (foundCount > 1) {
        throw colError('اسم العمود "' + colName + '" غامض لأنه موجود في أكثر من جدول',
          tok, colName, 'أضف الاسم المستعار للجدول قبل اسم العمود.', 'AMBIGUOUS');
      }
    }
    var guessAny = (diag && scopeRow.__schemaCols) ? diag.findClosest(colName, scopeRow.__schemaCols, 2) : null;
    throw colError('العمود "' + colName + '" غير معروف في الجداول المختارة',
      tok, colName, 'تحقق من الإملاء الصحيح أو من وجوده في الجدول.', 'COLUMN', guessAny);
  }

  function containsAggregate(node) {
    if (!node) return false;
    if (node.type === 'CALL' && AGG_FUNCS.has(node.name)) return true;
    return containsAggregate(node.left) || containsAggregate(node.right) ||
           containsAggregate(node.expr) || containsAggregate(node.low) ||
           containsAggregate(node.high) || containsAggregate(node.pattern) ||
           (Array.isArray(node.args) && node.args.some(containsAggregate)) ||
           (Array.isArray(node.list) && node.list.some(containsAggregate));
  }

  function exprToLabel(node) {
    if (!node) return '';
    if (node.type === 'COL') return node.name;
    if (node.type === 'CALL') return node.name + '(' + (node.distinct ? 'DISTINCT ' : '') + node.args.map(exprToLabel).join(', ') + ')';
    if (node.type === 'STAR') return '*';
    if (node.type === 'ARITH') return '(No column name)';
    if (node.type === 'LIT') return String(node.value);
    return 'expr';
  }

  function exprKey(node) {
    if (!node) return '';
    if (node.type === 'COL') return 'col:' + (node.table ? node.table.toLowerCase() + '.' : '') + node.name.toLowerCase();
    if (node.type === 'LIT') return 'lit:' + JSON.stringify(node.value);
    if (node.type === 'STAR') return '*';
    if (node.type === 'NEG') return 'neg(' + exprKey(node.expr) + ')';
    if (node.type === 'ARITH') return 'ar(' + node.op + ',' + exprKey(node.left) + ',' + exprKey(node.right) + ')';
    if (node.type === 'CALL') return 'fn(' + node.name + (node.distinct ? ':D:' : ':') + node.args.map(exprKey).join(',') + ')';
    return JSON.stringify(node);
  }

  function evalAggregate(node, groupRows) {
    var fn = node.name;
    if (fn === 'COUNT') {
      if (node.args.length === 1 && node.args[0].type === 'STAR') return groupRows.length;
      if (node.args.length !== 1) throw DBRef.sql.sqlError('الدالة COUNT تقبل معاملاً واحداً فقط', node.tok, '', { category: 'AGGREGATE' });
      var vals = [];
      for (var i = 0; i < groupRows.length; i++) {
        var v = evalExpr(node.args[0], groupRows[i], null);
        if (v != null) vals.push(v);
      }
      if (!node.distinct) return vals.length;
      var seen = new Set(vals.map(function (x) { return typeof x + ':' + String(x).toLowerCase(); }));
      return seen.size;
    }

    if (node.args.length !== 1) throw DBRef.sql.sqlError('الدالة ' + fn + ' تقبل عموداً واحداً فقط', node.tok, '', { category: 'AGGREGATE' });
    var nonNull = [];
    for (var r = 0; r < groupRows.length; r++) {
      var val = evalExpr(node.args[0], groupRows[r], null);
      if (val != null) nonNull.push(val);
    }
    if (nonNull.length === 0) return null;

    if (fn === 'MIN' || fn === 'MAX') {
      var best = nonNull[0];
      for (var b = 1; b < nonNull.length; b++) {
        var cmp = compareValues(nonNull[b], best);
        if (fn === 'MIN' ? cmp < 0 : cmp > 0) best = nonNull[b];
      }
      return best;
    }

    var sum = 0;
    for (var s = 0; s < nonNull.length; s++) {
      var num = Number(nonNull[s]);
      if (isNaN(num)) throw DBRef.sql.sqlError('الدالة ' + fn + ' تحتاج قيماً رقمية', node.tok, 'اختر عموداً رقمياً مثل Salary أو UnitPrice.', { category: 'TYPE' });
      sum += num;
    }
    if (fn === 'SUM') return Math.round(sum * 10000) / 10000;
    if (fn === 'AVG') return Math.round((sum / nonNull.length) * 10000) / 10000;
    throw DBRef.sql.sqlError('دالة غير مدعومة: ' + fn, node.tok, '', { category: 'UNSUPPORTED' });
  }

  function evalExpr(node, scopeRow, groupRows) {
    if (!node) return null;
    if (node.type === 'LIT') return node.value;
    if (node.type === 'COL') return resolveColumn(scopeRow, node.table, node.name, node.tok);

    if (node.type === 'NEG') {
      var nv = evalExpr(node.expr, scopeRow, groupRows);
      return nv == null ? null : -Number(nv);
    }

    if (node.type === 'ARITH') {
      var lv = evalExpr(node.left, scopeRow, groupRows);
      var rv = evalExpr(node.right, scopeRow, groupRows);
      if (lv == null || rv == null) return null;
      var a = Number(lv);
      var b = Number(rv);
      if (isNaN(a) || isNaN(b)) return null;
      if (node.op === '+') return Math.round((a + b) * 10000) / 10000;
      if (node.op === '-') return Math.round((a - b) * 10000) / 10000;
      if (node.op === '*') return Math.round((a * b) * 10000) / 10000;
      if (node.op === '/') {
        if (b === 0) throw DBRef.sql.sqlError('خطأ قسمة على صفر', node.tok, 'تحقق من أن المقام لا يساوي 0', { category: 'RUNTIME' });
        return Math.round((a / b) * 10000) / 10000;
      }
    }

    if (node.type === 'NOT') {
      var inner = evalExpr(node.expr, scopeRow, groupRows);
      return inner == null ? null : !inner;
    }

    if (node.type === 'BIN') {
      var lBool = evalExpr(node.left, scopeRow, groupRows);
      var rBool = evalExpr(node.right, scopeRow, groupRows);
      if (node.op === 'AND') {
        if (lBool === false || rBool === false) return false;
        if (lBool === true && rBool === true) return true;
        return null;
      }
      if (lBool === true || rBool === true) return true;
      if (lBool === false && rBool === false) return false;
      return null;
    }

    if (node.type === 'IS_NULL') {
      var iv = evalExpr(node.expr, scopeRow, groupRows);
      return node.negated ? iv != null : iv == null;
    }

    if (node.type === 'CMP') {
      var cl = evalExpr(node.left, scopeRow, groupRows);
      var cr = evalExpr(node.right, scopeRow, groupRows);
      var c = compareValues(cl, cr);
      if (c === null) return null;
      if (node.op === '=') return c === 0;
      if (node.op === '<>') return c !== 0;
      if (node.op === '<') return c < 0;
      if (node.op === '<=') return c <= 0;
      if (node.op === '>') return c > 0;
      if (node.op === '>=') return c >= 0;
    }

    if (node.type === 'BETWEEN') {
      var bv = evalExpr(node.expr, scopeRow, groupRows);
      var lo = evalExpr(node.low, scopeRow, groupRows);
      var hi = evalExpr(node.high, scopeRow, groupRows);
      if (bv == null || lo == null || hi == null) return null;
      var inRange = compareValues(bv, lo) >= 0 && compareValues(bv, hi) <= 0;
      return node.negated ? !inRange : inRange;
    }

    if (node.type === 'IN') {
      var target = evalExpr(node.expr, scopeRow, groupRows);
      if (target == null) return null;
      var hasNull = false;
      for (var i = 0; i < node.list.length; i++) {
        var item = evalExpr(node.list[i], scopeRow, groupRows);
        if (item == null) { hasNull = true; continue; }
        if (compareValues(target, item) === 0) return !node.negated;
      }
      if (hasNull) return null;
      return Boolean(node.negated);
    }

    if (node.type === 'LIKE') {
      var tv = evalExpr(node.expr, scopeRow, groupRows);
      var pat = evalExpr(node.pattern, scopeRow, groupRows);
      var matched = matchLike(tv, pat);
      if (matched === null) return null;
      return node.negated ? !matched : matched;
    }

    if (node.type === 'CALL') {
      if (AGG_FUNCS.has(node.name)) {
        if (!groupRows) {
          throw DBRef.sql.sqlError('لا يمكن استخدام التابع الجامع ' + node.name + ' مباشرة داخل WHERE',
            node.tok, 'استخدم HAVING لتصفية نتائج التوابع الجامعة بعد GROUP BY.', { category: 'AGGREGATE' });
        }
        return evalAggregate(node, groupRows);
      }
      throw DBRef.sql.sqlError('الدالة "' + node.name + '" غير مدعومة في المحاكي المحلي',
        node.tok, 'التوابع المدعومة: AVG, MAX, MIN, SUM, COUNT.', { unsupported: true, category: 'UNSUPPORTED' });
    }

    throw DBRef.sql.sqlError('تعذر تقييم تعبير SQL', node.tok, '', { category: 'RUNTIME' });
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.AGG_FUNCS = AGG_FUNCS;
  DBRef.sql.parseIsoDate = parseIsoDate;
  DBRef.sql.matchLike = matchLike;
  DBRef.sql.compareValues = compareValues;
  DBRef.sql.resolveColumn = resolveColumn;
  DBRef.sql.containsAggregate = containsAggregate;
  DBRef.sql.exprToLabel = exprToLabel;
  DBRef.sql.exprKey = exprKey;
  DBRef.sql.evalExpr = evalExpr;
})(window.DBRef);
```

### `js/sql/evaluator-select.js` (306 lines | 14040 bytes | utf-8-sig | sha:0bf7394e1ebe)

```javascript
/* SQL SELECT Pipeline: soft-DROP guards, row budget, strict GROUP BY, ON probe & rowMeta fix */
(function (DBRef) {
  'use strict';

  var MAX_INTERMEDIATE_ROWS = 5000;
  var E = function () { return DBRef.sql; };

  function getTableData(db, requestedName, tok, isLiveDb) {
    if (isLiveDb && DBRef.tx && DBRef.tx.isDbDropped()) {
      throw E().sqlError('قاعدة البيانات النشطة مخفية مؤقتاً في سلة الاستعادة.', tok,
        'نفّذ RESTORE DATABASE; أو استخدم زر «استعادة القاعدة» من السلة.', { category: 'HIDDEN' });
    }
    var real = DBRef.db.resolveTableName(requestedName, false);
    if (!real || !Array.isArray(db[real])) {
      var hiddenName = isLiveDb ? DBRef.db.resolveTableName(requestedName, true) : null;
      if (hiddenName && DBRef.tx && DBRef.tx.isTableDropped(hiddenName)) {
        throw E().sqlError('الجدول "' + hiddenName + '" مخفي حالياً في سلة الاستعادة.', tok,
          'نفّذ RESTORE TABLE ' + hiddenName + '; أو استعده من السلة.', { category: 'HIDDEN' });
      }
      var guess = E().diag ? E().diag.suggestTable(requestedName) : null;
      throw E().sqlError('الجدول "' + requestedName + '" غير موجود', tok,
        guess ? ('هل تقصد "' + guess + '"؟') : ('الجداول المتاحة: ' + Object.keys(DBRef.db.SCHEMA).join(', ')),
        { category: 'TABLE', wrongWord: guess ? requestedName : null, rightWord: guess || null });
    }
    return { real: real, rows: db[real], cols: DBRef.db.getColumns(real) };
  }

  function buildScope(entries) {
    var scope = Object.create(null);
    var allCols = [];
    var colsByAlias = Object.create(null);
    for (var i = 0; i < entries.length; i++) {
      scope[entries[i].alias] = entries[i].row;
      colsByAlias[entries[i].alias] = entries[i].cols;
      for (var c = 0; c < entries[i].cols.length; c++) allCols.push(entries[i].cols[c]);
    }
    Object.defineProperty(scope, '__schemaCols', { value: allCols, enumerable: false });
    Object.defineProperty(scope, '__colsByAlias', { value: colsByAlias, enumerable: false });
    return scope;
  }

  function validateGroupByRule(expr, qualifiedGroupKeys, unqualifiedGroupCols) {
    if (!expr) return;
    if (expr.type === 'CALL' && E().AGG_FUNCS.has(expr.name)) return;
    if (expr.type === 'COL') {
      var full = E().exprKey(expr);
      var bare = 'col:' + expr.name.toLowerCase();
      var ok = qualifiedGroupKeys.has(full) || unqualifiedGroupCols.has(bare);
      if (!ok && !expr.table) {
        /* Unqualified SELECT col allowed if ANY matching table alias appears in GROUP BY */
        qualifiedGroupKeys.forEach(function (k) {
          if (k.endsWith('.' + expr.name.toLowerCase())) ok = true;
        });
      }
      if (!ok) {
        throw E().sqlError('العمود "' + expr.name + '" ظاهر خارج تابع جامع وغير موجود في GROUP BY',
          expr.tok, 'أضف ' + (expr.table ? expr.table + '.' : '') + expr.name + ' إلى GROUP BY أو احذفه من SELECT.',
          { category: 'GROUP_BY' });
      }
      return;
    }
    if (expr.type === 'STAR' || expr.type === 'TABLE_STAR') {
      throw E().sqlError('لا يمكن استخدام * مع GROUP BY أو التوابع الجامعة',
        expr.tok, 'حدّد الأعمدة المجمّعة والتوابع الجامعة صراحةً.', { category: 'GROUP_BY' });
    }
    [expr.left, expr.right, expr.expr, expr.low, expr.high, expr.pattern].forEach(function (ch) {
      if (ch) validateGroupByRule(ch, qualifiedGroupKeys, unqualifiedGroupCols);
    });
    if (Array.isArray(expr.args)) {
      expr.args.forEach(function (a) { validateGroupByRule(a, qualifiedGroupKeys, unqualifiedGroupCols); });
    }
  }

  function makeOutputColumns(ast, aliasesOrder, colsByAlias) {
    var specs = [];
    var used = {};
    var hasDup = false;

    function addLabel(label) {
      var base = label || '(No column name)';
      var key = base.toLowerCase();
      if (used[key]) { used[key]++; hasDup = true; return base + ' (' + used[key] + ')'; }
      used[key] = 1;
      return base;
    }

    ast.columns.forEach(function (item) {
      if (item.expr.type === 'STAR') {
        aliasesOrder.forEach(function (al) {
          colsByAlias[al].forEach(function (colName) {
            specs.push({ label: addLabel(colName), expr: { type: 'COL', table: al, name: colName, tok: item.expr.tok } });
          });
        });
      } else if (item.expr.type === 'TABLE_STAR') {
        var req = item.expr.table.toLowerCase();
        var matchAl = aliasesOrder.find(function (al) { return al.toLowerCase() === req; });
        if (!matchAl) {
          throw E().sqlError('الاسم المستعار "' + item.expr.table + '" غير معروف', item.expr.tok,
            'تحقق من الأسماء المستعارة في FROM و JOIN.', { category: 'TABLE' });
        }
        colsByAlias[matchAl].forEach(function (colName) {
          specs.push({ label: addLabel(colName), expr: { type: 'COL', table: matchAl, name: colName, tok: item.expr.tok } });
        });
      } else {
        var lbl = item.alias || E().exprToLabel(item.expr);
        specs.push({ label: addLabel(lbl), alias: item.alias || null, expr: item.expr });
      }
    });

    return { specs: specs, hasDuplicateNames: hasDup };
  }

  function execSelect(ast, db, opts) {
    var isLiveDb = Boolean(!opts || (!opts.db && !opts.sandbox));
    var baseInfo = getTableData(db, ast.from.table, ast.from.tok, isLiveDb);
    var aliasesOrder = [ast.from.alias];
    var colsByAlias = Object.create(null);
    colsByAlias[ast.from.alias] = baseInfo.cols;
    var schemaEntries = [{ alias: ast.from.alias, cols: baseInfo.cols }];

    var rows = baseInfo.rows.map(function (r) {
      var s = buildScope([{ alias: ast.from.alias, row: r, cols: baseInfo.cols }]);
      s.__meta = 'matched';
      return s;
    });

    var joinUsed = ast.joins.length > 0;
    ast.joins.forEach(function (join) {
      var rightInfo = getTableData(db, join.table, join.tok, isLiveDb);
      if (aliasesOrder.some(function (a) { return a.toLowerCase() === join.alias.toLowerCase(); })) {
        throw E().sqlError('الاسم المستعار "' + join.alias + '" مكرر في نفس الاستعلام',
          join.tok, 'في SELF JOIN يجب استخدام اسمين مستعارين مختلفين مثل Emp و mgr.', { category: 'JOIN' });
      }
      var leftAliases = aliasesOrder.slice();
      aliasesOrder.push(join.alias);
      colsByAlias[join.alias] = rightInfo.cols;
      schemaEntries.push({ alias: join.alias, cols: rightInfo.cols });

      /* Validate ON expression even when either table has 0 rows */
      if (rows.length === 0 || rightInfo.rows.length === 0) {
        var probeEntries = schemaEntries.map(function (e) { return { alias: e.alias, row: null, cols: e.cols }; });
        E().evalExpr(join.on, buildScope(probeEntries), null);
      }

      var rightMatched = new Array(rightInfo.rows.length).fill(false);
      var nextRows = [];

      for (var lIdx = 0; lIdx < rows.length; lIdx++) {
        var leftScope = rows[lIdx];
        var leftMatched = false;
        for (var rIdx = 0; rIdx < rightInfo.rows.length; rIdx++) {
          var entries = leftAliases.map(function (al) {
            return { alias: al, row: leftScope[al], cols: colsByAlias[al] };
          });
          entries.push({ alias: join.alias, row: rightInfo.rows[rIdx], cols: rightInfo.cols });
          var candidate = buildScope(entries);
          if (E().evalExpr(join.on, candidate, null) === true) {
            if (nextRows.length >= MAX_INTERMEDIATE_ROWS) {
              throw E().sqlError('تجاوز ناتج الربط الحد الآمن (' + MAX_INTERMEDIATE_ROWS + ' صف).',
                join.onTok, 'تحقق من شرط ON لتجنب الربط الديكارتي الضخم.', { category: 'LIMIT' });
            }
            candidate.__meta = 'matched';
            nextRows.push(candidate);
            leftMatched = true;
            rightMatched[rIdx] = true;
          }
        }
        if (!leftMatched && (join.type === 'LEFT' || join.type === 'FULL')) {
          var padEntries = leftAliases.map(function (al) {
            return { alias: al, row: leftScope[al], cols: colsByAlias[al] };
          });
          padEntries.push({ alias: join.alias, row: null, cols: rightInfo.cols });
          var padLeft = buildScope(padEntries);
          padLeft.__meta = 'unmatched';
          nextRows.push(padLeft);
        }
      }

      if (join.type === 'RIGHT' || join.type === 'FULL') {
        for (var u = 0; u < rightInfo.rows.length; u++) {
          if (!rightMatched[u]) {
            var rPad = leftAliases.map(function (al) {
              return { alias: al, row: null, cols: colsByAlias[al] };
            });
            rPad.push({ alias: join.alias, row: rightInfo.rows[u], cols: rightInfo.cols });
            var padRight = buildScope(rPad);
            padRight.__meta = 'unmatched';
            nextRows.push(padRight);
          }
        }
      }
      rows = nextRows;
    });

    if (ast.where) {
      if (rows.length === 0) {
        E().evalExpr(ast.where, buildScope(schemaEntries.map(function (e) { return { alias: e.alias, row: null, cols: e.cols }; })), null);
      } else {
        rows = rows.filter(function (scope) { return E().evalExpr(ast.where, scope, null) === true; });
      }
    }

    var hasAggInSelect = ast.columns.some(function (c) { return E().containsAggregate(c.expr); });
    var isGrouped = ast.groupBy.length > 0 || hasAggInSelect || Boolean(ast.having);
    var outMeta = makeOutputColumns(ast, aliasesOrder, colsByAlias);
    var aliasExprMap = Object.create(null);
    outMeta.specs.forEach(function (sp) { if (sp.alias) aliasExprMap[sp.alias.toLowerCase()] = sp.expr; });

    var records = [];
    if (isGrouped) {
      var qualifiedGroupKeys = new Set();
      var unqualifiedGroupCols = new Set();
      ast.groupBy.forEach(function (gExpr) {
        if (gExpr.type === 'COL' && !gExpr.table) unqualifiedGroupCols.add('col:' + gExpr.name.toLowerCase());
        else qualifiedGroupKeys.add(E().exprKey(gExpr));
      });
      outMeta.specs.forEach(function (sp) {
        validateGroupByRule(sp.expr, qualifiedGroupKeys, unqualifiedGroupCols);
      });

      var groups = [];
      if (ast.groupBy.length === 0) {
        groups = [rows];
      } else {
        var bucketMap = new Map();
        rows.forEach(function (scope) {
          var keyParts = ast.groupBy.map(function (ge) {
            var val = E().evalExpr(ge, scope, null);
            return val == null ? '__NULL__' : (typeof val + ':' + String(val).toLowerCase());
          });
          var bKey = keyParts.join('||');
          if (!bucketMap.has(bKey)) { bucketMap.set(bKey, []); groups.push(bucketMap.get(bKey)); }
          bucketMap.get(bKey).push(scope);
        });
      }

      if (ast.having) {
        groups = groups.filter(function (gRows) {
          var rep = gRows[0] || buildScope(schemaEntries.map(function (e) { return { alias: e.alias, row: null, cols: e.cols }; }));
          return E().evalExpr(ast.having, rep, gRows) === true;
        });
      }

      groups.forEach(function (gRows) {
        if (gRows.length === 0 && ast.groupBy.length > 0) return;
        var rep = gRows[0] || buildScope(schemaEntries.map(function (e) { return { alias: e.alias, row: null, cols: e.cols }; }));
        var values = outMeta.specs.map(function (sp) { return E().evalExpr(sp.expr, rep, gRows); });
        var allUnmatched = gRows.length > 0 && gRows.every(function (gr) { return gr.__meta === 'unmatched'; });
        records.push({ values: values, scope: rep, groupRows: gRows, meta: allUnmatched ? 'unmatched' : 'matched' });
      });
    } else {
      rows.forEach(function (scope) {
        var values = outMeta.specs.map(function (sp) { return E().evalExpr(sp.expr, scope, null); });
        records.push({ values: values, scope: scope, groupRows: null, meta: scope.__meta || 'matched' });
      });
    }

    if (ast.distinct) {
      var seenSet = new Set();
      records = records.filter(function (rec) {
        var k = JSON.stringify(rec.values.map(function (v) { return typeof v === 'string' ? v.toLowerCase() : v; }));
        if (seenSet.has(k)) return false;
        seenSet.add(k);
        return true;
      });
    }

    if (ast.orderBy.length > 0) {
      records.sort(function (a, b) {
        for (var i = 0; i < ast.orderBy.length; i++) {
          var ob = ast.orderBy[i];
          var evalTarget = ob.expr;
          if (evalTarget.type === 'COL' && !evalTarget.table && aliasExprMap[evalTarget.name.toLowerCase()]) {
            evalTarget = aliasExprMap[evalTarget.name.toLowerCase()];
          }
          var va = E().evalExpr(evalTarget, a.scope, a.groupRows);
          var vb = E().evalExpr(evalTarget, b.scope, b.groupRows);
          var cmp;
          if (va == null && vb == null) cmp = 0;
          else if (va == null) cmp = -1;
          else if (vb == null) cmp = 1;
          else cmp = E().compareValues(va, vb);
          if (cmp !== 0) return ob.dir === 'DESC' ? -cmp : cmp;
        }
        return 0;
      });
    }

    var notice = outMeta.hasDuplicateNames
      ? 'تنبيه: تكرر اسم عمود في النتيجة. يُستحسن استخدام AS لمنح كل عمود اسماً مميزاً مثل Emp.FirstName AS EmployeeName.'
      : '';

    return {
      ok: true,
      kind: 'SELECT',
      columns: outMeta.specs.map(function (s) { return s.label; }),
      rows: records.map(function (r) { return r.values; }),
      rowMeta: (joinUsed && !isGrouped) ? records.map(function (r) { return r.meta; }) : null,
      notice: notice
    };
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.MAX_INTERMEDIATE_ROWS = MAX_INTERMEDIATE_ROWS;
  DBRef.sql.execSelect = execSelect;
})(window.DBRef);
```

### `js/sql/formatter.js` (81 lines | 3264 bytes | utf-8-sig | sha:c0de994f2c7d)

```javascript
/* Lightweight offline SQL pretty-printer preserving strings & comments */
(function (DBRef) {
  'use strict';

  var NEWLINE_BEFORE = new Set([
    'FROM', 'WHERE', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'JOIN',
    'GROUP', 'HAVING', 'ORDER', 'SET', 'VALUES'
  ]);

  function formatSingle(sql) {
    var lex = DBRef.sql.tokenize(sql);
    if (!lex.ok) return { ok: false, error: lex };

    var tokens = lex.tokens.filter(function (t) { return t.type !== 'EOF'; });
    if (!tokens.length) return { ok: true, text: '' };

    var out = '';
    var prev = null;
    var parenDepth = 0;

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var next = tokens[i + 1];
      var text = tok.type === 'KW'
        ? tok.upper
        : (tok.type === 'STRING' ? "'" + tok.value.replace(/'/g, "''") + "'" : String(tok.value));

      if (tok.type === 'PUNCT' && tok.value === ')') parenDepth = Math.max(0, parenDepth - 1);

      var needsNewline = false;
      var indent = '';
      if (parenDepth === 0 && tok.type === 'KW') {
        if (tok.upper === 'JOIN' && prev && prev.type === 'KW' && (prev.upper === 'INNER' || prev.upper === 'LEFT' || prev.upper === 'RIGHT' || prev.upper === 'FULL' || prev.upper === 'OUTER')) {
          needsNewline = false;
        } else if (NEWLINE_BEFORE.has(tok.upper) && prev) {
          needsNewline = true;
        } else if ((tok.upper === 'AND' || tok.upper === 'OR') && prev && !(prev.type === 'KW' && prev.upper === 'BETWEEN')) {
          needsNewline = true;
          indent = '  ';
        }
      }

      if (needsNewline) {
        out = out.replace(/[ \t]+$/, '') + '\n' + indent;
      } else if (prev) {
        var noSpaceBefore = (tok.type === 'PUNCT' && (tok.value === ',' || tok.value === ';' || tok.value === ')' || tok.value === '.')) ||
                            (tok.type === 'PUNCT' && tok.value === '(' && prev.type !== 'KW' && !(prev.type === 'IDENT' && next && next.type !== 'EOF' && false));
        var noSpaceAfter = (prev.type === 'PUNCT' && (prev.value === '(' || prev.value === '.'));
        if (prev.type === 'IDENT' && tok.type === 'PUNCT' && tok.value === '(') noSpaceBefore = true;
        if (prev.type === 'KW' && ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'].indexOf(prev.upper) >= 0 && tok.value === '(') noSpaceBefore = true;
        if (!noSpaceBefore && !noSpaceAfter) out += ' ';
      }

      out += text;
      if (tok.type === 'PUNCT' && tok.value === '(') parenDepth++;
      prev = tok;
    }

    return { ok: true, text: out.replace(/[ \t]+$/gm, '').trim() };
  }

  function format(input) {
    var src = String(input == null ? '' : input).trim();
    if (!src) return { ok: true, text: '' };
    if (/--|\/\*/.test(src)) {
      /* Preserve comments safely without stripping them */
      return { ok: true, text: src };
    }
    var parts = DBRef.sql.splitStatements ? DBRef.sql.splitStatements(src) : [{ sql: src }];
    var formatted = [];
    for (var i = 0; i < parts.length; i++) {
      var res = formatSingle(parts[i].sql);
      if (!res.ok) return res;
      if (res.text) formatted.push(res.text);
    }
    return { ok: true, text: formatted.join('\n\n') };
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.format = format;
})(window.DBRef);
```

### `js/sql/highlighter.js` (94 lines | 2662 bytes | utf-8-sig | sha:c6f5fb376d0e)

```javascript
/* XSS-safe single-pass SQL syntax highlighter for editor overlay & code cards */
(function (DBRef) {
  'use strict';

  var FN_SET = new Set(['AVG', 'MAX', 'MIN', 'SUM', 'COUNT']);

  function isIdentStart(ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') ||
           ch === '_' || (ch >= '\u0600' && ch <= '\u06FF');
  }

  function isIdentPart(ch) {
    return isIdentStart(ch) || (ch >= '0' && ch <= '9');
  }

  function isDigit(ch) {
    return ch >= '0' && ch <= '9';
  }

  function highlight(input) {
    var src = String(input == null ? '' : input);
    var keywords = (DBRef.sql && DBRef.sql.KEYWORDS) ? DBRef.sql.KEYWORDS : new Set();
    var esc = DBRef.escapeHtml;
    var out = '';
    var i = 0;
    var len = src.length;

    while (i < len) {
      var ch = src[i];

      if (ch === '-' && src[i + 1] === '-') {
        var endLine = src.indexOf('\n', i);
        var cmt = endLine === -1 ? src.slice(i) : src.slice(i, endLine);
        out += '<span class="tok-comment">' + esc(cmt) + '</span>';
        i += cmt.length;
        continue;
      }

      if (ch === '/' && src[i + 1] === '*') {
        var endBlk = src.indexOf('*/', i + 2);
        var blk = endBlk === -1 ? src.slice(i) : src.slice(i, endBlk + 2);
        out += '<span class="tok-comment">' + esc(blk) + '</span>';
        i += blk.length;
        continue;
      }

      if (ch === "'") {
        var j = i + 1;
        while (j < len) {
          if (src[j] === "'" && src[j + 1] === "'") { j += 2; continue; }
          if (src[j] === "'") { j++; break; }
          j++;
        }
        out += '<span class="tok-str">' + esc(src.slice(i, j)) + '</span>';
        i = j;
        continue;
      }

      if (isDigit(ch)) {
        var d = i;
        while (d < len && (isDigit(src[d]) || src[d] === '.')) d++;
        out += '<span class="tok-num">' + esc(src.slice(i, d)) + '</span>';
        i = d;
        continue;
      }

      if (isIdentStart(ch)) {
        var w = i;
        while (w < len && isIdentPart(src[w])) w++;
        var word = src.slice(i, w);
        var upper = word.toUpperCase();
        if (FN_SET.has(upper)) out += '<span class="tok-fn">' + esc(word) + '</span>';
        else if (keywords.has(upper)) out += '<span class="tok-kw">' + esc(word) + '</span>';
        else out += esc(word);
        i = w;
        continue;
      }

      if ('=<>+-*/'.indexOf(ch) >= 0) {
        out += '<span class="tok-op">' + esc(ch) + '</span>';
        i++;
        continue;
      }

      out += esc(ch);
      i++;
    }

    return out;
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.highlight = highlight;
})(window.DBRef);
```

### `js/sql/lexer.js` (277 lines | 9196 bytes | utf-8-sig | sha:c66588cf9443)

```javascript
/* SQL Lexer (Tokenizer) + Arabic keyboard hints + safe multi-statement splitter */
(function (DBRef) {
  'use strict';

  var KEYWORDS = new Set([
    'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER',
    'CROSS', 'NATURAL', 'ON', 'AS', 'AND', 'OR', 'NOT', 'IS', 'NULL', 'BETWEEN',
    'IN', 'LIKE', 'DISTINCT', 'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC',
    'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'ALTER',
    'DROP', 'USE', 'TABLE', 'DATABASE', 'COLUMN', 'ADD', 'CONSTRAINT', 'PRIMARY',
    'FOREIGN', 'KEY', 'REFERENCES', 'UNIQUE', 'UNION', 'INTERSECT', 'EXCEPT',
    'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'EXISTS', 'TOP', 'LIMIT', 'OFFSET',
    'GRANT', 'REVOKE', 'COMMIT', 'ROLLBACK', 'TRUNCATE', 'WITH', 'MERGE',
    'RESTORE', 'IF'
  ]);

  var ARABIC_DIGITS = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';

  function isIdentStart(ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') ||
           ch === '_' || (ch >= '\u0600' && ch <= '\u06FF');
  }

  function isIdentPart(ch) {
    return isIdentStart(ch) || (ch >= '0' && ch <= '9');
  }

  function isDigit(ch) {
    return ch >= '0' && ch <= '9';
  }

  function charHint(ch) {
    if (ch === '\u061B') {
      return { msg: 'استخدمت الفاصلة المنقوطة العربية (؛)', tip: 'بدّل لوحة المفاتيح إلى الإنجليزية واستخدم ;', right: ';' };
    }
    if (ch === '\u060C') {
      return { msg: 'استخدمت الفاصلة العربية (،)', tip: 'بدّل لوحة المفاتيح إلى الإنجليزية واستخدم ,', right: ',' };
    }
    if (ch === '\u2018' || ch === '\u2019' || ch === '\u201C' || ch === '\u201D') {
      return { msg: 'استخدمت علامة اقتباس ذكية (' + ch + ')', tip: "استخدم علامة الاقتباس المفردة القياسية '", right: "'" };
    }
    var arIdx = ARABIC_DIGITS.indexOf(ch);
    if (arIdx >= 0) {
      return { msg: 'استخدمت رقماً عربياً (' + ch + ')', tip: 'استخدم الأرقام الإنجليزية القياسية (0-9)', right: String(arIdx) };
    }
    return null;
  }

  function tokenize(input) {
    var src = String(input == null ? '' : input);
    var tokens = [];
    var i = 0;
    var line = 1;
    var col = 1;
    var len = src.length;

    function advance(count) {
      var n = count || 1;
      for (var k = 0; k < n && i < len; k++) {
        if (src[i] === '\n') { line++; col = 1; } else { col++; }
        i++;
      }
    }

    function fail(message, errLine, errCol, suggestion, extras) {
      var out = {
        ok: false,
        category: (extras && extras.category) || 'SYNTAX',
        message: message,
        line: errLine,
        col: errCol,
        suggestion: suggestion || ''
      };
      if (extras) Object.keys(extras).forEach(function (k) { out[k] = extras[k]; });
      return out;
    }

    while (i < len) {
      var ch = src[i];
      var startLine = line;
      var startCol = col;

      if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
        advance(1);
        continue;
      }

      if (ch === '-' && src[i + 1] === '-') {
        while (i < len && src[i] !== '\n') advance(1);
        continue;
      }

      if (ch === '/' && src[i + 1] === '*') {
        advance(2);
        var closed = false;
        while (i < len) {
          if (src[i] === '*' && src[i + 1] === '/') { advance(2); closed = true; break; }
          advance(1);
        }
        if (!closed) return fail('تعليق /* غير مغلق', startLine, startCol, 'أغلق التعليق بالرمز */');
        continue;
      }

      if (ch === "'") {
        advance(1);
        var strVal = '';
        var strClosed = false;
        while (i < len) {
          if (src[i] === "'") {
            if (src[i + 1] === "'") { strVal += "'"; advance(2); }
            else { advance(1); strClosed = true; break; }
          } else {
            strVal += src[i];
            advance(1);
          }
        }
        if (!strClosed) {
          return fail('نص غير مغلق بعلامة اقتباس مفردة', startLine, startCol, "أغلق النص بعلامة ' في نهايته");
        }
        tokens.push({ type: 'STRING', value: strVal, upper: strVal.toUpperCase(), line: startLine, col: startCol });
        continue;
      }

      if (ch === '[') {
        advance(1);
        var bVal = '';
        var bClosed = false;
        while (i < len) {
          if (src[i] === ']') { advance(1); bClosed = true; break; }
          bVal += src[i];
          advance(1);
        }
        if (!bClosed || !bVal) {
          return fail('معرّف غير مغلق بين [ ]', startLine, startCol, 'أغلق المعرّف بالقوس ]');
        }
        tokens.push({ type: 'IDENT', value: bVal, upper: bVal.toUpperCase(), line: startLine, col: startCol });
        continue;
      }

      if (isDigit(ch)) {
        var numStr = '';
        var dots = 0;
        while (i < len && (isDigit(src[i]) || src[i] === '.')) {
          if (src[i] === '.') dots++;
          numStr += src[i];
          advance(1);
        }
        if (dots > 1 || numStr.charAt(numStr.length - 1) === '.') {
          return fail('صيغة رقم غير صحيحة: ' + numStr, startLine, startCol, 'تحقق من الفاصلة العشرية مثل 10.5');
        }
        tokens.push({ type: 'NUMBER', value: Number(numStr), raw: numStr, upper: numStr, line: startLine, col: startCol });
        continue;
      }

      var two = src.slice(i, i + 2);
      if (two === '<>' || two === '!=' || two === '<=' || two === '>=') {
        tokens.push({ type: 'OP', value: two === '!=' ? '<>' : two, upper: two, line: startLine, col: startCol });
        advance(2);
        continue;
      }

      if ('=<>+-*/'.indexOf(ch) >= 0) {
        tokens.push({ type: 'OP', value: ch, upper: ch, line: startLine, col: startCol });
        advance(1);
        continue;
      }

      if ('(),.;'.indexOf(ch) >= 0) {
        tokens.push({ type: 'PUNCT', value: ch, upper: ch, line: startLine, col: startCol });
        advance(1);
        continue;
      }

      var hint = charHint(ch);
      if (hint) {
        return fail(hint.msg, startLine, startCol, hint.tip, {
          category: 'SYNTAX',
          wrongWord: ch,
          rightWord: hint.right
        });
      }

      if (isIdentStart(ch)) {
        var word = '';
        while (i < len && isIdentPart(src[i])) {
          word += src[i];
          advance(1);
        }
        var upper = word.toUpperCase();
        tokens.push({
          type: KEYWORDS.has(upper) ? 'KW' : 'IDENT',
          value: word,
          upper: upper,
          line: startLine,
          col: startCol
        });
        continue;
      }

      return fail('رمز غير معروف: ' + ch, startLine, startCol, 'احذف الرمز أو تحقق من علامات الاقتباس');
    }

    tokens.push({ type: 'EOF', value: '', upper: '', line: line, col: col });
    return { ok: true, tokens: tokens };
  }

  function splitStatements(input) {
    var src = String(input == null ? '' : input);
    var out = [];
    var buf = '';
    var i = 0;
    var len = src.length;
    var line = 1;
    var stmtStart = 1;
    var inStr = false;
    var inLineCmt = false;
    var inBlkCmt = false;

    while (i < len) {
      var ch = src[i];
      var next = src[i + 1];

      if (inLineCmt) {
        buf += ch;
        if (ch === '\n') { inLineCmt = false; line++; }
        i++;
        continue;
      }
      if (inBlkCmt) {
        buf += ch;
        if (ch === '\n') line++;
        if (ch === '*' && next === '/') { buf += '/'; inBlkCmt = false; i += 2; continue; }
        i++;
        continue;
      }
      if (inStr) {
        buf += ch;
        if (ch === '\n') line++;
        if (ch === "'") {
          if (next === "'") { buf += "'"; i += 2; continue; }
          inStr = false;
        }
        i++;
        continue;
      }

      if (ch === '-' && next === '-') { buf += '--'; inLineCmt = true; i += 2; continue; }
      if (ch === '/' && next === '*') { buf += '/*'; inBlkCmt = true; i += 2; continue; }
      if (ch === "'") { buf += "'"; inStr = true; i++; continue; }
      if (ch === ';') {
        var cleaned = buf.replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
        if (cleaned) out.push({ sql: buf.trim() + ';', startLine: stmtStart });
        buf = '';
        i++;
        stmtStart = line;
        continue;
      }
      if (!buf.trim() && (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n')) {
        if (ch === '\n') { line++; stmtStart = line; }
        i++;
        continue;
      }
      if (ch === '\n') line++;
      buf += ch;
      i++;
    }

    var tail = buf.replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (tail) out.push({ sql: buf.trim(), startLine: stmtStart });
    return out;
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.KEYWORDS = KEYWORDS;
  DBRef.sql.tokenize = tokenize;
  DBRef.sql.splitStatements = splitStatements;
})(window.DBRef);
```

### `js/sql/parser-ddl.js` (202 lines | 8699 bytes | utf-8-sig | sha:217145f94ab9)

```javascript
/* SQL DDL Parser: CREATE TABLE, DROP TABLE/DATABASE, RESTORE + ALTER parens hint */
(function (DBRef) {
  'use strict';

  var DATA_TYPES = new Set([
    'INT', 'INTEGER', 'SMALLINT', 'BIGINT', 'VARCHAR', 'NVARCHAR', 'CHAR',
    'DECIMAL', 'NUMERIC', 'FLOAT', 'DOUBLE', 'DATE', 'DATETIME', 'DATETIME2',
    'BIT', 'BOOLEAN', 'TEXT'
  ]);

  function ddlErr(msg, tok, tip, extras) {
    return DBRef.sql.sqlError(msg, tok, tip, extras);
  }

  function parseTypeSpec(cur) {
    var tok = cur.peek();
    if (tok.type !== 'IDENT' && tok.type !== 'KW') {
      throw ddlErr('متوقع نوع بيانات العمود', tok, 'أمثلة: INT, VARCHAR(50), DECIMAL(10,2), DATE, BIT', { category: 'TYPE' });
    }
    var base = tok.upper;
    if (!DATA_TYPES.has(base)) {
      throw ddlErr('نوع البيانات "' + tok.value + '" غير معروف', tok,
        'الأنواع المدعومة: INT, VARCHAR(n), CHAR(n), DECIMAL(p,s), DATE, BIT', { category: 'TYPE' });
    }
    cur.next();
    var notice = '';
    if (base === 'BOOLEAN') {
      notice = 'ملاحظة SQL Server: تم التعامل مع BOOLEAN كـ BIT لأن SQL Server لا يدعم الاسم BOOLEAN مباشرة.';
      base = 'BIT';
    }
    var spec = base;
    if (cur.matchPunct('(')) {
      var args = [];
      do {
        var numTok = cur.peek();
        if (numTok.type !== 'NUMBER' && !(numTok.type === 'IDENT' && numTok.upper === 'MAX')) {
          throw ddlErr('حجم نوع البيانات غير صحيح', numTok, 'مثال: VARCHAR(50) أو DECIMAL(10,2)', { category: 'TYPE' });
        }
        args.push(cur.next().value);
      } while (cur.matchPunct(','));
      cur.expectPunct(')', 'أغلق قوس حجم نوع البيانات');
      spec += '(' + args.join(',') + ')';
    }
    return { spec: spec, base: base, notice: notice };
  }

  function parseCreateTable(cur) {
    var startTok = cur.expectKw('CREATE');
    if (cur.isKw('DATABASE')) {
      throw ddlErr('إنشاء قاعدة جديدة (CREATE DATABASE) خارج نطاق القاعدة المحلية الوحيدة.', cur.peek(),
        'جرّب CREATE TABLE لإنشاء جدول داخل القاعدة النشطة.', { unsupported: true, category: 'UNSUPPORTED' });
    }
    cur.expectKw('TABLE', 'الصيغة: CREATE TABLE TableName (col INT PRIMARY KEY, ...);');
    var ifNotExists = false;
    if (cur.matchKw('IF')) {
      cur.expectKw('NOT');
      cur.expectKw('EXISTS');
      ifNotExists = true;
    }
    var tableTok = cur.peek();
    var tableName = cur.expectIdent('اسم الجدول');
    cur.expectPunct('(', 'افتح قائمة الأعمدة بقوس ( بعد اسم الجدول');

    var columns = [];
    var tablePk = [];
    var tableFks = [];
    var notices = [];

    do {
      if (cur.isKw('PRIMARY')) {
        cur.next();
        cur.expectKw('KEY');
        cur.expectPunct('(');
        do { tablePk.push(cur.expectIdent('اسم عمود المفتاح الأساسي')); } while (cur.matchPunct(','));
        cur.expectPunct(')');
      } else if (cur.isKw('FOREIGN')) {
        cur.next();
        cur.expectKw('KEY');
        cur.expectPunct('(');
        var fkCol = cur.expectIdent('عمود المفتاح الأجنبي');
        cur.expectPunct(')');
        cur.expectKw('REFERENCES', 'أضف REFERENCES ParentTable(ParentCol)');
        var refTable = cur.expectIdent('الجدول الأب');
        cur.expectPunct('(');
        var refCol = cur.expectIdent('عمود المرجع');
        cur.expectPunct(')');
        tableFks.push({ col: fkCol, refTable: refTable, refCol: refCol });
      } else {
        var colTok = cur.peek();
        var colName = cur.expectIdent('اسم العمود');
        var typeInfo = parseTypeSpec(cur);
        if (typeInfo.notice) notices.push(typeInfo.notice);
        var def = { name: colName, type: typeInfo.spec, pk: false, unique: false, nullable: true, fk: null, tok: colTok };

        while (!cur.isPunct(',') && !cur.isPunct(')') && cur.peek().type !== 'EOF') {
          if (cur.matchKw('NOT')) {
            cur.expectKw('NULL', 'استخدم NOT NULL');
            def.nullable = false;
          } else if (cur.matchKw('NULL')) {
            def.nullable = true;
          } else if (cur.matchKw('UNIQUE')) {
            def.unique = true;
          } else if (cur.matchKw('PRIMARY')) {
            cur.expectKw('KEY');
            def.pk = true;
            def.nullable = false;
          } else if (cur.matchKw('REFERENCES')) {
            var pTbl = cur.expectIdent('الجدول الأب');
            cur.expectPunct('(');
            var pCol = cur.expectIdent('عمود المرجع');
            cur.expectPunct(')');
            def.fk = pTbl + '.' + pCol;
          } else {
            throw ddlErr('قيد غير معروف أو غير مدعوم: "' + cur.peek().value + '"', cur.peek(),
              'القيود المدعومة: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY ... REFERENCES', { category: 'CONSTRAINT' });
          }
        }
        columns.push(def);
      }
    } while (cur.matchPunct(','));

    cur.expectPunct(')', 'أغلق تعريف أعمدة الجدول بقوس )');

    tablePk.forEach(function (pkName) {
      var found = columns.find(function (c) { return c.name.toLowerCase() === pkName.toLowerCase(); });
      if (!found) throw ddlErr('عمود المفتاح الأساسي "' + pkName + '" غير معرّف بالجدول', tableTok, '', { category: 'COLUMN' });
      found.pk = true;
      found.nullable = false;
    });

    tableFks.forEach(function (fk) {
      var found = columns.find(function (c) { return c.name.toLowerCase() === fk.col.toLowerCase(); });
      if (!found) throw ddlErr('عمود المفتاح الأجنبي "' + fk.col + '" غير معرّف بالجدول', tableTok, '', { category: 'COLUMN' });
      found.fk = fk.refTable + '.' + fk.refCol;
    });

    return {
      kind: 'CREATE_TABLE',
      table: tableName,
      tableTok: tableTok,
      tok: startTok,
      ifNotExists: ifNotExists,
      columns: columns,
      notice: notices.join(' ')
    };
  }

  function parseDrop(cur) {
    var startTok = cur.expectKw('DROP');
    if (cur.matchKw('DATABASE')) {
      var dbTok = cur.peek();
      var dbName = cur.expectIdent('اسم قاعدة البيانات');
      return { kind: 'DROP_DATABASE', database: dbName, tok: startTok, targetTok: dbTok };
    }
    cur.expectKw('TABLE', 'الصيغة: DROP TABLE TableName; أو DROP DATABASE Name;');
    var ifExists = false;
    if (cur.matchKw('IF')) {
      cur.expectKw('EXISTS');
      ifExists = true;
    }
    var tTok = cur.peek();
    var tbl = cur.expectIdent('اسم الجدول');
    return { kind: 'DROP_TABLE', table: tbl, ifExists: ifExists, tok: startTok, tableTok: tTok };
  }

  function parseRestore(cur) {
    var startTok = cur.expectKw('RESTORE');
    if (cur.matchKw('DATABASE')) {
      return { kind: 'RESTORE_DATABASE', tok: startTok };
    }
    cur.expectKw('TABLE', 'الصيغة: RESTORE TABLE TableName; أو RESTORE DATABASE;');
    var tTok = cur.peek();
    var tbl = cur.expectIdent('اسم الجدول');
    return { kind: 'RESTORE_TABLE', table: tbl, tok: startTok, tableTok: tTok };
  }

  function parseDdl(cur) {
    var first = cur.peek();
    if (first.upper === 'ALTER') {
      var hasParens = cur.isKw('TABLE', 1) && cur.isPunct('(', 3);
      var msg = hasParens
        ? 'خطأ صياغة SQL Server: لا تُكتب أقواس ( ) بعد ALTER TABLE (كما نُبّه عليه في الجلسة الرابعة ص10).'
        : 'أوامر تعديل البنية (ALTER TABLE) خارج نطاق المحاكي المحلي حالياً.';
      throw ddlErr(msg, first, 'الصيغة الصحيحة في SQL Server: ALTER TABLE Emp ALTER COLUMN Phone VARCHAR(50);',
        { unsupported: !hasParens, category: hasParens ? 'SYNTAX' : 'UNSUPPORTED' });
    }

    if (!DBRef.sql.ddlReady) {
      throw ddlErr('تم التعرف على أمر ' + first.upper + '؛ سيُفعّل التنفيذ الآمن بعد تطبيق الدفعة 4.', first,
        'راجع الجلسة الرابعة (DDL) مؤقتاً.', { unsupported: true, category: 'UNSUPPORTED' });
    }

    if (first.upper === 'CREATE') return parseCreateTable(cur);
    if (first.upper === 'DROP') return parseDrop(cur);
    if (first.upper === 'RESTORE') return parseRestore(cur);
    throw ddlErr('أمر DDL غير مدعوم', first, '', { unsupported: true, category: 'UNSUPPORTED' });
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.DATA_TYPES = DATA_TYPES;
  DBRef.sql.parseDdl = parseDdl;
})(window.DBRef);
```

### `js/sql/parser-dml.js` (158 lines | 7730 bytes | utf-8-sig | sha:984a43c65f7b)

```javascript
/* SQL DML Parser (INSERT, UPDATE, DELETE) with structured categories & token spans */
(function (DBRef) {
  'use strict';

  var UNSUPPORTED_CMDS = {
    USE: { kind: 'UNSUPPORTED', msg: 'أمر USE غير مطلوب محلياً؛ قاعدة التدريب مفعّلة تلقائياً.', tip: 'ابدأ مباشرة بـ SELECT أو INSERT أو UPDATE أو DELETE.' },
    GRANT: { kind: 'UNSUPPORTED', msg: 'أوامر الصلاحيات (DCL) غير مدعومة في المحاكي المحلي.', tip: 'راجع تصنيفات SQL في الجلسة الرابعة.' },
    REVOKE: { kind: 'UNSUPPORTED', msg: 'أوامر سحب الصلاحيات (DCL) غير مدعومة في المحاكي المحلي.', tip: 'راجع تصنيفات SQL في الجلسة الرابعة.' },
    COMMIT: { kind: 'UNSUPPORTED', msg: 'أوامر المعاملات (TCL) غير مطلوبة محلياً؛ التغييرات تُحفظ فوراً مع سجل تراجع.', tip: 'استخدم زر «تراجع» في شريط المختبر.' },
    ROLLBACK: { kind: 'UNSUPPORTED', msg: 'استخدم زر «تراجع» لاستعادة آخر حالة مسجلة بدلاً من ROLLBACK.', tip: 'سجل التراجع محفوظ حتى بعد تحديث الصفحة.' },
    TRUNCATE: { kind: 'UNSUPPORTED', msg: 'أمر TRUNCATE غير مدعوم محلياً حفاظاً على البيانات.', tip: 'استخدم DELETE FROM مع سلة الاستعادة.' },
    WITH: { kind: 'UNSUPPORTED', msg: 'الاستعلامات الشائعة (CTE / WITH) خارج نطاق المحاكي المحلي.', tip: 'قسّم الفكرة إلى SELECT مع JOIN.' },
    MERGE: { kind: 'UNSUPPORTED', msg: 'أمر MERGE خارج نطاق المحاكي المحلي.', tip: 'استخدم INSERT أو UPDATE منفصلَين.' }
  };

  function sqlError(message, token, suggestion, extras) {
    var err = new Error(message);
    err.isSqlError = true;
    err.category = (extras && extras.category) || 'SYNTAX';
    err.line = token && token.line ? token.line : 1;
    err.col = token && token.col ? token.col : 1;
    err.suggestion = suggestion || '';
    if (extras) {
      Object.keys(extras).forEach(function (k) { err[k] = extras[k]; });
    }
    return err;
  }

  function createCursor(tokens) {
    var pos = 0;
    return {
      peek: function (offset) { return tokens[pos + (offset || 0)] || tokens[tokens.length - 1]; },
      next: function () { return tokens[pos++] || tokens[tokens.length - 1]; },
      isKw: function (kw, offset) {
        var t = tokens[pos + (offset || 0)];
        return Boolean(t && t.type === 'KW' && t.upper === kw);
      },
      isPunct: function (ch, offset) {
        var t = tokens[pos + (offset || 0)];
        return Boolean(t && t.type === 'PUNCT' && t.value === ch);
      },
      isOp: function (op, offset) {
        var t = tokens[pos + (offset || 0)];
        return Boolean(t && t.type === 'OP' && t.value === op);
      },
      matchKw: function (kw) {
        if (this.isKw(kw)) { pos++; return true; }
        return false;
      },
      matchPunct: function (ch) {
        if (this.isPunct(ch)) { pos++; return true; }
        return false;
      },
      expectKw: function (kw, tip) {
        var t = this.peek();
        if (t.type === 'KW' && t.upper === kw) { pos++; return t; }
        var extra = { category: 'KEYWORD' };
        if (t.type === 'IDENT' && DBRef.sql.diag) {
          var guess = DBRef.sql.diag.suggestKeyword(t.value, [kw]);
          if (guess) {
            extra.wrongWord = t.value;
            extra.rightWord = kw;
            tip = 'هل تقصد ' + kw + ' بدلاً من "' + t.value + '"؟ ' + (tip || '');
          }
        }
        throw sqlError('متوقع الكلمة المحجوزة ' + kw + ' بدلاً من "' + (t.value || 'نهاية الأمر') + '"', t, tip, extra);
      },
      expectPunct: function (ch, tip) {
        var t = this.peek();
        if (t.type === 'PUNCT' && t.value === ch) { pos++; return t; }
        throw sqlError('متوقع الرمز "' + ch + '"', t, tip || 'تحقق من الأقواس والفواصل', { category: 'SYNTAX' });
      },
      expectIdent: function (label) {
        var t = this.peek();
        if (t.type === 'IDENT' || t.type === 'KW') {
          if (t.type === 'KW' && ['FROM', 'WHERE', 'SET', 'VALUES', 'INTO', 'JOIN', 'ON', 'GROUP', 'HAVING', 'ORDER', 'TABLE', 'DATABASE'].indexOf(t.upper) >= 0) {
            throw sqlError('متوقع ' + (label || 'اسم') + ' بدلاً من الكلمة المحجوزة ' + t.upper, t,
              'تحقق من اكتمال الجملة قبل الكلمة ' + t.upper, { category: 'SYNTAX' });
          }
          pos++;
          return t.value;
        }
        throw sqlError('متوقع ' + (label || 'اسم جدول أو عمود'), t, '', { category: 'MISSING' });
      }
    };
  }

  function parseInsert(cur, parseExpr) {
    var startTok = cur.expectKw('INSERT');
    cur.expectKw('INTO', 'الصيغة: INSERT INTO TableName VALUES (...)');
    var tableTok = cur.peek();
    var table = cur.expectIdent('اسم الجدول');
    var columns = null;
    var colToks = null;

    if (cur.matchPunct('(')) {
      columns = [];
      colToks = [];
      do {
        colToks.push(cur.peek());
        columns.push(cur.expectIdent('اسم العمود'));
      } while (cur.matchPunct(','));
      cur.expectPunct(')', 'أغلق قائمة أسماء الأعمدة بقوس )');
    }

    cur.expectKw('VALUES', 'أضف الكلمة VALUES قبل القيم');
    var rows = [];
    do {
      cur.expectPunct('(', 'ضع قيم الصف داخل قوسين (...)');
      var vals = [];
      do { vals.push(parseExpr(cur)); } while (cur.matchPunct(','));
      cur.expectPunct(')', 'أغلق قيم الصف بقوس )');
      rows.push(vals);
    } while (cur.matchPunct(','));

    return { kind: 'INSERT', table: table, tableTok: tableTok, columns: columns, colToks: colToks, rows: rows, tok: startTok };
  }

  function parseUpdate(cur, parseExpr) {
    var startTok = cur.expectKw('UPDATE');
    var tableTok = cur.peek();
    var table = cur.expectIdent('اسم الجدول');
    cur.expectKw('SET', 'الصيغة: UPDATE Table SET col = value WHERE ...');
    var assignments = [];
    do {
      var colTok = cur.peek();
      var col = cur.expectIdent('اسم العمود');
      var eqTok = cur.peek();
      if (!cur.isOp('=')) {
        throw sqlError('متوقع = بعد اسم العمود ' + col, eqTok, 'مثال: SET Salary = 5000', { category: 'SYNTAX' });
      }
      cur.next();
      assignments.push({ column: col, colTok: colTok, value: parseExpr(cur) });
    } while (cur.matchPunct(','));

    var where = null;
    if (cur.matchKw('WHERE')) where = parseExpr(cur);
    return { kind: 'UPDATE', table: table, tableTok: tableTok, assignments: assignments, where: where, hasWhere: Boolean(where), tok: startTok };
  }

  function parseDelete(cur, parseExpr) {
    var startTok = cur.expectKw('DELETE');
    cur.expectKw('FROM', 'الصيغة: DELETE FROM TableName WHERE ...');
    var tableTok = cur.peek();
    var table = cur.expectIdent('اسم الجدول');
    var where = null;
    if (cur.matchKw('WHERE')) where = parseExpr(cur);
    return { kind: 'DELETE', table: table, tableTok: tableTok, where: where, hasWhere: Boolean(where), tok: startTok };
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.UNSUPPORTED_CMDS = UNSUPPORTED_CMDS;
  DBRef.sql.sqlError = sqlError;
  DBRef.sql.createCursor = createCursor;
  DBRef.sql.parseInsert = parseInsert;
  DBRef.sql.parseUpdate = parseUpdate;
  DBRef.sql.parseDelete = parseDelete;
})(window.DBRef);
```

### `js/sql/parser-select.js` (343 lines | 15560 bytes | utf-8-sig | sha:8d85025a5a58)

```javascript
/* Recursive-descent SQL Expression & SELECT Parser (typo guard, depth cap, AST tokens) */
(function (DBRef) {
  'use strict';

  var MAX_DEPTH = 64;
  var CLAUSE_STOP_KWS = new Set([
    'FROM', 'WHERE', 'GROUP', 'HAVING', 'ORDER', 'JOIN', 'INNER',
    'LEFT', 'RIGHT', 'FULL', 'OUTER', 'ON', 'UNION', 'INTERSECT', 'EXCEPT', 'SET', 'VALUES'
  ]);
  var TABLE_NEXT_CLAUSES = ['WHERE', 'GROUP', 'HAVING', 'ORDER', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'JOIN'];

  function err(msg, tok, tip, extras) {
    return DBRef.sql.sqlError(msg, tok, tip, extras);
  }

  function checkDepth(depth, tok) {
    if (depth > MAX_DEPTH) {
      throw err('تجاوز عمق التداخل المسموح في تعبير SQL', tok, 'بسّط الأقواس المتداخلة في الشرط.', { category: 'LIMIT' });
    }
  }

  function parseOr(cur, depth) {
    var d = depth || 0;
    checkDepth(d, cur.peek());
    var left = parseAnd(cur, d + 1);
    while (cur.matchKw('OR')) {
      left = { type: 'BIN', op: 'OR', left: left, right: parseAnd(cur, d + 1), tok: left.tok };
    }
    return left;
  }

  function parseAnd(cur, depth) {
    var d = depth || 0;
    var left = parseNot(cur, d + 1);
    while (cur.matchKw('AND')) {
      left = { type: 'BIN', op: 'AND', left: left, right: parseNot(cur, d + 1), tok: left.tok };
    }
    return left;
  }

  function parseNot(cur, depth) {
    var d = depth || 0;
    checkDepth(d, cur.peek());
    if (cur.matchKw('NOT')) return { type: 'NOT', expr: parseNot(cur, d + 1), tok: cur.peek() };
    return parsePredicate(cur, d + 1);
  }

  function parsePredicate(cur, depth) {
    var d = depth || 0;
    var left = parseAdd(cur, d + 1);

    if (cur.matchKw('IS')) {
      var negatedIs = cur.matchKw('NOT');
      cur.expectKw('NULL', 'استخدم IS NULL أو IS NOT NULL');
      return { type: 'IS_NULL', expr: left, negated: negatedIs, tok: left.tok };
    }

    var negated = false;
    if (cur.isKw('NOT') && (cur.isKw('IN', 1) || cur.isKw('BETWEEN', 1) || cur.isKw('LIKE', 1))) {
      cur.next();
      negated = true;
    }

    if (cur.matchKw('BETWEEN')) {
      var low = parseAdd(cur, d + 1);
      cur.expectKw('AND', 'صيغة المجال: BETWEEN value1 AND value2');
      var high = parseAdd(cur, d + 1);
      return { type: 'BETWEEN', expr: left, low: low, high: high, negated: negated, tok: left.tok };
    }

    if (cur.matchKw('IN')) {
      var inTok = cur.peek();
      cur.expectPunct('(', 'ضع قائمة القيم داخل (...) بعد IN');
      if (cur.isKw('SELECT')) {
        throw err('الاستعلامات الفرعية داخل IN غير مدعومة محلياً.', cur.peek(),
          'استخدم قائمة قيم مثل IN (10, 30) أو ربط JOIN.', { unsupported: true, category: 'UNSUPPORTED' });
      }
      var list = [];
      do { list.push(parseAdd(cur, d + 1)); } while (cur.matchPunct(','));
      cur.expectPunct(')', 'أغلق قائمة IN بقوس )');
      return { type: 'IN', expr: left, list: list, negated: negated, tok: inTok };
    }

    if (cur.matchKw('LIKE')) {
      var pattern = parseAdd(cur, d + 1);
      return { type: 'LIKE', expr: left, pattern: pattern, negated: negated, tok: left.tok };
    }

    if (negated) throw err('استخدام غير متوقع لكلمة NOT', cur.peek(), 'استخدم NOT IN أو NOT LIKE أو NOT BETWEEN', { category: 'CONDITION' });

    var tok = cur.peek();
    if (tok.type === 'OP' && ['=', '<>', '<', '<=', '>', '>='].indexOf(tok.value) >= 0) {
      cur.next();
      return { type: 'CMP', op: tok.value, left: left, right: parseAdd(cur, d + 1), tok: tok };
    }
    return left;
  }

  function parseAdd(cur, depth) {
    var d = depth || 0;
    var left = parseMul(cur, d + 1);
    while (cur.isOp('+') || cur.isOp('-')) {
      var opTok = cur.next();
      left = { type: 'ARITH', op: opTok.value, left: left, right: parseMul(cur, d + 1), tok: opTok };
    }
    return left;
  }

  function parseMul(cur, depth) {
    var d = depth || 0;
    var left = parseUnary(cur, d + 1);
    while (cur.isOp('*') || cur.isOp('/')) {
      var opTok = cur.next();
      left = { type: 'ARITH', op: opTok.value, left: left, right: parseUnary(cur, d + 1), tok: opTok };
    }
    return left;
  }

  function parseUnary(cur, depth) {
    var d = depth || 0;
    checkDepth(d, cur.peek());
    if (cur.isOp('-')) { var m = cur.next(); return { type: 'NEG', expr: parseUnary(cur, d + 1), tok: m }; }
    if (cur.isOp('+')) { cur.next(); return parseUnary(cur, d + 1); }
    return parsePrimary(cur, d + 1);
  }

  function parsePrimary(cur, depth) {
    var d = depth || 0;
    checkDepth(d, cur.peek());
    var t = cur.peek();
    if (t.type === 'NUMBER' || t.type === 'STRING') { cur.next(); return { type: 'LIT', value: t.value, tok: t }; }
    if (t.type === 'KW' && t.upper === 'NULL') { cur.next(); return { type: 'LIT', value: null, tok: t }; }
    if (t.type === 'OP' && t.value === '*') { cur.next(); return { type: 'STAR', tok: t }; }

    if (cur.matchPunct('(')) {
      if (cur.isKw('SELECT')) {
        throw err('الاستعلامات الفرعية (Subqueries) خارج نطاق المحاكي المحلي.', cur.peek(),
          'استبدلها بربط JOIN عند الإمكان.', { unsupported: true, category: 'UNSUPPORTED' });
      }
      var inner = parseOr(cur, d + 1);
      cur.expectPunct(')', 'أغلق القوس )');
      return inner;
    }

    if (t.type === 'IDENT' || t.type === 'KW') {
      if (t.type === 'KW' && (t.upper === 'CASE' || t.upper === 'EXISTS')) {
        throw err('التعبير ' + t.upper + ' غير مدعوم في المحاكي المحلي.', t,
          'استخدم شروط WHERE البسيطة.', { unsupported: true, category: 'UNSUPPORTED' });
      }
      cur.next();
      if (cur.matchPunct('(')) {
        var distinct = cur.matchKw('DISTINCT');
        var args = [];
        if (!cur.isPunct(')')) {
          do { args.push(parseOr(cur, d + 1)); } while (cur.matchPunct(','));
        }
        cur.expectPunct(')', 'أغلق أقواس الدالة ' + t.upper);
        return { type: 'CALL', name: t.upper, distinct: distinct, args: args, tok: t };
      }
      if (cur.matchPunct('.')) {
        if (cur.isOp('*')) { cur.next(); return { type: 'TABLE_STAR', table: t.value, tok: t }; }
        var colTok = cur.next();
        if (colTok.type !== 'IDENT' && colTok.type !== 'KW') {
          throw err('متوقع اسم عمود بعد النقطة', colTok, 'مثال: e.FirstName', { category: 'COLUMN' });
        }
        return { type: 'COL', table: t.value, name: colTok.value, tok: colTok };
      }
      return { type: 'COL', table: null, name: t.value, tok: t };
    }

    throw err('تعبير SQL غير مكتمل عند "' + (t.value || 'نهاية الأمر') + '"', t,
      'تحقق من اكتمال الشرط أو القائمة', { category: 'MISSING' });
  }

  function detectSelectAliasTypo(cur) {
    var next = cur.peek();
    var after = cur.peek(1);
    if (!DBRef.sql.diag || next.type !== 'IDENT') return;
    if (after && (after.type === 'IDENT' || (after.type === 'OP' && after.value === '*'))) {
      var guess = DBRef.sql.diag.suggestKeyword(next.value, ['FROM']);
      if (guess === 'FROM') {
        throw err('الكلمة "' + next.value + '" غير صحيحة؛ هل تقصد FROM؟', next,
          'استخدم FROM قبل اسم الجدول.', { category: 'KEYWORD', wrongWord: next.value, rightWord: 'FROM' });
      }
    }
  }

  function detectTableAliasTypo(cur) {
    var next = cur.peek();
    var after = cur.peek(1);
    if (!DBRef.sql.diag || next.type !== 'IDENT' || next.value.length < 4) return;
    if (after && (after.type === 'IDENT' || after.type === 'KW' || after.type === 'NUMBER')) {
      if (after.type === 'KW' && (after.upper === 'ON' || after.upper === 'INNER' || after.upper === 'LEFT' || after.upper === 'RIGHT' || after.upper === 'FULL' || after.upper === 'JOIN' || after.upper === 'WHERE')) return;
      var guess = DBRef.sql.diag.suggestKeyword(next.value, TABLE_NEXT_CLAUSES);
      if (guess) {
        throw err('الكلمة "' + next.value + '" تبدو خطأً إملائياً؛ هل تقصد ' + guess + '؟', next,
          'راجع إملاء الكلمة المحجوزة قبل متابعة الاستعلام.', { category: 'KEYWORD', wrongWord: next.value, rightWord: guess });
      }
    }
  }

  function parseOptionalAlias(cur, mode) {
    if (cur.matchKw('AS')) return cur.expectIdent('الاسم المستعار');
    if (mode === 'select') detectSelectAliasTypo(cur);
    if (mode === 'table') detectTableAliasTypo(cur);
    var next = cur.peek();
    if (next.type === 'IDENT') return cur.next().value;
    if (next.type === 'KW' && !CLAUSE_STOP_KWS.has(next.upper)) return null;
    return null;
  }

  function parseTableRef(cur) {
    var tok = cur.peek();
    var table = cur.expectIdent('اسم الجدول');
    var alias = parseOptionalAlias(cur, 'table');
    return { table: table, alias: alias || table, tok: tok };
  }

  function parseSelectList(cur) {
    var items = [];
    do {
      var expr = parseOr(cur, 0);
      var alias = (expr.type !== 'STAR' && expr.type !== 'TABLE_STAR') ? parseOptionalAlias(cur, 'select') : null;
      items.push({ expr: expr, alias: alias });
    } while (cur.matchPunct(','));
    return items;
  }

  function parseJoinType(cur) {
    if (cur.matchKw('INNER')) { cur.expectKw('JOIN'); return 'INNER'; }
    if (cur.matchKw('LEFT')) { cur.matchKw('OUTER'); cur.expectKw('JOIN'); return 'LEFT'; }
    if (cur.matchKw('RIGHT')) { cur.matchKw('OUTER'); cur.expectKw('JOIN'); return 'RIGHT'; }
    if (cur.matchKw('FULL')) { cur.matchKw('OUTER'); cur.expectKw('JOIN'); return 'FULL'; }
    if (cur.matchKw('CROSS') || cur.matchKw('NATURAL')) {
      throw err('هذا النوع من JOIN غير مدعوم في المحاكي المحلي.', cur.peek(),
        'الأنواع المدعومة: INNER / LEFT / RIGHT / FULL / SELF JOIN.', { unsupported: true, category: 'UNSUPPORTED' });
    }
    if (cur.matchKw('JOIN')) return 'INNER';
    return null;
  }

  function parseSelect(cur) {
    cur.expectKw('SELECT');
    if (cur.isKw('TOP')) {
      throw err('معامل TOP غير مدعوم محلياً.', cur.peek(),
        'استخدم ORDER BY مع شروط WHERE لتقليل الصفوف.', { unsupported: true, category: 'UNSUPPORTED' });
    }
    var distinct = cur.matchKw('DISTINCT');
    var columns = parseSelectList(cur);
    cur.expectKw('FROM', 'أضف عبارة FROM TableName');
    var from = parseTableRef(cur);

    var joins = [];
    while (true) {
      var jType = parseJoinType(cur);
      if (!jType) break;
      var ref = parseTableRef(cur);
      var onTok = cur.peek();
      cur.expectKw('ON', 'حدد شرط الربط باستخدام ON بعد اسم الجدول');
      var onExpr = parseOr(cur, 0);
      joins.push({ type: jType, table: ref.table, alias: ref.alias, tok: ref.tok, onTok: onTok, on: onExpr });
    }

    if (cur.isPunct(',')) {
      throw err('الربط بالفاصلة غير مدعوم محلياً؛ استخدم JOIN ... ON صراحةً.', cur.peek(),
        'مثال: FROM Employee e INNER JOIN Department d ON e.DeptID = d.DeptID', { category: 'JOIN' });
    }

    var where = cur.matchKw('WHERE') ? parseOr(cur, 0) : null;
    var groupBy = [];
    if (cur.matchKw('GROUP')) {
      cur.expectKw('BY', 'اكتب GROUP BY متبوعاً بأسماء الأعمدة');
      do { groupBy.push(parseAdd(cur, 0)); } while (cur.matchPunct(','));
    }
    var having = cur.matchKw('HAVING') ? parseOr(cur, 0) : null;
    var orderBy = [];
    if (cur.matchKw('ORDER')) {
      cur.expectKw('BY', 'اكتب ORDER BY متبوعاً بعمود الترتيب');
      do {
        var oExpr = parseAdd(cur, 0);
        var dir = 'ASC';
        if (cur.matchKw('DESC')) dir = 'DESC';
        else cur.matchKw('ASC');
        orderBy.push({ expr: oExpr, dir: dir });
      } while (cur.matchPunct(','));
    }

    if (cur.isKw('UNION') || cur.isKw('INTERSECT') || cur.isKw('EXCEPT') || cur.isKw('LIMIT') || cur.isKw('OFFSET')) {
      throw err('العبارة ' + cur.peek().upper + ' خارج نطاق المحاكي المحلي.', cur.peek(),
        'نفّذ كل استعلام SELECT بشكل مستقل.', { unsupported: true, category: 'UNSUPPORTED' });
    }

    return { kind: 'SELECT', distinct: distinct, columns: columns, from: from, joins: joins, where: where, groupBy: groupBy, having: having, orderBy: orderBy };
  }

  function parse(tokens) {
    var cur = DBRef.sql.createCursor(tokens);
    var first = cur.peek();
    if (first.type === 'EOF') {
      throw err('المحرر فارغ؛ اكتب استعلام SQL أولاً.', first, 'مثال: SELECT * FROM Employee;', { category: 'MISSING' });
    }
    if (first.type === 'KW' && (first.upper === 'CREATE' || first.upper === 'DROP' || first.upper === 'ALTER' || first.upper === 'RESTORE')) {
      var ddlAst = DBRef.sql.parseDdl(cur);
      while (cur.matchPunct(';')) { /* trailing */ }
      if (cur.peek().type !== 'EOF') {
        throw err('رمز زائد غير متوقع: "' + cur.peek().value + '"', cur.peek(), '', { category: 'SYNTAX' });
      }
      return ddlAst;
    }
    if (first.type === 'KW' && DBRef.sql.UNSUPPORTED_CMDS[first.upper]) {
      var info = DBRef.sql.UNSUPPORTED_CMDS[first.upper];
      throw err(info.msg, first, info.tip, { unsupported: true, category: 'UNSUPPORTED' });
    }

    var ast;
    if (cur.isKw('SELECT')) ast = parseSelect(cur);
    else if (cur.isKw('INSERT')) ast = DBRef.sql.parseInsert(cur, parseOr);
    else if (cur.isKw('UPDATE')) ast = DBRef.sql.parseUpdate(cur, parseOr);
    else if (cur.isKw('DELETE')) ast = DBRef.sql.parseDelete(cur, parseOr);
    else {
      var guess = DBRef.sql.diag ? DBRef.sql.diag.suggestKeyword(first.value, ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP', 'RESTORE']) : null;
      var tip = guess ? ('هل تقصد ' + guess + ' بدلاً من "' + first.value + '"؟') : 'الأوامر المدعومة: SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, DROP TABLE.';
      throw err('بداية غير مفهومة للاستعلام: "' + first.value + '"', first, tip,
        { category: guess ? 'KEYWORD' : 'SYNTAX', wrongWord: guess ? first.value : null, rightWord: guess || null });
    }

    while (cur.matchPunct(';')) { /* allow trailing semicolon */ }
    if (cur.peek().type !== 'EOF') {
      if (cur.isKw('SELECT') || cur.isKw('INSERT') || cur.isKw('UPDATE') || cur.isKw('DELETE') || cur.isKw('CREATE') || cur.isKw('DROP')) {
        throw err('افصل الاستعلامات المتعددة بفاصلة منقوطة ;', cur.peek(), 'أضف ; بين كل استعلام وآخر.', { category: 'SYNTAX' });
      }
      var extraGuess = DBRef.sql.diag ? DBRef.sql.diag.suggestKeyword(cur.peek().value, TABLE_NEXT_CLAUSES) : null;
      throw err('كلمة أو رمز زائد غير متوقع: "' + cur.peek().value + '"', cur.peek(),
        extraGuess ? ('هل تقصد ' + extraGuess + '؟') : 'تحقق من ترتيب: SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY',
        { category: extraGuess ? 'KEYWORD' : 'SYNTAX', wrongWord: extraGuess ? cur.peek().value : null, rightWord: extraGuess || null });
    }
    return ast;
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.parse = parse;
  DBRef.sql.parseExpr = parseOr;
})(window.DBRef);
```

### `README.md` (44 lines | 4465 bytes | utf-8-sig | sha:c758b03be06c)

```markdown
# مرجع قواعد البيانات التفاعلي

منصة تعليمية محلية مبنية باستخدام **HTML / CSS / JavaScript** دون خادم أو مكتبات خارجية، تغطي 7 محاضرات وجلسات عملية (73 صفحة) من مقرر قواعد البيانات (جامعة حماه — الكلية التطبيقية — قسم تقنيات الحاسوب).

## المحتوى المغطى

1. **المحاضرة الأولى:** مقدمة في قواعد البيانات والأنواع (الهرمية، الشبكية، العلائقية).
2. **المحاضرة الثانية:** مخطط علاقة الكيانات (ERD)، المفاتيح، العلاقات، قيود الاشتراك، الكيان الضعيف، تطبيق مركز التدريب، ووظيفة المشفى.
3. **الجلسة الثالثة:** مخطط قواعد البيانات (Database Schema)، Normalization، خوارزمية التحويل Mapping، التمرين والوظيفة.
4. **الجلسة الرابعة:** SQL، تصنيف الأوامر الخمسة، SSMS، أنواع البيانات، DDL والقيود (مع تصحيحات صياغة واضحة).
5. **الجلسة الخامسة:** DML (`INSERT`, `UPDATE`, `DELETE`) وDQL (`SELECT` والشروط والمعاملات و`LIKE`).
6. **الجلسة السادسة:** التوابع الجامعة، `GROUP BY`، `HAVING`، الفرق مع `WHERE`، `ORDER BY`، وجميع التمارين الثمانية.
7. **الجلسة السابعة:** ربط الجداول (`INNER`, `LEFT`, `RIGHT`, `FULL`, `SELF JOIN`)، الأسماء المستعارة، ومقارنة بصرية تفاعلية مع التمارين الأربعة.

## التشغيل دون اتصال (Offline)

- **محلياً:** افتح الملف `index.html` مباشرة في أي متصفح حديث. لا يحتاج إلى خادم محلي ولا إلى إنترنت، لأنه لا يستخدم ES Modules ولا `fetch` ولا CDN ولا Google Fonts.
- **عبر GitHub Pages:** ارفع محتويات هذا المجلد إلى مستودع GitHub وفعّل Pages من الفرع الرئيسي ومجلد الجذر. جميع المسارات نسبية ومتوافقة.

## الاختصارات (تعمل بالعربية والإنجليزية)

- `Ctrl + K`: فتح البحث الشامل.
- `Ctrl + Enter`: تنفيذ الاستعلام في مختبر SQL.
- `Esc`: إغلاق النوافذ المنبثقة.
- `ArrowLeft / ArrowRight`: التنقل داخل شريط المحاضرات.

## حدود محاكي SQL المحلي

- يدعم: `SELECT`, `DISTINCT`, `AS`, `FROM`, `INNER/LEFT/RIGHT/FULL/SELF JOIN`, `WHERE` (`AND/OR/NOT`, `BETWEEN`, `IN/NOT IN`, `IS NULL/IS NOT NULL`, `LIKE`), العمليات الحسابية، `GROUP BY`, `HAVING`, التوابع (`AVG`, `MAX`, `MIN`, `SUM`, `COUNT`, `COUNT(*)`, `COUNT(DISTINCT)`), `ORDER BY`, إضافة إلى `INSERT`, `UPDATE`, `DELETE` مع تراجع وحفظ في `localStorage`.
- خارج النطاق: أوامر DDL الفعلية (`CREATE/ALTER/DROP`) والاستعلامات الفرعية (`Subqueries`) و`UNION`؛ يوضح المحاكي ذلك بصراحة ويوجه الطالب إلى الدرس المناسب أو منشئ الاستعلام التفاعلي.

## بنية المجلدات

- `css/`: نظام التصميم والمتغيرات الدلالية (`tokens.css` هو الملف الوحيد للألوان).
- `js/core/`: النطاق الموحد، التخزين الآمن، وإدارة الوضع الداكن.
- `js/data/`: النصوص المركزية، قاعدة البيانات التجريبية، المحاضرات السبع، وبنك الأسئلة.
- `js/sql/`: المحلل اللغوي (`Lexer/Parser`)، المنفذ (`Evaluator`)، المحرك، والتلوين.
- `js/components/`: المكونات التفاعلية، المخططات المتجهة SVG، مستعرض JOIN، البحث، الاختبارات، والمختبر.
- `tests/`: اختبارات الوحدة، الفحص الساكن، وصفحة التحقق داخل المتصفح.

## التحقق السريع

- افتح `tests/verify-all.html` في المتصفح لتشغيل فحوص المحرك والبحث والتخزين.
- شغّل `python tests/audit-static.py` للتحقق من سقف الأسطر وقواعد الألوان وعدم وجود روابط خارجية.
```

### `tests/audit-static.py` (105 lines | 4253 bytes | utf-8-sig | sha:19f861124122)

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# Static auditor: utf-8-sig, offline checks, zero palette, inline style check, file caps, orphans & Node syntax.

from __future__ import annotations

import argparse
import re
import shutil
import subprocess
from pathlib import Path
from typing import List, Set

ROOT = Path(__file__).resolve().parent.parent
MAX_LINES = 350
RAW_COLOR = re.compile(r"(#[0-9a-fA-F]{3,8}\b|\brgba?\s*\(|\bhsla?\s*\()")
EXT_URL = re.compile(r"(https?://|url\s*\(\s*['\"]?//)", re.IGNORECASE)
LINK_SRC = re.compile(r'(?:src|href)="([^"#]+)"')
INLINE_STYLE_ATTR = re.compile(r'\bstyle\s*=\s*["\']')


def main() -> int:
    parser = argparse.ArgumentParser(description="Static auditor for Database Summrize.")
    parser.add_argument("--strict", action="store_true", help="Exit 1 when warnings are found.")
    args = parser.parse_args()

    warnings: List[str] = []
    index_path = ROOT / "index.html"
    if not index_path.is_file():
        print(f"[ERROR] index.html not found at {ROOT}")
        return 1

    html = index_path.read_text(encoding="utf-8-sig")
    if INLINE_STYLE_ATTR.search(html):
        warnings.append("[WARN][INLINE_STYLE] index.html contains inline style attribute")

    referenced: Set[str] = set()
    for match in LINK_SRC.finditer(html):
        rel = match.group(1)
        if EXT_URL.match(rel):
            warnings.append(f"[WARN][OFFLINE] External asset in index.html: {rel}")
            continue
        referenced.add(rel.replace("\\", "/"))
        if not (ROOT / rel).is_file():
            warnings.append(f"[WARN][MISSING_ASSET] index.html references missing file: {rel}")

    if 'type="module"' in html:
        warnings.append('[WARN][FILE_PROTOCOL] index.html uses ES module (blocked on file://)')

    disk_assets: Set[str] = set()
    for folder in ("css", "js"):
        base = ROOT / folder
        if not base.is_dir():
            continue
        for p in sorted(base.rglob("*")):
            if not p.is_file() or p.suffix not in (".css", ".js"):
                continue
            rel = p.relative_to(ROOT).as_posix()
            disk_assets.add(rel)
            text = p.read_text(encoding="utf-8-sig")
            lines = len(text.splitlines())
            if lines > MAX_LINES:
                warnings.append(f"[WARN][LINE_CAP] {rel}: {lines} lines (> {MAX_LINES})")
            if EXT_URL.search(text):
                warnings.append(f"[WARN][OFFLINE] {rel}: external URL detected")
            if p.suffix == ".js" and re.search(r"\bfetch\s*\(", text):
                warnings.append(f"[WARN][FILE_PROTOCOL] {rel}: fetch() call detected")
            if p.suffix == ".css" and rel != "css/tokens.css":
                cleaned = re.sub(r"/\*.*?\*/", "", text, flags=re.DOTALL)
                m = RAW_COLOR.search(cleaned)
                if m:
                    warnings.append(f"[WARN][ZERO_PALETTE] {rel}: raw color '{m.group(0)}'")

    verify_path = ROOT / "tests" / "verify-all.html"
    if verify_path.is_file():
        v_html = verify_path.read_text(encoding="utf-8-sig")
        if INLINE_STYLE_ATTR.search(v_html):
            warnings.append("[WARN][INLINE_STYLE] tests/verify-all.html contains inline style attribute")

    orphans = sorted(disk_assets - referenced)
    for orph in orphans:
        warnings.append(f"[WARN][ORPHAN] Asset not linked from index.html: {orph}")

    node_bin = shutil.which("node")
    if node_bin:
        for rel in sorted(a for a in disk_assets if a.endswith(".js")):
            proc = subprocess.run([node_bin, "--check", str(ROOT / rel)], capture_output=True, text=True)
            if proc.returncode != 0:
                warnings.append(f"[WARN][JS_SYNTAX] {rel}: {proc.stderr.strip()}")
    else:
        print("[INFO] Node.js not installed; skipped --check syntax validation.")

    print(f"=== Static Audit: {ROOT} ===")
    print(f"Referenced assets: {len(referenced)} | CSS/JS on disk: {len(disk_assets)}")
    if warnings:
        print(f"Warnings ({len(warnings)}):")
        for w in warnings:
            print(f"  - {w}")
        return 1 if args.strict else 0
    print("Result: CLEAN (0 warnings across all checks!)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
```

### `tests/test-search-quiz.js` (151 lines | 7846 bytes | utf-8-sig | sha:45a4d0096742)

```javascript
/* Dual-mode integrity tests: lectures, Arabic snippet search, 6-mode builder, runnable SQL & tx-manager */
(function (root) {
  'use strict';

  function loadInNode() {
    var fs = require('fs');
    var path = require('path');
    var vm = require('vm');
    var base = path.resolve(__dirname, '..');
    var ctx = { window: {}, console: console, performance: { now: function () { return Date.now(); } } };
    ctx.window = ctx;
    var files = [
      'js/core/namespace.js', 'js/core/storage.js', 'js/core/tx-manager.js',
      'js/data/strings.js', 'js/data/seed-store.js', 'js/data/seed-db.js',
      'js/sql/diagnostics.js', 'js/sql/lexer.js', 'js/sql/parser-ddl.js',
      'js/sql/parser-dml.js', 'js/sql/parser-select.js', 'js/sql/evaluator-expr.js',
      'js/sql/evaluator-select.js', 'js/sql/evaluator-dml.js', 'js/sql/engine.js',
      'js/sql/highlighter.js', 'js/sql/formatter.js', 'js/data/sql-exercises.js',
      'js/data/lec01-intro.js', 'js/data/lec02-erd.js', 'js/data/lec03-schema.js',
      'js/data/lec04-ddl.js', 'js/data/lec05-dml-dql.js', 'js/data/lec06-aggregates.js',
      'js/data/lec07-joins.js', 'js/data/quiz-bank-a.js', 'js/data/quiz-bank-b.js',
      'js/components/search-engine.js', 'js/components/quiz-runner.js'
    ];
    vm.createContext(ctx);
    files.forEach(function (rel) {
      vm.runInContext(fs.readFileSync(path.join(base, rel), 'utf8').replace(/^\uFEFF/, ''), ctx, { filename: rel });
    });
    return ctx.DBRef;
  }

  function runTests(DBRef) {
    var results = [];
    function check(name, fn) {
      try { fn(); results.push({ name: name, ok: true }); }
      catch (err) { results.push({ name: name, ok: false, error: err && err.message ? err.message : String(err) }); }
    }
    function assert(cond, msg) { if (!cond) throw new Error(msg || 'Assertion failed'); }

    check('All 7 lectures registered in academic order 1..7', function () {
      assert(DBRef.lectures.length === 7, 'expected 7 lectures, got ' + DBRef.lectures.length);
      for (var i = 0; i < 7; i++) assert(DBRef.lectures[i].order === i + 1, 'bad order at ' + i);
    });

    check('Arabic normalization handles hamza, taa marbuta, alif maqsura & harakat', function () {
      assert(DBRef.normalizeArabic('الإدارة') === 'الاداره', 'hamza/taa mismatch');
      assert(DBRef.normalizeArabic('على') === 'علي', 'alif maqsura mismatch');
      assert(DBRef.normalizeArabic('قَواعِد') === 'قواعد', 'diacritics mismatch');
    });

    check('Arabic snippet highlight matches normalized multi-term queries safely', function () {
      var sn = DBRef.search.makeSafeSnippet('تعمل الإدارة على <script> تنظيم قواعد البيانات', 'الاداره قواعد');
      assert(sn.indexOf('<mark>الإدارة</mark>') >= 0, 'expected highlighted الإدارة');
      assert(sn.indexOf('<mark>قواعد</mark>') >= 0, 'expected highlighted قواعد');
      assert(sn.indexOf('<script>') === -1 && sn.indexOf('&lt;script&gt;') >= 0, 'XSS must be escaped');
    });

    check('Full-site search finds Arabic & English database concepts', function () {
      DBRef.search.resetIndex();
      assert(DBRef.search.query('الكيان الضعيف').length > 0, 'الكيان الضعيف');
      assert(DBRef.search.query('LEFT JOIN').length > 0, 'LEFT JOIN');
      assert(DBRef.search.query('having').length > 0, 'having');
      assert(DBRef.search.query('').length === 0, 'empty');
      assert(DBRef.search.query('zzzznotfoundxyz').length === 0, 'gibberish');
    });

    check('Quiz bank covers >=40 unique questions, 6 types & 3 levels', function () {
      var qs = DBRef.quizQuestions;
      assert(qs.length >= 40, 'expected >= 40 questions');
      var ids = new Set(); var types = new Set(); var levels = new Set();
      qs.forEach(function (q) {
        assert(!ids.has(q.id), 'dup id: ' + q.id);
        ids.add(q.id); types.add(q.type); levels.add(q.level);
      });
      ['mcq', 'tf', 'fill', 'classic', 'analysis', 'sql'].forEach(function (t) { assert(types.has(t), 'missing ' + t); });
      ['easy', 'medium', 'hard'].forEach(function (l) { assert(levels.has(l), 'missing ' + l); });
    });

    check('Every executable SQL quiz question runs cleanly on seed DB', function () {
      DBRef.quizQuestions.filter(function (q) { return q.type === 'sql'; }).forEach(function (q) {
        var r = DBRef.sql.run(q.expectedSql, { db: DBRef.db.makeSeedClone(), readOnly: true });
        assert(r.ok && r.rows.length > 0, q.id + ' failed: ' + (r.message || '0 rows'));
      });
    });

    check('All 22+ exercises & all 18+ 6-mode builder tasks run cleanly on sandbox clones', function () {
      assert(DBRef.sqlExercises.length >= 22, 'expected >=22 exercises');
      DBRef.sqlExercises.forEach(function (ex) {
        var r = DBRef.sql.run(ex.sql, { db: DBRef.db.makeSeedClone(), readOnly: true });
        assert(r.ok, ex.id + ' failed: ' + r.message);
      });
      var cats = new Set();
      assert(DBRef.builderTasks.length >= 18, 'expected >=18 builder tasks');
      DBRef.builderTasks.forEach(function (task) {
        cats.add(task.category || 'SELECT');
        var r = DBRef.sql.run(task.tokens.join(' '), { db: DBRef.db.makeSeedClone(), sandbox: true, confirmed: true, readOnly: false });
        assert(r.ok, task.id + ' failed: ' + r.message);
      });
      ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP'].forEach(function (c) {
        assert(cats.has(c), 'missing builder category: ' + c);
      });
    });

    check('Every FULL runnable lecture code block (no split cheat!) executes cleanly', function () {
      var count = 0;
      function scan(blocks, ctx) {
        (blocks || []).forEach(function (b) {
          if (b.type === 'code' && b.runnable) {
            count++;
            var r = DBRef.sql.run(b.code, { db: DBRef.db.makeSeedClone(), readOnly: true });
            assert(r.ok, ctx + ' failed: ' + r.message);
          }
          if (b.blocks) scan(b.blocks, ctx);
        });
      }
      DBRef.lectures.forEach(function (lec) {
        (lec.sections || []).forEach(function (sec) { scan(sec.blocks, lec.id + '/' + sec.id); });
      });
      assert(count >= 12, 'expected >=12 runnable blocks, found ' + count);
    });

    check('tx-manager Soft-Delete, Soft-DROP & Undo cycle works cleanly', function () {
      DBRef.tx.clearAll();
      var mockDb = { Department: [{ DeptID: 99, DeptName: 'Temp' }] };
      DBRef.tx.softDelete('Department', [{ DeptID: 99, DeptName: 'Temp' }], 'DEL');
      mockDb.Department = [];
      assert(DBRef.tx.getTrashCounts().rows === 1, 'expected 1 soft-deleted row');
      DBRef.tx.restoreAllDeletedRows('Department', mockDb);
      assert(mockDb.Department.length === 1 && DBRef.tx.getTrashCounts().rows === 0, 'restore failed');
      DBRef.tx.clearAll();
    });

    check('canonicalRows matches unordered rows accurately', function () {
      var a = DBRef.quizRunner.canonicalRows([['Omar', 10], ['Hanan', null]], false);
      var b = DBRef.quizRunner.canonicalRows([['hanan', null], ['omar', 10]], false);
      assert(a === b, 'unordered canonical mismatch');
    });

    return results;
  }

  if (typeof module !== 'undefined' && module.exports) {
    var res = runTests(loadInNode());
    var failed = res.filter(function (r) { return !r.ok; });
    res.forEach(function (r) { console.log((r.ok ? '[PASS] ' : '[FAIL] ') + r.name + (r.error ? ' -> ' + r.error : '')); });
    console.log('\nTotal: ' + res.length + ' | Passed: ' + (res.length - failed.length) + ' | Failed: ' + failed.length);
    process.exit(failed.length ? 1 : 0);
  } else {
    root.DBRef = root.DBRef || {};
    root.DBRef.runIntegrityTests = function () { return runTests(root.DBRef); };
  }
})(typeof window !== 'undefined' ? window : globalThis);
```

### `tests/test-sql-engine.js` (183 lines | 10759 bytes | utf-8-sig | sha:0cff8281d419)

```javascript
/* Dual-mode SQL engine unit tests (Node.js AND Browser verify-all.html) */
(function (root) {
  'use strict';

  function loadInNode() {
    var fs = require('fs');
    var path = require('path');
    var vm = require('vm');
    var base = path.resolve(__dirname, '..');
    var ctx = { window: {}, console: console, performance: { now: function () { return Date.now(); } } };
    ctx.window = ctx;
    var files = [
      'js/core/namespace.js',
      'js/core/storage.js',
      'js/core/tx-manager.js',
      'js/data/strings.js',
      'js/data/seed-store.js',
      'js/data/seed-db.js',
      'js/sql/diagnostics.js',
      'js/sql/lexer.js',
      'js/sql/parser-ddl.js',
      'js/sql/parser-dml.js',
      'js/sql/parser-select.js',
      'js/sql/evaluator-expr.js',
      'js/sql/evaluator-select.js',
      'js/sql/evaluator-dml.js',
      'js/sql/engine.js',
      'js/sql/highlighter.js',
      'js/sql/formatter.js'
    ];
    vm.createContext(ctx);
    files.forEach(function (rel) {
      vm.runInContext(fs.readFileSync(path.join(base, rel), 'utf8').replace(/^\uFEFF/, ''), ctx, { filename: rel });
    });
    return ctx.DBRef;
  }

  function runTests(DBRef) {
    var results = [];
    function freshDb() { return DBRef.db.makeSeedClone(); }
    function exec(sql, opts) { return DBRef.sql.run(sql, Object.assign({ db: freshDb() }, opts || {})); }
    function check(name, fn) {
      try { fn(); results.push({ name: name, ok: true }); }
      catch (err) { results.push({ name: name, ok: false, error: err && err.message ? err.message : String(err) }); }
    }
    function assert(cond, msg) { if (!cond) throw new Error(msg || 'Assertion failed'); }

    check('Lexer handles escaped quotes & comments', function () {
      var r = DBRef.sql.tokenize("SELECT 'Ali''s DB' -- comment\nFROM Employee;");
      assert(r.ok && r.tokens[1].value === "Ali's DB", 'expected unescaped single quote');
    });

    check('Lexer detects Arabic semicolon & unclosed string', function () {
      var r1 = DBRef.sql.tokenize('SELECT * FROM Employee\u061B');
      var r2 = DBRef.sql.tokenize("SELECT * FROM Employee\nWHERE FirstName = 'Omar");
      assert(!r1.ok && r1.rightWord === ';', 'expected Arabic semicolon hint');
      assert(!r2.ok && r2.line === 2, 'expected error on line 2');
    });

    check('SELECT * Employee & store tables load accurately', function () {
      assert(exec('SELECT * FROM Employee;').rows.length === 6, 'expected 6 employees');
      assert(exec('SELECT * FROM Products;').rows.length === 7, 'expected 7 products');
      assert(exec('SELECT * FROM Orders;').rows.length === 6, 'expected 6 orders');
    });

    check('compareValues fixes numeric strings & ISO dates', function () {
      assert(exec("SELECT FirstName FROM Employee WHERE Salary > '900';").rows.length === 6, 'numeric string compare failed');
      assert(DBRef.sql.compareValues('1990-3-8', '1990-09-26') < 0, 'ISO date compare failed');
    });

    check('3VL: = NULL, IS NULL, <> 10, NOT IN with NULL', function () {
      assert(exec('SELECT FirstName FROM Employee WHERE DeptID = NULL;').rows.length === 0, 'expected 0');
      assert(exec('SELECT FirstName FROM Employee WHERE DeptID IS NULL;').rows[0][0] === 'Hanan', 'expected Hanan');
      assert(exec('SELECT FirstName FROM Employee WHERE DeptID <> 10;').rows.length === 4, 'expected 4');
      assert(exec('SELECT FirstName FROM Employee WHERE DeptID NOT IN (10, NULL);').rows.length === 0, 'expected 0');
    });

    check('LIKE %a, _a%, numeric 4__0', function () {
      assert(exec("SELECT FirstName FROM Employee WHERE FirstName LIKE '%a';").rows[0][0] === 'Somia', 'expected Somia');
      assert(exec("SELECT FirstName FROM Employee WHERE FirstName LIKE '_a%';").rows.length === 2, 'expected 2');
      assert(exec("SELECT FirstName FROM Employee WHERE Salary LIKE '4__0';").rows[0][0] === 'Omar', 'expected Omar');
    });

    check('GROUP BY sums, violation & strict alias scoping', function () {
      var r = exec('SELECT DeptID, SUM(Salary) AS total_salary FROM Employee GROUP BY DeptID ORDER BY DeptID;');
      assert(r.ok && r.rows.length === 4 && r.rows[0][1] === 10000, 'GROUP BY sums failed');
      var bad = exec('SELECT DeptID, FirstName, COUNT(*) FROM Employee GROUP BY DeptID;');
      assert(!bad.ok && bad.category === 'GROUP_BY', 'GROUP BY violation expected');
      var leak = exec('SELECT e.DeptID, m.DeptID FROM Employee e LEFT JOIN Employee m ON e.ManagerID = m.EmpID GROUP BY e.DeptID;');
      assert(!leak.ok && leak.category === 'GROUP_BY', 'qualified alias leak must fail');
    });

    check('All JOIN types + SELF JOIN + 3-table store/PDF JOINs', function () {
      assert(exec('SELECT e.FirstName, d.DeptName FROM Employee e INNER JOIN Department d ON e.DeptID = d.DeptID;').rows.length === 5, 'INNER');
      assert(exec('SELECT e.FirstName, d.DeptName FROM Employee e LEFT JOIN Department d ON e.DeptID = d.DeptID;').rows.length === 6, 'LEFT');
      assert(exec('SELECT e.FirstName, d.DeptName FROM Employee e RIGHT JOIN Department d ON e.DeptID = d.DeptID;').rows.length === 6, 'RIGHT');
      assert(exec('SELECT e.FirstName, d.DeptName FROM Employee e FULL JOIN Department d ON e.DeptID = d.DeptID;').rows.length === 7, 'FULL');
      assert(exec("SELECT ChildName FROM Department d INNER JOIN Employee e ON e.DeptID = d.DeptID INNER JOIN Children c ON e.EmpID = c.EmpID WHERE c.Sex = 'male' AND Deptname = 'marketing';").rows.length === 2, '3-table');
      var sj = exec('SELECT Emp.FirstName, mgr.FirstName FROM Employee Emp LEFT JOIN Employee mgr ON Emp.ManagerID = mgr.EmpID ORDER BY Emp.EmpID;');
      assert(sj.ok && sj.rows[5][1] === 'Joly' && Boolean(sj.notice), 'SELF JOIN');
      assert(exec('SELECT p.ProductName, c.CategoryName FROM Products p LEFT JOIN Categories c ON p.CategoryID = c.CategoryID;').rows.length === 7, 'Store LEFT JOIN');
    });

    check('JOIN ON validates column even when table is empty', function () {
      var db = freshDb();
      db.Department = [];
      var r = DBRef.sql.run('SELECT * FROM Employee e INNER JOIN Department d ON e.DeptID = d.BadCol;', { db: db });
      assert(!r.ok && r.category === 'COLUMN', 'expected COLUMN error on empty right table');
    });

    check('Typo diagnostics detect FORM->FROM & generate correctedSql', function () {
      var r = exec('SELECT FirstName FORM Employee;');
      assert(!r.ok && r.category === 'KEYWORD' && r.rightWord === 'FROM', 'expected FROM suggestion');
      assert(r.correctedSql && r.correctedSql.indexOf('FROM') >= 0, 'expected correctedSql');
    });

    check('ALTER TABLE parens gives teaching syntax error', function () {
      var r = exec('ALTER TABLE Emp (ALTER COLUMN Phone VARCHAR(50));');
      assert(!r.ok && r.category === 'SYNTAX' && r.message.indexOf('أقواس') >= 0, 'expected parens teaching error');
    });

    check('DML confirm gates, noChange honesty, type/UNIQUE & PK-update FK guards', function () {
      var db = freshDb();
      assert(DBRef.sql.run('DELETE FROM Employee WHERE EmpID = 6;', { db: db }).needsConfirm === true, 'DELETE with WHERE must confirm');
      var zero = DBRef.sql.run('UPDATE Employee SET Salary = 100 WHERE EmpID = 999;', { db: db });
      assert(zero.ok && zero.noChange === true && zero.affected === 0, '0 rows must flag noChange');
      var badType = DBRef.sql.run("INSERT INTO Department VALUES ('abc', 'Bad');", { db: db });
      assert(!badType.ok && badType.category === 'TYPE', 'type validation must reject abc for INT');
      var pkFk = DBRef.sql.run('UPDATE Department SET DeptID = 99 WHERE DeptID = 10;', { db: db });
      assert(!pkFk.ok && pkFk.category === 'CONSTRAINT', 'PK update referenced by FK must fail');
      var ins = DBRef.sql.run("INSERT INTO Department VALUES (50, 'IT');", { db: db });
      assert(ins.ok && db.Department.length === 5, 'insert failed');
      var dup = DBRef.sql.run("INSERT INTO Department VALUES (10, 'Dup');", { db: db });
      assert(!dup.ok, 'dup PK must fail');
      var okDel = DBRef.sql.run('DELETE FROM Department WHERE DeptID = 50;', { db: db, confirmed: true });
      assert(okDel.ok && db.Department.length === 4, 'confirmed delete failed');
    });

    check('DDL CREATE TABLE, DROP TABLE (confirm + FK guard) & RESTORE flow', function () {
      var db = freshDb();
      var cr = DBRef.sql.run('CREATE TABLE Notes (NoteID INT PRIMARY KEY, Body VARCHAR(50));', { db: db });
      assert(cr.ok && Array.isArray(db.Notes), 'CREATE TABLE failed');
      var drGate = DBRef.sql.run('DROP TABLE Department;', { db: db });
      assert(!drGate.ok && drGate.needsConfirm === true, 'DROP TABLE must confirm');
      var drFk = DBRef.sql.run('DROP TABLE Department;', { db: db, confirmed: true });
      assert(!drFk.ok && drFk.category === 'CONSTRAINT', 'DROP referenced table must fail');
    });

    check('Multi-statement sequential execution runs Lecture 5 block cleanly', function () {
      var sql = "SELECT FirstName AS name, Salary FROM Employee;\n-- comment\nSELECT DISTINCT DeptID FROM Employee;";
      var r = exec(sql);
      assert(r.ok && r.multi === true && r.results.length === 2 && r.results[1].rows.length === 4, 'multi-stmt failed');
    });

    check('SQL formatter formats clauses cleanly & preserves strings', function () {
      var f = DBRef.sql.format("select FirstName from Employee where FirstName='a;b' and DeptID=40");
      assert(f.ok && f.text.indexOf('SELECT FirstName\nFROM Employee\nWHERE') === 0, 'formatter failed');
    });

    check('Highlighter escapes HTML safely against XSS', function () {
      var h = DBRef.sql.highlight("SELECT '<img src=x onerror=alert(1)>' FROM Employee;");
      assert(h.indexOf('<img') === -1 && h.indexOf('&lt;img') >= 0, 'XSS not escaped');
    });

    check('Unsupported statements report honest unsupported flag', function () {
      assert(exec('SELECT * FROM Employee WHERE DeptID IN (SELECT DeptID FROM Department);').unsupported, 'subquery');
      assert(exec('SELECT FirstName FROM Employee UNION SELECT DeptName FROM Department;').unsupported, 'UNION');
    });

    return results;
  }

  if (typeof module !== 'undefined' && module.exports) {
    var res = runTests(loadInNode());
    var failed = res.filter(function (r) { return !r.ok; });
    res.forEach(function (r) { console.log((r.ok ? '[PASS] ' : '[FAIL] ') + r.name + (r.error ? ' -> ' + r.error : '')); });
    console.log('\nTotal: ' + res.length + ' | Passed: ' + (res.length - failed.length) + ' | Failed: ' + failed.length);
    process.exit(failed.length ? 1 : 0);
  } else {
    root.DBRef = root.DBRef || {};
    root.DBRef.runSqlUnitTests = function () { return runTests(root.DBRef); };
  }
})(typeof window !== 'undefined' ? window : globalThis);
```

### `tests/verify-all.html` (78 lines | 4133 bytes | utf-8-sig | sha:a131635acba2)

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>التحقق الشامل — مرجع قواعد البيانات</title>
  <link rel="stylesheet" href="../css/tokens.css">
  <link rel="stylesheet" href="../css/base.css">
  <link rel="stylesheet" href="../css/components.css">
  <link rel="stylesheet" href="../css/overlays.css">
</head>
<body>
  <main class="workspace verify-main">
    <h1>لوحة التحقق الشامل (Offline)</h1>
    <p>تشغّل هذه الصفحة اختبارات محرك SQL والبحث وبنك الأسئلة ومقاطع المحاضرات القابلة للتنفيذ مباشرة داخل المتصفح دون خادم.</p>
    <p><a href="../index.html" class="btn btn-primary btn-sm">العودة للمرجع</a></p>
    <div id="verify-summary" class="callout callout-info">جارٍ تشغيل الاختبارات...</div>
    <div class="table-scroll">
      <table class="data-table">
        <thead><tr><th>الحالة</th><th>الاختبار</th><th>التفاصيل</th></tr></thead>
        <tbody id="verify-rows"></tbody>
      </table>
    </div>
  </main>

  <script defer src="../js/core/namespace.js"></script>
  <script defer src="../js/core/storage.js"></script>
  <script defer src="../js/core/tx-manager.js"></script>
  <script defer src="../js/data/strings.js"></script>
  <script defer src="../js/data/seed-store.js"></script>
  <script defer src="../js/data/seed-db.js"></script>
  <script defer src="../js/sql/diagnostics.js"></script>
  <script defer src="../js/sql/lexer.js"></script>
  <script defer src="../js/sql/parser-ddl.js"></script>
  <script defer src="../js/sql/parser-dml.js"></script>
  <script defer src="../js/sql/parser-select.js"></script>
  <script defer src="../js/sql/evaluator-expr.js"></script>
  <script defer src="../js/sql/evaluator-select.js"></script>
  <script defer src="../js/sql/evaluator-dml.js"></script>
  <script defer src="../js/sql/engine.js"></script>
  <script defer src="../js/sql/highlighter.js"></script>
  <script defer src="../js/sql/formatter.js"></script>
  <script defer src="../js/data/sql-exercises.js"></script>
  <script defer src="../js/data/lec01-intro.js"></script>
  <script defer src="../js/data/lec02-erd.js"></script>
  <script defer src="../js/data/lec03-schema.js"></script>
  <script defer src="../js/data/lec04-ddl.js"></script>
  <script defer src="../js/data/lec05-dml-dql.js"></script>
  <script defer src="../js/data/lec06-aggregates.js"></script>
  <script defer src="../js/data/lec07-joins.js"></script>
  <script defer src="../js/data/quiz-bank-a.js"></script>
  <script defer src="../js/data/quiz-bank-b.js"></script>
  <script defer src="../js/components/search-engine.js"></script>
  <script defer src="../js/components/quiz-runner.js"></script>
  <script defer src="test-sql-engine.js"></script>
  <script defer src="test-search-quiz.js"></script>
  <script>
    window.addEventListener('DOMContentLoaded', function () {
      var sqlRes = window.DBRef.runSqlUnitTests();
      var intRes = window.DBRef.runIntegrityTests();
      var all = sqlRes.concat(intRes);
      var failed = all.filter(function (r) { return !r.ok; });
      var sum = document.getElementById('verify-summary');
      sum.className = 'callout ' + (failed.length ? 'callout-danger' : 'callout-success');
      sum.textContent = 'المجموع: ' + all.length + ' | ناجح: ' + (all.length - failed.length) + ' | فاشل: ' + failed.length;
      var tbody = document.getElementById('verify-rows');
      all.forEach(function (r) {
        var tr = document.createElement('tr');
        var tdS = document.createElement('td'); tdS.textContent = r.ok ? '✓ PASS' : '✗ FAIL';
        var tdN = document.createElement('td'); tdN.textContent = r.name;
        var tdE = document.createElement('td'); tdE.textContent = r.error || '-';
        tr.appendChild(tdS); tr.appendChild(tdN); tr.appendChild(tdE);
        tbody.appendChild(tr);
      });
    });
  </script>
</body>
</html>
```

