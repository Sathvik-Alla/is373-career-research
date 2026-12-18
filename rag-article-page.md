---
title: Animated Realms Access Guide
---

# Animated Realms Access Guide

A guide for students maintaining Animated Realms. Ask why an account lost access and trace the answer to the rules the app uses.

[Try application](https://sathvik-alla.github.io/is373-rag-research/app.html) · [View code](https://github.com/Sathvik-Alla/is373-rag-research) · [View evaluation](https://sathvik-alla.github.io/is373-rag-research/release.html) · [Final articles](final-products.md)

## 01 — The problem

An administrator becomes a member while still signed in. Can they keep using the admin endpoint? Knowing the session is active only answers half the question. We also need to know when the server checks the current role.

## 02 — My solution

I used five versioned notes from Studio 2 to build a guide that shows both the access decision and the evidence behind it. In this example, the next protected request uses the new role. A member gets **HTTP 403**.

![The local guide generates HTTP 403 and traces the downgrade through AR-04 and AR-01](/graph.jpg)

*Local browser run with the role downgrade example. The green panel shows the generated text. The path underneath shows the two facts retrieved before generation.*

## 03 — How it works

**Question → Graph retrieval → Source passages → FLAN-T5 Small → Verification → Answer and citations**

| Stage | Concrete evidence |
| --- | --- |
| Permission and origin | [Manifest](https://sathvik-alla.github.io/is373-rag-research/sources.html#source-manifest): five original, AI-assisted demo notes with Studio 2 origin links, versions and permission. |
| Import and representation | [Importer](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/.vitepress/theme/retrieval.mjs) reads the source metadata. [Graph builder/traversal](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/.vitepress/theme/graph.mjs) validates exact evidence for every curated edge. |
| Storage | [Published graph](https://sathvik-alla.github.io/is373-rag-research/rag-index.json) bootstraps [IndexedDB storage](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/.vitepress/theme/graph-store.mjs). Identical imports reuse records; changed content replaces stores atomically. |
| Retrieval | The member question follows member / ADMIN_STATUS / 403, citing AR-01-v1-01. The downgrade path first follows AR-04 then AR-01; removing either source stops generation. |
| Model | FLAN-T5 Small via Transformers.js 3.7.2, q8/WASM, deterministic decoding and 48-token limit. The app displays retrieved path values separately from verified model output. |
| Citation | Open [AR-01](https://sathvik-alla.github.io/is373-rag-research/sources.html#ar-01) and, for the two-step case, [AR-04](https://sathvik-alla.github.io/is373-rag-research/sources.html#ar-04). Follow the original evidence links. |

## 04 — Why I chose graph retrieval

A keyword search found the member rule but missed when the new role takes effect. Vector search can help with different wording. I chose a small graph because I could require both relationships and show a source for each step.

I implemented the graph with browser IndexedDB and a custom traversal. [Compare the alternatives](https://sathvik-alla.github.io/is373-rag-research/comparison.html).

## 05 — What testing revealed

| Question | Expected | Observed |
| --- | --- | --- |
| Member requests the admin endpoint | 403 | Generated HTTP 403 from AR-01 |
| Admin becomes a member mid-session | 403 on the next request | Generated HTTP 403 using AR-04 and AR-01 |
| Annual billing price | No supported answer | No billing policy found. Generation skipped. |

Across five development questions, the graph retrieved the expected evidence in **5 of 5** cases and keyword search in **3 of 5**. These questions guided development. The counts measure retrieval only. Some generated answers still failed verification.

## 06 — What changed

Earlier model output included an unsupported phrase despite retrieving the right passage. Review 4 added an excerpt check and clearer source labeling. [Labeling fix](https://github.com/Sathvik-Alla/is373-rag-research/commit/2346fd372dd775c6addedbf2207723713900a25c) · [Peer-feedback issue #5](https://github.com/Sathvik-Alla/is373-rag-research/issues/5).

Jakai's earlier Discord retry identified AR-01-v1-01 and the billing no-match result. The issue transcribes that earlier feedback; it does not claim Jakai authored the issue or approved this graph release. His new-version retest is pending. Technical graph checks cover five question types, missing-source abstention, metadata version updates, source-change rejection, repeat import and rejection of conflicting status excerpts. [Current evaluation](https://sathvik-alla.github.io/is373-rag-research/release.html).

## 07 — Limitations

The guide covers five notes and recognizes a limited set of questions. Some paraphrases and password questions produced model text that failed verification. The guide withholds that text and leaves the evidence available. The first model download requires a connection and the browser needs IndexedDB. [Release details and limits](https://sathvik-alla.github.io/is373-rag-research/release.html).

## 08 — My contribution

I supplied the Studio 2 behavior, prior observations, project requirements and peer reports. Codex helped implement the graph, browser storage and model integration, run technical checks and document the results.

[Read the portfolio case study](portfolio-article.md) · [Explore the team project](linux-help-assistant.md)
