<script setup>
import {ref,nextTick} from 'vue'
import {withBase} from 'vitepress'

const guide='https://sathvik-alla.github.io/is373-rag-research/app.html'
const topics=[
  [/grade|calculator|exam|gpa/, 'Grade Plan calculates the average needed on remaining coursework. Enter completed category weights, scores and a target percentage.', 'Try Grade Plan','/planner.html'],
  [/linux|group|team|ubuntu|\b(df|du)\b/, 'Sathvik checked the GNU sources and tested four questions for the Linux Help Assistant. The updated guide offers 36 examples and uses MiniLM in the browser to match unfamiliar wording to Linux commands.', 'Team case study','/linux-help-assistant.html'],
  [/studio|fastapi|backend|authorization|authentication|login|admin|403|401|access control/, 'In Studio 2, Sathvik checked server-side permissions. The admin endpoint returned 401 for a visitor, 403 for a member and 200 for an administrator. Try the Access Guide tab for live account questions.', 'View role tests','https://github.com/Sathvik-Alla/my-app-studio/blob/main/contracts/test_roles.py'],
  [/\brag\b|access guide|graph|flan|\bai\b|retrieval|model|chatbot/, 'The Animated Realms Access Guide follows relationships across five account notes. FLAN-T5 Small generates an answer in the browser, then the app checks it against the graph and source text. Select Access Guide above to try it here.', 'See the evaluation','/rag-article.html'],
  [/is117|bootstrap|anime|cartoon|front.?end|comic/, 'The original Animated Realms website uses HTML, CSS and Bootstrap to organize anime, cartoons and comics into category pages with carousels.', 'Visit Animated Realms','https://sathvik-alla.github.io/Project4/'],
  [/résumé|resume|\bcv\b/, 'Sathvik’s résumé is available as a PDF.', 'Open résumé','/Sathvik_Alla_Resume.pdf'],
  [/contact|linkedin|reach|email|connect|message/, 'Use LinkedIn or the contact form to reach Sathvik. The form opens an email draft for you to review.', 'Contact options','/#contact'],
  [/github|repository|repos|source code/, 'Sathvik publishes his web applications, technical research and course projects on GitHub.', 'Browse repositories','https://github.com/Sathvik-Alla'],
  [/skills?|stack|languages?|technolog|tools|python|javascript|database/, 'Sathvik works with Python and FastAPI, HTML, CSS, JavaScript and Bootstrap. His projects use SQLite and IndexedDB, with Git and GitHub for version control.', 'See skills and background','/#about'],
  [/research|employer|amazon/, 'Research into Amazon Leo’s reliability and documentation requirements led Sathvik to place role tests beside his access-control work.', 'Read the design decisions','/portfolio-article.html'],
  [/projects?|portfolio|animated realms|built|created|developed|work samples/, 'Explore five projects: Grade Plan, an AI access guide, a FastAPI account system, a Linux command assistant and the original Animated Realms website.', 'Explore projects','/#projects'],
  [/who|about|njit|educat|degree|study|studies|career|roles?|jobs?|background|experience|looking for/, 'Sathvik Alla studies Information Technology at NJIT. He is looking for entry-level IT and web development roles, with a focus on backend APIs and verifiable software behavior.', 'About Sathvik','/#about']
]
const panel=ref(),field=ref(),log=ref(),question=ref(''),messages=ref([]),showGuide=ref(false),loaded=ref(false)
async function ask(value){
  const q=value.trim()
  if(!q)return
  const topic=topics.find(([pattern])=>pattern.test(q.toLowerCase()))
  const [,answer,label,href]=topic||[null,'I don’t have a portfolio source for that. Try asking about projects, skills, education or contact information.','Browse the portfolio','/']
  messages.value.push({q,answer,label,href:withBase(href)})
  question.value=''
  await nextTick()
  log.value.scrollTop=log.value.scrollHeight
  field.value.focus({preventScroll:true})
}
function open(){panel.value.showModal();if(!showGuide.value)field.value.focus()}
</script>
<template>
<button class="launch" aria-haspopup="dialog" aria-label="Ask about my work" @click="open">
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 17a9 9 0 1 1 5 3l-6 2z" stroke-linejoin="round"/><path d="M8 10h9m-9 4h6"/></svg><span>Ask about my work</span></button>
<dialog ref="panel" aria-label="Portfolio assistant" @click.self="panel.close()">
<div class="shell vp-raw">
<div class="head"><strong>Portfolio assistant</strong><button aria-label="Close assistant" @click="panel.close()">×</button></div>
<div class="tabs"><button :aria-pressed="!showGuide" @click="showGuide=false">Portfolio Q&amp;A</button><button :aria-pressed="showGuide" @click="loaded=true;showGuide=true">Access Guide</button></div>
<div v-show="!showGuide" class="body">
<div class="log" ref="log" role="log" aria-label="Conversation">
<p>What would you like to know about Sathvik? I match questions to answers from this portfolio.</p>
<div v-for="(m,i) in messages" :key="i"><p class="query">{{m.q}}</p><p>{{m.answer}}<br><a :href="m.href" @click="panel.close()">{{m.label}} ↗</a></p></div>
</div>
<div class="chips"><button v-for="q in ['Projects','Skills','Team work','Résumé']" :key="q" @click="ask(q)">{{q}}</button></div>
<form @submit.prevent="ask(question)"><input ref="field" v-model="question" aria-label="Portfolio question" placeholder="Ask about Sathvik…" maxlength="300" required><button :disabled="!question.trim()">Send</button></form>
</div>
<div v-show="showGuide" class="body">
<iframe v-if="loaded" title="Animated Realms Access Guide" :src="guide"></iframe>
<a class="full" :href="guide" target="_blank" rel="noopener">Open full Access Guide ↗</a>
</div>
</div>
</dialog>
</template>
<style scoped>
.launch,dialog{position:fixed;inset:auto max(14px,2vw) max(16px,env(safe-area-inset-bottom)) auto;box-shadow:0 8px 32px #112b2433;font:500 14px/1.5 Inter,sans-serif}
.launch,.head,form button{background:#153d32;color:white}
.launch{z-index:19;border-radius:50px;padding:14px 20px;display:flex;gap:10px;align-items:center;border:1px solid #d9bf98}
.launch:hover,form button:hover{background:#29634f}
dialog{margin:0;padding:0;border:0;border-radius:20px;width:min(420px,100vw - 28px);max-width:none;color:#202924;background:#f8f7f2}
dialog::backdrop{background:#10251e38}
.shell,.body{display:flex;flex-direction:column}
.shell{height:min(650px,90dvh)}
.body,iframe,.log{flex:1;min-height:0}
.head,.tabs,.chips,form{display:flex;align-items:center;gap:8px;padding:12px 16px}
.head{justify-content:space-between;font:600 21px Playfair,serif}
.head button{font:26px Inter;width:36px;height:36px}
.tabs button{flex:1;padding:8px;border-radius:12px}
.tabs [aria-pressed=true]{background:#dbe9df;color:#153d32;font-weight:700}
.log{overflow:auto;padding:0 16px;overscroll-behavior:contain}
.log p{background:white;padding:12px 15px;border-radius:14px;margin:8px 26px 8px 0;overflow-wrap:anywhere}
.log .query{background:#153d32;color:white;margin:14px 0 8px auto;width:fit-content;max-width:90%}
a{display:inline-block;color:#215e49;text-decoration:underline;margin-top:8px}
.chips{flex-wrap:wrap;gap:5px;padding-bottom:0}
.chips button{border:1px solid #93ae9e;padding:6px 9px;font-size:12px;border-radius:20px}
.chips button:hover{background:#dbe9df}
form input{background:white;border:1px solid #93ae9e;font-size:16px;flex:1;min-width:0;padding:11px;border-radius:10px}
form button{border-radius:10px;padding:12px}
button:disabled{opacity:.6}
iframe{width:100%;border:0}
.full{text-align:center;padding:10px;margin:0}
@media(max-width:700px){.launch span{display:none}.launch{padding:14px}}
</style>
