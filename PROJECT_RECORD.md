# IS373 Individual Project Record

Sathvik Alla · Due November 17, 2026, 1 p.m. Eastern · [Canvas assignment](https://njit.instructure.com/courses/70733/assignments/769188) · [Workshop guide](https://keithwilliams.org/is373-studio/templates/project-record.html#research-review-index)

This index is the evolving Individual Plan record. Each research repo contains its detailed evidence.

## 1. Portfolio + career research

### Portfolio Review 4

[Hosted portfolio](https://sathvik-alla.github.io/is373-career-research/) · [Portfolio source](site-home.md) · [Employer sources](research.md#employer-postings) · [Portfolio checks](research.md#portfolio-actual-checks) · [Portfolio issues](https://github.com/Sathvik-Alla/is373-career-research/issues)

The Review 4 preview places Sathvik's photo beside the introduction, names the backend skill in each case study, and gives the IS373 Linux Help Assistant its own section with Sathvik's planning contribution. Animated Realms Studio 2 is labeled IS117 and links directly to the role code, tests, and learner observations. The individual Access Guide case study links its checked answer, source, and code. Sathvik supplied the project and course context, photo, and prior Studio 2 evidence. Codex edited the preview and ran the build checks.

**Local check, December 8, 2026.** The VitePress production build passed. The generated homepage contains the portrait with alternative text, the IS117 course label, and a link to the separate Linux Help Assistant heading. The production build includes the portrait file. Hosted and classmate checks for this version are pending.

**Classmate test pending.** Start from the Review 3 portfolio. Ask the classmate which job Sathvik is targeting, then ask them to find one relevant skill and open the work that proves it. Ask them to point to Sathvik's contribution to the Linux Help Assistant. Record where they looked and what they found without prompting. Record the peer issue and link the specific fix. Repeat the same tasks from the Review 4 preview and capture the result. If the peer identifies a different problem, make and verify a change that addresses it.

### Portfolio Checked Release

Checked December 5, 2026. [Hosted portfolio](https://sathvik-alla.github.io/is373-career-research/#projects) · [Career sources](research.md#employer-postings) · [Portfolio code and setup](README.md).

- **Hosted.** Opened both existing case-study sections. The Studio 2 role implementation, contract tests, and learning record opened on GitHub. The Access Guide site and repository opened. The LinkedIn destination redirected to sign-up, so public profile access from this session remains unverified. The GitHub profile opened.
- **Hosted keyboard.** Tab focused “Skip to content,” then Enter moved focus to the main content. The phone viewport override left the page at desktop width, so phone readability remains open.
- **Group case study.** The hosted portfolio lacked a group section. The Review 3 branch adds my planning contribution and links to the group repository, README and issues. The [group repository](https://github.com/Sathvik-Alla/is373-linux-help-assistant) opened during this check.
- **Local.** The production VitePress build passed with the added group case study and revised individual Access Guide links.
- **CI.** The [Review checks run](https://github.com/Sathvik-Alla/is373-career-research/actions/runs/47573311203) passed on commit `217fc7b`. The hosted observations above apply to the published Build version.

Sathvik supplied the research, project context and Studio 2 evidence. Codex updated the portfolio and performed these checks.

### Earlier portfolio evidence

- **Changed.** Added a provisional backend target, a two-layout comparison, and work links tied to responsibilities. [Employer sources](research.md#employer-postings) · [Career comparison](research.md#career-directions) · [Role and reader decision](research.md#portfolio-decision) · [Evidence map](research.md#responsibilities-and-work-evidence) · [Layout comparison](research.md#layout-options)
- **Checked.** Reviewed employer postings and linked FastAPI artifacts. [Observed checks and access limits](research.md#portfolio-actual-checks) · [Plan rubric review](research.md#plan-rubric-review)
- **Next.** Confirm the actual IS373 group case study and ask a peer whether the responsibility-to-evidence match fits the intended reader. Peer feedback is pending.

## 2. RAG app + technical research

### RAG Review 4

[Review 4 RAG evidence and peer-test questions](https://github.com/Sathvik-Alla/is373-rag-research/blob/codex/review-4-improve/README.md#review-4-improve) · [Review 4 code](https://github.com/Sathvik-Alla/is373-rag-research/tree/codex/review-4-improve) · [Hosted app](https://sathvik-alla.github.io/is373-rag-research/app.html) · [Source manifest](https://sathvik-alla.github.io/is373-rag-research/sources.html#source-manifest) · [RAG issues](https://github.com/Sathvik-Alla/is373-rag-research/issues) · [Hosted evaluation](https://sathvik-alla.github.io/is373-rag-research/evaluation.html)

The Review 4 preview addresses the earlier off-passage answer by checking whether the model's output appears in the retrieved passage. The local release check covers the recorded failure, a valid excerpt, and the no-match question. The hosted app link points to the existing deployment.

**Classmate test pending.** Use the two questions in the RAG repository’s Review 4 README section. Record the app version, passage ID or absence, displayed answer or status, and what the classmate understood. Link their issue, the fix, and the retry with the exact same questions. The technical check below is historical release evidence.

### RAG Checked Release

[Hosted app](https://sathvik-alla.github.io/is373-rag-research/app.html) · [Permitted sources](https://sathvik-alla.github.io/is373-rag-research/sources.html#source-manifest) · [Review 3 version, setup and results](https://github.com/Sathvik-Alla/is373-rag-research/blob/codex/review-3-checked-release/README.md#review-3-checked-release) · [RAG issues](https://github.com/Sathvik-Alla/is373-rag-research/issues).

### Earlier RAG evidence

- **Changed.** Scoped an access guide, compared retrieval methods, and chose a provisional vector stack. [Primary sources](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#primary-technical-sources) · [Retrieval comparison](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#retrieval-comparison) · [Stack decision](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#stack-decision) · [Corpus](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#source-manifest) · [Planned trace](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#planned-source-walkthrough)
- **Checked.** Ran a local keyword baseline experiment. [Actual results](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#rag-actual-checks) · [Plan rubric review](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#plan-rubric-review)
- **Next.** Verify model and host capacity, then measure vector retrieval and citation support. Ask a peer what happens when either source for Q3 is missing. Peer feedback is pending. [Planned evaluation](https://github.com/Sathvik-Alla/is373-rag-research/blob/main/research.md#planned-evaluation)
