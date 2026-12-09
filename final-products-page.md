---
title: Final Products — Portfolio and RAG App
---

# Final Products

I built a portfolio for a technical hiring reviewer considering an early-career backend engineer, and an account-access guide that lets a reader inspect the evidence behind an answer.

| Project article | Try the project | Code |
| --- | --- | --- |
| [Portfolio: research, decisions and changes](portfolio-article.md) | [Portfolio home](index.md) | [Portfolio repository](https://github.com/Sathvik-Alla/is373-career-research) |
| [Animated Realms Access Guide: source to answer](rag-article.md) | [Ask the guide](https://sathvik-alla.github.io/is373-rag-research/app.html) | [RAG repository](https://github.com/Sathvik-Alla/is373-rag-research) |

## Live demonstration

1. Open the portfolio article. Name the reader and employer responsibility, then open the authorization tests that support the skill claim.
2. Open the RAG article and app. Ask: “What HTTP status code does a signed-in member receive when requesting GET /api/admin?” Inspect AR-01-v1-01, the generated excerpt or explicit failure status, and open its citation.
3. Ask: “How much does the annual billing plan cost?” The notes contain no billing evidence. Explain the missing evidence and why no price should be invented.
4. Show the peer feedback, resulting change and recorded retry in each article. Explain your contribution and AI assistance.

## Review evidence and remaining limits

The articles link the recorded Discord feedback and actual fix commits. A peer-authored GitHub issue is not currently available in either repository. Add a link to a genuine peer-review issue when available; do not substitute an automated audit for a classmate review. The app currently uses keyword retrieval, not vector or graph storage. A fresh live model run is required during the demo; earlier generation results are dated evidence.

[Combined individual record](https://github.com/Sathvik-Alla/is373-career-research/blob/main/PROJECT_RECORD.md)
