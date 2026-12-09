---
title: Animated Realms Access Guide — Source to Answer
---

# Animated Realms Access Guide — Source to Answer

[Try the app](https://sathvik-alla.github.io/is373-rag-research/app.html) · [Code](https://github.com/Sathvik-Alla/is373-rag-research) · [Both final products](final-products.md)

## Problem and working solution

A reader needs to understand account and permission behavior and inspect the source supporting an answer. The app imports five original, AI-assisted demo notes based on Studio 2 evidence. It retrieves one passage and asks FLAN-T5 Small to produce an answer excerpt in the browser. These notes describe a class prototype, not a general security policy.

## Vector, graph and implemented choice

The [research comparison](https://sathvik-alla.github.io/is373-rag-research/comparison.html) considers vectors, graphs and a simpler keyword baseline. Embeddings represent chunks numerically for similarity search; a graph represents entities and relationships with source support. Vectors could help paraphrases; a graph could help traverse related facts. Neither is implemented in this release.

For five short notes, keyword overlap and a published JSON index made hosting and import repeatable without a database service or API credential. This is a bounded fallback from the proposed pgvector architecture. It can miss paraphrases and cannot combine multiple passages. The final asks for a vector/graph choice; this implementation should be presented honestly and its acceptability confirmed with the instructor rather than claiming vector storage.

## Follow AR-01 through the system

| Step | Inspectable artifact and behavior |
| --- | --- |
| Permitted source | [Manifest and AR-01](https://sathvik-alla.github.io/is373-rag-research/sources.html#source-manifest) record origin, version 1 and permission for original demo text. |
| Import | `importNotes` in [retrieval.mjs](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/.vitepress/theme/retrieval.mjs) extracts five unique notes. Rebuilding replaces the static index. |
| Storage | [Published JSON](https://sathvik-alla.github.io/is373-rag-research/rag-index.json) stores source AR-01, chunk AR-01-v1-01 and exact text. Source changes require a deliberate version/import-code update; automatic revision tracking is not implemented. |
| Retrieval | The member GET /api/admin question retrieves AR-01-v1-01 by shared terms. A minimum of two matching terms is required; a match is not proof of answerability. |
| Model | [RagDemo.vue](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/.vitepress/theme/RagDemo.vue) uses Transformers.js 3.7.2, Xenova/flan-t5-small, q8 WASM and deterministic generation. It supplies the retrieved passage in the prompt. |
| Answer and citation | A dated December 5 hosted check generated HTTP 403. Open [AR-01](https://sathvik-alla.github.io/is373-rag-research/sources.html#ar-01): it distinguishes member 403, visitor 401 and administrator 200. Run generation again live; do not present this dated result as a new test. |

## Check, change and peer retry

An earlier question retrieved the correct source but generated “a syncing tool.” Review 4 added an excerpt check that rejects model text absent from the passage, plus clearer source-passage labeling. [Grounding change PR](https://github.com/Sathvik-Alla/is373-rag-research/pull/3) · [Follow-up labeling fix](https://github.com/Sathvik-Alla/is373-rag-research/commit/2346fd372dd775c6addedbf2207723713900a25c).

The [recorded Discord review and retry](https://sathvik-alla.github.io/is373-rag-research/evaluation.html#rag-classmate-review) reports that Jakai Fenner first named the passage's status codes and the billing no-match response. After the labeling change, he identified AR-01-v1-01 and six matching terms, and repeated the billing no-match result. This confirms passage identification; it does not establish that a separate generated excerpt was correct. A peer-authored GitHub issue link is still missing.

Release assertions check repeat imports, five unique chunks, citation anchors, supported retrieval, no-match retrieval and rejection of the recorded unsupported output. These deterministic checks do not run the model. [Evaluation](https://sathvik-alla.github.io/is373-rag-research/evaluation.html).

## Missing evidence and operational limits

The annual billing-price question has no supporting note. The app should say it cannot find an answer, skip generation and invite source inspection. An authoritative billing policy and effective date would be needed to supply a price.

Matching excerpt words can still select the wrong role or claim. A related but unanswerable question can retrieve a passage, so the excerpt check is not a semantic correctness guarantee. The public site has no admin/import endpoint or embedded model API key. Requests and inference run in the reader's browser; model files require a first-run network download and may fail on constrained devices. The model revision is not pinned to an immutable snapshot. There is no per-answer model API charge configured; bandwidth, device resources and hosting limits still apply.

## My contribution and AI assistance

I supplied the Studio 2 behavior, project context and peer responses. Codex helped implement the importer, keyword retrieval, model integration, excerpt check, articles and automated checks. I must explain why evidence supports an answer and when it is missing. Vector retrieval, graph storage and multi-source reasoning remain outside the implemented release.
