---
title: Building a portfolio around verifiable work
---

# Building a portfolio around verifiable work

[Try the portfolio](index.md) · [Code](https://github.com/Sathvik-Alla/is373-career-research) · [Both final products](final-products.md)

## 01 — Problem and intended reader

My intended reader is a hiring manager or technical recruiter evaluating candidates for entry-level IT roles involving web development. They need to identify my goal, find a relevant web or IT skill, and inspect work supporting the claim. A project name alone does not demonstrate that I understand server-side access control.

## 02 — Employer evidence and design decision

My [recorded employer research](employers.md) compares three original postings across forward-deployed and software engineering roles. The recorded Amazon Leo early-career posting emphasized reliable services and technical documentation. I originally led with FastAPI authorization. The redesigned homepage opens with the Access Guide so a reader can try the result, then links to the Studio 2 tests behind it. This lets a hiring manager or recruiter inspect the evidence rather than rely on a project title. The original research compared software engineering roles; I use their reliability and documentation responsibilities as transferable evidence themes for my broader IT/web goal. This research is historical evidence, not a claim that the vacancy remains open or that I meet every eligibility condition.

I compared [two layouts](portfolio.md#layout-options). Short summaries and direct evidence links keep three small case studies easy to scan; dedicated pages allow the final explanations to grow without crowding the introduction.

## 03 — Working solution and my contribution

- **Animated Realms Studio 2 (IS373):** signup, login, logout and server-enforced member/admin access. My learning record contains predictions, browser observations and interpretation of a role change in an existing session. [Role code](https://github.com/Sathvik-Alla/my-app-studio/blob/main/app/features/roles.py) · [401/403/200 contracts](https://github.com/Sathvik-Alla/my-app-studio/blob/main/contracts/test_roles.py) · [My observations](https://github.com/Sathvik-Alla/my-app-studio/blob/main/LEARNING.md#app-003).
- **Individual Access Guide:** I supplied project context and existing Studio 2 observations; Codex helped implement import, retrieval, browser inference and checks. [RAG article](rag-article.md).
- **Animated Realms website (IS117 Project4):** I built the HTML/CSS/Bootstrap website with category cards, carousels, topic pages and contact navigation. It is separate from the Studio 2 FastAPI account app. [Live IS117 website](https://sathvik-alla.github.io/Project4/) · [Project4 code](https://github.com/Sathvik-Alla/Project4).
- **IS373 Linux Help Assistant:** our original guide distinguished filesystem free space from folder usage using two cited notes. The [updated chat](linux-help-assistant.md) covers 18 tasks. I supplied retrieval research, directed static publication, and recorded four browser observations covering DF, DU, their comparison and an unsupported file-search question. Jakai contributed the path-specific feedback and separate retrieval prototype; Codex assisted implementation and checks. [Open the guide](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [Checked-release record](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/review3/checked-release/CHECKED-RELEASE.md) · [My hosted retest](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/review3/checked-release/README.md#sathviks-hosted-retest).

The group change followed [Jakai's Issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1): select the filesystem containing Downloads and name the **Avail** column. The recorded hosted retest confirms the path-specific DF output, DU usage total, both notes for a comparison, and no source for file search. The public app now supplements phrase matching with browser-based MiniLM search and uses fixed explanations. Its separate FastAPI/Chroma import/persistence prototype is local evidence, not a deployed model service.

**Link check, December 9, 2026:** Codex opened the live Linux guide and selected **Try available space**; it returned GNU-DF:v1, `df -h ~/Downloads`, the Avail explanation and the GNU manual link. Codex also opened the IS117 homepage and followed Anime to its topic page. This verifies these specific routes, not every website feature. Some IS117 community and policy links are placeholders.

![Studio 2 running locally with its login and member space](/studio.jpg)

*Studio 2 adds accounts and role checks to the Animated Realms concept.*

![Original IS117 website with category navigation](/original.jpg)

*The original IS117 project focused on browsing and responsive layout.*

## 04 — Check, change and retry

The [individual record](https://github.com/Sathvik-Alla/is373-career-research/blob/main/PROJECT_RECORD.md#portfolio-classmate-review) reports Jakai Fenner's Discord review. Initially he identified the backend target and Studio 2 project but did not name a specific skill or artifact. I added an explicit server-side authorization label and direct role-test link. [Fix commit](https://github.com/Sathvik-Alla/is373-career-research/commit/d38c738f8764bb79d388b6a70a31a99f1570c84b).

On retry, Jakai identified server access control and the role-permission tests. His reply did not report retrying the group-contribution lookup. [Portfolio peer-feedback issue #6](https://github.com/Sathvik-Alla/is373-career-research/issues/6) now documents this earlier Discord review, fix and retry. It is transcribed by Sathvik with Codex assistance; Jakai has not yet retested the latest final pages. [Review 4 implementation PR](https://github.com/Sathvik-Alla/is373-career-research/pull/3) is an implementation record, not a peer issue.

Earlier checks covered the production build, hosted links, keyboard navigation and user-reported phone readability. [Dated checks and limits](checks.md) preserve what was actually observed. A build does not establish that every external destination remains available.

## 05 — Help received and limits

Codex helped summarize sources, propose the layout, edit pages and run automated checks. I supplied personal context, project evidence, observations and peer responses. I need to explain the access boundary and evidence myself. My current examples demonstrate small scoped projects; they do not establish production-scale operations experience.
