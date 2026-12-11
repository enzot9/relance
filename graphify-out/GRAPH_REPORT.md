# Graph Report - relance  (2026-12-11)

## Corpus Check
- 37 files · ~120,127 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .webmanifest 1)

## Summary
- 27 nodes · 52 edges · 7 communities (4 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9e524d00`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- preact-htm.js
- b
- sw.js
- d
- ee
- README.md
- a

## God Nodes (most connected - your core abstractions)
1. `b()` - 8 edges
2. `d()` - 6 edges
3. `y()` - 6 edges
4. `k()` - 6 edges
5. `T()` - 6 edges
6. `a()` - 5 edges
7. `C()` - 5 edges
8. `m()` - 4 edges
9. `s()` - 3 edges
10. `h()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `g()` --indirect_call--> `k()`  [INFERRED]
  vendor/preact-htm.js → vendor/preact-htm.js  _Bridges community 4 → community 0_
- `d()` --calls--> `s()`  [EXTRACTED]
  vendor/preact-htm.js → vendor/preact-htm.js  _Bridges community 0 → community 3_
- `T()` --calls--> `a()`  [EXTRACTED]
  vendor/preact-htm.js → vendor/preact-htm.js  _Bridges community 6 → community 3_
- `d()` --calls--> `b()`  [EXTRACTED]
  vendor/preact-htm.js → vendor/preact-htm.js  _Bridges community 3 → community 1_
- `b()` --calls--> `y()`  [EXTRACTED]
  vendor/preact-htm.js → vendor/preact-htm.js  _Bridges community 0 → community 1_

## Import Cycles
- None detected.

## Communities (7 total, 3 thin omitted)

### Community 0 - "preact-htm.js"
Cohesion: 0.48
Nodes (5): k(), m(), s(), w(), y()

### Community 1 - "b"
Cohesion: 0.50
Nodes (5): b(), C(), h(), p(), x()

### Community 3 - "d"
Cohesion: 0.67
Nodes (4): d(), E(), T(), v()

### Community 4 - "ee"
Cohesion: 0.67
Nodes (3): ee(), g(), j()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `b()` connect `b` to `preact-htm.js`, `d`, `a`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Why does `k()` connect `preact-htm.js` to `ee`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Why does `d()` connect `d` to `preact-htm.js`, `b`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._