---
title: Access Guide — Graph Retrieval and Source-Backed Answers
---

# Access Guide — Graph Retrieval and Source-Backed Answers

[Try the graph app](https://sathvik-alla.github.io/is373-rag-research/app.html) · [Current release and checks](https://sathvik-alla.github.io/is373-rag-research/release.html) · [Code](https://github.com/Sathvik-Alla/is373-rag-research) · [Both final products](final-products.md)

## Problem, reader and solution

A student maintainer needs to distinguish account access rules and verify where an answer came from. Five approved original demo notes describe Studio 2 behavior. The app imports them with metadata, persists a property graph in IndexedDB, traverses source-backed relationships and supplies the retrieved passages to a real browser model. These notes describe a course prototype, not a general security policy.

## Why I chose graph retrieval

The key relationship question needs two facts: AR-04 establishes that a downgrade takes effect on the next protected request in the same session; AR-01 establishes that the resulting member receives HTTP 403. The earlier keyword app returned only AR-01. Graph traversal explicitly joins administrator → member → 403, retaining source IDs on both edges. Vector similarity could improve paraphrases but would not itself require both facts. The same five development questions produced expected evidence in 3/5 keyword cases and 5/5 graph cases. These questions informed implementation; this is not a general accuracy claim or a model-answer score.

The [technical research](https://sathvik-alla.github.io/is373-rag-research/comparison.html) compares vectors, graph databases and keyword search. The implementation is a custom property graph over browser IndexedDB object stores, not Neo4j, Cypher or pgvector. This keeps the tiny graph inspectable on GitHub Pages. It provides actual graph storage/traversal; a dedicated database service is not deployed. The parser recognizes a bounded set of account intents and can miss unfamiliar wording or qualifiers.

## Follow a source through the system

| Stage | Concrete evidence |
| --- | --- |
| Permission and origin | [Manifest](https://sathvik-alla.github.io/is373-rag-research/sources.html#source-manifest): five original, AI-assisted demo notes with Studio 2 origin links, versions and permission. |
| Import and representation | [Importer](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/.vitepress/theme/retrieval.mjs) reads the source metadata. [Graph builder/traversal](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/.vitepress/theme/graph.mjs) validates exact evidence for every curated edge. |
| Storage | [Published graph](https://sathvik-alla.github.io/is373-rag-research/rag-index.json) bootstraps [IndexedDB storage](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/.vitepress/theme/graph-store.mjs). Identical imports reuse records; changed content replaces stores atomically. |
| Retrieval | The member question follows member / ADMIN_STATUS / 403, citing AR-01-v1-01. The downgrade path first follows AR-04 then AR-01; removing either source stops generation. |
| Model | FLAN-T5 Small via Transformers.js 3.7.2, q8/WASM, deterministic decoding and 48-token limit. The app displays retrieved path values separately from verified model output. |
| Citation | Open [AR-01](https://sathvik-alla.github.io/is373-rag-research/sources.html#ar-01) and, for the two-step case, [AR-04](https://sathvik-alla.github.io/is373-rag-research/sources.html#ar-04). Follow the original evidence links. |

## Check, change and peer evidence

Earlier model output included an unsupported phrase despite retrieving the right passage. Review 4 added an excerpt check and clearer source labeling. [Labeling fix](https://github.com/Sathvik-Alla/is373-rag-research/commit/2346fd372dd775c6addedbf2207723713900a25c) · [Peer-feedback issue #5](https://github.com/Sathvik-Alla/is373-rag-research/issues/5).

Jakai's earlier Discord retry identified AR-01-v1-01 and the billing no-match result. The issue transcribes that earlier feedback; it does not claim Jakai authored the issue or approved this graph release. His new-version retest is pending. Technical graph checks cover five question types, missing-source abstention, metadata version updates, source-change rejection, repeat import and rejection of conflicting status excerpts. [Current evaluation](https://sathvik-alla.github.io/is373-rag-research/release.html).

The previous keyword-release live test generated HTTP 403 with a supporting citation and declined annual billing. New graph-release browser observations are recorded separately on the release page, so historical results are not presented as new tests.

## Missing evidence, limits and assistance

Annual billing is unsupported: there is no approved billing policy, price or effective date. The app should explain the missing graph evidence and skip generation. A retrieved path or matching excerpt is not a universal correctness guarantee. The graph is manually curated, model output can fail verification, storage can be cleared, and initial model downloads need network and memory. No model API key is exposed; no paid per-answer API is configured. The model snapshot is not immutable-pinned. Public import/admin endpoints do not exist; publishing notes requires repository access.

I supplied Studio 2 context, prior observations and peer reports. Codex assisted graph/storage/model implementation, research, documentation and technical checks. I need to explain the traversal, verify the sources and conduct the live demonstration myself.
