## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Mes autres projets (carte globale)
Si la commande `graphify` n'est pas installée, lis `graphify-out/GRAPH_REPORT.md`
puis cherche dans `graphify-out/graph.json` (noms de fonctions, fichiers, liens).

Mes autres apps et jeux ont aussi leur carte : Zenith (app Windows Tauri, enzot9/zenith), Ossaïa (app sport, enzot9/relance), My project (jeu Unity, enzot9/my-project), Grab to Steal (jeu Godot, enzot9/grab-to-steal).
Quand une solution existe peut-être déjà dans l'un d'eux, et si la carte globale existe
sur ce PC, cherche d'abord dedans : `graphify query "<question>" --graph ~/.graphify/global-graph.json`.
<!-- zozo-autres-projets:fin -->
