# IS373 Career Research

> Current final status: [graph release](https://sathvik-alla.github.io/is373-rag-research/release.html), [final articles](https://sathvik-alla.github.io/is373-career-research/final-products.html), [portfolio peer issue #6](https://github.com/Sathvik-Alla/is373-career-research/issues/6), [RAG peer issue #5](https://github.com/Sathvik-Alla/is373-rag-research/issues/5). Earlier checkpoint descriptions below are historical. The latest graph-version human retest is pending.

Employer evidence and portfolio decisions for Sathvik Alla's Review 1 Plan.

The VitePress site organizes the research into employer postings, career directions, the portfolio plan, and checks. Each page is generated from the relevant sections of `research.md`, so updates to the research only need to be made once.

Run `npm ci` and `npm run dev` to preview locally. Run `npm run build` to check the production build. The included workflow publishes from `main` after GitHub Pages is configured to use GitHub Actions.

- [Combined Individual Plan record](PROJECT_RECORD.md)
- [Employer postings and eligibility](research.md#employer-postings)
- [Role comparison and provisional decision](research.md#career-directions)
- [Public page outline and layout choice](research.md#layout-options)
- [Actual checks and pending peer review](research.md#portfolio-actual-checks)

Design direction is inspired by [Keith Williams’s AI Career Atlas](https://keithwilliams.org/ai-career-research/) and its [repository](https://github.com/kaw393939/ai-career-research). The custom homepage and theme implement the design for this project’s own sources and evidence.

[Open the website](https://sathvik-alla.github.io/is373-career-research/). Select a topic on the homepage to inspect its decision and open the detailed research.

## Review 2 Build

The [portfolio homepage](https://sathvik-alla.github.io/is373-career-research/#projects) presents an early-career backend target and case studies. The Amazon Leo posting informed the decision to lead with server-enforced roles and place implementation, contracts, and observed behavior together.

### Build check

On December 3, 2026, Codex ran the production VitePress build. It passed link validation and rendered the portfolio introduction, navigation, project sections, and employer rationale. The FastAPI case links to prior Studio 2 evidence. The RAG case study is marked in progress.

Sathvik supplied the existing research and Studio 2 project context. Codex implemented the Build homepage and ran the build check.


## Final Products

[Final submission page](https://sathvik-alla.github.io/is373-career-research/final-products.html) · [Portfolio article](https://sathvik-alla.github.io/is373-career-research/portfolio-article.html) · [RAG article](https://sathvik-alla.github.io/is373-career-research/rag-article.html). These new pages become public after the final-products changes merge and deploy. Peer-feedback issues are linked above; they preserve earlier reported retries. The current release implements graph retrieval over IndexedDB. Latest-version peer confirmation is pending.
