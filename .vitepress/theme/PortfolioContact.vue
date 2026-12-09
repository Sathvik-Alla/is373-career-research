<script setup>
const address = 'sa3242@njit.edu'

function openEmail(event) {
  const fields = new FormData(event.currentTarget)
  const name = fields.get('name').trim().replace(/[\r\n]+/g, ' ')
  const email = fields.get('email').trim()
  const message = fields.get('message').trim()
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
  const body = encodeURIComponent(`${message}\r\n\r\nFrom: ${name}\r\nReply to: ${email}`)

  window.location.href = `mailto:${address}?subject=${subject}&body=${body}`
}
</script>

<template>
  <form class="portfolio-contact-form" aria-describedby="contact-instructions" @submit.prevent="openEmail">
    <p id="contact-instructions">The form opens a draft in your email app. You can review it before sending.</p>
    <label for="contact-name">Name</label>
    <input id="contact-name" name="name" type="text" autocomplete="name" maxlength="100" required>
    <label for="contact-email">Email</label>
    <input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" required>
    <label for="contact-message">Message</label>
    <textarea id="contact-message" name="message" rows="5" maxlength="1000" required></textarea>
    <button type="submit">Open email draft</button>
    <p><a :href="`mailto:${address}`">Email me directly</a></p>
  </form>
</template>

<style scoped>
.portfolio-contact-form {
  display: grid;
  gap: .5rem;
  max-width: 38rem;
  padding: clamp(1rem, 4vw, 1.5rem);
  border: 1px solid var(--vp-c-divider);
  border-radius: .75rem;
  background: var(--vp-c-bg-soft);
}

.portfolio-contact-form p { margin: 0; }
.portfolio-contact-form label { margin-top: .5rem; font-weight: 700; }
.portfolio-contact-form :is(input, textarea) {
  width: 100%;
  padding: .55rem .7rem;
  border: 1px solid var(--portfolio-accent);
  border-radius: .35rem;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.portfolio-contact-form textarea { resize: vertical; }
.portfolio-contact-form button {
  justify-self: start;
  margin-block: .5rem;
  padding: .5rem 1rem;
  border-radius: .35rem;
  background: #192d29;
  color: #faf0df;
  font-weight: 700;
}

.portfolio-contact-form :is(input, textarea, button, a):focus-visible {
  outline: 2px solid var(--portfolio-accent);
  outline-offset: 2px;
}
</style>
