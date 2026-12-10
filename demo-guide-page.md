---
title: Individual Demo — Portfolio and Graph RAG
---

# Individual Demo — Portfolio and Graph RAG

[Start at Final Products](final-products.md). Practice this sequence in about five minutes, then leave time for questions. This is a rehearsal script, not a claim the class presentation occurred. Speak in your own words and explain only work you understand.

## 0:00–0:45 — Reader and employer-informed decision

Open the portfolio homepage, then its article.

“My target is entry-level IT roles involving web development. My intended reader is a hiring manager or technical recruiter evaluating my practical web and IT skills. My recorded Amazon Leo research emphasized reliable services and clear technical documentation. I put my FastAPI authorization work first and placed its code, tests and observations beside the project claim so a hiring reviewer can inspect the evidence. My IS117 website also shows HTML, CSS and Bootstrap work.”

Open the role tests. Explain visitor 401, member 403, admin 200. Point out that Studio 2 is IS373; the separate Project4 website is IS117.

## 0:45–1:20 — Contribution and peer change

“Jakai initially found my target and project but did not identify a specific skill artifact. I added the authorization label and direct test link. His recorded retry identified server access control and the role tests. Issue #6 documents that earlier Discord feedback. His latest-page retest is pending.”

Briefly show the Linux group card: your research/publication and browser checks, Jakai's path-specific feedback, and the separate local prototype. Say the hosted group guide displays fixed explanations; it is not the individual model app.

## 1:20–2:40 — One source to one real model answer

Open the individual RAG app. Ask: **What HTTP status code does a signed-in member receive when requesting GET /api/admin?**

“The build imports five permitted original notes. Each keeps its origin, permission, version and chunk ID. A member node has an ADMIN_STATUS relationship to 403, backed by AR-01. The browser imports the graph into IndexedDB. Here are the record counts and whether an unchanged release was reused.”

Point to the path, source passage and model-generated answer. Open the citation. “The source distinguishes member 403, visitor 401 and administrator 200. The path value is retrieved data; the separately labeled excerpt is real FLAN-T5 output. If the model fails verification, I show that failure rather than pretend the retrieved value was model output.”

If model loading is slow, explain the first-run download. Keep a dated backup screenshot/record; label it as recorded evidence.

## 2:40–3:30 — Why graph, and what changed

Ask: **After an administrator becomes a member, what status should the existing session see on the next GET /api/admin request?**

“This question needs AR-04 for the role transition and AR-01 for the status. The traversal follows administrator to member to 403. Both citations are required. The graph resolves the role to member and shows the clearer question sent to the model; explain that this resolution is graph logic rather than claiming the model inferred it unaided. Removing either source makes the check abstain. The previous keyword retriever found only AR-01. On the same five development questions, expected-evidence coverage changed from 3/5 to 5/5. These are development cases, not general accuracy.”

“I researched vector and graph alternatives. I chose a small graph because these questions depend on explicit relationships. The app uses custom graph traversal over IndexedDB, not Neo4j. In the recorded browser checks, two tested questions generated correct HTTP 403 answers. Two others retrieved the right evidence but produced rejected model text. I distinguish retrieval success from answer accuracy.”

## 3:30–4:15 — Unsupported question and boundaries

Ask: **How much does the annual billing plan cost?**

“The approved graph contains no billing policy, price or effective date. The app tells the reader the evidence is missing and skips generation. I would need an authoritative billing source before giving a price.”

## 4:15–5:00 — Checks, help and remaining work

Open the current release evaluation and peer issue #5. The tested dashboard paraphrase and password question retrieved correct graph facts but produced rejected model text; show those limits if asked.

“Checks cover reimport, version changes, source changes, missing relationships, citations and conflicting status outputs. Jakai's earlier retry concerned the keyword version; his new graph retest is still pending. I supplied the project context and observations. Codex assisted implementation, documentation and automated checks. I reviewed the evidence and must explain these decisions myself.”

## Practice aloud before presenting

- What makes this graph retrieval rather than a keyword match? Explain typed edge traversal and the two-source path.
- What can a reviewer verify? Show the exact passage, source origin, version, relationship and model output.
- Why not vectors? Explain similarity versus explicit relationships, small scope and the actual comparison.
- What does IndexedDB persist? Notes, nodes, edges and release metadata; clearing browser data removes it, and the published snapshot rebuilds it.
- How did AI influence a decision? Explain the proposed graph/storage implementation, then point to the source-removal test and peer evidence you used to judge it.
- What still fails? Unrecognized wording/qualifiers, model verification failures, first-load downloads, manually curated facts and the pending latest peer retest.

Do one full timed rehearsal in your own browser. Completion and your oral understanding cannot be established by an assistant test alone.
