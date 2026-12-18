<script setup>
import {withBase as url} from 'vitepress'
const github='https://github.com/Sathvik-Alla'
const rag='https://sathvik-alla.github.io/is373-rag-research/'
const resume=url('/Sathvik_Alla_Resume.pdf')
const work=[
 {id:'grade-plan',image:'planner',alt:'Grade Plan calculating the remaining average for a target grade',name:'Grade Plan',type:'Individual · Vue & JavaScript',text:'Plan your next exam with a weighted grade calculator. Adjust category scores to see the average you need and whether your target is still possible.',href:url('/planner.html'),action:'Try calculator',code:github+'/is373-career-research/blob/main/.vitepress/theme/GradePlan.vue',label:'Code'},
 {id:'animated-realms-studio-2',image:'studio',alt:'Local Studio 2 preview with member login and three browsing categories',name:'Animated Realms Studio 2',type:'FastAPI · Authorization',text:'What happens when an admin loses privileges mid-session? I checked that the server reads the current role on the next request.',href:github+'/my-app-studio/blob/main/LEARNING.md#app-003',action:'My findings',code:github+'/my-app-studio/blob/main/contracts/test_roles.py',label:'401 / 403 / 200 tests'},
 {id:'linux-help-assistant',image:'linux-chat',alt:'Linux assistant matching a sign-in question to whoami with MiniLM',name:'Linux Help Assistant',type:'Team project · Linux & MiniLM',text:'Ask about files, disk space, text or system details. Our Ubuntu guide uses browser AI to match everyday questions to 18 tasks and links each command to its manual.',href:url('/linux-help-assistant.html'),action:'Case study',code:'https://sathvik-alla.github.io/is373-linux-help-assistant/',label:'Try it ↗'},
 {id:'animated-realms-—-is117-website',image:'original',alt:'Original Animated Realms homepage with its navigation and carousel',name:'Animated Realms',type:'IS117 · HTML, CSS & Bootstrap',text:'I built a multi-page site for fans to explore anime, cartoons and comics with category cards, carousels and responsive navigation.',href:'https://sathvik-alla.github.io/Project4/',action:'Visit website ↗',code:github+'/Project4',label:'Code'}
]
</script>
<template>
<div class="wrap show vp-raw">
<section class="hero">
<div><span class="kicker">IT &amp; web development</span>
<h1>Hi, I’m <em>Sathvik Alla.</em></h1>
<p>I build web applications, backend APIs and AI tools that show where their answers come from.</p>
<div class="actions"><a class="btn" href="#projects">View my work ↓</a><a :href="resume" download>Download résumé</a><a :href="github">GitHub ↗</a></div></div>
<div class="portrait"><img :src="url('/sathvik-alla.jpg')" alt="Sathvik Alla"><span>NJIT &nbsp; / &nbsp; Information Technology</span></div>
</section>
<section id="projects" class="feature">
<div id="animated-realms-access-guide"><span class="kicker">Featured project · Individual</span>
<h2>Animated Realms Access Guide</h2>
<p>Why did a signed-in admin get HTTP 403? My guide follows a role change across two records and shows the passages behind its answer.</p>
<small>IndexedDB &nbsp; / &nbsp; Graph retrieval &nbsp; / &nbsp; FLAN-T5</small>
<div class="actions"><a class="btn" :href="rag+'app.html'">Try application ↗</a><a :href="url('/rag-article.html')">Case study</a><a :href="github+'/is373-rag-research'">GitHub</a></div></div>
<a :href="url('/graph.jpg')"><img :src="url('/graph.jpg')" alt="Generated HTTP 403 and graph path from administrator to member to 403"><span>View full screenshot ↗</span></a>
</section>
<section class="more"><h2>Selected projects</h2><div class="cards">
<article v-for="item in work" :id="item.id" :key="item.id" class="card">
<a :href="url('/'+item.image+'.jpg')"><img :src="url('/'+item.image+'.jpg')" :alt="item.alt" loading="lazy"></a>
<div><small>{{item.type}}</small><h3>{{item.name}}</h3><p>{{item.text}}</p>
<div class="actions"><a :href="item.href">{{item.action}}</a><a :href="item.code">{{item.label}}</a></div></div></article>
</div></section>
<section class="split"><div><h2>Technical skills</h2><div class="skills"><span v-for="skill in ['Python','FastAPI','HTML','CSS','JavaScript','Bootstrap','SQLite','IndexedDB','Git','GitHub']" :key="skill">{{skill}}</span></div></div>
<div id="about"><h2>About me</h2><p>I study Information Technology at NJIT and am looking for an entry-level role in IT or web development. Building Animated Realms took me from designing pages to testing who can access them. Now I’m exploring how software can explain those decisions.</p></div></section>
<section id="research"><h2 id="how-employer-research-shaped-this-portfolio">Research &amp; IS373 final products</h2>
<p>Amazon Leo’s emphasis on reliable services led me to pair my Studio 2 access rules with tests for visitors, members and administrators.</p>
<div class="actions"><a :href="url('/employers.html')">Career research →</a><a :href="rag+'research.html'">Technical research →</a><a :href="url('/final-products.html')">Final articles →</a></div></section>
<section id="contact"><h2>Let’s connect</h2><div class="actions"><a href="https://www.linkedin.com/in/sathvik-alla2">LinkedIn ↗</a><a :href="github">GitHub ↗</a><a :href="url('/contact.html')">Contact form</a><a :href="resume">Résumé ↗</a></div></section>
</div>
</template>
