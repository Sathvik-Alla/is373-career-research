---
layout: doc
sidebar: false
title: Sathvik Alla | IT and Web Development Portfolio
---

<script setup>
import { withBase } from 'vitepress'
</script>

<div class="portfolio-page">
<section id="about" class="portfolio-intro" aria-labelledby="sathvik-alla">
<div>

<p class="portfolio-eyebrow">NJIT · Information Technology</p>

# Sathvik Alla

I’m an Information Technology student at NJIT targeting **entry-level IT roles involving web development**. My projects show HTML, CSS and Bootstrap page design, APIs, server-side access rules, and checks that make application behavior easy to verify.

**Intended reader:** a hiring manager or technical recruiter evaluating my practical web and IT skills.

[Final products and project articles](final-products.md) · [View my projects](#projects) · <a :href="withBase('/Sathvik_Alla_Resume.pdf')">View résumé (PDF)</a>

</div>
<img :src="withBase('/sathvik-alla.jpg')" alt="Sathvik Alla" width="672" height="760" class="portfolio-portrait">
</section>

<section class="portfolio-work" aria-labelledby="projects">

## Projects

<div class="portfolio-cases">
<article class="portfolio-case">

### Animated Realms Studio 2

**IS373 Studio 2** · Backend skill: server-side authorization

This FastAPI app lets members sign up, sign in, and sign out. I checked whether changing a user's role would take effect for a session that was already signed in. The Studio 2 checks recorded HTTP 401 for a signed-out visitor, 403 for a signed-in member, and 200 for an administrator. I recorded my predictions, browser observations, and interpretation of the same-session role change. AI helped with implementation and automated checks.

**Evidence of server-side authorization:** [See the tests for visitor, member, and admin access](https://github.com/Sathvik-Alla/my-app-studio/blob/main/contracts/test_roles.py) · [Role implementation](https://github.com/Sathvik-Alla/my-app-studio/blob/main/app/features/roles.py) · [My observations](https://github.com/Sathvik-Alla/my-app-studio/blob/main/LEARNING.md#app-003)

</article>
<article class="portfolio-case">

### Animated Realms Access Guide

**IS373 individual project** · Backend skill: tracing answers to source data

This guide answers questions about account and access rules from five versioned demo notes. I supplied the Studio 2 behavior used to scope the notes. Codex helped implement and check the import, retrieval, and browser model. In the checked release, the member-access question returned HTTP 403 from AR-01, and a billing-price question found no match. The final release uses a source-backed property graph stored in browser IndexedDB; a downgrade question follows AR-04 and AR-01 before model generation. The earlier keyword release remains a documented comparison.

[Open the Access Guide](https://sathvik-alla.github.io/is373-rag-research/app.html) · [Source for the checked answer](https://sathvik-alla.github.io/is373-rag-research/sources.html#ar-01) · [RAG repository](https://github.com/Sathvik-Alla/is373-rag-research)

</article>
<article class="portfolio-case">

### Animated Realms — IS117 Website

**IS117 Project4** · Frontend skill: HTML, CSS and Bootstrap page layout

I built a multi-page website for browsing anime, cartoons and comics. The homepage uses category cards and image carousels, with navigation to the topic and contact pages. This is the original IS117 website; the FastAPI account and role app above is a separate IS373 Studio 2 project.

[Open Animated Realms website](https://sathvik-alla.github.io/Project4/) · [IS117 Project4 code](https://github.com/Sathvik-Alla/Project4)

</article>
</div>
</section>

<section class="portfolio-group" aria-labelledby="linux-help-assistant">

## Linux Help Assistant

**IS373 group project**

Our team built a public guide for beginner Ubuntu disk-space questions. It distinguishes available filesystem space (`df -h ~/Downloads`, read **Avail**) from folder usage (`du -sh ~/Downloads`). The hosted guide retrieves two reviewed notes with phrase rules and GNU citations; it displays fixed explanations and does not execute commands or generate model answers.

My contribution included retrieval research, directing publication, source-verification and accessibility work, and four recorded browser checks: available space, folder usage, the DF/DU comparison, and an unsupported file-search question. The checked-release record separates my observations, Jakai's feedback and prototype work, and Codex's implementation assistance.

**Change and check:** Jakai's Issue #1 raised ambiguity about which filesystem row to read. The guide uses the Downloads path and names **Avail**. My recorded retest confirmed the path-specific output, both commands in the comparison, and no matching source for file search. The separate FastAPI/Chroma prototype supplies local import and persistence evidence; it is not the hosted guide.

[Open Linux Help Assistant](https://sathvik-alla.github.io/is373-linux-help-assistant/) · [Checked-release source](https://github.com/Sathvik-Alla/is373-linux-help-assistant/tree/review3/checked-release) · [My contributions and teammate checks](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/review3/checked-release/CHECKED-RELEASE.md#contributions-and-teammate-checks) · [My recorded hosted retest](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/review3/checked-release/README.md#sathviks-hosted-retest) · [Peer feedback: Issue #1](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues/1)

</section>

<section class="portfolio-research" aria-labelledby="how-employer-research-shaped-this-portfolio">

## How employer research shaped this portfolio

My recorded Amazon Leo employer research emphasized reliable services and clear technical documentation. I used those responsibilities to guide how I present evidence for my web and IT work. I put the FastAPI authorization project first and placed the implementation, contract tests, and observed behavior together. A reviewer can follow one requirement from code to evidence. I chose short project summaries with direct links so readers can get to the evidence quickly.

<ul class="portfolio-research-links">
  <li><a :href="withBase('/overview.html')"><strong>Overview</strong><span>Research question and project record</span></a></li>
  <li><a :href="withBase('/employers.html')"><strong>Employer postings</strong><span>Role requirements and eligibility</span></a></li>
  <li><a :href="withBase('/directions.html')"><strong>Career directions</strong><span>Backend engineering and forward-deployed engineering</span></a></li>
  <li><a :href="withBase('/portfolio.html')"><strong>Portfolio plan</strong><span>Skill evidence and layout decisions</span></a></li>
  <li><a :href="withBase('/checks.html')"><strong>Checks and rubric</strong><span>Observed results and evidence limits</span></a></li>
</ul>

</section>

<section class="portfolio-contact" aria-labelledby="contact">

## Contact

If you’d like to talk about an entry-level IT or web development opportunity, collaborate on a project, or ask about my work, I’d be glad to hear from you.

Message me on LinkedIn to connect, or use the contact form to open an email draft. You can also browse my code and project repositories on GitHub.

<ul class="portfolio-contact-links">
  <li><a href="https://www.linkedin.com/in/sathvik-alla2">LinkedIn</a></li>
  <li><a href="https://github.com/Sathvik-Alla">GitHub</a></li>
  <li><a :href="withBase('/contact.html')">Contact form</a></li>
</ul>

</section>

</div>
