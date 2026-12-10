# IS373 Individual Project Record

## Current final status

The current target is **entry-level IT roles involving web development**; the reader is a **hiring manager or technical recruiter**. The earlier backend target and peer reports below remain historical. Recorded employer responsibilities around reliable services and documentation support placing code, tests and observations beside each project claim. Jakai's latest-version retest remains pending until he replies.

The final adds a source-backed property graph stored in browser IndexedDB and compares it with the earlier keyword retriever. [Release and current checks](https://sathvik-alla.github.io/is373-rag-research/release.html). [Portfolio feedback #6](https://github.com/Sathvik-Alla/is373-career-research/issues/6) and [RAG feedback #5](https://github.com/Sathvik-Alla/is373-rag-research/issues/5) transcribe earlier Discord feedback, changes and reported retries; Jakai has not yet retested the newest release. [Final articles and rehearsal](https://sathvik-alla.github.io/is373-career-research/final-products.html). Earlier stage claims below remain dated history, including any superseded planned/pending wording.

Sathvik Alla · Review 4 Improve · Due Thursday, December 10, 2026, at 11:59 p.m. Eastern · [Canvas assignment](https://njit.instructure.com/courses/70733/assignments/769194) · [Workshop guide](https://keithwilliams.org/is373-studio/templates/project-record.html#research-review-index)

This individual project record links the Review 4 evidence for both projects and preserves the earlier checkpoints below.

## 1. Portfolio + career research

### Final portfolio project corrections — December 9, 2026

Corrected the Studio 2 course label to IS373 and added the separate [IS117 Animated Realms website](https://sathvik-alla.github.io/Project4/) with its [Project4 repository](https://github.com/Sathvik-Alla/Project4). Earlier text below describing Studio 2 as IS117 is a historical labeling error, corrected by this update.

The Linux Help Assistant card now opens the [hosted guide](https://sathvik-alla.github.io/is373-linux-help-assistant/) and links the [Review 3 checked-release record](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/review3/checked-release/CHECKED-RELEASE.md). It describes my four recorded hosted checks and the path-specific change from Jakai's Issue #1. The static hosted guide and separate local FastAPI/Chroma prototype are identified separately.

Codex opened the Linux demo and verified the available-space example returns GNU-DF:v1, `df -h ~/Downloads` and the Avail explanation. The IS117 homepage and Anime route also opened. These are new technical checks, separate from the earlier human retests.

### Portfolio Review 4

[Hosted portfolio](https://sathvik-alla.github.io/is373-career-research/) · [Portfolio source](site-home.md) · [Employer sources](research.md#employer-postings) · [Portfolio checks](research.md#portfolio-actual-checks) · [Portfolio issues](https://github.com/Sathvik-Alla/is373-career-research/issues)

The published Review 4 portfolio places Sathvik's photo beside the introduction, names the backend skill in each case study, and gives the IS373 Linux Help Assistant its own section with Sathvik's planning contribution. Animated Realms Studio 2 is labeled IS117 and links directly to the role code, tests, and learner observations. The individual Access Guide case study links its checked answer, source, and code. Sathvik supplied the project and course context, photo, and prior Studio 2 evidence. Codex edited the portfolio and ran the build checks.

**Local and hosted checks, December 8, 2026.** The VitePress production build passed. The generated homepage includes the portrait with alternative text, and the hosted audit confirmed the portrait loads and the case evidence and Linux Help Assistant section are visible.

[Audit issue](#portfolio-observed-issue) · [Fix commit](https://github.com/Sathvik-Alla/is373-career-research/commit/b513b7ee3488a3d7a5cd9c425d50e96ad765b953) · [Technical retry](#portfolio-technical-retry)

#### Portfolio observed issue

In the Codex audit, the Linux Help Assistant case study described Sathvik’s planning contribution but sent readers to the top of the team README for proof. The fix links directly to the Contributors section from the project card.

#### Portfolio technical retry

On December 8, the production build passed. Codex verified that the [live Linux Help Assistant section](https://sathvik-alla.github.io/is373-career-research/#linux-help-assistant) now links directly to the [team Contributors section](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/main/README.md#contributors), which credits Sathvik with retrieval research, source verification, and accessibility.

#### Portfolio classmate review

Jakai Fenner reported on Discord that the portfolio targets early-career backend software engineering and pointed to Animated Realms Studio 2. His reply did not name a specific skill or artifact, and did not cover the group contribution. The follow-up change labels server-side authorization beside a direct link to the visitor, member, and admin access tests. The production build passed. [Follow-up fix](https://github.com/Sathvik-Alla/is373-career-research/commit/d38c738f8764bb79d388b6a70a31a99f1570c84b)

**Classmate retry.** After the update, Jakai reported that he found server access control as a specific skill and identified the [role-permission tests](https://github.com/Sathvik-Alla/my-app-studio/blob/main/contracts/test_roles.py) as its evidence. His first pass identified the target role and project; the retry identified the skill and evidence link. His reply did not describe a retry of the group-contribution lookup.

### Portfolio Checked Release

Checked December 5, 2026. [Hosted portfolio](https://sathvik-alla.github.io/is373-career-research/#projects) · [Career sources](research.md#employer-postings) · [Portfolio code and setup](README.md).

- **Hosted.** Opened both existing case-study sections. The Studio 2 role implementation, contract tests, and learning record opened on GitHub. The Access Guide site and repository opened. The LinkedIn destination redirected to sign-up, so public profile access from this session remains unverified. The GitHub profile opened.
- **Hosted keyboard.** Enter on “Skip to content” moved focus to the main content. Tab reached the page outline, GitHub and LinkedIn, the Studio 2 implementation, contracts and observations, the Access Guide app and source, and the group project and contribution links.
- **Hosted phone and contact.** Sathvik tested the portfolio on a phone in portrait orientation and reported that he could read it by scrolling vertically without sideways scrolling. His screenshot shows the introduction, contact links, and Studio 2 evidence wrapping within the screen. He reported opening LinkedIn without signing in on his phone. GitHub also opened in the desktop check and is a verified public contact.
- **Hosted group case study.** The [Linux Help Assistant case study](https://sathvik-alla.github.io/is373-career-research/#linux-help-assistant) is live. Its [group project](https://github.com/Sathvik-Alla/is373-linux-help-assistant), [scope and contributions](https://github.com/Sathvik-Alla/is373-linux-help-assistant#readme), and [group issues](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues) links all opened from the published portfolio. The [group README’s Contributors section](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/main/README.md#contributors) credits Sathvik with bringing retrieval research into the Plan and owning source verification and accessibility.
- **Local and CI.** The production VitePress build passed with the group case study and revised Access Guide links. The [Review checks run](https://github.com/Sathvik-Alla/is373-career-research/actions/runs/47573311203) passed on commit `217fc7b`, and the [merged release deployed successfully](https://github.com/Sathvik-Alla/is373-career-research/actions/runs/47575521286).

**Release decision.** The original plan considered dedicated case-study pages. With three short summaries, one scrolling page puts the backend target, contribution, and evidence links together so a reviewer can move directly from a claim to an artifact. The page outline and section anchors give readers direct links to each case study. Longer case studies would benefit from dedicated pages.

Sathvik supplied the research, project context and Studio 2 evidence. Codex updated the portfolio and performed these checks.

### Earlier portfolio evidence

- **Changed.** Added a provisional backend target, a two-layout comparison, and work links tied to responsibilities. [Employer sources](research.md#employer-postings) · [Career comparison](research.md#career-directions) · [Role and reader decision](research.md#portfolio-decision) · [Evidence map](research.md#responsibilities-and-work-evidence) · [Layout comparison](research.md#layout-options)
- **Checked.** Reviewed employer postings and linked FastAPI artifacts. [Observed checks and access limits](research.md#portfolio-actual-checks) · [Plan rubric review](research.md#plan-rubric-review)
- **Next.** Confirm the actual IS373 group case study and ask a peer whether the responsibility-to-evidence match fits the intended reader. Peer feedback is pending.

## 2. RAG app + technical research

### RAG Review 4

[Review 4 RAG evidence and peer-test questions](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/README.md#review-4-improve) · [Current code](https://github.com/Sathvik-Alla/is373-rag-research/tree/main) · [Hosted app](https://sathvik-alla.github.io/is373-rag-research/app.html) · [Source manifest](https://sathvik-alla.github.io/is373-rag-research/sources.html#source-manifest) · [RAG issues](https://github.com/Sathvik-Alla/is373-rag-research/issues) · [Hosted Review 4 evaluation](https://sathvik-alla.github.io/is373-rag-research/evaluation.html#review-4-diagnostic-evaluation)

[Audit issue](https://sathvik-alla.github.io/is373-rag-research/evaluation.html#rag-observed-issue) · [Fix commit](https://github.com/Sathvik-Alla/is373-rag-research/commit/84b129330fe6e3cb4f265c78c32c998aa9bba4d7) · [Technical retry](https://sathvik-alla.github.io/is373-rag-research/evaluation.html#rag-technical-retry)

Jakai Fenner reported the three status codes from the access passage (member 403, signed-out visitor 401, administrator 200) and the no-match message for the billing question. His reply did not identify a chunk ID or distinguish the source passage from a generated answer excerpt. The follow-up labels the source passage and tells readers to look for the role or action from their question when there is no verified excerpt. [Classmate feedback and follow-up](https://sathvik-alla.github.io/is373-rag-research/evaluation.html#rag-classmate-review) · [Follow-up fix](https://github.com/Sathvik-Alla/is373-rag-research/commit/2346fd372dd775c6addedbf2207723713900a25c)

**Classmate retry.** Jakai clarified that the annual billing question showed the no-match message. For the signed-in member question, he reported source AR-01, stored chunk AR-01-v1-01, and six matching terms. The passage says the signed-in member receives HTTP 403, a signed-out visitor receives HTTP 401, and an administrator receives HTTP 200. His report identifies the source passage and its contents. [RAG peer results](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#rag-classmate-review)

### RAG Checked Release

[Hosted app](https://sathvik-alla.github.io/is373-rag-research/app.html) · [Permitted sources](https://sathvik-alla.github.io/is373-rag-research/sources.html#source-manifest) · [Review 3 version, setup and results](https://github.com/Sathvik-Alla/is373-rag-research/blob/codex/review-3-checked-release/README.md#review-3-checked-release) · [RAG issues](https://github.com/Sathvik-Alla/is373-rag-research/issues).

### Earlier RAG evidence

- **Changed.** Scoped an access guide, compared retrieval methods, and chose a provisional vector stack. [Primary sources](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#primary-technical-sources) · [Retrieval comparison](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#retrieval-comparison) · [Stack decision](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#stack-decision) · [Corpus](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#source-manifest) · [Planned trace](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#planned-source-walkthrough)
- **Checked.** Ran a local keyword baseline experiment. [Actual results](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#rag-actual-checks) · [Plan rubric review](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#plan-rubric-review)
- **Next.** Verify model and host capacity, then measure vector retrieval and citation support. Ask a peer what happens when either source for Q3 is missing. Peer feedback is pending. [Planned evaluation](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#planned-evaluation)
