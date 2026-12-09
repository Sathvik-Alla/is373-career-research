---
layout: doc
sidebar: false
title: Sathvik Alla | Backend Engineering Portfolio
---

<script setup>
import { withBase } from 'vitepress'
</script>

<div class="portfolio-page">
<section id="about" class="portfolio-intro" aria-labelledby="sathvik-alla">
<div>

<p class="portfolio-eyebrow">NJIT · Information Technology</p>

# Sathvik Alla

I’m an Information Technology student at NJIT targeting **early-career backend software engineering** roles. My projects focus on building APIs, enforcing access rules on the server, and making system behavior easy to verify.

[Final products and project articles](final-products.md) · [View my projects](#projects) · <a :href="withBase('/Sathvik_Alla_Resume.pdf')">View résumé (PDF)</a>

</div>
<img :src="withBase('/sathvik-alla.jpg')" alt="Sathvik Alla" width="672" height="760" class="portfolio-portrait">
</section>

<section class="portfolio-work" aria-labelledby="projects">

## Projects

<div class="portfolio-cases">
<article class="portfolio-case">

### Animated Realms Studio 2

**IS117** · Backend skill: server-side authorization

This FastAPI app lets members sign up, sign in, and sign out. I checked whether changing a user's role would take effect for a session that was already signed in. The Studio 2 checks recorded HTTP 401 for a signed-out visitor, 403 for a signed-in member, and 200 for an administrator. I recorded my predictions, browser observations, and interpretation of the same-session role change. AI helped with implementation and automated checks.

**Evidence of server-side authorization:** [See the tests for visitor, member, and admin access](https://github.com/Sathvik-Alla/my-app-studio/blob/main/contracts/test_roles.py) · [Role implementation](https://github.com/Sathvik-Alla/my-app-studio/blob/main/app/features/roles.py) · [My observations](https://github.com/Sathvik-Alla/my-app-studio/blob/main/LEARNING.md#app-003)

</article>
<article class="portfolio-case">

### Animated Realms Access Guide

**IS373 individual project** · Backend skill: tracing answers to source data

This guide answers questions about account and access rules from five versioned demo notes. I supplied the Studio 2 behavior used to scope the notes. Codex helped implement and check the import, retrieval, and browser model. In the checked release, the member-access question returned HTTP 403 from AR-01, and a billing-price question found no match. Keyword retrieval can miss paraphrases, and the app uses one passage per answer.

[Open the Access Guide](https://sathvik-alla.github.io/is373-rag-research/app.html) · [Source for the checked answer](https://sathvik-alla.github.io/is373-rag-research/sources.html#ar-01) · [RAG repository](https://github.com/Sathvik-Alla/is373-rag-research)

</article>
</div>
</section>

<section class="portfolio-group" aria-labelledby="linux-help-assistant">

## Linux Help Assistant

**IS373 group project**

Our team is building a source-backed Linux help assistant. My planning contribution connected a disk-space question to the GNU Coreutils documentation and outlined how a reviewer could check the source. The group repository records the team scope and contributor credits.

[Group project](https://github.com/Sathvik-Alla/is373-linux-help-assistant) · [My contribution in the team record](https://github.com/Sathvik-Alla/is373-linux-help-assistant/blob/main/README.md#contributors) · [Group issues](https://github.com/Sathvik-Alla/is373-linux-help-assistant/issues)

</section>

<section class="portfolio-research" aria-labelledby="how-employer-research-shaped-this-portfolio">

## How employer research shaped this portfolio

The Amazon Leo early-career software development posting emphasized reliable services and technical documentation. I put the FastAPI authorization project first and placed the implementation, contract tests, and observed behavior together. A reviewer can follow one requirement from code to evidence. I chose short project summaries with direct links so readers can get to the evidence quickly.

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

If you’d like to talk about a backend engineering opportunity, collaborate on a project, or ask about my work, I’d be glad to hear from you.

Message me on LinkedIn to connect, or use the contact form to open an email draft. You can also browse my code and project repositories on GitHub.

<ul class="portfolio-contact-links">
  <li><a href="https://www.linkedin.com/in/sathvik-alla2">LinkedIn</a></li>
  <li><a href="https://github.com/Sathvik-Alla">GitHub</a></li>
  <li><a :href="withBase('/contact.html')">Contact form</a></li>
</ul>

</section>

</div>
